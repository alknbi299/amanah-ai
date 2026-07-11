# Amanah Intelligence Core — Systems Architecture Specification

This document details the architecture, data contracts, and design patterns of the **Amanah Intelligence Core** (Phase 4). The Core serves as the foundational decision-support layer for all future cognitive operations, including the Investment Committee consensus engines, Recovery Intelligence modules, and future AI assistants.

---

## 1. The Core Architectural Philosophy

To prevent hallucination, bias, and business logic leakage to external Large Language Models (LLMs), the Amanah Intelligence Core enforces strict **API Isolation**:
1. **Deterministic Logic Enforcement**: All financial, mathematical, and Shariah compliance calculations are computed *locally and deterministically* within the TypeScript execution sandbox.
2. **LLM Role Restriction**: When connected in Phase 5, external LLM endpoints (e.g., Gemini) will **never** calculate ratios, score assets, or choose actions. They will strictly act as natural language translators, parsing raw text inputs or compiling explanations based on the deterministic payload produced by the Core.
3. **Replaceable Modular Pipeline**: Every step of the 11-stage pipeline is structured around clean interfaces, enabling hot-swapping of databases, calculators, or external groundings without altering downstream UI displays.

---

## 2. The 11-Stage Intelligence Pipeline

The intelligence flow operates as a modular conveyor belt, processing raw market data into an actionable compliance and investment decision payload.

```text
  ┌─────────────────┐
  │ 1. Portfolio    │  Evaluate allocation weight & goal alignment
  └────────┬────────┘
           ▼
  ┌─────────────────┐
  │ 2. Market       │  Analyze market index trend & breadth statistics
  └────────┬────────┘
           ▼
  ┌─────────────────┐
  │ 3. Financials   │  Audit operating margins, leverage, & cash flows
  └────────┬────────┘
           ▼
  ┌─────────────────┐
  │ 4. Technical    │  Process price momentum & relative volume
  └────────┬────────┘
           ▼
  ┌─────────────────┐
  │ 5. News         │  Screen news headlines & aggregate sentiment
  └────────┬────────┘
           ▼
  ┌─────────────────┐
  │ 6. Corp Actions │  Evaluate dividend history & governance splits
  └────────┬────────┘
           ▼
  ┌─────────────────┐
  │ 7. Valuation    │  Measure P/E, P/B vs sector historic baselines
  └────────┬────────┘
           ▼
  ┌─────────────────┐
  │ 8. Shariah      │  Verify qualitative & quantitative AAOIFI thresholds
  └────────┬────────┘
           ▼
  ┌─────────────────┐
  │ 9. Reasoning    │  Consolidate 8 specialist agent outputs
  └────────┬────────┘
           ▼
  ┌─────────────────┐
  │ 10. Decision    │  Apply mathematical thresholds and assign action
  └────────┬────────┘
           ▼
  ┌─────────────────┐
  │ 11. Rec Compile │  Publish explainable Decision Object
  └─────────────────┘
```

---

## 3. Independent Specialist Agents Matrix

The reasoning engine orchestrates 8 independent, specialist agents. Each agent acts as a bounded-context evaluator focusing on a narrow financial or ethical dimension:

| Agent Identifier | Agent Name | Core Evaluation Vector | Critical AAOIFI / Financial Bounds Checked |
| :--- | :--- | :--- | :--- |
| **PortfolioAgent** | Portfolio Alignment Agent | User's current weight vs model caps | Max 15% single sector concentration limit |
| **FundamentalAgent** | Fundamental Analysis Agent | Quality of earnings & operational leverage | Gross/Operating margin growth consistency |
| **TechnicalAgent** | Technical Momentum Agent | Multi-timeframe trend structures & liquidity | Price percentile vs 52-week high & low |
| **NewsAgent** | Sentiment & Media Agent | Public reporting and regulatory releases | Filtering out unverified social-media rumor loops |
| **MacroAgent** | Macroeconomic & Policy Agent | Systemic interest rates, FX volatility, CBN policies | High risk-free hurdle rate (e.g., T-Bill yields) |
| **ShariahAgent** | Shariah Audit Agent | Ultimate qualitative & quantitative compliance | Debt/Equity (<33%), Cash/Receivables (<33%), Interest Inc (<5%) |
| **ValuationAgent** | Valuation & Intrinsic Agent | Price multiples vs historical sectors | Intrinsic value safety discount calculations |
| **RiskAgent** | Risk & Capital Agent | Leverage stability & default probability | Altman Z-Score equivalents, debt capitalization risks |

