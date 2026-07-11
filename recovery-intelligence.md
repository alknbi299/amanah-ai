# Amanah AI — Recovery Intelligence™ Framework

Recovery Intelligence™ is an evidence-based, transparent analytical engine developed for the Amanah AI investment platform. It serves as a rigorous, risk-adjusted standard to evaluate whether available market telemetry supports the early stages of a cyclical business recovery.

In alignment with Islamic investment ethics and quantitative prudence, **Recovery Intelligence™ does not predict the future, nor does it attempt to forecast market bottoms.** Instead, it measures the quality and density of current evidence to provide a transparent, explainable trace of asset-level recovery indicators.

---

## 1. Architectural Philosophy

The Recovery Intelligence™ Engine is built upon a deterministic layered service model that acts as a secure consumer of structural inputs. It operates under two strict boundaries:
1. **Never Analyze Raw Data Directly**: Every metric flows exclusively from the **Signals Engine**, maintaining a strict single source of truth.
2. **Never Claim Certainty**: All outputs communicate probabilities and evidence quality rather than deterministic predictions. Phrasing such as *"The available evidence increasingly supports the possibility that a recovery is forming"* is hardcoded into the system's narrative generators.

```
       +-------------------------------------------------+
       |                  Signals Engine                 |
       |  (Fundamental, Technical, News, Portfolio, etc.)|
       +------------------------+------------------------+
                                |
                                v
       +-------------------------------------------------+
       |          Recovery Intelligence Engine           |
       +------------------------+------------------------+
                                |
             +------------------+------------------+
             |                                     |
             v                                     v
  +----------------------+              +----------------------+
  |   Scoring Services   |              |  Qualitative Audits  |
  |  - score.service     |              |  - supporting ev.    |
  |  - confidence.serv   |              |  - counter ev.       |
  |  - stage.service     |              |  - counterargument   |
  +----------------------+              +----------------------+
```

---

## 2. Core Data Model: The `RecoveryObject`

Every analyzed equity is modeled as a strongly-typed `RecoveryObject`, structured as follows:

```typescript
export interface RecoveryObject {
  stockId: string;                     // Asset symbol (e.g., "DANGCEM")
  recoveryScore: number;               // Normalized evidence score (0 - 100)
  recoveryProbability: number;         // Adjusted evidence probability (0 - 99%)
  confidence: RecoveryConfidence;      // High-integrity data coverage label
  recoveryStage: RecoveryStage;        // Segment location on recovery path
  recoveryStrength: RecoveryStrength;  // Qualitative strength categorization
  recoveryTrend: RecoveryTrend;        // Chronological vector of score movement
  positiveSignalsCount: number;        // Active supportive signals count
  negativeSignalsCount: number;        // Active friction signals count
  evidenceSummary: string;             // Mandated narrative summary
  supportingEvidence: string[];        // Specific cited supportive data points
  counterEvidence: string[];           // Specific cited frictions/risks
  missingInformation: string[];        // Active data coverage gaps
  riskSummary: string;                 // Comprehensive threat summary
  reviewDate: number;                  // Expiry schedule epoch
  signalSnapshot: Snapshot[];          // Copy of signals utilized in calculation
  historicalRecovery: HistoryItem[];   // Historic score ledger entries
  lastUpdated: number;                 // Last dynamic calculation timestamp
  futureAINotes?: string;              // Roadmap placeholders for Sprint 8
  categoryScores: CategoryScores;      // Explainable sub-segment weights
}
```

---

## 3. Recovery Stages System

The framework maps equities into seven structured stages based on mathematical thresholds and supportive signal ratios:

1. **Strong Downtrend**: Evidence weights are heavily negative; momentum signals confirm continuation of downward pressure.
2. **Weak Downtrend**: Negative weights are declining but supportive signals remain sparse.
3. **Possible Bottom Formation**: Equalizing weights; positive indicators begin accumulating but lack volume or margin verification.
4. **Early Recovery**: Positive weights exceed negative weights; fundamental improvements (e.g., debt deleveraging, raw procurement efficiency) begin appearing.
5. **Confirmed Recovery**: Strong supportive signals across multiple categories (fundamental, technical, and regulatory) are confirmed by volume.
6. **Strong Uptrend**: Multi-sourced positive telemetry confirms high-velocity expansion.
7. **Unknown**: Insufficient data coverage to formulate a reliable evidence score.

---

## 4. Signal Consumption & Explainability

Amanah AI avoids "black-box" scores. The **Recovery Score (0–100)** is calculated as a weighted ratio of active positive signals over total active signals, customized by signal importance and qualitative strength metrics.

The score is broken down into seven categories:
* **Fundamental**: Financial filings, debt deleveraging, margin expansion.
* **Technical**: Price-to-moving average crossovers, volume confirmations, RSI setups.
* **News**: Public announcements, corporate reorganizations, dividend declarations.
* **Portfolio**: Accumulation indices, holding distribution shifts.
* **Valuation**: Price-to-earnings, book-value alignments, Islamic capital structure ratios.
* **Macro**: Sub-national infrastructure spending, interest rate benchmarks, inflation curves.
* **Risk**: Sovereign policy adjustments, regulatory biometric requirements.

---

## 5. Confidence Model & Probability Calculation

To prevent false signals under poor data conditions, the engine evaluates **Confidence (Low, Medium, High, Very High)** as a measure of data coverage.

The **Recovery Probability** is a risk-adjusted discount of the Recovery Score:
$$\text{Probability} = \text{Recovery Score} \times \text{Confidence Multiplier}$$

Where:
* **Very High Confidence**: Multiplier = $1.05$ (Maximum value capped at 99%)
* **High Confidence**: Multiplier = $1.00$
* **Medium Confidence**: Multiplier = $0.95$
* **Low Confidence**: Multiplier = $0.85$

*By limiting the probability to 99%, the platform programmatically enforces the policy of never claiming certainty.*

---

## 6. Analytical Counterarguments

To comply with high-integrity fiduciary and Islamic financial standards, **every recovery analysis must argue against itself**.

Even when an asset possesses a high Recovery Score (e.g., 84), the system displays a prominent Counterargument block citing why the recovery could be invalidated. For example:
> *"Technical indicators have improved; however, volume confirmation remains weak. Upcoming quarterly earnings or sub-optimal sub-national haulage infrastructure could invalidate this recovery."*

---

## 7. Future AI Integration (Sprint 8: Investment Committee)

The Recovery Intelligence™ framework is fully prepared for **Sprint 8: Investment Committee Persona-Based AI Agents**. Under the future roadmap:
1. **Persona-Specific Ingestion**: The macro specialist, Shariah scholar, and quantitative researcher agents will parse the `RecoveryObject`'s supporting evidence, counterarguments, and missing information.
2. **Consensus Formulation**: AI agents will vote on strategic allocations using the explainable scores as primary inputs.
3. **Automated Alert Triggers**: The placeholders implemented in Sprint 7 will link directly to automated alerts, preparing recommendations for the committee's review.
