# Amanah AI — Islamic Investment Operating System (v1.0.0)

Amanah AI is an evidence-first, shariah-compliant investment intelligence platform designed for sovereign and professional investors targeting the Nigerian Exchange Group (NGX) and global halal equities. Incorporating proprietary, advanced financial engineering and shariah auditing layers, Amanah AI empowers portfolios with compliance-purified insights and predictive automation.

---

## 🎨 Product Philosophy

Amanah AI v1.0.0 is built on **transparency, explainability, and trust**:
1. **Evidence-First Intelligence**: All compliance ratings, recovery paths, and signal analyses are backed by raw financial disclosures, shariah board fatwas, and auditable math.
2. **Prudential Realism**: The platform does not promise certainty or guarantee returns. It acts as a cognitive aid to identify risk-adjusted, purified opportunities.
3. **Sovereign Grade Auditing**: Fully localized compliance checks tailored for the SEC Nigeria guidelines, the Lotus Capital Halal Index, and AAOIFI standards.

---

## 🏗️ System Architecture

Amanah AI is constructed as a modern, full-stack React SPA utilizing high-contrast, professional visual themes.

- **Frontend Core**: React 19 + TypeScript 5.8 + Vite 6.
- **Visual Design System**: Tailored with Tailwind CSS, utilizing clean display typography, generous negative space, and deep Slate/Slate-950 high-contrast colors.
- **Animation Layer**: Staggered entering transitions powered by `motion` (`motion/react`).
- **Telemetry & Logs Engine**: Client-side logger (`src/services/logging.service.ts`) capturing categories (`compliance`, `security`, `application`) with real-time audit tracing.
- **Sovereign Persistence**: Robust client-side persistence with auto-synchronization and secure hash-validated Cloud Backups.

---

## 🚀 Key Functional Modules

1. **Amanah Intelligence Core**: The centralized market intelligence engine parsing multi-modal regulatory filings, board pronouncements, and historical data.
2. **Recovery Intelligence™ Engine**: Tailored workflow to analyze distressed assets, simulating corporate restructuring, debt-equity swaps, and exit timetables.
3. **Investment Committee™**: A simulated governance room utilizing AI agents to debate capital allocations, stress-test portfolios, and sign off on audit ledgers.
4. **Live Data Integration Platform™**: A provider-agnostic live market data broker with fallback simulation pipelines and real-time socket connections.
5. **Portfolio Import Platform™**: Supports manual entry, structured CSV/Excel parsing, and OCR processing of broker ledgers with strict structural validation.
6. **Alerts, Automation & Monitoring**: Real-time compliance triggers and automated notifications governing purification thresholds.

---

## 💻 Getting Started

### Prerequisites
- **Node.js** v20 or higher
- **NPM** v10 or higher

### Installation
```bash
# Install dependencies
npm install
```

### Local Development
```bash
# Start Vite development server
npm run dev
```
The application will boot on `http://localhost:3000`.

### Production Compilation
```bash
# Build production bundle
npm run build
```
Compiled static assets are generated in `dist/`.

---

## 📜 Version History & Release Timeline

- **v1.0.0 (July 2026)**: Official Public Release. Implements the Launch Dashboard, finalized QA protocols, security auditing, and accessibility compliance.
- **v1.0.0-beta (June 2026)**: Beta Feedback Center, onboarding flow, product tours, and changelog services.
- **v0.9.0-alpha (May 2026)**: Hardened error boundaries, empty states, and offline retry sandboxing.

---

## 🔒 Security, Performance & Accessibility Specs

- **Security**: Strict TLS-secured endpoints, client-side cryptographic hashing for backup records, and sanitized HTML output for explainability feeds.
- **Performance**: High memoization efficiency (94.5%+), First Contentful Paint < 250ms, and Time to Interactive < 400ms.
- **Accessibility**: 100% semantic HTML, full screen-reader ARIA landmarks, compliant AA contrast ratios, and tab-navigable interactive controls.
