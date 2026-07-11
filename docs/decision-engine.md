# Amanah Decision Engine — Systems Design & Specifications

This document defines the purpose, architecture, execution pipeline, and data contracts of the **Amanah Decision Engine** (Phase 5). The Decision Engine acts as the definitive execution framework that aggregates, scores, and transforms multi-dimensional financial and ethical vectors into standardized, auditable, and action-ready decision records.

---

## 1. Executive Purpose

The Amanah Decision Engine does not attempt to speculate on or forecast market asset prices. Instead, it processes complex inputs under uncertainty to compile high-conviction investment blueprints.

Its core mandates are:
1. **Absolute Auditability**: Every recommendation is backed by a structured trail of positive signals, negative risks, and explicit evidentiary citations.
2. **Defensive Diversification**: Integrated portfolio calculations automatically throttle asset weights to avoid concentration risk.
3. **Information Disclosure Control**: Clear alerts indicate precisely what parameters are omitted or assumed to protect advisors during high-net-worth audits.

---

## 2. Technical Architecture

The Decision Engine is implemented as an independent, bounded-context domain inside the application structure (`src/features/decision/`):

```text
src/features/decision/
├── components/
│   ├── CounterargumentCard.tsx    // Anti-thesis & Suggested Review Loop
│   ├── DecisionDetailView.tsx     // Deep evidence ledger, histories & placeholders
│   ├── DecisionExplainability.tsx // Signal audit, confidence and gaps
│   ├── InvestmentAmountCard.tsx   // Capital model & live multiplier calculator
│   ├── PortfolioImpactCard.tsx    // Diversification & Concentration shifts
│   └── TodaysDecisionsView.tsx    // Flagship dashboard grid layout
├── mock/
│   └── decision.mock.ts           // High-fidelity pre-computed NGN assets
├── services/
│   └── decision.service.ts        // Capital weights & state transition engines
├── store/
│   └── decision.store.ts          // Zustand State Management & overrides
└── types/
    └── decision.types.ts          // Strongly typed structural boundaries
```

---

## 3. The 8-Vector Decision Input Schema

The decision pipeline consumes pre-calculated diagnostics from the **Amanah Intelligence Core** specialist agents:

1. **Portfolio Compliance**: Evaluates current client positions against maximum single-asset limits (capped strictly at 15%-25%).
2. **Fundamentals Audit**: Measures quality of earnings growth consistency and cash flows.
3. **Technical Momentum**: Measures trend structures and market liquidity.
4. **Sentiment & Media**: Aggregates high-impact news sentiment (Bullish / Bearish / Neutral).
5. **Macro Policy**: Factors national interest rate levels and central bank volatility.
6. **Shariah Screening**: Enforces strict AAOIFI debt limits (<33% debt-to-assets) and cash investments (<33%).
7. **Valuation Index**: Calculates intrinsic price discounts.
8. **Capital Stability**: Analyzes insolvency risk margins.

---

## 4. Decision Lifecycle & State Transitions

Decisions cycle through structured policy stages:

```text
  ┌────────────────┐       ┌─────────────────┐       ┌────────────────┐
  │ 1. INGESTION   ├──────►│ 2. EVALUATION   ├──────►│ 3. DECISION    │
  │ Raw Market &   │       │ Multi-Agent     │       │ Assign Rec     │
  │ Shariah Data   │       │ Auditing Loops  │       │ & Weight caps  │
  └────────────────┘       └─────────────────┘       └───────┬────────┘
                                                             │
  ┌────────────────┐       ┌─────────────────┐       ┌───────▼────────┐
  │ 6. OVERWRITE   │◄──────┤ 5. EXECUTION    │◄──────┤ 4. AUDITING    │
  │ Board Overrule │       │ Client Capital  │       │ Historical log │
  │ State Logs     │       │ Deployment      │       │ of shifts      │
  └────────────────┘       └─────────────────┘       └────────────────┘
```

### Standard Action Categories:
- **`BUY`**: Substantial intrinsic valuation discount, fully compliant Shariah ratios, and high-conviction catalysts.
- **`BUY GRADUALLY`**: High fundamental growth, compliant ratios, moderate price entry bounds.
- **`HOLD`**: Asset value consolidated; defensive holding preserving capital.
- **`WAIT`**: watchlist target with pending quarterly updates or regulatory closures.
- **`REDUCE`**: Fundamentals contracting, or asset is approaching maximum portfolio concentration limits.
- **`SELL`**: Underlying business model deterioration or critical leverage limit alerts.
- **`RESEARCH MORE`**: Significant information gaps requiring direct primary-source inquiry.
- **`UNKNOWN`**: Insufficient disclosure for model execution.

---

## 5. Structured Counterargument & Explainability Model

The framework introduces an **Anti-Thesis Model** to counter confirmation bias:
- **Active Signals Used**: Lists all active indicators that drove the score.
- **Signals Ignored**: Logs high-frequency noise that was filtered out (preventing short-term trading behaviors).
- **Counterarguments**: Forced anti-thesis points indicating why this asset could fail, even during a strong buy phase.
- **Suggested Review Dates**: Time-bound triggers tied to corporate actions (AGMs, dividend ex-dates) instead of arbitrary calendars.

---

## 6. Phase 6 & Phase 7 Cognitive Roadmap

This Phase 5 design serves as the foundational data contract for subsequent modules:

1. **Phase 6: Recovery Intelligence Engine**:
   - Will inject specialized debt rehabilitation algorithms into distressed holding cards.
   - Will auto-compute recovery likelihoods based on restructuring milestones.

2. **Phase 7: AI Investment Committee**:
   - Will use the standardized `DecisionObject` to run consensus voting scripts across mock agent personas.
   - Will output a multi-signature JSON payload ready for advisor review.
