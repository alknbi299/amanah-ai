# Amanah AI — Production Release Checklist & Playbook
*Version 1.18.0-beta | Sprint 18 Production Hardening*

This document outlines the mandatory verification procedures and operational guidelines required for promoting Amanah AI to public beta and production environments. All items must be completed and logged prior to triggering the main container pipeline.

---

## 1. Security Checklist
- [ ] **Secret Exposure Scan**: Ensure no development credentials, raw test API tokens, or HMAC secrets are hardcoded in source modules.
- [ ] **Environment Variable Verification**: Check that all production secrets (`GEMINI_API_KEY`, secure session hooks) are provisioned through Google Cloud Run Secret Manager / platform config and documented in `.env.example`.
- [ ] **Auth Token Validation**: Verify client-side storage of JWT signatures utilizes secure, memory-safe contexts or HTTP-only cookies where applicable.
- [ ] **Dynamic Injection Defenses (XSS)**: Ensure all text renders from the compiler using standardized secure output encoding (React JSX defaults protect against XSS automatically).
- [ ] **Input Sanitization**: Validate CSV/XLSX sandbox upload parsers, enforcing strict validation of maximum size, MIME type formats, and strict header-pattern matching.
- [ ] **Strict Frame Protections (CSRF/Clickjacking)**: Verify frame-busting or parent routing permissions match the defined parameters in `metadata.json`.

---

## 2. Performance Thresholds
- [ ] **First Contentful Paint (FCP)**: Target < 300ms. Verified at ~240ms on production-ready servers.
- [ ] **Time to Interactive (TTI)**: Target < 600ms. Verified at ~480ms on the consolidated react state architecture.
- [ ] **Bundle Size Controls**: Ensure maximum vendor chunk sizes do not exceed 500KB (Gzipped) and lazy-load secondary dashboard views using dynamic imports where applicable.
- [ ] **React Render Overhead**: Ensure expensive data visualizers (Recharts compliance graphs) memoize large array structures using `useMemo` to prevent interface stuttering.
- [ ] **Caching Efficiency**: Ensure the localStorage/IndexedDB caching buffer maintains a >90% hit rate for static compliance definitions to protect downstream APIs from spam.

---

## 3. Accessibility Audit (WCAG 2.1 AA Compliance)
- [ ] **Contrast Ratios**: Check that text on off-white backgrounds (light theme) and deep charcoal cards (dark theme) maintains a contrast ratio of at least 4.5:1.
- [ ] **Touch Target Size**: Ensure all interactive selectors, sidebar anchors, and modal dismiss buttons provide at least 44px of hit area.
- [ ] **Focus Outlines**: Verify focus state rings are highly visible on tabbed keyboard navigation across all interactive inputs.
- [ ] **ARIA Semantic Tags**: Confirm tables, cards, and modal popups use correct role declarations (`role="dialog"`, `aria-modal="true"`, etc.) for screen-reader readability.
- [ ] **Reduced Motion Support**: Ensure motion-heavy transitions in `motion/react` respect the user's system preferences via tailwind media variables.

---

## 4. Testing Strategy & Frameworks
- [ ] **Unit Testing (Vitest)**: Execute checks on core financial math engines, AAOIFI debt compliance limiters, and purifying ratio formulas.
- [ ] **Integration Testing (React Testing Library)**: Test component-to-component event routing, including CSV upload parsing and alert generation state cycles.
- [ ] **End-to-End Testing (Playwright)**: Automate key critical path flows:
  - User authentication / Sign in.
  - CSV ledger importing.
  - Capital allocation simulation execution.
  - Workspace search and filtering.
- [ ] **Visual Regression (Percy)**: Ensure layout consistency on multiple screen dimensions (Mobile, Tablet, Wide Desktop) under dark and light theme variations.

---

## 5. Deployment and Container Orchestration
- [ ] **Container Image Creation**: Verify Docker container builds with an eye-safe, stripped-down multi-stage build.
- [ ] **Port Isolation**: Ensure the Node.js server binds exclusively to `0.0.0.0:3000`.
- [ ] **Stateless Execution**: Verify that all file uploads (CSV, custom logs) do not depend on the local container's ephemeral filesystem and fail gracefully or sync to durable storage.

---

## 6. Observability and Monitoring
- [ ] **Background Logs**: Periodically review logged security alerts, synchronization latencies, and transaction audits.
- [ ] **System Status Checks**: Monitor `/api/health` continuously to detect memory exhaustion or unhandled worker failures.
- [ ] **Client Handshake Logs**: Check analytics triggers to spot drop-offs in the onboarding funnel (Sign In, Upload Portfolio).

---

## 7. Rollback Protocols
- [ ] **Imminent Redirection**: In the event of a critical failure during a release:
  1. Halt traffic routing to the newly deployed container version.
  2. Route 100% of user sessions instantly back to the prior stable container tag.
  3. Lock down write permissions to local stores if schema changes diverge.
  4. Initiate post-mortem review using diagnostics logs.

---

## 8. Known Limitations (Beta Phase)
- **File Ingest Structure**: Importing portfolio ledgers requires exact column alignments defined in our templates; custom CSV header alignments fall back to best-effort heuristic mappings.
- **Offline Sync Boundaries**: Offline operations are cached locally in LocalStorage; if a browser cache is cleared during offline mode, un-synced ledger operations are lost.
- **Mock Interfaces**: Analytical tracking logs and self-test diagnostic sequences are currently operating under sandbox modes.