---

## 4. Standardized Data Structures & Interfaces

### 4.1. Agent Output Interface (`AgentOutput`)
Every specialist agent must output a standardized, self-describing diagnostic block to support audit trails and future explainability queries:

```typescript
export interface AgentOutput {
  agentId: string;
  agentName: string;
  score: number;               // Normalized 0 to 100 rating
  confidence: 'Low' | 'Medium' | 'High' | 'Very High';
  confidenceWeight: number;    // Probability weight (0.0 to 1.0)
  evidence: string[];          // Empirical metrics used during calculations
  positiveSignals: string[];   // Specific positive flags detected
  negativeSignals: string[];   // Specific risk indicators detected
  ignoredSignals: string[];    // Systemic noise deliberately filtered out
  missingInformation: string[]; // Critical missing variables that limited confidence
  reasoning: string;           // Verbose explanation text
  summary: string;             // One-sentence synopsis
  timestamp: number;           // Execution epoch time
  citations: string[];         // Citation pointers supporting criteria
}
```

### 4.2. Composite Scoring Engine (`IntelligenceScores`)
The scoring system normalizes disparate agent rankings into unified sub-indices:
- **Recovery Score (0-100)**: Evaluates structural survivability of distressed assets.
- **Catalyst Score (0-100)**: Flags impending event-driven triggers (dividend ex-dates, board shifts).
- **Overall Composite Score (0-100)**: If Shariah screening passes, calculates the weighted composite index:
  $$\text{Composite} = 0.25 \times \text{Fundamental} + 0.20 \times \text{Valuation} + 0.15 \times \text{Risk} + 0.15 \times \text{Portfolio} + 0.10 \times \text{Technical} + 0.10 \times \text{Macro} + 0.05 \times \text{News}$$
  *Note: If the asset fails the Shariah screening, the overall score is strictly capped at $0$ to enforce ethical mandate safety.*

---

## 5. Unified Decision Model & Actions

The decision engine assigns one of the following standard actions based on the composite scores:
- **`Buy`**: Strong valuation discount, fully compliant, solid catalysts ($Score \geq 80$).
- **`Buy Gradually`**: Consistent growth metrics, compliant, moderate entry levels ($70 \leq Score < 80$).
- **`Hold`**: Value consolidated, stable defensive holding ($55 \leq Score < 70$).
- **`Watch`**: watchlist target, pending critical quarterly earnings release ($45 \leq Score < 55$).
- **`Research More`**: High probability of unlisted variables, minor warning flags ($35 \leq Score < 45$).
- **`Reduce`**: Declining fundamentals or concentration risk detected ($Score < 35$).
- **`Avoid`**: Strict qualitative business prohibition or non-compliant Shariah leverage ratios.

---

## 6. Complete Explainability Protocol

To satisfy high-net-worth sovereign advisory audits, every outcome outputs deep trace explainability metadata:
- **Why?**: The rational justification behind the assigned target action.
- **Signals Used**: Active indicators compiled by the 8 agents.
- **Ignored Signals**: System noise (such as high-frequency intraday bid-ask fluctuations) deliberately bypassed to ensure strategic focus.
- **Missing Information**: Flags missing disclosures (like delayed audited interim statements).
- **Citations**: Direct references to regulatory standards (e.g., AAOIFI Shariah Standard 21, SEC guidelines).

---

## 7. Future Integration Specification: Phase 5 (Cognitive Layer)

When Gemini or external cognitive interfaces are introduced, the integration must follow this sequence:
1. **Request Phase**: The user prompts the bot (e.g., "Analyze Nestle").
2. **Execution Phase**: The system executes `AmanahIntelligenceCore.runPipeline(NESTLE, portfolio)`.
3. **Payload Grounding**: The resulting `IntelligenceDecisionObject` is injected into the prompt context as high-fidelity deterministic grounding.
4. **Natural Language Generation**: The LLM reads the payload and compiles a narrative, matching the numbers and ratios strictly. This ensures absolute alignment with Shariah limits and completely eliminates hallucinations.
