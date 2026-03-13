import { fetchJson } from "@/lib/fetcher";

type AddressInfo = {
  address: string;
  chain_stats: {
    funded_txo_sum: number;
    spent_txo_sum: number;
    tx_count: number;
  };
};

type Tx = {
  txid: string;
  fee: number;
  status: {
    confirmed: boolean;
    block_time?: number;
  };
  vin: Array<{
    prevout?: {
      scriptpubkey_address?: string;
      value?: number;
    };
  }>;
  vout: Array<{
    scriptpubkey_address?: string;
    value?: number;
  }>;
};

export function getAddressInfo(address: string) {
  return fetchJson<AddressInfo>(`/api/mempool/address/${address}`);
}

export function getAddressTransactions(address: string) {
  return fetchJson<Tx[]>(`/api/mempool/address/${address}/txs`);
}
