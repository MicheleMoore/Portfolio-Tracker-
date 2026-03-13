const bitcoinTestnetPatterns = [
  /^[mn][1-9A-HJ-NP-Za-km-z]{25,34}$/,
  /^2[1-9A-HJ-NP-Za-km-z]{25,34}$/,
  /^tb1q[ac-hj-np-z02-9]{11,71}$/i,
  /^tb1p[ac-hj-np-z02-9]{11,71}$/i,
  /^opt1[ac-hj-np-z02-9]{11,90}$/i
];

export function isValidWalletAddress(value: string) {
  const address = value.trim();
  return bitcoinTestnetPatterns.some((pattern) => pattern.test(address));
}

export function parseAddresses(input: string) {
  return Array.from(
    new Set(
      input
        .split(/[\n,]+/)
        .map((item) => item.trim())
        .filter(Boolean)
    )
  );
}

export function normalizeAddressRecords(raw: string) {
  const addresses = parseAddresses(raw);
  const valid = addresses.filter(isValidWalletAddress);
  const invalid = addresses.filter((address) => !isValidWalletAddress(address));
  return { valid, invalid };
}
