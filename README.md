# Trove Investment Portfolio Dashboard

A responsive investment portfolio dashboard built for the Trove Finance Frontend Engineer Assessment.

---

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm 9 or higher

### Installation and running locally

```bash
# 1. Unzip or clone the project, then navigate into it
cd trove-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open http://localhost:5173 in your browser.

### Login credentials
Any valid email and password (6+ characters) will work — authentication is simulated.

```
Email:    any@example.com
Password: any123
```

### Build for production
```bash
npm run build
npm run preview
```

---

## Stack

- React + Vite + TypeScript
- Tailwind CSS v4
- Recharts
- React Router v6

---

## Architecture

### Service layer
portfolioService.ts imports the JSON once and exposes individual async functions with simulated delays. Components consume data through a small service layer, which keeps calculations and data transformation in one place. This also makes it straightforward to replace the local JSON with real API calls later.

### Why not RTK Query
Since the data comes from a local JSON file, introducing RTK Query or Redux would add unnecessary complexity. A small useAsync hook provides loading, error and refetch behaviour while keeping the project lightweight.

---

## Data quirk decisions

**NVDA — currentPrice: 0**
A price of exactly zero is not a valid market price. NVDA is excluded from all value calculations and shows a "Price N/A" badge. It still appears in the holdings list so the user sees they hold the position.

**DIS — shares: 0**
Zero shares means the position is fully closed. DIS is excluded from the holdings list, sector allocation, and all value calculations entirely.

**PENDING transaction**
The transaction has not settled so the dollar amount is suppressed. The row shows asset name, date, and share count but displays "Pending" in amber where the amount would normally appear.

**FAILED transaction**
Displayed at reduced opacity with a red badge. No dollar amount is shown since no money moved. Kept in the list for audit trail purposes.

**Negative returns (TSLA, PFE)**
Displayed in the Trove loss color #BF221C with explicit minus sign on both the dollar amount and percentage.

---

## Additional implementation notes

### Net worth calculation
Net worth is calculated using active holdings with valid pricing data. Holdings without a usable market price (for example, NVDA) are excluded from portfolio value calculations so the overall return remains accurate and consistent with the individual holding metrics.

### Net worth chart
The provided dataset does not include historical portfolio values, so the net worth sparkline is illustrative rather than historical. It interpolates between the calculated cost basis and current value and can be replaced with real historical data without changing the component.

---

## Design system

Styling is based on a small Tailwind v4 design token layer defined in src/index.css. Components use semantic utility classes such as `bg-card`, `text-loss`, and `border-line` instead of hardcoded values, making the UI easier to maintain and theme.

---

## What I would improve with more time

1. Integrate with a live market data API
2. Add historical net worth data
3. Add unit tests with Vitest
4. Virtualize large holdings lists
5. Improve accessibility
