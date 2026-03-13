export type AddressRecord = {
  address: string;
  label: string;
};

export type OpAddressResponse = {
  hash: string;
  coin_balance: string;
  exchange_rate?: string;
  transaction_count?: number;
};

export type OpTransaction = {
  hash: string;
  timestamp: string;
  status: string;
  fee: {
    value: string;
  };
  method?: string;
  block_number: number;
  confirmations: number;
  tx_types?: string[];
  from: {
    hash: string;
  };
  to?: {
    hash: string;
  } | null;
  value: string;
};

export type OpTransactionResponse = {
  items: OpTransaction[];
  next_page_params?: Record<string, unknown> | null;
};

export type OpTokenBalance = {
  value: string;
  token: {
    address: string;
    symbol: string;
    name: string;
    decimals: string;
    type: string;
    icon_url?: string | null;
    exchange_rate?: string | null;
  };
  token_instance?: {
    image_url?: string | null;
    metadata?: {
      image?: string;
      image_url?: string;
      name?: string;
    } | null;
  } | null;
};

export type MarketCoin = {
  usd: number;
  usd_24h_change?: number;
};

export type PriceResponse = {
  ethereum?: MarketCoin;
  optimism?: MarketCoin;
};

export type PortfolioTransaction = {
  hash: string;
  address: string;
  timestamp: string;
  direction: "IN" | "OUT";
  valueWei: string;
  feeWei: string;
  counterparty: string;
  status: string;
  method: string;
  confirmations: number;
};

export type BalancePoint = {
  date: string;
  ethBalance: number;
  ethPriceUsd?: number;
};

export type Collectible = {
  id: string;
  contractAddress: string;
  collection: string;
  tokenType: string;
  imageUrl?: string | null;
  name: string;
  owner: string;
};

export type TokenHolding = {
  contractAddress: string;
  symbol: string;
  name: string;
  balance: number;
  usdValue: number;
  type: string;
  iconUrl?: string | null;
};

export type PortfolioSummary = {
  totalBalanceEth: number;
  totalBalanceUsd: number;
  ethPriceUsd: number;
  ethChange24h: number;
  opPriceUsd: number;
  totalTransactions: number;
  tokenCount: number;
  collectibleCount: number;
};

export type PortfolioData = {
  summary: PortfolioSummary;
  transactions: PortfolioTransaction[];
  balanceTimeline: BalancePoint[];
  collectibles: Collectible[];
  tokenHoldings: TokenHolding[];
  addressStats: Array<{
    address: string;
    label: string;
    balanceEth: number;
    txCount: number;
  }>;
  issues: string[];
};
