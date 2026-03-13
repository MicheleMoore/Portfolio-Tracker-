"use client";

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { formatDate, formatShortHash, satsToBtc } from "@/lib/format";
import type { AddressRecord, PortfolioTransaction } from "@/lib/types";

function exportCsv(rows: PortfolioTransaction[]) {
  const header = ["Date", "Direction", "Amount BTC", "Fee BTC", "Wallet", "Counterparty", "Method", "Hash"];
  const lines = rows.map((row) => [
    row.timestamp,
    row.direction,
    satsToBtc(row.valueWei).toString(),
    satsToBtc(row.feeWei).toString(),
    row.address,
    row.counterparty,
    row.method,
    row.hash
  ]);
  const content = [header, ...lines].map((cols) => cols.join(",")).join("\n");
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "op-net-testnet-transactions.csv";
  link.click();
  URL.revokeObjectURL(url);
}

export function TransactionTable({
  transactions,
  addresses
}: {
  transactions: PortfolioTransaction[];
  addresses: AddressRecord[];
}) {
  const [selectedAddress, setSelectedAddress] = useState("all");
  const [direction, setDirection] = useState("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      transactions.filter((tx) => {
        if (selectedAddress !== "all" && tx.address !== selectedAddress) {
          return false;
        }
        if (direction !== "all" && tx.direction !== direction) {
          return false;
        }
        if (query && !tx.hash.toLowerCase().includes(query.toLowerCase()) && !tx.counterparty.toLowerCase().includes(query.toLowerCase())) {
          return false;
        }
        return true;
      }),
    [direction, query, selectedAddress, transactions]
  );

  return (
    <div className="rounded-[2rem] border border-black/10 bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#ff0420]">Tx monitor</p>
          <h3 className="mt-2 text-2xl font-semibold text-black">Bitcoin testnet transaction history</h3>
        </div>
        <button type="button" onClick={() => exportCsv(filtered)} className="inline-flex items-center gap-2 rounded-full border border-black bg-black px-4 py-2 text-sm text-white">
          <Download size={16} />
          Export CSV
        </button>
      </div>
      <div className="mb-4 grid gap-3 md:grid-cols-3">
        <select value={selectedAddress} onChange={(event) => setSelectedAddress(event.target.value)} className="rounded-2xl border border-black/10 bg-[#f3f4f7] px-4 py-3 text-sm text-black outline-none">
          <option value="all">All wallets</option>
          {addresses.map((entry) => (
            <option key={entry.address} value={entry.address}>
              {entry.label}
            </option>
          ))}
        </select>
        <select value={direction} onChange={(event) => setDirection(event.target.value)} className="rounded-2xl border border-black/10 bg-[#f3f4f7] px-4 py-3 text-sm text-black outline-none">
          <option value="all">All directions</option>
          <option value="IN">Inbound</option>
          <option value="OUT">Outbound</option>
        </select>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find hash or counterparty" className="rounded-2xl border border-black/10 bg-[#f3f4f7] px-4 py-3 text-sm text-black outline-none" />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-black/45">
            <tr>
              <th className="pb-3">Date</th>
              <th className="pb-3">Direction</th>
              <th className="pb-3">Amount</th>
              <th className="pb-3">Fee</th>
              <th className="pb-3">Method</th>
              <th className="pb-3">Counterparty</th>
              <th className="pb-3">Hash</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((tx) => (
              <tr key={`${tx.hash}-${tx.address}`} className="border-t border-black/10 text-black">
                <td className="py-4 pr-4">{formatDate(tx.timestamp)}</td>
                <td className="py-4 pr-4">{tx.direction}</td>
                <td className="py-4 pr-4">{satsToBtc(tx.valueWei).toFixed(6)} BTC</td>
                <td className="py-4 pr-4">{satsToBtc(tx.feeWei).toFixed(6)} BTC</td>
                <td className="py-4 pr-4">{tx.method}</td>
                <td className="py-4 pr-4 font-mono text-black/55">{formatShortHash(tx.counterparty)}</td>
                <td className="py-4 pr-4">
                  <a href={`https://mempool.space/testnet/tx/${tx.hash}`} target="_blank" rel="noreferrer" className="font-mono text-[#ff0420]">
                    {formatShortHash(tx.hash)}
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
