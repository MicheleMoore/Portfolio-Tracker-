"use client";

import { useState } from "react";
import { formatShortHash } from "@/lib/format";
import type { Collectible } from "@/lib/types";

export function CollectiblesGallery({ items }: { items: Collectible[] }) {
  const [selected, setSelected] = useState<Collectible | null>(null);

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <button type="button" key={item.id} onClick={() => setSelected(item)} className="overflow-hidden rounded-[1.75rem] border border-black/10 bg-white text-left shadow-[0_20px_60px_rgba(0,0,0,0.06)] transition hover:translate-y-[-2px]">
            <div className="flex h-48 items-end bg-[radial-gradient(circle_at_top_left,_rgba(255,4,32,0.85),_transparent_38%),linear-gradient(135deg,#111_0%,#2c2c2c_100%)] p-5 text-white">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-white/70">{item.tokenType}</p>
                <p className="mt-2 text-2xl font-semibold">{item.name}</p>
              </div>
            </div>
            <div className="p-5">
              <p className="text-sm text-black/50">{item.collection}</p>
              <p className="mt-2 font-mono text-sm text-black">{formatShortHash(item.contractAddress, 10, 6)}</p>
            </div>
          </button>
        ))}
      </div>
      {selected ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-md">
          <div className="max-w-2xl rounded-[2rem] bg-white p-6 text-black shadow-[0_40px_120px_rgba(0,0,0,0.25)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#ff0420]">Collectible detail</p>
                <h3 className="mt-2 text-2xl font-semibold">{selected.name}</h3>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="rounded-full border border-black/10 px-3 py-1 text-sm">
                Close
              </button>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.5rem] bg-[#f3f4f7] p-4">
                <p className="text-sm text-black/45">Collection</p>
                <p className="mt-1 text-lg">{selected.collection}</p>
                <p className="mt-4 text-sm text-black/45">Token type</p>
                <p className="mt-1 text-lg">{selected.tokenType}</p>
              </div>
              <div className="rounded-[1.5rem] bg-[#f3f4f7] p-4">
                <p className="text-sm text-black/45">Contract</p>
                <p className="mt-1 break-all text-sm">{selected.contractAddress}</p>
                <p className="mt-4 text-sm text-black/45">Owner</p>
                <p className="mt-1 break-all text-sm">{selected.owner}</p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
