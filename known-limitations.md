# Amanah AI — v1.0.0 Known Limitations

Transparency and trust are core values of Amanah AI. Below, we clearly document the current engineering limitations of Version 1.0.0, planned workarounds, and items intentionally deferred to Version 1.1.0.

---

## ⚠️ Current Engineering Limitations

### 1. API Grounding & Latency (Gemini API)
- **Behavior**: Real-time regulatory data scraping for Lotus Capital / NGX filings can experience high latencies (3-5 seconds per prompt) when retrieving highly complex historical board documents.
- **Workaround**: We implement strict client-side memoization (`performance.service.ts`) and cache pre-parsed compliance facts to avoid redundant model calls.

### 2. Multi-Modal OCR Scanning (Portfolio Import)
- **Behavior**: Processing hand-written or heavily degraded physical brokerage sheets can fail to detect decimal points or column alignments accurately.
- **Workaround**: The Portfolio Import platform includes a robust **Validation & Preview** intermediate step, allowing the user to inspect, edit, and approve scanned rows before committing them to the ledger.

### 3. Real-Time Socket Connection Persistence
- **Behavior**: In environments with erratic cellular networks, WebSockets targeting live NGX stock tickers may experience intermittent dropouts.
- **Workaround**: The Live Data Platform automatically falls back to progressive poll-based syncing and queues local state mutations for reliable replay.

---

## 🚫 Features Out of Scope for v1.0.0
As part of our commitment to maintaining a robust, stable compliance-focused environment:
- **Brokerage API Integrations**: We do not interface directly with third-party Nigerian brokers (e.g., Chapel Hill Denham, Stanbic) for automated trade execution.
- **Trading Execution**: Amanah AI remains an **evidence-first investment intelligence platform**. No actual transactions are routed to the market exchange.
- **Subscription / Billing Engine**: Native payment collection gates are deferred to ensure the core compliance calculations are completely hardened before introducing commerce.

---

## 🗺️ Version 1.1.0 Roadmap (Deferred Items)

The following features have been intentionally deferred to the v1.1.0 cycle:
1. **Deeper Relational Database Migrations**: Relational schema expansions via Drizzle + Cloud SQL for high-volume enterprise teams.
2. **Interactive Audio Live Stream (Live API)**: Native voice-activated investment committee debates using Gemini Live multi-modal capabilities.
3. **Advanced PDF Auditing**: Native support for uploading massive annual financial reports (100MB+) with automated vector-indexed search grounding.
4. **SEC Nigeria Automated Regulatory Reporting**: Direct export templates compliant with local SEC statutory requirements.
