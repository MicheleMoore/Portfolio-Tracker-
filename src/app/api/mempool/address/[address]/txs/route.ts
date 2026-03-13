import { NextResponse } from "next/server";

const MEMPOOL_BASE = "https://mempool.space/testnet/api";

export async function GET(_: Request, { params }: { params: Promise<{ address: string }> }) {
  const { address } = await params;
  const response = await fetch(`${MEMPOOL_BASE}/address/${address}/txs`, {
    next: { revalidate: 60 }
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: "Failed to fetch transaction history" },
      { status: response.status }
    );
  }

  const payload = await response.json();
  return NextResponse.json(payload);
}
