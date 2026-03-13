import { NextResponse } from "next/server";

const PRICE_URL =
  "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true";
const CHART_URL =
  "https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=30";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const target = searchParams.get("chart") === "30d" ? CHART_URL : PRICE_URL;
  const response = await fetch(target, {
    next: { revalidate: 300 },
    headers: {
      accept: "application/json"
    }
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Failed to fetch BTC price" }, { status: response.status });
  }

  const payload = await response.json();
  return NextResponse.json(payload);
}
