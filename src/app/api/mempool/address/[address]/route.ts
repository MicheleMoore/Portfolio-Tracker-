import { NextResponse } from "next/server";

const MEMPOOL_BASE = "https://mempool.space/testnet/api";

export async function GET(_: Request, { params }: { params: Promise<{ address: string }> }) {
  const { address } = await params;
  const response = await fetch(`${MEMPOOL_BASE}/address/${address}`, {
    next: { revalidate: 60 }
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Failed to fetch address data" }, { status: response.status });
  }

  const payload = await response.json();
  return NextResponse.json(payload);
}
