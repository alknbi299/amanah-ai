# Amanah AI — Architecture & AI Operational Rules

This file documents the core development rules, coding guidelines, file system boundaries, and design policies that govern the **Amanah AI: Islamic Wealth OS** platform. These guidelines are frozen and must be strictly adhered to by any coding agent or developer working on the project.

---

## 1. Architectural Integrity

*   **Modular Domains:** All features must belong to isolated domains within `src/features/[domain]`. Common layouts, models, and stores reside in global locations.
*   **State Separation:** Maintain clean separation between the localized UI layout state and core business databases. All global portfolio computations must be consolidated within store managers.
*   **Pluggable Security:** Future integrations (OAuth providers, AI hubs) must be designed as pluggable, non-breaking modules with clean interfaces, rather than hardcoded inline mutations.
*   **Zero-Direct-API Key Exposure:** Sensitive parameters must never be embedded or rendered on user-facing modules. All operations requiring keys are proxied via secure server nodes or standard environment parameters.

---

## 2. Coding Rules & Conventions

*   **TypeScript Completeness:** Explicitly type all variables, function arguments, and server payload response envelopes. Do not use `any` unless absolutely necessary for external mock compatibility.
*   **React 18 Hooks Rules:**
    *   State updates must be fully synchronized; do not mutate states directly in component bodies.
    *   Avoid infinite re-renders by wrapping calculated objects or arrays in `useMemo` or primitive key dependency arrays.
*   **Pure ESM Path Imports:** Ensure all imports are resolved perfectly relative to the workspace root without typo indicators.

---

## 3. Naming & Folder Conventions

*   **File Naming:** Use `CamelCase` for components (e.g. `AccountSettingsView.tsx`), and `camelCase` for stores, hooks, services, and helper files (e.g. `auth.store.ts`, `auth.service.ts`).
*   **Clean Folder Structure:**
    *   `src/features/[feature]/components/` — UI components
    *   `src/features/[feature]/services/` — Business logic wrappers
    *   `src/features/[feature]/store/` — State managers
    *   `src/features/[feature]/types/` — Models and interfaces
    *   `src/features/[feature]/utils/` — Math and parsing helpers
    *   `src/features/[feature]/mock/` — Static seed databases

---

## 4. Performance & Accessibility Standards

*   **Responsive Bounds:** Design layouts using fluid containers (e.g. `w-full max-w-7xl mx-auto`) to prevent viewport distortion on high-resolution displays.
*   **Touch Targets:** Buttons, links, and triggers on mobile viewports must maintain an active touch box of at least `44px x 44px`.
*   **Color Contrast:** Ensure a high contrast ratio (minimum 4.5:1) between foreground typography and backdrop cards. Avoid ultra-faded grays on white cards.
*   **Component Render Boundaries:** Isolate highly active visual animations or timers in dedicated sub-components so they do not trigger expensive main-thread layout recalculations.

---

## 5. Frozen Ecosystem (What Must Never Change)

*   **Themed Colors:** Off-whites, slate grays, and deep high-contrast emerald green visual tokens are frozen.
*   **Shariah Screening Math:** Calculated AAOIFI boundaries (leveraged debt limits, purification parameters, and operating cash ratios) are mathematically complete and must never be altered or approximated.
*   **Modular Stores Structure:** Do not merge modular files like `portfolio.store.ts` or `ui.store.ts` into single bloated wrappers. Maintain atomic definitions.
