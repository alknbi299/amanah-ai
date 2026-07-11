# Amanah AI — Intelligence Alerts, Automation & Monitoring Documentation

The **Intelligence Alerts, Automation & Monitoring** platform makes Amanah AI proactive. It continuously monitors sovereign holding records, compliance thresholds, Shariah board rulings, and asset recovery ratings, dispatching filtered notifications without inducing alert fatigue.

---

## 1. Architecture Overview

```
                      +------------------------------------------+
                      |           EXISTING ENGINES               |
                      |  (Recovery, Signals, Committee, etc.)    |
                      +------------------------------------------+
                                           |
                                           v
+------------------+         +----------------------------+
|  Active Event    | ------> |     AUTOMATION SERVICE     |
|  Payload         |         | (Evaluates matching rules) |
+------------------+         +----------------------------+
                                           |
                                           v
                             +----------------------------+
                             |     RULE ENGINE SERVICE    |
                             |  (Verifies active/paused)  |
                             +----------------------------+
                                           |
                                           v
                             +----------------------------+
                             |       ALERT SERVICE        |
                             | (Saves, priority, sorting) |
                             +----------------------------+
                                           |
                                           v
+--------------------------------------------------------------------------+
|                            USER INTERFACE TAB                            |
| +-------------------+  +------------------+  +-------------------------+ |
| |   Alert Center    |  |  Rule Management |  |  Monitoring Dashboard   | |
| +-------------------+  +------------------+  +-------------------------+ |
+--------------------------------------------------------------------------+
```

The system operates on an event-driven design pattern:
1. **Existing Engines** (Sovereign Investment Committee, Recovery Intelligence™, Signals Core) register high-value compliance updates.
2. The **Automation Service** intercepts the event, evaluating the rules defined in the **Rule Engine**.
3. If a rule is matched and actively `enabled`, the **Alert Service** persists a highly structured, strongly typed `Alert` node within local storage.
4. The user views live alerts, toggles automated rule rules, schedules silent times, and monitors pipeline processing health directly within the interactive tab.

---

## 2. Alert Lifecycle

An alert moves through three main phases:
1. **Ingested / Triggered**: The system receives a state change (e.g. debt-to-equity ratio approaches the 33% AAOIFI cap). The rule engine converts this into an active alert with an unread state (`readStatus: false`).
2. **Reviewed / Focused**: The user clicks the alert within the **Alert Center**. The system opens the **Alert Details View**, exposing explanation, compliance supporting evidence, and suggested next rebalancing actions. The alert is marked read (`readStatus: true`).
3. **Archived / Cleared**: The user retains the historical ledger or deletes the alert once rebalancing activities or purification declarations are settled.

---

## 3. Rule Engine Configuration

The engine supports full client-side toggles for the following default rules:
- **Critical Shariah Alert Trigger**: Monitors AAOIFI leverage caps (>33%).
- **Committee Decision Monitor**: Watches Investment Committee convict shifts.
- **Recovery Intelligence™ Tracker**: Triggers on significant recovery index swings.
- **Concentration Risk Auditor**: Restricts sector allocations within 35%.
- **Purified Dividend Calculator**: Audits purification fractions on corporate announcements.
- **Market Signal Scanner**: Evaluates momentum breakouts for watchlist assets.
- **Data Quality Ingestion Auditor**: Logs provider feed latencies and latency variations.

---

## 4. Notification Preferences & Quiet Hours

Amanah AI respects the user's attention span by separating delivery:
- **Delivery Channels**: Users can toggle In-App, Email (future integration), or Mobile Push (future integration).
- **Quiet Hours**: Define explicit silent bounds (e.g., `22:00` to `07:00`). Any non-critical alerts received during silent hours are automatically batched without flashing alerts or generating sound loops.
- **Schedules**: Configures standard daily briefings or weekly compliance summaries.

---

## 5. Digest & Review Generation

- **Daily Digest**: Synthesizes a rapid-read executive summary highlighting holding changes, critical compliance shifts, top opportunities, and required rebalance actions.
- **Weekly Review**: Consolidates performance tracking, lessons learned, sector concentration audits, and upcoming ethical risk matrices.

---

## 6. Future Integration Points

- **Broker API Sync**: Enabling automatic limit orders or rebalances directly upon Shariah downgrades.
- **Push Notification Providers**: Integrating Google Cloud Messaging (FCM) or Apple Push Notification Service (APNS) for real-time mobile push.
- **Webhooks**: Exposing external webhooks for institutional custodians to ingest Shariah compliance verdicts.
