# Amanah AI — Portfolio Import Platform Specifications

This document catalogs the design, architecture, parsing flows, OCR rules, and validation processes of the **Amanah AI: Portfolio Import Platform**.

---

## 1. Architectural Layout

The portfolio import engine resides in an isolated feature domain (`src/features/import/`), maintaining strict decoupling from core layout routines:

```
src/features/import/
├── components/          # UI Components (ImportCenterView, ImportWizard)
├── types/               # TypeScript Definitions
├── store/               # Zustand Ingestion Store
├── mock/                # Static Seed Invoices and History presets
├── services/            # Custom parsers (OCR, CSV, Duplicate scanning)
└── utils/               # Math, string parsing, confidence calculations
```

---

## 2. Ingestion Workflow (7 Steps)

Every imported dataset moves through a strict 7-phase validation pipeline to protect system sanity and avoid silent portfolio alterations:

1. **Choose Import Method** — User selects CSV, Manual Core Entry, or OCR scanner.
2. **Upload / Input File** — Sandbox upload container where raw documents are dropped.
3. **Preview Parsed Schema** — Column mapping preview with extraction indicators.
4. **Resolve Parsing Errors** — Anomalies (such as empty cells or unregistered symbols) are edited inline.
5. **Duplicate Conflict Audit** — Duplication checkers match incoming items against existing transaction databases.
6. **Confirm Import** — Final review showcasing capital deltas and compliance audit stats.
7. **Portfolio Updated** — Merges valid transactions into the core portfolio domain.

---

## 3. High-Confidence OCR Engine Flow

Contract statement PDFs/images follow a specialized extraction flow:
* **Confidence Rating:** Each extracted cell carries a confidence coefficient calculated from character contrast.
* **Low-Confidence Flags:** Any field scoring below 80% is highlighted in Step 4 with direct resolution buttons.
* **Fallback Systems:** Erroneous parsed dates fall back to the current server date automatically.

---

## 4. Duplicate & Conflict Detection

To prevent redundant records:
* **Holding Conflict:** Matches incoming tickers with current assets. Rather than overwriting, it informs the user that a merge will recalculate their average cost.
* **Transaction Match:** If a transaction has identical Ticker, Date, Price, and Units, it is flagged as a full duplicate.

---

## 5. Security & Extension Points

* **API Isolation:** Ready for connection to live OCR solutions (e.g. Google Cloud Document AI) and banking APIs (e.g. Bamboo) via standard async interfaces in `ocr.service.ts` and `import.service.ts`.
* **Sovereign Sandbox:** Memory states remain strictly local to the runtime container until final confirmation commits writes.
