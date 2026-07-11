# Amanah Signals Engine — Core Specifications & Architecture

This document defines the architecture, data structures, and computational pipelines of the **Amanah Signals Engine** (Phase 6). The Signals Engine acts as the decentralized sensory layer of the Amanah platform, capturing real-world price, volume, corporate actions, financial ratios, and ethical audits under uncertainty and standardizing them into structured, queryable, and auditable sensory inputs.

---

## 1. Architectural Philosophy

Future intelligence modules (such as the *Recovery Intelligence Engine* or the *AI Investment Committee Consensus board*) never analyze raw market telemetry, PDF filings, or high-frequency trade logs directly. Doing so duplicates analysis logic, creates race conditions, and prevents state audits.

Instead, they consume **Signals**. 
A **Signal** represents an isolated, observable fact or diagnostic evidence at a specific point in time. It does **not** predict the future or make unsolicited investment recommendations. It presents structured, historical, and auditable proof that can be combined and weighted dynamically.

```text
  ┌────────────────────────────────────────────────────────────┐
  │                   Telemetry Sources (Raw)                  │
  │  (Filing Records, Corporate Actions, Price Feeds, Audits)  │
  └─────────────────────────────┬──────────────────────────────┘
                                │ Ingest & Standardize
                                ▼
  ┌────────────────────────────────────────────────────────────┐
  │                       SIGNALS ENGINE                       │
  │     (Categorization, Weighting, Trend & History Tracking)  │
  └─────────────────────────────┬──────────────────────────────┘
                                │ Standardized JSON Sensory Array
                                ▼
  ┌────────────────────────────────────────────────────────────┐
  │                      DECISION ENGINE                       │
  │    (Consensus Models, Committee Rules, Portfolio Caps)     │
  └────────────────────────────────────────────────────────────┘
```

---

## 2. Bounded-Context Folder Structure

The domain is isolated within its own boundaries (`src/features/signals/`):

```text
src/features/signals/
├── components/
│   ├── SignalDetailView.tsx      // Drill-down audit trace & sandbox overrides
│   ├── SignalScoreCardPanel.tsx  // Main metrics panel (strength, index, balance)
│   ├── SignalsDashboardView.tsx  // Parametric live telemetry dashboard
│   └── SignalsHistoryView.tsx    // Chronological audit ledger
├── hooks/
│   └── useSignals.ts             // Store integration hook & relationship solvers
├── mock/
│   └── signals.mock.ts           // High-fidelity pre-calculated NGN sensory data
├── services/
│   ├── marketSignal.service.ts   // Market, macro & sector level sensory solvers
│   ├── portfolioSignal.service.ts// Client account & compliance sensory solvers
│   ├── signal.service.ts         // Core repository & parametric querying
│   ├── signalHistory.service.ts  // Chronological trace history log builder
│   ├── signalRelationship.service.ts // Core supports/reduces relationship engine
│   └── signalScore.service.ts    // Quantitative KPIs & scorecard calculations
├── store/
│   └── signal.store.ts           // Unified state management (Zustand)
├── types/
│   └── signals.types.ts          // Strongly-typed system contracts
└── utils/
    └── signals.utils.ts          // Math weight, strength & trend calculators
```

---

## 3. Signal Lifecycle & State Transitions

A signal transitions through deterministic lifecycle states to avoid stale sensory inputs:

```text
    ┌─────────────┐       ┌─────────────┐       ┌─────────────┐
    │  Emerging   ├──────►│  Positive/  ├──────►│  Weakening  │
    │  Telemetry  │       │  Negative   │       │   Signal    │
    └──────┬──────┘       └──────┬──────┘       └──────┬──────┘
           │                     │                     │
           │                     ▼                     │
           │              ┌─────────────┐              │
           └─────────────►│   Expired   │◄─────────────┘
                          │   Record    │
                          └─────────────┘
```

### Supported Status Categories:
- **`Positive`**: Evidence demonstrates robust, compliant, or strengthening traits.
- **`Negative`**: Evidence indicates risk spikes, compliance breaches, or operating deterioration.
- **`Neutral`**: Telemetry has stabilized; waiting for quarterly or regional catalysts.
- **`Emerging`**: Micro-catalysts are materializing but lack full confirmation.
- **`Weakening`**: Prior trend patterns are exhausting.
- **`Inactive` / `Expired`**: The temporal validity boundaries of the signal have been exceeded, moving it to the archive.

