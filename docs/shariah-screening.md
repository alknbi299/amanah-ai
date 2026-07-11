# Shariah Compliance & Financial Screening Framework

Amanah AI adheres strictly to the Shariah screening guidelines set forth by the **Accounting and Auditing Organization for Islamic Financial Institutions (AAOIFI)** and the **Nigerian SEC Shariah Advisory Committee**.

This document details the financial ratio formulas, business thresholds, and purification methodologies used in the screening engine.

## 1. Qualitative Business Screening (Sector Filters)
To qualify for investment, a company's primary business activity must not involve:
*   **Conventional Financial Services**: Riba-based banking, insurance, and lending institutions.
*   **Alcohol & Intoxicants**: Distillers, brewers, distributors, and retailers of alcoholic beverages.
*   **Pork & Non-Halal Food**: Farming, processing, or distribution of pork-related products or meat not processed under Islamic guidelines.
*   **Tobacco**: Farmers, manufacturers, and distributors of cigarettes and tobacco.
*   **Gambling & Speculative Entertainment**: Casinos, sports betting outlets, lottery networks, and adult entertainment.
*   **Weapons**: Manufacturers of non-defensive arms.

## 2. Quantitative Financial Screening (Ratio Filters)
If the qualitative screening passes, the company’s quarterly balance sheet is evaluated against three financial ratios. These ratios typically use a maximum threshold of **33%** (or **5%** for non-compliant income), using either **Total Assets** or **12-Month Average Market Capitalization** as the denominator.

### 2.1. Debt Leverage Ratio
Interest-bearing debt must not exceed **33%** of the company’s size.

$$\text{Debt-to-Assets Ratio} = \frac{\text{Short-Term Interest-Bearing Debt} + \text{Long-Term Interest-Bearing Debt}}{\text{Total Assets}} \le 33\%$$

### 2.2. Liquidity (Cash and Receivables) Ratio
Cash and interest-bearing receivables must not exceed **33%** of the company’s size to prevent trading money for money.

$$\text{Cash-to-Assets Ratio} = \frac{\text{Cash on Hand} + \text{Accounts Receivables}}{\text{Total Assets}} \le 33\%$$

### 2.3. Non-Compliant Interest Income Ratio
Any accidental interest income earned must not exceed **5%** of the company’s total revenue.

$$\text{Interest Income Ratio} = \frac{\text{Interest Income} + \text{Other Non-Halal Revenue}}{\text{Total Gross Revenue}} \le 5\%$$

## 3. Dividend Purification Methodology
If a stock passes all screening ratios but earns minor interest income (under 5%), Muslim investors are required to purge that fraction of their dividends by donating it to a charitable cause.

$$\text{Purification Amount} = \text{Received Dividend} \times \frac{\text{Non-Halal Interest Income}}{\text{Gross Revenue}}$$

*Example*:
*   An investor receives **₦10,000** in dividends from DANGCEM.
*   DANGCEM's interest income ratio is **1.4%**.
*   The investor must purge **₦140** (₦10,000 × 0.014) to maintain compliance, leaving **₦9,860** as pure, halal profit.
