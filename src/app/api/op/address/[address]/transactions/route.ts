import { NextResponse } from "next/server";

const EXPLORER_BASE = "https://explorer.optimism.io/api/v2";

export async function GET(_: Request, { params }: { params: Promise<{ address: string }> }) {
  const { address } = await params;
  const response = await fetch(`${EXPLORER_BASE}/addresses/${address}/transactions`, {
    next: { revalidate: 60 }
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Failed to fetch OP transactions" }, { status: response.status });
  }

  return NextResponse.json(await response.json());
}
