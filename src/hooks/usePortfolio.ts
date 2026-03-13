"use client";

import { useEffect, useMemo, useState } from "react";
import { fetchJson } from "@/lib/fetcher";
import { satsToBtc } from "@/lib/format";
import { getAddressInfo, getAddressTransactions } from "@/lib/mempool";
import type { AddressRecord, PortfolioData, PortfolioTransaction } from "@/lib/types";

type State = {
  data: PortfolioData | null;
  loading: boolean;
  error: string | null;
  reloadToken: number;
};

function emptyPortfolioData(addresses: AddressRecord[], btcPrice: number, issues: string[]): PortfolioData {
  return {
    summary: {
      totalBalanceEth: 0,
      totalBalanceUsd: 0,
      ethPriceUsd: btcPrice,
      ethChange24h: 0,
      opPriceUsd: 0,
      totalTransactions: 0,
      tokenCount: 0,
      collectibleCount: 0
    },
    transactions: [],
    balanceTimeline: [],
    collectibles: [],
    tokenHoldings: [],
    addressStats: addresses.map((entry) => ({
      address: entry.address,
      label: entry.label,
      balanceEth: 0,
      txCount: 0
    })),
    issues
  };
}

function buildTransactions(addresses: AddressRecord[], payloads: Array<{ entry: AddressRecord; txs: Awaited<ReturnType<typeof getAddressTransactions>> }>) {
  const tracked = new Set(addresses.map((item) => item.address));

  return payloads
    .flatMap(({ entry, txs }) =>
      txs.map<PortfolioTransaction>((tx) => {
        const inbound = tx.vout.reduce((sum, output) => {
          if (output.scriptpubkey_address && tracked.has(output.scriptpubkey_address)) {
            return sum + (output.value ?? 0);
          }
          return sum;
        }, 0);
        const outbound = tx.vin.reduce((sum, input) => {
          const source = input.prevout?.scriptpubkey_address;
          if (source && tracked.has(source)) {
            return sum + (input.prevout?.value ?? 0);
          }
          return sum;
        }, 0);
        const direction = inbound >= outbound ? "IN" : "OUT";
        const counterparty =
          tx.vout.find((output) => output.scriptpubkey_address && !tracked.has(output.scriptpubkey_address))
            ?.scriptpubkey_address ??
          tx.vin.find((input) => {
            const source = input.prevout?.scriptpubkey_address;
            return source && !tracked.has(source);
          })?.prevout?.scriptpubkey_address ??
          "Self";

        return {
          hash: tx.txid,
          address: entry.address,
          timestamp: tx.status.block_time ? new Date(tx.status.block_time * 1000).toISOString() : new Date().toISOString(),
          direction,
          valueWei: String(Math.abs(inbound - outbound)),
          feeWei: String(tx.fee ?? 0),
          counterparty,
          status: tx.status.confirmed ? "confirmed" : "pending",
          method: "btc transfer",
          confirmations: tx.status.confirmed ? 1 : 0
        };
      })
    )
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
}

function buildTimeline(transactions: PortfolioTransaction[], btcPriceUsd: number) {
  const chronological = [...transactions].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  let running = 0;

  return chronological.map((tx) => {
    running += tx.direction === "IN" ? satsToBtc(tx.valueWei) : -satsToBtc(tx.valueWei);
    return {
      date: new Date(tx.timestamp).toISOString().slice(0, 10),
      ethBalance: running,
      ethPriceUsd: btcPriceUsd
    };
  });
}

export function usePortfolio(addresses: AddressRecord[]) {
  const [{ data, loading, error, reloadToken }, setState] = useState<State>({
    data: null,
    loading: true,
    error: null,
    reloadToken: 0
  });

  useEffect(() => {
    if (!addresses.length) {
      setState((current) => ({ ...current, data: null, loading: false, error: null }));
      return;
    }

    let active = true;
    setState((current) => ({ ...current, loading: true, error: null }));

    async function load() {
      try {
        const market = await fetchJson<{ bitcoin?: { usd: number; usd_24h_change?: number } }>("/api/market");
        const supported = addresses.filter((entry) => !entry.address.toLowerCase().startsWith("opt1"));
        const unsupported = addresses.filter((entry) => entry.address.toLowerCase().startsWith("opt1"));
        const btcPrice = market.bitcoin?.usd ?? 0;
        const issues = unsupported.length
          ? [
              `${unsupported.length} wallet(s) use the OP_NET-specific opt1 format. Live portfolio fetch is not connected for that format yet, so the dashboard is shown in placeholder mode.`
            ]
          : [];

        const payloads = await Promise.all(
          supported.map(async (entry) => {
            const [info, txs] = await Promise.all([getAddressInfo(entry.address), getAddressTransactions(entry.address)]);
            return { entry, info, txs };
          })
        );

        if (!active) {
          return;
        }

        if (!payloads.length) {
          setState((current) => ({
            ...current,
            loading: false,
            error: null,
            data: emptyPortfolioData(addresses, btcPrice, issues)
          }));
          return;
        }

        const totalBalanceBtc = payloads.reduce(
          (sum, item) => sum + satsToBtc(item.info.chain_stats.funded_txo_sum - item.info.chain_stats.spent_txo_sum),
          0
        );
        const transactions = buildTransactions(addresses, payloads);

        setState((current) => ({
          ...current,
          loading: false,
          error: null,
          data: {
            summary: {
              totalBalanceEth: totalBalanceBtc,
              totalBalanceUsd: totalBalanceBtc * btcPrice,
              ethPriceUsd: btcPrice,
              ethChange24h: market.bitcoin?.usd_24h_change ?? 0,
              opPriceUsd: 0,
              totalTransactions: transactions.length,
              tokenCount: 0,
              collectibleCount: 0
            },
            transactions,
            balanceTimeline: buildTimeline(transactions, btcPrice),
            collectibles: [],
            tokenHoldings: [],
            addressStats: payloads.map((item) => ({
              address: item.entry.address,
              label: item.entry.label,
              balanceEth: satsToBtc(item.info.chain_stats.funded_txo_sum - item.info.chain_stats.spent_txo_sum),
              txCount: item.info.chain_stats.tx_count
            })).concat(
              unsupported.map((item) => ({
                address: item.address,
                label: item.label,
                balanceEth: 0,
                txCount: 0
              }))
            ),
            issues
          }
        }));
      } catch (caught) {
        if (!active) {
          return;
        }

        setState((current) => ({
          ...current,
          loading: false,
          error: caught instanceof Error ? caught.message : "Failed to load bitcoin testnet portfolio"
        }));
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, [addresses, reloadToken]);

  return useMemo(
    () => ({
      data,
      loading,
      error,
      reload: () => setState((current) => ({ ...current, reloadToken: current.reloadToken + 1 }))
    }),
    [data, error, loading]
  );
}
