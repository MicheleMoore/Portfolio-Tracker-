"use client";

import { DashboardShell } from "@/components/DashboardShell";
import { EmptyState } from "@/components/EmptyState";
import { LoadingPanel } from "@/components/LoadingPanel";
import { TransactionTable } from "@/components/TransactionTable";
import { usePortfolio } from "@/hooks/usePortfolio";
import { useAddressStore } from "@/store/addresses";

export default function TransactionsPage() {
  const addresses = useAddressStore((state) => state.addresses);
  const { data, loading, error, reload } = usePortfolio(addresses);

  return (
    <DashboardShell onRefresh={reload}>
      {!addresses.length ? (
        <EmptyState />
      ) : loading ? (
        <LoadingPanel />
      ) : error || !data ? (
        <div className="rounded-[2rem] border border-black/10 bg-white p-6 text-[#ff0420]">{error}</div>
      ) : (
        <TransactionTable transactions={data.transactions} addresses={addresses} />
      )}
    </DashboardShell>
  );
}
