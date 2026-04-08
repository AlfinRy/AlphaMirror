# AlphaMirror — Smart Money Copy-Trade Skill
### OKX Build X Hackathon 2026 · Skills Arena

---

## 📊 Project Status

**Last Updated:** April 8, 2026
**Current Phase:** Phase 1 Complete → Ready for Phase 2
**Deadline:** April 15, 2026, 23:59 UTC
**Target Prize:** Best Uniswap Integration + Main Prize (1st/2nd)

---

## ✅ Phase 1: Foundation (COMPLETED)

| Task | Status | File |
|------|--------|------|
| Project setup (Vite + React + TS) | ✅ | package.json, tsconfig.json, vite.config.ts |
| TanStack Router v2 setup | ✅ | src/routes/ |
| TanStack Query setup | ✅ | src/lib/api.ts |
| Tailwind CSS v3 + design tokens | ✅ | tailwind.config.js, src/styles/globals.css |
| Dashboard UI (6 pages) | ✅ | src/routes/*.tsx |
| Reusable UI components | ✅ | src/components/ui/ |
| Layout components | ✅ | src/components/layout/ |
| Mock data & loading states | ✅ | src/lib/mockData.ts |
| Renaming to "AlphaMirror" | ✅ | All files updated |

**Project Structure:**
```
alpha-mirror-dashboard/
├── src/
│   ├── routes/              ✅ __root.tsx, overview, signals, wallets, execution, routes, settings
│   ├── components/
│   │   ├── layout/          ✅ Sidebar, Topbar, Ticker, Footer
│   │   ├── dashboard/       ✅ Metrics, ExecutionFlow, RecentSignals, RiskProfile, AgentLog
│   │   ├── signals/         ✅ SignalsTable
│   │   ├── wallets/         ✅ WalletList
│   │   ├── execution/       ✅ ExecutionLog
│   │   ├── routes/          ✅ RouteVisualization
│   │   ├── settings/        ✅ SettingsForm
│   │   └── ui/              ✅ Badge, Button, Toggle, Input, Skeleton
│   ├── lib/
│   │   ├── api.ts           ✅ TanStack Query hooks
│   │   ├── types.ts         ✅ TypeScript interfaces
│   │   ├── utils.ts         ✅ Helper functions
│   │   └── mockData.ts      ✅ Mock data (to be replaced)
│   └── styles/
│       └── globals.css      ✅ Tailwind + design tokens
```

---

## 🚧 Phase 2: OnchainOS Skills Integration (NEXT)

**Priority:** 🔴 CRITICAL - Core functionality
**Estimated Time:** 2-3 days

### Skills to Integrate

| Skill | Purpose | Status | File |
|-------|---------|--------|------|
| `okx-dex-signal` | Fetch top trader wallets by PnL | ⏳ TODO | src/lib/onchainos.ts |
| `okx-dex-token` | Token analytics, holder cluster | ⏳ TODO | src/lib/onchainos.ts |
| `okx-security` | Pre-execution risk check | ⏳ TODO | src/lib/onchainos.ts |
| `okx-onchain-gateway` | Execute transaction, gas estimate | ⏳ TODO | src/lib/onchainos.ts |

### Step-by-Step Implementation

**Step 1: Setup OnchainOS Credentials**
```bash
# Get API keys from OKX OnchainOS dashboard
# Add to .env file:
ONCHAINOS_API_KEY=your_key_here
ONCHAINOS_API_SECRET=your_secret_here
```

**Step 2: Create OnchainOS client wrapper**
- [ ] Create `src/lib/onchainos.ts`
- [ ] Implement base client with authentication
- [ ] Add error handling and retry logic

**Step 3: Implement each skill**
```typescript
// src/lib/onchainos.ts - template structure

export async function fetchTopWallets(params: {
  chain: string      // 'xlayer', 'ethereum', 'base'
  limit: number      // 20
  timeRange: string  // '7d', '30d'
}): Promise<Wallet[]> {
  // Call okx-dex-signal skill
  // Returns: [{ rank, address, pnl, winRate, trades }]
}

export async function checkTokenRisk(contractAddress: string): Promise<{
  riskScore: number    // 0-100
  flags: string[]      // ['honeypot', 'high_tax', etc.]
  liquidity: number    // USD
}> {
  // Call okx-security skill
}

export async function executeSwap(params: {
  tokenIn: string
  tokenOut: string
  amount: string
  slippage: number
  route: RouteNode[]
}): Promise<{
  txHash: string
  gasUsed: string
  status: 'success' | 'failed'
}> {
  // Call okx-onchain-gateway skill
}
```

**Step 4: Replace mock data in api.ts**
- [ ] Update `useWallets()` to call `fetchTopWallets()`
- [ ] Add real-time signal detection
- [ ] Implement pre-trade risk checks

---

## 🔗 Phase 3: Uniswap AI Skills Integration

**Priority:** 🔴 CRITICAL - For "Best Uniswap Integration" prize
**Estimated Time:** 1-2 days

### Skills to Integrate

| Skill | Purpose | Status | File |
|-------|---------|--------|------|
| `uniswap_quote` | Get best price across pools | ⏳ TODO | src/lib/uniswap.ts |
| `uniswap_route` | Find optimal multi-hop route | ⏳ TODO | src/lib/uniswap.ts |
| `uniswap_swap` | Build and sign swap transaction | ⏳ TODO | src/lib/uniswap.ts |
| `uniswap_pool_analytics` | Check pool liquidity depth | ⏳ TODO | src/lib/uniswap.ts |

### Implementation Steps

```typescript
// src/lib/uniswap.ts - template structure

export async function getQuote(params: {
  tokenIn: string
  tokenOut: string
  amount: string
}): Promise<{
  amountOut: string
  priceImpact: number
}> {
  // Call uniswap_quote skill
}

export async function getRoute(params: {
  tokenIn: string
  tokenOut: string
  amount: string
}): Promise<{
  route: RouteNode[]
  expectedOutput: string
}> {
  // Call uniswap_route skill
  // Compare with OnchainOS DEX aggregator
  // Pick better fill
}

export async function executeSwap(params: {
  route: RouteNode[]
  slippage: number
  deadline: number
}): Promise<{
  txData: string
  estimatedGas: string
}> {
  // Call uniswap_swap skill
  // Build and sign transaction
}
```

---

## 🧪 Phase 4: Testing & Verification

**Priority:** 🟡 HIGH
**Estimated Time:** 1 day

### Test Checklist

| Test Case | Status | Notes |
|-----------|--------|-------|
| All 6 routes render correctly | ⏳ TODO | /overview, /signals, /wallets, /execution, /routes, /settings |
| Real-time data updates work | ⏳ TODO | TanStack Query refetchInterval |
| Follow/Unfollow wallet works | ⏳ TODO | Optimistic update |
| Settings persist to localStorage | ⏳ TODO | Refresh browser to verify |
| Risk check blocks dangerous tokens | ⏳ TODO | Test with high-risk token |
| Trade execution completes | ⏳ TODO | On X Layer testnet |
| Gas estimation is accurate | ⏳ TODO | Should be ~0 on X Layer |

### Success Criteria

- [ ] Skill installs and runs in < 5 minutes from scratch
- [ ] At least 10 real on-chain trades executed on X Layer
- [ ] All 4 Uniswap skill primitives used in execution trace
- [ ] Zero failed transactions due to rug pulls (security check working)
- [ ] Demo video uploaded before deadline

---

## 📹 Phase 5: Demo & Submission

**Priority:** 🟢 MEDIUM
**Deadline:** April 15, 23:59 UTC
**Estimated Time:** 1-2 days

### Deliverables

| Deliverable | Status | Description |
|-------------|--------|-------------|
| Demo video | ⏳ TODO | 1-3 min walkthrough, upload to YouTube/Loom |
| Google Form submission | ⏳ TODO | Before deadline, include GitHub repo |
| README.md | ⏳ TODO | Quickstart guide for judges |
| Screenshots | ⏳ TODO | Post to X + Moltbook for "Most Popular" prize |

---

## 📁 Quick Reference

### Key Files

| File | Purpose |
|------|---------|
| `PRD.MD` | Full product requirements |
| `CLAUDE.md` | 📍 THIS FILE - Project progress & next steps |
| `src/lib/api.ts` | TanStack Query hooks (replace mock with real) |
| `src/lib/onchainos.ts` | ⏳ TO CREATE - OnchainOS integration |
| `src/lib/uniswap.ts` | ⏳ TO CREATE - Uniswap integration |
| `src/routes/__root.tsx` | Root layout |
| `tailwind.config.js` | Design tokens configured |

### Design Tokens (for styling)

```css
Colors: --ink, --paper, --warm, --line, --line-strong, --accent, --green
Fonts: --serif (Instrument Serif), --mono (DM Mono), --sans (Geist)
```

### Commands

```bash
cd /c/Coding/AlphaMirror
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

---

## 🎯 Next Session - Start Here

**When you continue tomorrow, start with:**

1. **OnchainOS Integration** (most critical)
   ```bash
   # Create the integration file
   touch src/lib/onchainos.ts

   # Get API credentials from:
   # https://www.okx.com/web3/build-on-okx
   ```

2. **First function to implement:** `fetchTopWallets()`
   - Connect to okx-dex-signal
   - Return wallet leaderboard
   - Replace mock data in `src/lib/api.ts`

3. **Reference:** Check PRD.MD section 7 for OnchainOS skill details

---

## 📝 Development Notes

- **Current server:** `http://localhost:5173-5178` (ports may vary)
- **Browser cache:** Use Ctrl+Shift+R to hard refresh
- **TypeScript errors:** Check `src/vite-env.d.ts` for CSS imports
- **Tailwind:** Using v3.4, not v4 (v4 was unstable)

---

*Last updated: April 8, 2026*
*Progress: Phase 1 Complete (100%) | Phase 2 Pending (0%)*
