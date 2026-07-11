# Amanah AI — Investment Knowledge & Memory Engine™ Technical Specification

The **Investment Knowledge & Memory Engine™** acts as the decentralized, high-fidelity chronological transparency ledger across the Amanah AI platform. Rather than forcing future AI engines to scan disparate databases, raw transaction feeds, or static lists, everything is translated into highly structured, causally connected **Knowledge Events** in a standard, auditable graph model.

---

## 1. Core Architectural Layout

The Knowledge Engine ingests event notifications from four distinct domain nodes, linking them chronologically and structurally.

```
       +--------------------------------------------+
       |   Sensory Ingestion (Signals Dashboard)     |
       +---------------------+----------------------+
                             |
                             v
       +--------------------------------------------+
       |       Investment Knowledge & Memory        |
       |                   Engine                   |
       +---------------------+----------------------+
                             |
         +-------------------+-------------------+
         |                                       |
         v                                       v
+------------------+                   +--------------------+
|  Causal Graph    |                   |   Lessons Engine   |
|  - Edges Index   |                   |   - Avoidances     |
|  - Neighbor maps |                   |   - Retrospectives |
+------------------+                   +--------------------+
```

---

## 2. Strong Ontological Event Schemas

The primary entity in the database is the `KnowledgeEvent`, designed as a generic container holding rich metadata, index tags, and citation source codes:

```typescript
export interface KnowledgeEvent {
  id: string;                          // Unique ledger event code
  eventType: KnowledgeEventType;       // Signal/Recovery/Decision/Thesis domain
  entityType: KnowledgeEntityType;     // Asset/Portfolio category
  entityId: string;                    // Associated ticker target (e.g. "DANGCEM")
  timestamp: number;                   // Ingestion epoch time
  title: string;                       // Auditable headline statement
  summary: string;                     // Detailed concise abstract
  details?: string;                    // Raw telemetry output log
  source: string;                      // NGX/Regulatory verification document tags
  importance: EventImportance;         // Critical / High / Medium / Low
  confidence: KnowledgeConfidence;     // Data safety classification
  relatedSignals?: string[];           // Associated telemetry links
  relatedRecovery?: string[];          // Connected recovery audit indices
  relatedDecision?: string[];          // Linked ranking shift indicators
  tags: string[];                      // Search index terms
  createdBy: string;                   // Ingestion source engine
  futureReferences?: string[];         // Sprint 10 Agent routing flags
}
```

---

## 3. The Causal Relationship Graph

To avoid isolated recommendations, entities are linked via directional graph edges (`KnowledgeRelationship`). This ontology maps causal relationships between events:

* `supports` / `contradicts`: Validates or highlights friction against active investment theses.
* `causedBy` / `triggeredBy`: Establishes clear dependency trails (e.g., *Debt pay-down [Cause] -> Recovery score upgrade [Effect]*).
* `improves` / `reduces`: Tracks continuous optimization impacts.
* `dependsOn`: Enforces strict structural prerequisites (such as non-interest balance-sheet debt-to-equity ratios).

---

## 4. Retrospective Lessons Taxonomy

The **Lessons Engine** holds structured records of historical capital misallocations or compliance errors. Under the **"Fiduciary Guardrail"** construct, each lesson dictates an explicit **Avoidance Recommendation** (e.g. preventing over-concentration in consumer staple inputs during inflationary commodity regimes). This model acts as a protective shield, preventing future automated engines from repeating historical mistakes.

---

## 5. Conviction and Thesis Version Tracking

* **Multi-Vector History**: Tracks four concurrent vectors over time—Conviction, Confidence, Recovery Score, and Decision Velocity—enabling clear graphical trend lines.
* **Triple Thesis Versions**: Retains historical iterations of the Bull, Bear, and Neutral thesis screens. Every modification generates an audit release trace record, explaining the exact macroeconomic trigger responsible for the change.

---

## 6. Sprint 10 Ingestion: Multi-Persona AI Committee

The Investment Knowledge & Memory Engine is 100% prepared to host the upcoming **Sprint 10: AI Investment Committee**:

1. **Information Routing**: The Shariah Scholar, Quantitative Analyst, and Macro Risk Expert personas will read the graph neighbor nodes as their primary context inputs instead of raw telemetry.
2. **Citations Compliance**: When voting on a proposal, agents can quote specific `source` tags (e.g., `NGX-F-2026-DANGCEM-CP-RETIRE`), achieving fully auditable, explainable, and compliant AI decisions.
3. **Consensus Memory**: The results of the committee's final vote will be committed back as a standard `Decision Vector Shifted` event, continuing the cycle of platform intelligence.
