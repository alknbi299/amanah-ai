# Amanah AI — Capital Allocation Intelligence™

The **Capital Allocation Intelligence Framework** represents the advanced, mathematical deployment layer of the Amanah AI Platform. It is designed to bridge the gap between abstract analytical signals (from the Investment Committee, Recovery Engine, and Decision Core) and concrete financial execution, providing robust, explainable decision support.

---

## 1. Core Architecture Blueprint

The Capital Allocation domain does not initiate automated trades. It functions as a specialized **decision-support simulator** that translates raw capital pools and fiduciary guidelines into a clear, structured deployment schedule.

```
                      ┌───────────────────────────────────────────┐
                      │          UPSTREAM TELEMETRY               │
                      │  - Committee Consensus & Scores (0-100)   │
                      │  - Recovery Auditing Status Indicators    │
                      │  - Current Portfolio Weights & Cash       │
                      └─────────────────────┬─────────────────────┘
                                            │
                                            ▼
                      ┌───────────────────────────────────────────┐
                      │    CAPITAL ALLOCATION SERVICES CORE       │
                      │  - Opportunity Service (Ranking)          │
                      │  - Position Sizing Service (Sizing Matrix)│
                      │  - Cash Optimizer (Liquidity Escrow)      │
                      └─────────────────────┬─────────────────────┘
                                            │
                                            ▼
                      ┌───────────────────────────────────────────┐
                      │        INTERACTIVE SIMULATOR WORKSPACE     │
                      │  - Reactive Sliders & Risk Adjusters      │
                      │  - Macro What-If Scenario Modeler         │
                      │  - Rebalancing Delta Matrix               │
                      └─────────────────────┬─────────────────────┘
                                            │
                                            ▼
                      ┌───────────────────────────────────────────┐
                      │           LEDGER BLUEPRINT OUTPUT         │
                      │  - Suggested Deployment Vector            │
                      │  - Emergency Cash Reserves                │
                      │  - DCA Periodical Schedules               │
                      └───────────────────────────────────────────┘
```

---

## 2. Dynamic Allocation & Cash Optimization Philosophy

Amanah AI maintains that capital preservation is paramount in high-inflation, high-volatility frontier markets (such as Nigeria and wider West Africa).

### Dynamic Cash Calibration:
The engine recalibrates liquidity buffers automatically depending on the user's **Risk Preference** and available capital:
* **Low Risk Preference**: Optimizes for aggressive Shariah deployment. Reduces the cash drag to **15%**, allocating **85%** to high-ranking blue chips.
* **Medium Risk Preference**: Establishes a balanced stance. Allocates **20%** to liquid reserves and **80%** to equities.
* **High Risk Preference**: Shifts into defensive cash hoarding. Holds **35%** in high-liquidity accounts and triggers strict warning overlays on volatile or highly leveraged assets.

### Mathematical Cash Breakdown:
$$Reserve_{total} = Capital_{available} \times Ratio_{reserve}$$
$$Escrow_{emergency} = Capital_{available} \times Ratio_{emergency}$$
$$Cash_{liquid} = Reserve_{total} - Escrow_{emergency}$$

Where:
* $Ratio_{reserve}$ is $0.15$ (Low), $0.20$ (Medium), or $0.35$ (High).
* $Ratio_{emergency}$ is $0.03$ (Low), $0.05$ (Medium), or $0.10$ (High).

---

## 3. Algorithmic Opportunity Ranking & Sizing

Every stock is evaluated dynamically by our unified rating framework, combining data from separate specialized rooms:

### Composite Opportunity Score ($OS$):
$$OS = (Score_{committee} \times 0.4) + (Score_{fundamental} \times 0.4) + (Score_{recovery} \times 0.2)$$

### Position Sizing Matrix:
* **Score $\ge 85$ (`Initiate Position` / `Increase Position`)**: Establish or aggressively reinforce positions in high-conviction Blue Chips (e.g., `DANGCEM` or `MTNN`) with verified Shariah-compliant capital ratios.
* **Score $\ge 75$ (`Increase Position`)**: Gradually purchase shares using cash reserves.
* **Score $\ge 65$ (`Maintain Position`)**: Hold current weightings to collect dividend payouts without committing additional cash.
* **Score $\ge 45$ (`Reduce Position`)**: Harvest capital gradually due to creeping sector risks or debt expansion.
* **Score $< 45$ (`Avoid New Allocation`)**: Block new cash deployments; earmark for thorough compliance auditing.

---

## 4. Strategic Portfolio Rebalancing

To prevent sector drift, the Rebalancing Engine compares actual portfolio weights with target distributions, outputting clear delta trade proposals.

* **No Auto-Execution**: To uphold the highest fiduciary standards, rebalancing trade schedules are presented as recommendations only, preserving user control.
* **Diversification & Risk Trajectory**: Rebalancing recalculates potential improvements in the Portfolio Health Score and Diversification Index, illustrating how spreading assets reduces single-point-of-failure vulnerabilities.

---

## 5. What-If Workspace & DCA Accumulators

The interactive sandbox simulates portfolio health under stress, empowering investors to plan ahead:

### Supported Stress Triggers:
1. **Capital Injections**: Simulates depositing new funds and recommends how to allocate them to optimize dividend yields.
2. **Severe Market Pullbacks (-20%)**: Stress-tests asset values during market crashes, proving how debt-free Shariah assets buffer portfolio value from steeper declines.
3. **Macro Recoveries (+15%)**: Simulates a bull market, displaying projected gains across infrastructure and telecom pillars.

### Dollar-Cost Averaging (DCA):
DCA schedules (Weekly, Bi-weekly, Monthly, Quarterly) are mapped out using historical average-cost mathematics to mitigate market entry timing risks.

---

## 6. Future Multi-Agent AI Integration (Sprint 12+)

In the upcoming Sprint 12, each analytical service (fundamental analysis, cash optimization, rebalancing) can be assigned to an independent LLM/Gemini agent. These agents will use the structured TypeScript interfaces defined in this sprint to collaborate, debate, and output fully auditable capital allocation reports without requiring visual UI changes.
