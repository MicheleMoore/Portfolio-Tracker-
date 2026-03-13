import { NextResponse } from "next/server";

const MARKET_URL =
  "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true";

export async function GET() {
  const response = await fetch(MARKET_URL, {
    next: { revalidate: 300 },
    headers: {
      accept: "application/json"
    }
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Failed to fetch market data" }, { status: response.status });
  }

  return NextResponse.json(await response.json());
}
