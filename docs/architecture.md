# Amanah AI — Enterprise Systems Architecture

This document describes the high-level system design and architectural choices for Amanah AI, prioritizing reliability, scale, and separation of concerns to support 100,000+ active users.

## 1. Core Architectural Pillars

Amanah AI is designed under strict software engineering principles:
*   **Single Responsibility (SOLID)**: Every module, store, service, and hook has a single, well-defined reason to change.
*   **Dependency Inversion**: High-level components depend on abstract interfaces (Contracts), not on low-level database or framework implementations.
*   **Surgical State Segregation**: State domains are broken down into independent, lightweight Zustand slices, preventing global rendering bottlenecks.

## 2. Directory Structure

The codebase is structured under clean domain and layer-first directories:

```text
/src
  ├── constants/       # Static app configurations, risk limits, theme definitions, and mock engines
  ├── types/           # Strongly-typed domain structures (Modular & segmented)
  ├── store/           # Independent Zustand slices (Settings, Portfolio, Chat, Market, UI, Watchlist, etc.)
  ├── services/        # Business logic operations (Screening, Allocation compile, Portfolio Health, AI mock responses)
  ├── repositories/    # Interfaces and storage layers abstracting future DB/API endpoints (LocalStorage, Mock DBs)
  ├── hooks/           # Component-facing React hooks connecting components to state & services
  ├── components/      # UI Views and Presentational Components
```

## 3. Layered Design Specification

```
┌────────────────────────────────────────────────────────┐
│                      UI Components                     │
└───────────────────────────┬────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────┐
│                    Custom React Hooks                  │
└───────────────────────────┬────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────┐
│                  Zustand State Slices                  │
└──────────┬──────────────────────────────────┬──────────┘
           │                                  │
┌──────────▼──────────┐            ┌──────────▼──────────┐
│   Domain Services   │            │  Data Repositories  │
└─────────────────────┘            └─────────────────────┘
```

### 3.1. Custom React Hooks (Adapter Layer)
React hooks act as the exclusive bridge between presentational UI elements and state. They handle localized transformation of currencies, percentage formats, and user preference checks.

### 3.2. Zustand Slices (State Layer)
Independent state machines:
-   `useSettingsStore`: Themes, currency preferences, strictness level, notification preferences.
-   `usePortfolioStore`: Real holdings, edit actions, and stats compiling.
-   `useMarketStore`: Curated list of NGX stocks, live-simulated price fluctuation engines.
-   `useChatStore`: Message logs and simulation engine routing.
-   `useWatchlistStore`: Followed tickers.
-   `useNotificationStore`: Warning records, compliance re-verification alerts.
-   `useFutureAIStore`: State control for future multi-agent models.

### 3.3. Services (Logic Layer)
Pure business logic calculators. These are entirely framework-agnostic and fully unit-testable:
-   `PortfolioService`: Math compiling of purchase averages and profit/loss.
-   `ScreeningService`: Translates balance sheet metrics against Shariah ceilings.
-   `PortfolioHealthService`: Validates diversification, concentration caps, and flags compliance violations.

### 3.4. Repositories (Data Abstraction Layer)
Abstracts data storage. This guarantees we can swap the client-side `localStorage` with a robust SQL database or Firebase backend in Phase 2 with absolutely zero edits to our UI views.
