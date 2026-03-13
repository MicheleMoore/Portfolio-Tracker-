"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatUsd, safeNumber } from "@/lib/format";
import type { TokenHolding } from "@/lib/types";

const colors = ["#ff0420", "#111111", "#5f6368", "#d9d9de", "#ff8e96"];

export function TokensTable({ tokens }: { tokens: TokenHolding[] }) {
  return (
    <div className="grid gap-5 xl:grid-cols-[1.4fr_0.9fr]">
      <div className="rounded-[2rem] border border-black/10 bg-white p-5 shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
        <div className="mb-4">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#ff0420]">Token surface</p>
          <h3 className="mt-2 text-2xl font-semibold text-black">ERC-20 positions on OP</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-black/45">
              <tr>
                <th className="pb-3">Ticker</th>
                <th className="pb-3">Name</th>
                <th className="pb-3">Balance</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">USD value</th>
              </tr>
            </thead>
            <tbody>
              {tokens.map((token) => (
                <tr key={token.contractAddress} className="border-t border-black/10">
                  <td className="py-4 text-black">{token.symbol}</td>
                  <td className="py-4 text-black">{token.name}</td>
                  <td className="py-4 text-black">{token.balance.toFixed(4)}</td>
                  <td className="py-4 text-black/55">{token.type}</td>
                  <td className="py-4 text-[#ff0420]">{formatUsd(token.usdValue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="rounded-[2rem] border border-black/10 bg-black p-5 text-white shadow-[0_25px_90px_rgba(0,0,0,0.18)]">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#ff6b7c]">Weighting</p>
        <h3 className="mt-2 text-2xl font-semibold">Distribution</h3>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={tokens} dataKey="usdValue" nameKey="symbol" innerRadius={56} outerRadius={88}>
                {tokens.map((entry, index) => (
                  <Cell key={entry.contractAddress} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => formatUsd(safeNumber(value))} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
