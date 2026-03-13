import type { ReactNode } from "react";

export function StatCard({
  eyebrow,
  value,
  detail,
  accent
}: {
  eyebrow: string;
  value: string;
  detail: string;
  accent: ReactNode;
}) {
  return (
    <div className="group rounded-[1.75rem] border border-black/10 bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.06)] transition hover:translate-y-[-2px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#ff0420]">{eyebrow}</p>
          <p className="mt-3 text-3xl font-semibold text-black">{value}</p>
          <p className="mt-2 text-sm text-black/50">{detail}</p>
        </div>
        <div className="rounded-2xl bg-black p-3 text-white">{accent}</div>
      </div>
    </div>
  );
}
