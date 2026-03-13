import { Activity, Boxes, Coins, Layers3, RadioTower, Wallet } from "lucide-react";
import { formatBtc, formatUsd } from "@/lib/format";
import type { PortfolioSummary } from "@/lib/types";
import { StatCard } from "@/components/StatCard";

export function SummaryCards({ summary }: { summary: PortfolioSummary }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <StatCard eyebrow="Testnet balance" value={formatBtc(summary.totalBalanceEth)} detail="BTC held across tracked OP_NET testnet wallets" accent={<Wallet size={18} />} />
      <StatCard eyebrow="USD estimate" value={formatUsd(summary.totalBalanceUsd)} detail="Marked with BTC spot price for rough reference" accent={<Coins size={18} />} />
      <StatCard eyebrow="BTC 24h move" value={`${summary.ethChange24h.toFixed(2)}%`} detail={`BTC spot ${formatUsd(summary.ethPriceUsd)}`} accent={<Activity size={18} />} />
      <StatCard eyebrow="Token layer" value="Bitcoin-native" detail="No fake EVM token model on this pass" accent={<RadioTower size={18} />} />
      <StatCard eyebrow="Transactions" value={summary.totalTransactions.toString()} detail="Mempool testnet history across tracked wallets" accent={<Layers3 size={18} />} />
      <StatCard eyebrow="Assets / collectibles" value={`${summary.tokenCount} / ${summary.collectibleCount}`} detail="Reserved for OP_NET-specific asset views" accent={<Boxes size={18} />} />
    </div>
  );
}
