import { formatDate, formatShortHash, satsToBtc } from "@/lib/format";
import type { PortfolioTransaction } from "@/lib/types";

export function RecentTransactions({ transactions }: { transactions: PortfolioTransaction[] }) {
  return (
    <div className="rounded-[2rem] border border-black/10 bg-black p-5 text-white shadow-[0_25px_90px_rgba(0,0,0,0.18)]">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#ff6b7c]">Latest packets</p>
        <h3 className="mt-2 text-2xl font-semibold">Recent bitcoin testnet movement</h3>
      </div>
      <div className="space-y-3">
        {transactions.slice(0, 10).map((tx) => (
          <a key={tx.hash} href={`https://mempool.space/testnet/tx/${tx.hash}`} target="_blank" rel="noreferrer" className="flex flex-col gap-3 rounded-[1.25rem] border border-white/10 bg-white/5 p-4 transition hover:border-[#ff0420] md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.22em] ${tx.direction === "IN" ? "bg-white text-black" : "bg-[#ff0420] text-white"}`}>{tx.direction}</span>
                <span className="font-mono text-sm text-white">{formatShortHash(tx.hash)}</span>
              </div>
              <p className="mt-2 text-sm text-white/55">{formatDate(tx.timestamp)}</p>
            </div>
            <div className="grid gap-1 text-sm md:text-right">
              <p className="text-lg font-semibold">{satsToBtc(tx.valueWei).toFixed(6)} BTC</p>
              <p className="font-mono text-white/60">{formatShortHash(tx.counterparty)}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
