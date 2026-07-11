# Amanah AI — v1.0.0 Deployment & Operations Guide

This guide describes the infrastructure setup, continuous integration, production compilation, deployment pipelines, and operational monitoring for Amanah AI v1.0.0.

---

## 🏗️ 1. Production Runtime Environment

Amanah AI is designed to run inside highly scalable, containerized environments.
- **Primary Platform**: Google Cloud Run (Serverless Container Orchestration)
- **Ingress Layer**: Nginx Reverse Proxy routing traffic to internal port `3000`
- **Asset Delivery**: Static asset hosting with edge-cached HTTP headers for optimized performance

---

## 🔑 2. Environment Configurations

Define all operational variables in `.env` (refer to `.env.example`).

| Variable Name | Required | Default | Description |
|---|---|---|---|
| `NODE_ENV` | Yes | `production` | Dictates runtime optimization levels |
| `PORT` | Yes | `3000` | Ingress target port (must be `3000` for Cloud Run routing) |
| `GEMINI_API_KEY` | Yes | None | Secure server-side secret for AI grounding and reasoning |
| `VITE_FIREBASE_API_KEY` | Yes | None | Public API credential for Firebase client SDK |
| `VITE_FIREBASE_AUTH_DOMAIN` | Yes | None | Firebase authentication domain |
| `VITE_FIREBASE_PROJECT_ID` | Yes | None | Firebase Cloud project ID |

*Warning: Never commit actual secret values into git or configuration files.*

---

## 📦 3. Build & Compilation Pipeline

The production pipeline comprises a rigorous, multi-step validation:

```bash
# 1. Clean previous build outputs
npm run clean

# 2. Execute TypeScript type check verification
npm run lint

# 3. Compile optimized production static assets
npm run build
```

The build output is saved cleanly inside the `/dist` directory.

---

## 🚢 4. Deployment Steps

For automated deployments via Google Cloud Build or GitHub Actions:

```bash
# Authenticate with Google Cloud SDK
gcloud auth login

# Set active Cloud project
gcloud config set project [PROJECT_ID]

# Build the Docker container image
gcloud builds submit --tag gcr.io/[PROJECT_ID]/amanah-ai:v1.0.0 .

# Deploy container image to Google Cloud Run
gcloud run deploy amanah-ai \
  --image gcr.io/[PROJECT_ID]/amanah-ai:v1.0.0 \
  --platform managed \
  --region europe-west1 \
  --allow-unauthenticated \
  --port 3000 \
  --set-env-vars NODE_ENV=production
```

---

## 🔄 5. Rollback Strategy

To ensure zero-downtime operations in the event of a production-blocking issue:

1. **Traffic Split Rollback**:
   If deploying via Cloud Run, utilize the revision management layer to instantly redirect 100% of ingress traffic back to the last stable revision:
   ```bash
   gcloud run services update-traffic amanah-ai --to-revisions=amanah-ai-[PREVIOUS_STABLE_REVISION]=100
   ```
2. **Container Image Rollback**:
   Re-deploy the previously tag-verified Docker container image:
   ```bash
   gcloud run deploy amanah-ai --image gcr.io/[PROJECT_ID]/amanah-ai:[PREVIOUS_STABLE_TAG]
   ```

---

## 🩺 6. Health Checks & Diagnostics

Amanah AI exposes an advanced in-app self-test and health monitoring diagnostic module.

- **Primary Diagnostic Dashboard**: Access via the **Diagnostics & Health** sidebar route.
- **Key Health Targets**:
  - Node Status (Operational / Active)
  - Firebase Cloud Sync Status (Connected / Synced)
  - Local Storage Capacity / Quota Usage
  - API Connection Latency (Target < 100ms)

To manually trigger remote synthetic health checks, curl the deployment root:
```bash
curl -I https://[YOUR_APP_DOMAIN]/index.html
```

---

## 📊 7. Monitoring & Logging

We implement structured log categorization in `src/services/logging.service.ts`:
- **Compliance Log Tracing**: Tracks shariah auditing triggers and equity status overrides.
- **Security Logs**: Captures authentication success, backup hashes, and validation faults.
- **Performance Logs**: Monitors FCP, TTI, and state memoization scores.

In production, client-side errors and warnings are automatically piped to Google Cloud Logging or Sentry via standard logging hooks.

---

## 🛠️ 8. Troubleshooting Guide

### 1. Vite "Not Found" during compilation
- **Cause**: Node modules are either missing or were built under incompatible platform versions.
- **Fix**: Run `npm install` or clear node_modules and rebuild: `rm -rf node_modules package-lock.json && npm install`.

### 2. Live Socket Connection degrade
- **Cause**: User's websocket handshake is blocked by standard corporate firewalls or VPN rules.
- **Fix**: The socket client automatically shifts to progressive HTTP long-polling mechanisms to preserve data streams.

### 3. Firebase Auth Rejected Error (403)
- **Cause**: OAuth domain whitelist mismatch inside the Firebase Console.
- **Fix**: Add your production domain name to the authorized redirect domains list in your Google Firebase Auth Settings.
