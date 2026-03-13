"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Plus } from "lucide-react";
import { normalizeAddressRecords } from "@/lib/address";
import { useAddressStore } from "@/store/addresses";

export function AddressInput() {
  const router = useRouter();
  const addAddresses = useAddressStore((state) => state.addAddresses);
  const stored = useAddressStore((state) => state.addresses);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const parsed = useMemo(() => normalizeAddressRecords(value), [value]);

  const handleAdd = () => {
    if (!parsed.valid.length) {
      setError("Need a valid OP_NET testnet address: opt1..., tb1..., 2..., m..., or n....");
      return;
    }

    if (parsed.invalid.length) {
      setError(`Invalid addresses: ${parsed.invalid.join(", ")}`);
      return;
    }

    addAddresses(parsed.valid);
    setValue("");
    setError("");
  };

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-[#1b2140]/10 bg-[#fbf7f0] p-6 text-[#17171c] shadow-[0_30px_120px_rgba(20,24,40,0.12)]">
      <div className="absolute right-0 top-0 h-28 w-28 rounded-bl-[2rem] bg-[#2654ff]" />
      <div className="relative">
        <div className="mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#2654ff]">OP_NET testnet tracker</p>
            <h2 className="mt-3 max-w-md text-3xl font-semibold leading-none">Paste OP_NET testnet wallets.</h2>
          </div>
          <div className="rounded-full border border-[#1b2140]/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-[#17171c]/60">
            Bitcoin read mode
          </div>
        </div>
        <textarea
          value={value}
          onChange={(event) => setValue(event.target.value)}
          rows={6}
          placeholder="opt1... / tb1... / 2... / m... / n... one wallet per line or comma-separated"
          className="w-full rounded-[1.5rem] border border-[#1b2140]/10 bg-white px-4 py-4 font-mono text-sm text-[#17171c] outline-none transition focus:border-[#2654ff]"
        />
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-2 rounded-full bg-[#17171c] px-5 py-3 text-sm font-medium text-white transition hover:translate-y-[-1px]"
          >
            <Plus size={16} />
            Add wallet
          </button>
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            disabled={!stored.length}
            className="inline-flex items-center gap-2 rounded-full border border-[#17171c] bg-[#2654ff] px-5 py-3 text-sm font-medium text-white transition disabled:cursor-not-allowed disabled:opacity-40"
          >
            Open dashboard
            <ArrowUpRight size={16} />
          </button>
          <p className="text-sm text-[#17171c]/50">
            {stored.length} tracked {stored.length === 1 ? "wallet" : "wallets"}.
          </p>
        </div>
        {Boolean(parsed.valid.length) && !error ? (
          <p className="mt-3 text-sm text-[#17171c]/60">Ready to import: {parsed.valid.length} wallet(s).</p>
        ) : null}
        {error ? <p className="mt-3 text-sm text-[#2654ff]">{error}</p> : null}
      </div>
    </div>
  );
}
