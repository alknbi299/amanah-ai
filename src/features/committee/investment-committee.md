# Amanah AI — Investment Committee Framework™

The **Investment Committee Framework** is the formal, multi-perspective governance layer of the Amanah AI Platform. It is designed to emulate the multi-persona deliberation of an elite institutional sovereign wealth fund.

Rather than relying on a single monolithic model or black-box reasoning, the framework decomposes asset evaluation into **10 independent specialist analysts**. Each specialist reviews the target asset from a unique fiduciary or quantitative perspective, outputting structured signals that are synthesized mathematically into a unified consensus judgment.

---

## 1. Architectural Blueprint & Lifecycle

The Investment Committee consumes structured telemetry from preceding core engines—it never interacts with raw data. This pipeline guarantees that all inputs are pre-filtered for risk, compliance, and structural trends.

```
                  ┌─────────────────────────────────────────────────────────┐
                  │                      CORE ENGINES                       │
                  │  (Signals, Recovery, Explainability, Knowledge Engine)   │
                  └────────────────────────────┬────────────────────────────┘
                                               │
                                       [Ingested Telemetry]
                                               │
                                               ▼
                  ┌─────────────────────────────────────────────────────────┐
                  │                 10 SPECIALIST ANALYSTS                  │
                  │  (PM, Fundamental, Technical, Valuation, Recovery,      │
                  │   Risk, News, Shariah, Macro Economist, Behav Coach)    │
                  └────────────────────────────┬────────────────────────────┘
                                               │
                                     [Structured Verdicts]
                                               │
                                               ▼
                  ┌─────────────────────────────────────────────────────────┐
                  │                    CONSENSUS ENGINE                     │
                  │     (Weighted Scoring, Multi-Perspective Synthesis)     │
                  └────────────────────────────┬────────────────────────────┘
                                               │
                                               ▼
                  ┌─────────────────────────────────────────────────────────┐
                  │                   COMMITTEE JUDGMENT                    │
                  │   - Final Recommendation (e.g. Buy Gradually)           │
                  │   - Consensus Score (0 - 100%)                          │
                  │   - Agreement Percentage & Confidence Tier              │
                  │   - Majority/Minority Qualitative Syntheses            │
                  └─────────────────────────────────────────────────────────┘
```

### The 5-Stage Lifecycle:
1. **Ingestion**: The committee loads an active asset ticket (e.g., `DANGCEM`).
2. **Decomposition**: The 10 analyst service modules compile individual evaluations, supporting evidence, counterarguments, and risk factors.
3. **Consensus Aggregation**: The consensus services aggregate the numeric vectors using confidence-weighted scaling.
4. **Qualitative Synthesis**: The majority/minority services extract consensus arguments and dissenting voices.
5. **Ledger Commit**: The historical service registers a new cryptographic change log if the consolidated rating diverges from the previous state.

---

## 2. The 10 Specialist Analyst Modules

Every analyst is responsible for a precise operational domain:

| # | Analyst Module | Core Responsibility | Key Inputs |
|---|---|---|---|
| **1** | **Portfolio Manager** | Capital Allocation & Target Exposure Routing | Single-asset caps, cash positions, sector weight limits. |
| **2** | **Fundamental Analyst** | Balance Sheet, Earnings Quality & Cash Flow | Profitability, gross margins, leverage ratios. |
| **3** | **Technical Analyst** | Price Action, Momentum, Volume & Trends | EMA crossovers, accumulation indices, double-bottom supports. |
| **4** | **Valuation Analyst** | Intrinsic Worth, PE, PB & DCF Models | Discounted Cash Flows (DCF), comparative multiples. |
| **5** | **Recovery Analyst** | Friction Resolution & Balance-Sheet Audits | Legacy debt write-down completions, litigation resolutions. |
| **6** | **Risk Analyst** | Sovereign, Sectoral & Drawdown Buffers | Volatility parameters, Beta metrics, sector correlations. |
| **7** | **News Analyst** | Regulatory Posture & Sentiment Extraction | Public articles, PR volumes, board room compliance filings. |
| **8** | **Shariah Analyst** | Ethical and Shariah-Compliance Audits | Interest-bearing debt-to-cap ratios (33% ceiling), purification. |
| **9** | **Macro Economist** | Inflation, Commodity Sourcing & Sovereign Shifts | GDP shifts, central bank interest cycles, raw fuel pricing. |
| **10** | **Behavioural Coach** | Trading Psychology & Fiduciary Discipline | Preventing FOMO, conglomerate clustering, and status quo bias. |

---

## 3. Consensus Engine & Scoring Mathematics

The committee does not utilize simple majority voting, which can lead to "groupthink" and the suppression of critical tail-risk warnings. Instead, it employs a **Confidence-Weighted Vector Aggregation Algorithm**.

### Numeric Mapping of Recommendations ($S_a$):
Each recommendation is mapped to a base scoring value:
* `Strong Buy` = $100$
* `Buy` = $85$
* `Buy Gradually` = $70$
* `Hold` = $50$
* `Wait` / `Research More` / `Pass` = $35$
* `Reduce` = $20$
* `Sell` = $0$

### Confidence Weights ($W_a$):
The weight assigned to an analyst is derived from their confidence level:
* `Very High` = $0.95$
* `High` = $0.80$
* `Medium` = $0.60$
* `Low` = $0.40$

### Mathematics of the Consensus Score ($CS$):
$$CS = \frac{\sum (S_a \times W_a)}{\sum W_a}$$

The resulting score is mapped back to the final committee recommendation:
* $CS \ge 85$: `Strong Buy`
* $CS \ge 70$: `Buy`
* $CS \ge 60$: `Buy Gradually`
* $CS \ge 45$: `Hold`
* $CS \ge 30$: `Wait`
* $CS \ge 15$: `Reduce`
* $CS < 15$: `Sell`

### Agreement Level ($AL$):
The percentage of analysts whose individual recommendation falls within $\pm 1$ scale step of the finalized group recommendation. High agreement ($AL > 80\%$) indicates strong multi-disciplinary convergence.

---

## 4. Explainability & Trust Engineering

Every consolidated recommendation must be fully explainable. The committee solves this via three transparent layers:

1. **Explicit Dissent (Minority Voice)**: If the agreement percentage is below $100\%$, the minority opinion is highlighted as a primary visual element, detailing exactly *why* a subset of specialists disagrees (e.g. "Risk Analyst warns of FX tower lease volatility").
2. **Causal Evidence Mapping**: All supporting evidence and counterarguments are collected and presented in adjacent columns, preventing "confirmation bias."
3. **Causal Ledger (History)**: Any change in the committee's outlook is accompanied by a "What Changed" and "Why It Changed" statement that explicitly documents the triggers (e.g., successful audit of N42B debt write-down).

---

## 5. Future AI Committee Agent Ingestion

This framework establishes a fully structured, typed, and clean API interface. In future sprints (e.g., Sprint 11+), individual LLM/Gemini agents can be mounted to represent each analyst slot, consuming the same inputs and returning the exact typed contract structures (`AnalystEvaluation`), enabling seamless, multi-agent AI consensus without modifying a single line of the visual dashboard.
