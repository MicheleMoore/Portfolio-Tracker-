"use client";

import { Trash2 } from "lucide-react";
import { formatBtc } from "@/lib/format";
import type { PortfolioData } from "@/lib/types";
import { useAddressStore } from "@/store/addresses";

export function AddressManager({ stats }: { stats: PortfolioData["addressStats"] }) {
  const addresses = useAddressStore((state) => state.addresses);
  const updateLabel = useAddressStore((state) => state.updateLabel);
  const removeAddress = useAddressStore((state) => state.removeAddress);

  return (
    <div className="rounded-[2rem] border border-black/10 bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#ff0420]">Address grid</p>
        <h3 className="mt-2 text-2xl font-semibold text-black">Tracked OP_NET testnet wallets</h3>
      </div>
      <div className="space-y-3">
        {addresses.map((entry) => {
          const stat = stats.find((item) => item.address === entry.address);
          return (
            <div key={entry.address} className="grid gap-3 rounded-[1.5rem] border border-black/10 bg-[#f3f4f7] p-4 lg:grid-cols-[1fr_1.2fr_auto]">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-black/45">Wallet</p>
                <p className="mt-2 break-all font-mono text-sm text-black">{entry.address}</p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <input value={entry.label} onChange={(event) => updateLabel(entry.address, event.target.value)} className="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm text-black outline-none" />
                <div className="rounded-2xl border border-black/10 bg-white px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.25em] text-black/45">Balance / tx</p>
                  <p className="mt-1 text-sm text-black">{stat ? formatBtc(stat.balanceEth) : "0 BTC"} / {stat?.txCount ?? 0}</p>
                </div>
              </div>
              <button type="button" onClick={() => removeAddress(entry.address)} className="inline-flex items-center justify-center rounded-2xl border border-black bg-black px-4 py-3 text-white">
                <Trash2 size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
