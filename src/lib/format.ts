export function formatEth(value: number) {
  return `${value.toFixed(value >= 1 ? 3 : 5)} ETH`;
}

export function formatBtc(value: number) {
  return `${value.toFixed(value >= 1 ? 4 : 6)} BTC`;
}

export function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value < 100 ? 2 : 0
  }).format(value);
}

export function formatDate(value?: string | number | null) {
  if (!value) {
    return "Pending";
  }

  const date = typeof value === "string" ? new Date(value) : new Date(value * 1000);

  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(date);
}

export function formatShortHash(value: string, head = 6, tail = 4) {
  if (value.length <= head + tail) {
    return value;
  }

  return `${value.slice(0, head)}...${value.slice(-tail)}`;
}

export function weiToEth(value: string | number) {
  const normalized = typeof value === "number" ? value.toString() : value;
  const digits = normalized.replace(/^0+/, "") || "0";
  const padded = digits.padStart(19, "0");
  const whole = padded.slice(0, -18) || "0";
  const fraction = padded.slice(-18).replace(/0+$/, "");
  return Number(fraction ? `${whole}.${fraction}` : whole);
}

export function satsToBtc(value: string | number) {
  const parsed = typeof value === "string" ? Number(value) : value;
  return parsed / 100_000_000;
}

export function safeNumber(value: string | number | undefined | null) {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}
