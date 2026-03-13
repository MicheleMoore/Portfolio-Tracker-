"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RefreshCcw } from "lucide-react";
import clsx from "clsx";
import { useAddressStore } from "@/store/addresses";

const items = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/tx", label: "Transactions" },
  { href: "/dashboard/nfts", label: "Collectibles" },
  { href: "/dashboard/tokens", label: "Tokens" }
];

export function DashboardShell({ children, onRefresh }: { children: ReactNode; onRefresh?: () => void }) {
  const pathname = usePathname();
  const addresses = useAddressStore((state) => state.addresses);

  return (
    <div className="min-h-screen bg-[#efe6d7] px-4 py-6 text-black md:px-6">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-6 overflow-hidden rounded-[2.5rem] border border-[#1b2140]/10 bg-[#fbf7f0] shadow-[0_40px_140px_rgba(20,24,40,0.08)]">
          <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="bg-[#fbf7f0] px-6 py-6 md:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.38em] text-[#2654ff]">OP_NET wallet radar</p>
              <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-none text-[#17171c] md:text-5xl">
                Overview for bitcoin-side testnet wallets.
              </h1>
              <p className="mt-3 max-w-xl text-sm text-[#17171c]/58">
                Same language as the landing page: warm surface, dark blue accents, quieter product framing.
              </p>
            </div>
            <div className="bg-[#1b2140] px-6 py-6 text-white md:px-8">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#9fb4ff]">Local state</p>
              <p className="mt-3 text-5xl font-semibold leading-none">{addresses.length}</p>
              <p className="mt-2 text-sm text-white/70">wallets tracked in this browser</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 border-t border-[#1b2140]/10 px-5 py-4">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={clsx(
                  "rounded-full border px-4 py-2 text-sm transition",
                  pathname === item.href
                    ? "border-[#1b2140] bg-[#1b2140] text-white"
                    : "border-[#1b2140]/10 bg-white text-[#17171c]/60 hover:text-[#17171c]"
                )}
              >
                {item.label}
              </Link>
            ))}
            {onRefresh ? (
              <button
                type="button"
                onClick={onRefresh}
                className="ml-auto inline-flex items-center gap-2 rounded-full border border-[#1b2140] bg-[#2654ff] px-4 py-2 text-sm text-white"
              >
                <RefreshCcw size={14} />
                Refresh
              </button>
            ) : null}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
