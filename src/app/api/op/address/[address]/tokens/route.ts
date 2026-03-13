import { NextResponse } from "next/server";

const EXPLORER_BASE = "https://explorer.optimism.io/api/v2";

export async function GET(_: Request, { params }: { params: Promise<{ address: string }> }) {
  const { address } = await params;
  const response = await fetch(`${EXPLORER_BASE}/addresses/${address}/token-balances`, {
    next: { revalidate: 120 }
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Failed to fetch OP token balances" }, { status: response.status });
  }

  const payload = await response.json();
  return NextResponse.json(payload.items ?? payload);
}
