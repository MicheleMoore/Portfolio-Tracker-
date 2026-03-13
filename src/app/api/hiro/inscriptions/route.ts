import { NextResponse } from "next/server";

const HIRO_BASE = "https://api.hiro.so/ordinals/v1";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const address = searchParams.get("address");

  if (!address) {
    return NextResponse.json({ error: "Address is required" }, { status: 400 });
  }

  const response = await fetch(
    `${HIRO_BASE}/inscriptions?address=${encodeURIComponent(address)}&limit=50&offset=0`,
    {
      next: { revalidate: 120 }
    }
  );

  if (!response.ok) {
    return NextResponse.json({ error: "Failed to fetch inscriptions" }, { status: response.status });
  }

  const payload = await response.json();
  return NextResponse.json(payload);
}
