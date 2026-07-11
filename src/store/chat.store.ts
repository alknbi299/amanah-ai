/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { ChatMessage } from '../types/chat.types';
import { usePortfolioStore } from './portfolio.store';
import { useSettingsStore } from './settings.store';

interface ChatState {
  chatMessages: ChatMessage[];
  chatLoading: boolean;
  sendMessage: (content: string) => Promise<void>;
  clearChat: () => void;
}

const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome',
    sender: 'assistant',
    content: `Assalamu Alaikum! I am **Amanah AI**, your intelligent Shariah-compliant investment companion for the Nigerian Exchange (NGX). 

How can I assist you with your investment analysis today? I am built to help you with:
- **Halal Screening**: Financial debt, interest, and liquidity audit parameters
- **Recovery Intelligence**: Quantifying performance turnaround probabilities
- **Smart Averaging**: Calculating cost-averaging opportunities
- **Investment Committee**: Simulating multi-agent strategic buy/sell arguments

*Note: Since we are in the initial framework layout phase, AI models are offline, but you can chat with my pre-built operational response simulation core!*`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }
];

export const useChatStore = create<ChatState>((set) => ({
  chatMessages: INITIAL_CHAT_MESSAGES,
  chatLoading: false,

  sendMessage: async (content) => {
    const userMsg: ChatMessage = {
      id: Math.random().toString(36).substring(7),
      sender: 'user',
      content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    set((state) => ({
      chatMessages: [...state.chatMessages, userMsg],
      chatLoading: true
    }));

    await new Promise((resolve) => setTimeout(resolve, 1500));

    let replyText = '';
    const query = content.toLowerCase();

    if (query.includes('halal') || query.includes('shariah') || query.includes('islamic')) {
      replyText = `**Shariah Screening Analysis (Amanah Core Engine)**

In Islamic finance, a stock is deemed Shariah-compliant if its core business is permissible (Halal) and it passes three primary financial ratio filters (usually a 33% or 5% maximum ceiling):

1. **Business Screening**: Must not deal in conventional banking (Riba), alcohol, pork, adult entertainment, gambling, or tobacco.
2. **Debt Leverage Ratio**: Interest-bearing debt over total assets (or market capitalization) must be **< 33%**. 
   - *Dangote Cement (DANGCEM)* is exceptionally compliant at **14.2%**.
   - *Jaiz Bank (JAIZBANK)*, being a dedicated non-interest bank, is **0.0%**.
3. **Cash & Receivables**: Liquidity must not exceed **33%** of total assets in the form of interest-earning accounts.
4. **Interest Purification**: Any minor interest income (must be **< 5%** of gross revenue) must be purged/cleansed by donating it to charity.

Would you like me to inspect a specific NGX ticker's Shariah audit breakdown?`;
    } else if (query.includes('dangote') || query.includes('dangcem')) {
      replyText = `**Amanah AI Analysis on Dangote Cement PLC (DANGCEM)**

DANGCEM is currently trading at **₦1,120.00**, representing a **+10.89%** daily change. 

**Islamic Investment View**:
- **Compliance Status**: **Halal** (Fully compliant)
- **Debt-to-Assets**: **14.2%** (Threshold: 33%)
- **Purification Factor**: **1.4%** of dividends should be purified.

**AI Operational Outlook**:
- **Recovery Score**: **84/100** (Very Strong)
- **AI Recommendation**: **Buy**
- **Catalyst**: Robust domestic infrastructure bill spending and strategic cement export pipelines across Sub-Saharan Africa.

Would you like to examine its full Shariah compliance dashboard in the holdings view?`;
    } else if (query.includes('jaiz') || query.includes('jaizbank')) {
      replyText = `**Amanah AI Analysis on Jaiz Bank PLC (JAIZBANK)**

JAIZBANK is trading at **₦9.45**, up **+6.78%** today.

**Islamic Investment View**:
- **Compliance Status**: **Halal (Benchmark)**. 
- **Structure**: Operating under 100% non-interest banking principles. It does not engage in lending for interest, using ethical profit-sharing alternatives (Mudarabah, Musharakah) instead.

**Financial Performance**:
- **Return on Equity (ROE)**: **> 22%**
- **AI Recommendation**: **Buy**
- **Valuation Score**: **91/100** (Extremely attractive at 8.2x PE ratio)

Jaiz Bank is the gold standard for ethical finance in Nigeria. It is highly recommended for growth-oriented halal portfolios.`;
    } else if (query.includes('portfolio') || query.includes('performance')) {
      const stats = usePortfolioStore.getState().getPortfolioStats();
      const settings = useSettingsStore.getState().settings;
      const symbol = settings.currency === 'NGN' ? '₦' : '$';
      const currencyRate = settings.currency === 'NGN' ? 1 : 0.00065;
      
      replyText = `**Your Portfolio Health & Allocation Intelligence**

Here is your current Shariah-compliant portfolio breakdown:
- **Total Value**: ${symbol}${(stats.totalValue * currencyRate).toLocaleString('en-US', { minimumFractionDigits: 2 })}
- **Total Capital Invested**: ${symbol}${(stats.totalCost * currencyRate).toLocaleString('en-US', { minimumFractionDigits: 2 })}
- **Total Unrealized Profit/Loss**: ${stats.totalProfitLoss >= 0 ? '+' : ''}${symbol}${(stats.totalProfitLoss * currencyRate).toLocaleString('en-US', { minimumFractionDigits: 2 })} (${stats.totalProfitLossPercent.toFixed(2)}%)
- **Portfolio Halal Ratio**: **100% Halal** 🌿
- **Weighted Recovery Score**: **${stats.weightedRecoveryScore.toFixed(1)}/100**

**Optimization Tip**: Your highest allocation is currently in Dangote Cement. To build a more resilient portfolio, consider cost averaging Jaiz Bank or exploring other agricultural assets like Okomu Oil to balance your sectoral distribution.`;
    } else {
      replyText = `Thank you for your question. As we are in **Phase 1 (Foundation & Architecture)** of **Amanah AI**, my live LLM connections are undergoing testing. 

However, my underlying data structure is fully prepared to digest this query and interface with:
1. **The Islamic Investment Committee** (multi-agent consensus)
2. **The Recovery Intelligence Engine** (turnaround financial modeling)
3. **The Halal Compliance Engine** (quarterly NGX filings scraper)

Feel free to ask about "Halal standards", "Dangote Cement", "Jaiz Bank", or "portfolio" to trigger specialized mock intelligence modules!`;
    }

    const assistantMsg: ChatMessage = {
      id: Math.random().toString(36).substring(7),
      sender: 'assistant',
      content: replyText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    set((state) => ({
      chatMessages: [...state.chatMessages, assistantMsg],
      chatLoading: false
    }));
  },

  clearChat: () => {
    set({ chatMessages: INITIAL_CHAT_MESSAGES });
  },
}));