---

## 4. Multi-Dimensional Schema (TypeScript Contract)

Every signal complies with the `SignalObject` interface:

```typescript
export interface SignalObject {
  id: string;                      // Globally unique sensor ID
  stockId: string;                 // Asset ticker or "PORTFOLIO"
  signalName: string;              // Short descriptive identifier
  signalCategory: SignalCategory;  // Fundamental, Technical, Portfolio, etc.
  signalType: SignalType;          // Positive | Negative | Neutral
  status: SignalStatus;            // Life cycle indicator
  strength: SignalStrength;        // Very Strong | Strong | Moderate | Weak | Very Weak
  weight: number;                  // 0.0 to 1.0 engine weight
  confidence: 'Low' | 'Medium' | 'High' | 'Very High'; // Data source credibility
  summary: string;                 // Short executive explanation
  description: string;             // Detailed mathematical/analytical trace
  positiveImpact: string;          // Positive outcomes if sustained
  negativeImpact: string;          // Potential risk frictions
  evidence: string[];              // Absolute physical citation trail
  source: string;                  // Specific report or announcement
  sourceType: SignalSourceType;    // Corporate Filing, Price Action, Volume, etc.
  timestamp: number;               // Epoch timestamp of sensor trigger
  expiryDate: number;              // Absolute temporal validity boundary
  importance: SignalImportance;    // Critical | High | Medium | Low
  trend: SignalTrend;              // Improving | Stable | Declining
  historicalValues: SignalHistoryItem[]; // State evolution sequence (timeline tracking)
  tags: string[];                  // Sub-category keywords
  isActive: boolean;               // Active state filter flag
  futureReasoningFields: Record<string, any>; // Placeholders for Sprints 7 & 8
  lastUpdated: number;             // Last override or state modification epoch
  relationships: SignalRelationship[]; // Supports/opposes routing mappings
}
```

---

## 5. Mathematical Scoring & Weights

Calculations are modeled deterministically in `signals.utils.ts` and `signalScore.service.ts`:

1. **Signal Strength Score**:
   Mapped as: `Very Strong = 100`, `Strong = 75`, `Moderate = 50`, `Weak = 25`, `Very Weak = 10`.
2. **Confidence Index**:
   Mapped as: `Very High = 100`, `High = 75`, `Medium = 50`, `Low = 25`.
3. **Engine Weight Formula**:
   Calculated as `(StrengthScore / 100) * ImportanceMultiplier`, where:
   - `Critical` multiplier = `1.0`
   - `High` multiplier = `0.8`
   - `Medium` multiplier = `0.6`
   - `Low` multiplier = `0.4`
4. **Aggregate Trend Direction**:
   Evaluates count of `Improving` vs `Declining` signals in the active filter segment to determine overall trend vectors.

---

## 6. Dynamic Signal Relationships

Signals support explicit directed relationships to mimic professional qualitative analysis:

- **`supports` / `reinforces`**:
  An increase in the source signal strengthens the credibility or magnitude of the target.
  *Example*: `DANGCEM Deleveraging & Debt Reduction` supports `DANGCEM Valuation Discount`.
- **`reduces` / `opposes`**:
  An increase in the source signal degrades the confidence or allocation of the target.
  *Example*: `Extreme Single-Asset Concentration Alert` reduces `DANGCEM suggested buy weights`.

---

## 7. Downstream Cognitive Integration

The Signals Engine is designed to feed subsequent sprint architectures natively:

1. **Sprint 7: Recovery Intelligence Engine**:
   - Will query portfolio signals with category `Risk` and `Fundamental` to filter distressed or underperforming holdings.
   - Will inject custom rehabilitation multipliers based on active restructuring signals.
2. **Sprint 8: AI Investment Committee Consensus**:
   - Will parse the `SignalObject` array. Each mock committee persona (e.g., Shariah Scholar, Quantitative Analyst, Macro Economist) will cast consensus votes by weighting the specific signal categories they are permitted to govern.
   - Saves calculation effort by bypassing raw database lookups.
