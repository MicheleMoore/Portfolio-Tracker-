"use client";

import { DashboardShell } from "@/components/DashboardShell";
import { EmptyState } from "@/components/EmptyState";
import { LoadingPanel } from "@/components/LoadingPanel";
import { CollectiblesGallery } from "@/components/OrdinalsGallery";
import { usePortfolio } from "@/hooks/usePortfolio";
import { useAddressStore } from "@/store/addresses";

export default function NftsPage() {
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
        <div className="space-y-4">
          <div className="rounded-[2rem] border border-black/10 bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#ff0420]">Collectible view</p>
            <h2 className="mt-2 text-3xl font-semibold text-black">NFT-style assets detected on OP wallets</h2>
          </div>
          <CollectiblesGallery items={data.collectibles} />
        </div>
      )}
    </DashboardShell>
  );
}
