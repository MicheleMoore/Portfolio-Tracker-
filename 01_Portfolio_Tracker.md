# Bitcoin Portfolio Tracker & Analytics

## Goal

Build a web app where a user pastes one or more Bitcoin addresses and instantly sees a full portfolio dashboard: balances, PnL, transaction history, Ordinals/BRC-20 holdings, and charts. No smart contracts — everything is read-only from public APIs.

---

## Tech Stack

- **Frontend**: React + Next.js (App Router)
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Data sources**: mempool.space API, ord indexer API, BRC-20 indexer API, CoinGecko API (BTC price)
- **State**: React Context or Zustand
- **No backend required** — all API calls from client (or Next.js API routes as proxy)

---

## Pages & Routes

```
/                → Landing: input field to paste BTC address(es)
/dashboard       → Main dashboard (after addresses added)
/dashboard/tx    → Full transaction history
/dashboard/nfts  → Ordinals gallery
/dashboard/tokens → BRC-20 token holdings
```

---

## Feature Spec

### 1. Address Input (Landing Page)

- Text input accepting one or more Bitcoin addresses (separated by newline or comma)
- Support formats: Legacy (1...), SegWit (3...), Bech32 (bc1q...), Taproot (bc1p...)
- Validate address format before proceeding
- "Add address" button to add more
- Store addresses in localStorage
- "View Dashboard" button → navigate to /dashboard

### 2. Dashboard — Overview

Top section — summary cards:
| Card | Data | Source |
|------|------|--------|
| Total Balance | Sum of all addresses in BTC | mempool.space `/api/address/{addr}` |
| USD Value | Balance × current BTC price | CoinGecko `/api/v3/simple/price?ids=bitcoin&vs_currencies=usd` |
| 24h Change | Price change % × balance | CoinGecko |
| Total Transactions | Count of all txs | mempool.space |
| Ordinals Count | Number of inscriptions owned | ord indexer |
| BRC-20 Tokens | Count of distinct tokens held | BRC-20 indexer |

Middle section — charts:
- **Balance over time** (line chart): reconstruct from transaction history. X = date, Y = cumulative balance in BTC.
- **BTC price overlay** (optional): second Y-axis with USD price.

Bottom section — recent activity:
- Last 10 transactions (date, type in/out, amount, txid link to mempool.space)

### 3. Transaction History Page

- Full paginated table of all transactions across all addresses
- Columns: Date, Direction (IN/OUT), Amount (BTC), Fee, Counterparty address (truncated), Confirmations, TXID (link)
- Filters: by address, by direction, by date range
- Sort by date (default newest first)
- Export to CSV button

**API**: `GET https://mempool.space/api/address/{addr}/txs`

### 4. Ordinals Gallery Page

- Grid of Ordinals inscriptions owned by the addresses
- Each card: thumbnail (if image), inscription number, content type, sat number
- Click → detail view: full image, inscription ID, sat rarity (common/uncommon/rare/epic/legendary), timestamp
- Sort: by inscription number, by rarity

**API**: ord indexer — `/api/v1/address/{addr}/inscriptions`

### 5. BRC-20 Tokens Page

- Table of all BRC-20 tokens held
- Columns: Ticker, Balance (available), Balance (transferable), Total, USD value (if price available)
- Click ticker → show transfer history for that token
- Pie chart: token distribution by value

**API**: BRC-20 indexer — `/api/v1/brc20/address/{addr}/balances`

### 6. Settings / Address Management

- List of tracked addresses with labels
- Add / remove addresses
- Edit label for each address
- All persisted in localStorage

---

## API Reference

### mempool.space (no auth needed)

```
Base: https://mempool.space/api

GET /address/{address}
→ { address, chain_stats: { funded_txo_sum, spent_txo_sum, tx_count }, mempool_stats: {...} }

GET /address/{address}/txs
→ [{ txid, status: { confirmed, block_height, block_time }, vin: [...], vout: [...] }]

GET /v1/fees/recommended
→ { fastestFee, halfHourFee, hourFee, economyFee, minimumFee }
```

