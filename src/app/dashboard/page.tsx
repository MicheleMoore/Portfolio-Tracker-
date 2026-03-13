"use client";

import { AddressManager } from "@/components/AddressManager";
import { BalanceChart } from "@/components/BalanceChart";
import { DashboardShell } from "@/components/DashboardShell";
import { EmptyState } from "@/components/EmptyState";
import { LoadingPanel } from "@/components/LoadingPanel";
import { RecentTransactions } from "@/components/RecentTransactions";
import { SummaryCards } from "@/components/SummaryCards";
import { usePortfolio } from "@/hooks/usePortfolio";
import { useAddressStore } from "@/store/addresses";

export default function DashboardPage() {
  const addresses = useAddressStore((state) => state.addresses);
  const { data, loading, error, reload } = usePortfolio(addresses);

  return (
    <DashboardShell onRefresh={reload}>
      {!addresses.length ? (
        <EmptyState />
      ) : loading ? (
        <LoadingPanel />
      ) : error || !data ? (
        <div className="rounded-[2rem] border border-[#1b2140]/10 bg-[#fbf7f0] p-6 text-[#2654ff]">{error}</div>
      ) : (
        <div className="space-y-6">
          {data.issues.length ? (
            <div className="rounded-[2rem] border border-[#1b2140]/10 bg-[#fbf7f0] p-5 text-[#17171c] shadow-[0_20px_60px_rgba(20,24,40,0.06)]">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#2654ff]">Data notice</p>
              <p className="mt-2 text-sm text-[#17171c]/70">{data.issues.join(" ")}</p>
            </div>
          ) : null}
          <SummaryCards summary={data.summary} />
          <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
            <BalanceChart data={data.balanceTimeline} />
            <RecentTransactions transactions={data.transactions} />
          </div>
          <AddressManager stats={data.addressStats} />
        </div>
      )}
    </DashboardShell>
  );
}
