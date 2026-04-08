# PRD — Smart Money Copy-Trade Skill
### OKX Build X Hackathon 2026 · Skills Arena

---

## 1. Overview

**Skill Name:** `AlphaMirror`
**Arena:** Skills Arena
**Target Prize:** Best Uniswap Integration + Main Prize (1st/2nd)
**Submission Deadline:** April 15, 2026, 23:59 UTC

### One-liner
A reusable AI agent skill that tracks on-chain wallet activity of top-performing traders ("smart money"), interprets signals via OnchainOS, and autonomously executes mirror trades on Uniswap — deployable by any developer with a single skill install command.

---

## 2. Problem Statement

Most retail DeFi participants lose money because they lack real-time intelligence on what sophisticated wallets are doing. Existing copy-trade tools are:
- Centralized and custody-dependent
- Limited to one chain or one DEX
- Not composable — can't be plugged into an AI agent workflow
- Reactive rather than autonomous

There is no reusable, open, composable **skill** that a developer can drop into their AI agent to get smart-money awareness + autonomous trade execution.

---

## 3. Goals

| Goal | Success Metric |
|------|----------------|
| Reusable as a skill | Installable via `plugin-store install AlphaMirror` |
| Deep Uniswap integration | Uses ≥3 Uniswap AI skill primitives in the execution path |
| Autonomous execution | Agent executes full trade cycle without human prompts |
| On-chain verifiable | All trades visible on X Layer explorer |
| Hackathon-winning UX | Demo dashboard showing live agent activity |

---

## 4. Scope

### In Scope
- Smart money wallet discovery via `okx-dex-signal` (KOL / top PnL leaderboard)
- On-chain position monitoring via `okx-dex-token` + `okx-wallet-portfolio`
- Trade signal generation: entry condition, position sizing, token pair
- Execution via Uniswap AI skills (quote → route → swap)
- Settlement broadcast via `okx-onchain-gateway`
- Risk guard: token risk scan before every trade via OnchainOS security skill
- X Layer deployment for zero-gas fee execution
- Demo dashboard (web UI)

### Out of Scope
- CEX integration
- Leverage / margin trading
- Multi-wallet management
- Stop-loss automation (v2)

---

## 5. User Stories

**As a developer building a DeFi agent:**
> "I want to add smart-money awareness to my agent in under 10 minutes, so my agent can autonomously follow top traders without me writing custom signal logic."

**As an end user of an agent that uses this skill:**
> "I want my agent to automatically mirror what profitable wallets are doing, but only after checking the token isn't a rug."

**As a hackathon judge:**
> "I want to see a skill that is genuinely composable, uses Uniswap deeply, and has real on-chain transactions to verify."

---

## 6. Architecture

```
┌─────────────────────────────────────────────────────┐
│                  AlphaMirror SKILL                   │
│                                                     │
│  1. DISCOVER          2. MONITOR         3. SIGNAL  │
│  okx-dex-signal  →  okx-dex-token   →  Condition   │
│  (top traders)      (token analytics)   evaluation  │
│                                                     │
│  4. RISK CHECK        5. EXECUTE        6. SETTLE   │
│  okx-security    →  Uniswap AI skill →  okx-onchain │
│  (pre-execution)    (quote+route+swap)  -gateway    │
└─────────────────────────────────────────────────────┘
         ↓                                    ↓
   X Layer (zero gas)              On-chain tx hash
```

### Skill Function Signatures

```typescript
// Entry point — called by any AI agent
skill.run({
  mode: "auto" | "signal_only" | "execute_only",
  budget_usdc: number,         // max allocation per trade
  risk_level: "conservative" | "moderate" | "aggressive",
  chains: string[],            // ["xlayer", "ethereum", "base"]
  min_trader_rank: number,     // filter: only follow wallets ranked ≤ N
})

// Output
{
  signals: TradeSignal[],
  executed: ExecutedTrade[],
  skipped: SkippedTrade[],     // with reason (rug risk, low liquidity, etc.)
  summary: string,             // natural language for agent to relay to user
}
```

---

## 7. OnchainOS Skills Used

| Skill | Purpose |
|-------|---------|
| `okx-dex-signal` | Fetch top trader wallets by PnL / win rate |
| `okx-dex-token` | Token analytics, holder cluster, top traders per token |
| `okx-dex-market` | Real-time price, chart data for signal timing |
| `okx-wallet-portfolio` | Check current position before mirroring |
| `okx-onchain-gateway` | Gas estimate, simulate, broadcast, track tx |
| `okx-security` | Pre-execution token risk + DApp phishing check |
| `okx-defi` | Check yield opportunities post-swap (optional v2) |