### CoinGecko (no auth needed)

```
GET https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true
→ { bitcoin: { usd: 100000, usd_24h_change: 2.5 } }

GET https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=30
→ { prices: [[timestamp, price], ...] }
```

### Ord Indexer (example: Hiro API)

```
Base: https://api.hiro.so/ordinals/v1

GET /inscriptions?address={address}&limit=50&offset=0
→ { results: [{ id, number, content_type, sat_ordinal, sat_rarity, timestamp, ... }] }
```

### BRC-20 Indexer (example: Hiro API)

```
Base: https://api.hiro.so/ordinals/v1

GET /brc-20/balances/{address}
→ { results: [{ ticker, available_balance, transferable_balance, overall_balance }] }
```

---

## Data Flow

```
User enters address(es)
        ↓
localStorage saves addresses
        ↓
Dashboard loads → parallel API calls:
  ├── mempool.space/api/address/{addr}         → balance
  ├── mempool.space/api/address/{addr}/txs      → transactions
  ├── CoinGecko price API                       → USD conversion
  ├── Hiro ordinals API                         → inscriptions
  └── Hiro BRC-20 API                           → token balances
        ↓
Aggregate data across all addresses
        ↓
Render dashboard components
```

---

## UI Components

```
<AddressInput />        — multi-address input with validation
<SummaryCards />         — 6 stat cards in a grid
<BalanceChart />         — Recharts line chart (balance over time)
<RecentTransactions />   — table, last 10 txs
<TransactionHistory />   — full paginated table with filters
<OrdinalsGallery />      — grid of NFT cards
<OrdinalDetail />        — modal/page with full inscription info
<TokensTable />          — BRC-20 balances table
<TokenPieChart />        — Recharts pie chart
<AddressManager />       — list of addresses with CRUD
```

---

## MVP Scope (build this first)

1. Address input + validation
2. Balance display (BTC + USD)
3. Transaction history table
4. Balance-over-time chart
5. Basic Ordinals list

## Post-MVP

- BRC-20 token holdings
- Rarity analysis for Ordinals
- CSV export
- Multi-address aggregation with per-address breakdown
- Push alerts for incoming transactions

---

## File Structure

```
src/
├── app/
│   ├── page.tsx                 # Landing
│   ├── dashboard/
│   │   ├── page.tsx             # Overview
│   │   ├── tx/page.tsx          # Transaction history
│   │   ├── nfts/page.tsx        # Ordinals
│   │   └── tokens/page.tsx      # BRC-20
├── components/
│   ├── AddressInput.tsx
│   ├── SummaryCards.tsx
│   ├── BalanceChart.tsx
│   ├── TransactionTable.tsx
│   ├── OrdinalsGallery.tsx
│   ├── TokensTable.tsx
│   └── AddressManager.tsx
├── lib/
│   ├── mempool.ts               # mempool.space API wrapper
│   ├── coingecko.ts             # price API wrapper
│   ├── ordinals.ts              # Hiro ordinals API wrapper
│   ├── brc20.ts                 # Hiro BRC-20 API wrapper
│   ├── address.ts               # validation utils
│   └── format.ts                # number/date formatters
├── hooks/
│   ├── usePortfolio.ts          # aggregates all data
│   ├── useTransactions.ts
│   └── usePrice.ts
└── store/
    └── addresses.ts             # localStorage persistence
```

---

## Important Notes for Codex

- All data is **read-only** — no transactions are signed or broadcast
- No backend/database needed — use Next.js API routes only if CORS is an issue
- Handle API rate limits gracefully (especially CoinGecko free tier: 10-30 req/min)
- Show loading skeletons while data fetches
- Handle errors: invalid address, API down, no transactions found
- Mobile-responsive layout
- Dark theme preferred (crypto audience)
