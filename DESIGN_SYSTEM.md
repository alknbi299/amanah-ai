# Amanah AI — Frozen Design System Specifications

This document catalogs the visual language, typographic scales, button forms, navigation paths, and component standards of **Amanah AI: Islamic Wealth OS**. All newly created interfaces must strictly implement these design specifications.

---

## 1. Frozen Color Palette

Amanah AI utilizes a clean, premium, high-contrast slate-and-emerald palette:

| Asset Name | Light Mode Value | Dark Mode Value | Semantic Usage |
| :--- | :--- | :--- | :--- |
| **Primary Base** | `bg-zinc-50` | `bg-zinc-950` | Body background backdrop |
| **Surface Cards** | `bg-white` | `bg-zinc-900` | Main grid blocks and content containers |
| **Accent Emerald** | `bg-emerald-600` | `text-emerald-400` | Shariah compliance, positive indicators |
| **Border Slate** | `border-zinc-150` | `border-zinc-800` | Card partitions and separators |
| **Core Texts** | `text-zinc-950` | `text-zinc-100` | Headers, numerical data, main body text |
| **Muted Texts** | `text-zinc-500` | `text-zinc-400` | Descriptive subtitles and labels |

---

## 2. Typography Pairings

*   **Primary Sans-Serif (UI Body):** **Inter** (`font-sans`). Delivers absolute legibility across small tabular fields.
*   **Display Headings:** **Outfit** or **Space Grotesk** (`font-display`). Tech-forward, geometric curves for premium display blocks.
*   **Technical Data & Numbers:** **JetBrains Mono** (`font-mono`). Used for asset tickers, prices, dates, percentages, and log events.

---

## 3. Structural Guidelines

### Borders & Spacing
*   **Border Radius:** Cards must use `rounded-2xl` (1rem / 16px). Secondary controls and buttons use `rounded-xl` (12px). Small badges use `rounded-md`.
*   **Margin Spacing:** Maintain structured rhythm with margins.
    *   Outer padding of main sections: `px-5 py-6 md:px-8 md:py-8`
    *   Card internal paddings: `p-6`
    *   Sub-sections within cards: `space-y-4`

### Cards & Elevations
*   Cards must not use intense drop-shadows. Use standard light elevations `shadow-xs` paired with solid flat boundaries (`border border-zinc-150` or `border-zinc-800`).

---

## 4. Component Rules

### Interactive Buttons
*   **Primary Button:** `bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all`
*   **Secondary Border Button:** `border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-850 rounded-xl text-xs font-semibold`
*   **Destructive Button:** `text-rose-600 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl text-xs font-semibold`

### Icons
*   All interface icons must be imported from the `lucide-react` library.
*   Icons should use a standard sizing of `w-4 h-4` for menus and buttons, and `w-4.5 h-4.5` or `w-5 h-5` for card headers.

### Navigation Transition
*   Sidebar items use slide-and-fade entry animations powered by `motion` from `motion/react` with a duration of `0.15` seconds to avoid flickering and heavy main-thread blocking.
