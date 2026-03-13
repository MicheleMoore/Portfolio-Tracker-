import Link from "next/link";

export function EmptyState() {
  return (
    <div className="rounded-[2rem] border border-dashed border-[#1b2140]/15 bg-[#fbf7f0] p-8 text-center shadow-[0_20px_60px_rgba(20,24,40,0.06)]">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#2654ff]">No wallets yet</p>
      <h2 className="mt-3 text-3xl font-semibold text-[#17171c]">Add at least one OP_NET wallet to activate the dashboard</h2>
      <p className="mt-3 text-sm text-[#17171c]/55">State is local. The current fallback uses public bitcoin testnet market and mempool-style data where available.</p>
      <Link href="/" className="mt-6 inline-flex rounded-full border border-black bg-black px-5 py-3 text-sm text-white">
        Back to landing
      </Link>
    </div>
  );
}
