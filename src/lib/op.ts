import { fetchJson } from "@/lib/fetcher";
import type { OpAddressResponse, OpTokenBalance, OpTransactionResponse, PriceResponse } from "@/lib/types";

export function getAddressInfo(address: string) {
  return fetchJson<OpAddressResponse>(`/api/op/address/${address}`);
}

export function getAddressTransactions(address: string) {
  return fetchJson<OpTransactionResponse>(`/api/op/address/${address}/transactions`);
}

export function getAddressTokenBalances(address: string) {
  return fetchJson<OpTokenBalance[]>(`/api/op/address/${address}/tokens`);
}

export function getMarketPrices() {
  return fetchJson<PriceResponse>("/api/market");
}
