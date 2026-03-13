"use client";

import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatUsd } from "@/lib/format";
import type { BalancePoint } from "@/lib/types";

export function BalanceChart({ data }: { data: BalancePoint[] }) {
  return (
    <div className="rounded-[2rem] border border-black/10 bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#ff0420]">Flow reconstruction</p>
          <h3 className="mt-2 text-2xl font-semibold text-black">Bitcoin testnet balance curve</h3>
        </div>
        <div className="rounded-full bg-black px-4 py-2 text-xs uppercase tracking-[0.28em] text-white">Mempool-derived</div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="rgba(0,0,0,0.08)" vertical={false} />
            <XAxis dataKey="date" stroke="#777" tickLine={false} axisLine={false} />
            <YAxis yAxisId="balance" stroke="#ff0420" tickLine={false} axisLine={false} />
            <YAxis yAxisId="price" orientation="right" stroke="#000" tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ backgroundColor: "#fff", border: "1px solid rgba(0,0,0,0.1)", borderRadius: "20px", color: "#000" }}
              formatter={(value: number, name: string) => (name === "BTC price" ? [formatUsd(value), name] : [`${value.toFixed(4)} BTC`, name])}
            />
            <Legend />
            <Line yAxisId="balance" type="monotone" dataKey="ethBalance" name="Wallet balance" stroke="#ff0420" strokeWidth={3} dot={false} />
            <Line yAxisId="price" type="monotone" dataKey="ethPriceUsd" name="BTC price" stroke="#000" strokeWidth={2} dot={false} strokeDasharray="6 6" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