---

## 8. Uniswap AI Skills Integration (Best Uniswap Integration Prize)

The execution layer is built on top of [Uniswap AI skills](https://github.com/Uniswap/uniswap-ai):

1. **`uniswap_quote`** — get best price across all Uniswap pools before executing
2. **`uniswap_route`** — find optimal multi-hop route (e.g. USDC → WETH → TOKEN)
3. **`uniswap_swap`** — build and sign swap transaction
4. **`uniswap_pool_analytics`** — check pool liquidity depth before large trades

The skill uses Uniswap not just as a DEX, but as an intelligent routing layer — comparing its route against OnchainOS 500+ DEX aggregation and picking the better fill.

---

## 9. Trade Execution Flow

```
Step 1: Fetch leaderboard
  okx-dex-signal → top 20 wallets by 7d PnL on X Layer

Step 2: Detect new position
  For each wallet: compare current holdings vs snapshot T-5min
  If new token appeared with size > threshold → SIGNAL

Step 3: Token due diligence
  okx-dex-token → holder distribution, wash trade risk
  okx-security  → contract audit flag, honeypot check
  If risk score > threshold → SKIP (logged)

Step 4: Size position
  okx-wallet-portfolio → check available USDC balance
  Apply budget_usdc cap + risk_level multiplier

Step 5: Route via Uniswap
  uniswap_quote + uniswap_route → best execution path
  Compare with okx-dex-swap aggregator route
  Pick better fill (usually within 0.1%)

Step 6: Execute + Settle
  okx-onchain-gateway simulate → if passes → broadcast
  Zero gas fee on X Layer
  Return tx hash

Step 7: Report
  Generate natural language summary for agent
```

---

## 10. Risk Management

| Risk | Mitigation |
|------|------------|
| Rug pull / honeypot | `okx-security` pre-execution scan, mandatory |
| Slippage | Max 1% default, configurable per risk_level |
| Front-running | Private mempool on X Layer mitigates MEV |
| Budget overrun | Hard cap enforced at skill level, not agent level |
| Stale signal | Signal expires after 3 minutes — no delayed execution |
| Low liquidity | Uniswap pool liquidity check; skip if < $50k |

---

## 11. Deliverables

| Deliverable | Description | Status |
|-------------|-------------|--------|
| `skill.ts` | Core skill implementation | To build |
| `install.sh` | One-line install script | To build |
| `README.md` | Developer docs + quickstart | To build |
| `demo/` | Web dashboard showing live agent | To build |
| Demo video | 1–3 min walkthrough | To record |
| Google Form submission | Before April 15, 23:59 UTC | Pending |

---

## 12. Judging Criteria Alignment

| Criteria | Our Response |
|----------|--------------|
| **AI agent judges: code + onchain data** | Every execution creates verifiable X Layer txns; code is clean + documented |
| **Human judges: creativity** | First composable copy-trade skill for AI agents; novel Uniswap × OnchainOS pairing |
| **Human judges: practicality** | Solves a real problem (retail information asymmetry) with a single install |
| **Best Uniswap Integration** | 4 Uniswap AI skill primitives in the critical path, not decorative |
| **Most Popular** | Dashboard is shareable; post live execution screenshots to X + Moltbook |

---

## 13. Tech Stack

- **Language:** TypeScript
- **Runtime:** Node.js 20+
- **Skill platform:** OKX Plugin Store
- **Chains:** X Layer (primary), Ethereum, Base
- **AI framework compatible:** Claude Code, OpenClaw, Cursor (via MCP)
- **Frontend:** HTML/CSS/JS (demo dashboard)

---

## 14. Timeline

| Day | Task |
|-----|------|
| Apr 8 | PRD finalized, repo scaffold, OnchainOS API keys |
| Apr 9–10 | Signal discovery + risk check layer (steps 1–3) |
| Apr 11–12 | Uniswap execution layer (steps 4–6) |
| Apr 13 | End-to-end test on X Layer testnet |
| Apr 14 | Demo dashboard, README, demo video |
| Apr 15 | Submit via Google Form before 23:59 UTC |

---

## 15. Success Criteria

- [ ] Skill installs and runs in < 5 minutes from scratch
- [ ] At least 10 real on-chain trades executed on X Layer during hackathon period
- [ ] All 4 Uniswap skill primitives used in at least one execution trace
- [ ] Zero failed transactions due to rug pulls (security check working)
- [ ] Demo video uploaded before deadline

---

*Document version: 1.0 · Author: Builder · Date: April 8, 2026*