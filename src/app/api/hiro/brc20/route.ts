import { NextResponse } from "next/server";

const HIRO_BASE = "https://api.hiro.so/ordinals/v1";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const address = searchParams.get("address");

  if (!address) {
    return NextResponse.json({ error: "Address is required" }, { status: 400 });
  }

  const response = await fetch(`${HIRO_BASE}/brc-20/balances/${encodeURIComponent(address)}`, {
    next: { revalidate: 120 }
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: "Failed to fetch BRC-20 balances" },
      { status: response.status }
    );
  }

  const payload = await response.json();
  return NextResponse.json(payload);
}
