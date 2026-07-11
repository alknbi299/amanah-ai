# Amanah AI — Explainability Engine™ Documentation

The **Explainability Engine™** serves as the rigorous, standard transparency layer across all core intelligence components in the Amanah AI platform. In compliance with the high-integrity ethics of non-interest finance and quantitative prudence, no numerical recommendation or analytical signal can exist in isolation. Every conclusion must be fully structured, explainable, and trace-vetted.

---

## 1. Core Architectural Flow

The Explainability Engine operates as a pure, decoupled consumer service. It ingests telemetry snapshots from the **Signals Engine**, **Decision Engine**, and **Recovery Intelligence Core**, then maps them into a strongly typed explanation object tree.

```
       +--------------------------------------------+
       |               Signals Engine               |
       |  (Technical, Fundamental, Regulatory feeds)|
       +---------------------+----------------------+
                             |
                             v
       +--------------------------------------------+
       |        Explainability Engine Core          |
       +---------------------+----------------------+
                             |
         +-------------------+-------------------+
         |                                       |
         v                                       v
+------------------+                   +--------------------+
|  Evidence Index  |                   | Counterarguments   |
|  - Verifications |                   | - Challenge Models |
|  - Citations     |                   | - Risks & Frictions|
+------------------+                   +--------------------+
```

---

## 2. Explanation Object Model

Every analyzed entity (such as a holding, portfolio, or decision vector) corresponds to a strongly typed `ExplanationObject` modeled as follows:

```typescript
export interface ExplanationObject {
  id: string;                          // Unique explanation code identifier
  entityType: ExplanationType;         // Domain tier (e.g., "Recovery Explanation")
  entityId: string;                    // Associated entity identifier (e.g. "DANGCEM")
  title: string;                       // Audit heading statement
  summary: string;                     // Concise overview narrative
  detailedExplanation: string;         // Comprehensive analytical log
  supportingEvidence: string[];        // Positive supporting indicators
  counterEvidence: string[];           // Prominent counter-indicators/friction
  assumptions: string[];               // Primary external operational dependencies
  missingInformation: string[];        // Disclosed data coverage gaps
  risks: string[];                     // Invalidation and capital risks
  confidence: ExplanationConfidence;   // High-integrity data credibility level
  evidenceSources: EvidenceSource[];   // Verified citation index files
  signalReferences: string[];          // Associated raw signal codes
  lastUpdated: number;                 // Last dynamic calculation epoch timestamp
  reviewDate: number;                  // Expiry schedule epoch timestamp
  version: string;                     // Audit release version code
  history: ExplanationHistoryItem[];   // Chronological reason logs for vector changes
}
```

---

## 3. Triple Thesis Screen

Every stock holding is subjected to a continuous **Triple Thesis Screen** representing three divergent scenarios:

* **Bull Thesis**: The optimal convergence of strong margin defenses, capital deleveraging, and positive regulatory environments.
* **Bear Thesis**: Potential adverse impacts of forex adjustments, logistical overheads, or regional excise tax changes.
* **Neutral Thesis**: Stable continuation of historical averages, balanced risk premiums, and conservative growth limits.

This multi-dimensional strategy prevents confirmation bias and enforces standard prudence.

---

## 4. Counterargument Challenge Model

The system incorporates a hardcoded **"Fiduciary Challenge Mode."** 

Under this constraint, the engine must actively answer: *"What evidence argues against this conclusion?"* Even when a holding holds a high recovery score, a prominent Counterargument Panel displays the specific negative evidence and risks that could invalidate the thesis.

---

## 5. Reasoning Timeline & Drift Comparison

To guarantee transparency, the engine monitors chronological strategy drift:
1. **Historical Ledger**: Changes in recommendations or scores trigger automatic historical logs containing the exact reasons for state adjustments.
2. **What Changed Comparison**: Displays side-by-side yesterday vs. today strategy vectors, isolating specific technical/fundamental triggers responsible for the change.

---

## 6. Sprint 9 Preparation: Future Investment Committee Persona-Based AI

The Explainability Engine is architecturally prepared for **Sprint 9: Investment Committee AI Agent Personas**:
* **Input Feed Ingestion**: AI Specialist Agents (e.g., Shariah Scholar, Quantitative Analyst, Macro Risk Expert) will read the `ExplanationObject`'s supporting evidence, missing information, and counterargument blocks as high-integrity inputs.
* **Citation Verification**: The agents will cite specific `EvidenceSource` document tags (e.g., `NGX-F-2026-DANGCEM-CP-RETIRE`) when voting on asset re-allocations, achieving 100% auditable AI decision-making.
