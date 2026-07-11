# Amanah AI — Live Data Integration Platform™

The **Live Data Integration Platform** represents the foundational data abstraction layer of the Amanah AI platform. It decouples high-level analytical domains (such as Market Intelligence, Decision Core, Recovery Engine, and Investment Committee) from downstream physical data providers (such as official exchange feeds, scraping adapters, third-party REST APIs, or local user inputs).

Through this decoupled interface, Amanah AI is **provider-agnostic**, ensuring that new data vendors can be plugged, removed, or swapped dynamically in production without altering a single line of business or regulatory code.

---

## 1. Architectural Blueprint

The platform implements an **Offline-First, Multi-Provider Repository** architecture. Instead of consuming data sources directly, downstream services interface exclusively with standard Repository boundaries.

```
┌────────────────────────────────────────────────────────────────────────┐
│                          DOWNSTREAM CLIENTS                            │
│   (Market Intelligence, Signals Engine, Recovery Engine, Dashboard)    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                        UNIFIED REPOSITORIES                            │
│  - MarketRepository  - CompanyRepository  - PortfolioRepository        │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ (Checks Cache first)
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                    CACHE & OFFLINE STORAGE ENGINE                      │
│  - In-Memory Cache Registry  - Expiration Tracker                      │
│  - Offline Write Queue (Stores transactions when network is offline)   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ (If Cache Miss / Online)
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                       PROVIDER GATEWAY SERVICE                         │
│  - Resolves active provider mappings (e.g. Prices -> NGX, News -> Poly)│
│  - Dispatches queries & handles connection-level error fallbacks      │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
         ┌──────────────────────────┼──────────────────────────┐
         ▼                          ▼                          ▼
┌──────────────────┐       ┌──────────────────┐       ┌──────────────────┐
│   NGX Adapter    │       │   FMP Adapter    │       │  Yahoo Adapter   │
│ (Official Feed)  │       │ (Financial APIs) │       │ (OTC Delayed)    │
└────────┬─────────┘       └────────┬─────────┘       └────────┬─────────┘
         │                          │                          │
         └──────────────────────────┼──────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                       NORMALIZATION SERVICE                            │
│  - Translates raw vendor responses into uniform, strongly typed models  │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. Core Interfaces

All providers must implement unified, decoupled contract schemas. The platform exports standard types representing normalized business records:

### Unified Interface Types:
* **`NormalizedPrice`**: Represents a ticker quote (price, absolute change, percentage change, trade volume, currency code, timestamp).
* **`NormalizedFundamentals`**: Represents static financial metrics (market capitalization, P/E ratio, P/B ratio, debt-to-equity ratio, ROE, sector, industry, and strict Shariah compliance debt-to-asset metrics).
* **`NormalizedFinancialStatement`**: Standardizes annual and quarterly balance sheet structures.
* **`NormalizedDividend`**: Establishes purifying multipliers and ex-dates.
* **`NormalizedCorporateAction`**: Represents bonus ratios, stock splits, or restructurings.
* **`NormalizedNews`**: Unifies headlines, source channels, and automated sentiment indices.

---

## 3. Design Patterns Applied

### 3.1. Adapter Pattern
Each physical vendor represents a distinct class implementing a shared provider specification:
* **`NGXAdapter`**: Simulates streaming pricing and dividends from the Nigerian Exchange.
* **`FMPAdapter`**: Handles global balance sheet ingestion.
* **`PolygonAdapter`**: Extracts Shariah audit ratio baselines.
* **`YahooFinanceAdapter`**: Acts as a backup OTCDelayed pricing stream.
* **`ManualPortfolioAdapter`**: Registers user local modifications.
* **`CSVImportAdapter`**: Integrates imported spreadsheet rows.

Every adapter normalizes its proprietary raw response structures into the unified system schemas using the `NormalizationService` (e.g., stripping custom currency symbols, aligning GMT/WAT timestamps, and formatting floats safely).

### 3.2. Repository Pattern
By implementing a repository pattern (`MarketRepository`, `CompanyRepository`, `PortfolioRepository`), downstream consumers remain completely unaware of:
1. Whether the connection is currently Online or Offline.
2. Which provider is currently configured to satisfy the data type.
3. Whether the data was served from the fast local Cache memory or fetched over the network.

---

## 4. Sync & Offline-First Lifecycle

The platform features an **Offline-First Synchronizer** designed to buffer volatility in regions with fluctuating network infrastructure:

1. **Initial Cache Lookup**: The Repository checks if a valid, unexpired `CacheItem` exists in memory. If found, it returns the cached record in `~0ms` to avoid network latency.
2. **Online Check**:
   * **If Online**: The repository routes the request to the active provider mapping. On success, it refreshes the cache and returns the data.
   * **If Offline**: The repository intercepts queries and returns the last cached value immediately, or falls back to standard baseline parameters if no cache exists.
3. **Offline Queue (Writes)**:
   * When creating transactions or saving portfolios while offline, actions are logged in the **`OfflineQueue`**.
   * The UI highlights pending items in a synchronization drawer.
   * When the connection is re-established, the `SyncService` automatically flushes pending items to the database, logs the actions in the sync ledger, and refreshes relevant caches.
4. **Retry Queue & Rate Throttling**:
   * Network errors (such as Rate Limits (HTTP 429) or timeouts) place requests inside the `RetryQueue`.
   * A back-off scheduler retries these jobs automatically once the connection stabilizes.

---

## 5. Conflict Detection & Data Quality Audit

Because multiple providers (e.g., Yahoo Finance and NGX Official Feed) can overlap, the platform runs an active **Discrepancy Audit Engine**:

### 5.1. Conflict Rules:
When identical stock keys are fetched from separate channels, the `ConflictService` scans fields for variations:
* **TimeZone discrepancies**: Ex-dividend date mismatches are flagged as **Medium Severity** (e.g., July 15 vs July 18 due to GMT conversions).
* **Price anomalies**: Variations greater than `0.1%` are registered for human auditing.
* **Compliance discrepancies**: Differences in Shariah-compliance flags trigger **High Severity** alerts, temporarily pausing automated classification.

### 5.2. Data Quality Rating ($Q$):
Each asset is dynamically graded with a **Confidence Score (0-100%)**:
$$Q = (Completeness \times 0.4) + (Reliability \times 0.4) + (FreshnessFactor \times 0.2)$$

Where:
* **Completeness**: Proportion of required financial statement fields populated.
* **Reliability**: Historical compliance score of the configured provider.
* **Freshness Factor**: A decaying score that penalizes data for every minute of elapsed age.

---

## 6. CSV & Excel Import Framework

The import framework unifies data entry from spreadsheet exports (such as bank ledgers or stockbroker statements):
* **Schema Validation**: Parses raw comma-delimited streams, checking for mandatory headers (`ticker`, `type`, `shares`, `price`).
* **Parser Error Reporting**: Generates line-by-line compliance logs mapping row numbers to parsing errors (such as non-numeric shares, invalid trade types, or corrupted tickers).
* **Automatic Queue Queueing**: Validated rows are transformed into normalized transactions and queued in the offline synchronizer for transaction processing.

---

## 7. Security & Future Integration Guidelines

### 7.1. Adding a New Provider
To add a new provider (e.g., Bamboo broker, Bloomberg Terminal, or a custom licensed exchange data partner):
1. Create a new adapter file in `/adapters/` (e.g., `bamboo.adapter.ts`).
2. Implement the `ILiveDataProvider` interface.
3. Register the new adapter instance in `ProviderService`.
4. The provider will instantly appear in the **Operations Dashboard**, and users can route live data to it with one click. No downstream components are modified.

### 7.2. Credentials Security
* **No hardcoded secrets**: All credentials, licensing tokens, and API endpoints must be retrieved server-side via environment variables (`process.env.PROVIDER_API_KEY`).
* **Proxy-only architecture**: To protect licensed feeds from browser inspection, all third-party provider calls must be proxied through our secure backend API route `/api/data/*`.
