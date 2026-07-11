# Amanah AI — Dark Mode Maintenance & Fix Report (Bug Fix #001 & #001A)

This document provides a detailed breakdown of the investigation, root cause, implementation, and verification of the Dark Mode fixes in Amanah AI v1.0.0.

---

## 🔍 1. Investigation & Root Cause Analysis

### Why the Issue Occurred (Bug Fix #001)
Prior to the first fix, the application's Dark Mode suffered from the following critical structural limitations:
1. **Missing System Theme Support**: The type definition for `ThemeType` in `src/types/theme.types.ts` only permitted `'light' | 'dark'`. Consequently, any configuration representing the OS system theme was completely unsupported.
2. **One-Way Synchronisation logic**: The synchronisation logic in both the store initialization and the main React wrapper (`src/App.tsx`) was static. It manually checked if the theme was exactly `'dark'` to append the `.dark` class, but had no logic to handle `'system'` theme resolutions or dynamic media query changes on the client.
3. **Ineffective / Incomplete Quick Toggles**: The quick-toggle buttons in the top mobile header and desktop sidebar footer only toggled between `'light'` and `'dark'`. They ignored `'system'` selection, leading to UX inconsistencies between the `Settings` dashboard and the global navigation shell.

### Why the Theme State Changed But the UI Did Not Change (Bug Fix #001A)
After adding System Theme support, the JavaScript state successfully toggled, the icons changed, and the `dark` class was correctly added to the `<html>` tag (`document.documentElement.classList.add('dark')`). However, the rendered UI remained completely in Light Mode.
- **Root Cause**: Amanah AI utilizes **Tailwind CSS v4**. In Tailwind v4, the default `@import "tailwindcss";` compilation parses `dark:...` utility classes to trigger **solely** on system media queries (`@media (prefers-color-scheme: dark)`). 
- **The Gap**: Without a explicit compiler directive, Tailwind CSS v4 completely ignored the `class="dark"` attribute on the `<html>` root container. The CSS compiled files lacked class-selector mapping.

---

## 🛠️ 2. Solution Implemented & Files Modified

We performed high-precision refactoring without changing the visual identity or hardcoding color attributes.

### Files Modified:

1. **`src/index.css`** (Bug Fix #001A)
   - **Change**: Added the Tailwind CSS v4 compiler selector directive:
     ```css
     @variant dark (&:where(.dark, .dark *));
     ```
     This explicitly instructs the Tailwind compiler to map `dark:` utility classes to the presence of the `.dark` class on the container (and ancestors like `<html>`), keeping JavaScript and CSS compiler engines in perfect alignment.

2. **`src/types/theme.types.ts`** (Bug Fix #001)
   - **Change**: Updated the `ThemeType` type definition to `'light' | 'dark' | 'system'`.
   
3. **`src/store/settings.store.ts`** (Bug Fix #001)
   - **Change**: Upgraded `useSettingsStore` and its initialization state to consume `ThemeType` (including `'system'`).
   - **Change**: Extracted a unified, safe DOM utility function `applyTheme(theme: ThemeType)` that checks if the active preference is `'dark'` or dynamically resolves `'system'` via `window.matchMedia('(prefers-color-scheme: dark)').matches`. This function is run instantly upon store load on the client to completely eliminate any visual flashing of unstyled content.

4. **`src/hooks/useTheme.ts`** (Bug Fix #001)
   - **Change**: Refactored the `useTheme` hook to calculate the reactive boolean `isDark` based on system preferences.
   - **Change**: Updated `toggleTheme` to cycle elegantly through `light` -> `dark` -> `system` to keep it perfectly aligned with the three-state design.

5. **`src/App.tsx`** (Bug Fix #001)
   - **Change**: Refactored the primary theme synchronisation `useEffect` to register a dynamic `change` listener on the system's `(prefers-color-scheme: dark)` media query. If the user is in `'system'` theme mode and modifies their operating system's theme, Amanah AI reacts in real-time.
   - **Change**: Replaced both the mobile and desktop quick-toggle switch buttons with three-state cycle controls. The buttons now display matching semantic indicators (`Moon` for light, `Sparkles` for dark, and `Sun` for system) and update the store values flawlessly.

6. **`src/components/SettingsView.tsx`** (Bug Fix #001)
   - **Change**: Redesigned the "Visual Theme" selector from a two-column layout to a responsive, high-contrast three-column grid containing Light, Dark, and System buttons.

---

## ✅ 3. Verification & Testing

The implementation was compiled and verified cleanly:
- **TypeScript Type Safety**: Built successfully with zero `noEmit` errors.
- **Production Build compilation**: Run and verified successfully.
- **Visual & Layout Integrity**: The visual design tokens, hover states, cards, and text labels strictly adhere to the `DESIGN_SYSTEM.md` parameters. All components render flawlessly in both light and dark.
