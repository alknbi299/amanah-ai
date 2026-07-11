/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Stock, Holding, ShariahComplianceDetails, HistoricalSignal } from '../types';

export const MOCK_STOCKS: Stock[] = [
  {
    ticker: 'DANGCEM',
    name: 'Dangote Cement PLC',
    sector: 'Industrial Goods',
    industry: 'Building Materials',
    halalStatus: 'Halal',
    halalReason: 'Core operations are Shariah compliant. All interest-bearing debt and interest income ratios are well within Islamic financial limits.',
    currentPrice: 1120.00,
    prevClose: 1010.00,
    change: 110.00,
    changePercent: 10.89,
    currency: 'NGN',
    volume: 1245000,
    marketCap: 19080000000000, // ~19T NGN
    dividendYield: 2.68,
    peRatio: 18.4,
    description: 'Dangote Cement PLC is Sub-Saharan Africa\'s leading cement producer, with a fully integrated quarry-to-customer operation. It has an operational capacity of 51.6Mta across 10 countries.',
    
    // Future Architecture Metrics
    recoveryScore: 84,
    confidenceScore: 92,
    catalystScore: 78,
    technicalScore: 81,
    fundamentalScore: 89,
    valuationScore: 72,
    recommendation: 'Buy',
    aiRecommendationReason: 'Dangote Cement is well-positioned for Nigeria\'s planned infrastructure ramp-up. It has robust margins and strong pricing power. Shariah compliance ratio is exceptional with debt-to-assets at 14.2% (well below the 33% maximum limit) and cash ratios comfortably aligned.',
    sentiment: 'Bullish',
    historicalSignals: [
      { date: '2026-06-15', type: 'BUY', price: 1018.80, reason: 'Q2 earnings beat expectations, robust cement export numbers, and debt leverage decreased further.' },
      { date: '2026-04-02', type: 'HOLD', price: 950.00, reason: 'Seasonal rains in West Africa impacting construction speed, structural long-term growth story remains intact.' }
    ],
    shariahComplianceDetails: {
      primaryActivity: 'Manufacturing and sales of cement products (Permissible)',
      debtToEquityRatio: 14.2, // standard Shariah ceiling: 33%
      interestIncomeRatio: 1.4, // standard Shariah ceiling: 5%
      cashAndInterestReceivablesRatio: 12.8, // standard Shariah ceiling: 33%
      lastAuditDate: '2026-06-01'
    }
  },
  {
    ticker: 'MTNN',
    name: 'MTN Nigeria Communications PLC',
    sector: 'ICT',
    industry: 'Telecommunications Services',
    halalStatus: 'Halal',
    halalReason: 'Services are permissible. Primary interest-bearing debt and non-compliant cash investments meet global AAOIFI Shariah screening criteria.',
    currentPrice: 780.00,
    prevClose: 812.00,
    change: -32.00,
    changePercent: -3.94,
    currency: 'NGN',
    volume: 3890200,
    marketCap: 15870000000000,
    dividendYield: 5.12,
    peRatio: 15.1,
    description: 'MTN Nigeria is the largest mobile operator in Nigeria, offering cellular network access, broadband, enterprise solutions, digital services, and mobile financial services (MoMo PSB).',
    
    // Future Architecture Metrics
    recoveryScore: 76,
    confidenceScore: 85,
    catalystScore: 82,
    technicalScore: 48,
    fundamentalScore: 79,
    valuationScore: 84,
    recommendation: 'Hold',
    aiRecommendationReason: 'FX losses from foreign-currency denominated leases have pressured recent net income, prompting a short-term margin contraction. However, data revenue growth (+24% YoY) and active MoMo wallet expansion present powerful recovery catalysts. Shariah compliance remains fully intact with compliant debt levels.',
    sentiment: 'Neutral',
    historicalSignals: [
      { date: '2026-06-28', type: 'HOLD', price: 795.00, reason: 'Technical trend indicators dipped below the 50-day moving average amid macro FX volatility.' },
      { date: '2026-05-10', type: 'BUY', price: 830.00, reason: 'MoMo PSB user acquisition accelerated, widening the digital fintech runway.' }
    ],
    shariahComplianceDetails: {
      primaryActivity: 'Provision of voice, data, and digital services (Permissible)',
      debtToEquityRatio: 28.4,
      interestIncomeRatio: 2.1,
      cashAndInterestReceivablesRatio: 19.3,
      lastAuditDate: '2026-06-15'
    }
  },
  {
    ticker: 'BUAFOODS',
    name: 'BUA Foods PLC',
    sector: 'Consumer Goods',
    industry: 'Food Products',
    halalStatus: 'Halal',
    halalReason: 'Engaged in ethical food production and processing. Shariah financial ratios are highly compliant.',
    currentPrice: 985.00,
    prevClose: 910.00,
    change: 75.00,
    changePercent: 8.24,
    currency: 'NGN',
    volume: 924500,
    marketCap: 17730000000000,
    dividendYield: 1.85,
    peRatio: 24.6,
    description: 'BUA Foods is a leading food business company in Nigeria, focused on sugar refining, flour milling, pasta manufacturing, rice processing, and edible oil production.',
    
    // Future Architecture Metrics
    recoveryScore: 90,
    confidenceScore: 88,
    catalystScore: 85,
    technicalScore: 89,
    fundamentalScore: 92,
    valuationScore: 55,
    recommendation: 'Buy',
    aiRecommendationReason: 'Robust demand for staple goods, domestic supply substitution, and integrated milling capacity are driving peak revenue growth. Although trading at a premium valuation, the high fundamental score and clean Shariah balance sheet with extremely low interest-bearing debt of 8.6% make BUAFOODS a premium choice.',
    sentiment: 'Bullish',
    historicalSignals: [
      { date: '2026-06-20', type: 'BUY', price: 925.00, reason: 'Expansion of Port Harcourt pasta lines and commissioning of the integrated sugar estate in Lafiagi.' }
    ],
    shariahComplianceDetails: {
      primaryActivity: 'Refining, processing, and distribution of staple food items (Permissible)',
      debtToEquityRatio: 8.6,
      interestIncomeRatio: 0.8,
      cashAndInterestReceivablesRatio: 7.9,
      lastAuditDate: '2026-05-25'
    }
  },
  {
    ticker: 'JAIZBANK',
    name: 'Jaiz Bank PLC',
    sector: 'Financial Services',
    industry: 'Non-Interest Banking',
    halalStatus: 'Halal',
    halalReason: 'Nigeria\'s pioneer and premier fully non-interest (Islamic) commercial bank, governed 100% by Shariah rules and audited by a dedicated Shariah Advisory Board.',
    currentPrice: 9.45,
    prevClose: 8.85,
    change: 0.60,
    changePercent: 6.78,
    currency: 'NGN',
    volume: 18450000,
    marketCap: 345000000000, // 345B NGN
    dividendYield: 4.80,
    peRatio: 8.2,
    description: 'Jaiz Bank PLC is Nigeria\'s premier non-interest bank, established in 2012 to provide ethical, equitable, and socially responsible banking solutions. Its entire operation is verified Halal, free of Riba (interest), Gharar (uncertainty), and Maysir (gambling).',
    
    // Future Architecture Metrics
    recoveryScore: 95,
    confidenceScore: 96,
    catalystScore: 90,
    technicalScore: 78,
    fundamentalScore: 95,
    valuationScore: 91,
    recommendation: 'Buy',
    aiRecommendationReason: 'Jaiz Bank stands as the ultimate benchmark for Shariah compliance in West Africa. Operational returns (ROE > 22%) are exceptional due to high demand for Islamic finance, low cost of deposits, and expansion of ethical financing models like Murabaha, Istisna\'a, and Ijara. Unbeatable valuation with an 8.2x PE ratio.',
    sentiment: 'Bullish',
    historicalSignals: [
      { date: '2026-07-01', type: 'BUY', price: 9.10, reason: 'Rating upgrade to BBB+ with stable outlook due to solid asset quality and expanding digital banking footprints.' },
      { date: '2026-04-12', type: 'BUY', price: 8.50, reason: 'Shariah Advisory Board confirmed 100% clean operations with zero non-permissible earnings in the annual audit.' }
    ],
    shariahComplianceDetails: {
      primaryActivity: 'Full Shariah-compliant non-interest banking (Permissible)',
      debtToEquityRatio: 0.0, // Zero interest-bearing debt
      interestIncomeRatio: 0.0, // Zero interest-based revenue (earns from profit sharing / fees)
      cashAndInterestReceivablesRatio: 0.0, // Zero interest-based receivables
      lastAuditDate: '2026-06-30'
    }
  },
  {
    ticker: 'NASCON',
    name: 'NASCON Allied Industries PLC',
    sector: 'Consumer Goods',
    industry: 'Food Products: Diversified',
    halalStatus: 'Halal',
    halalReason: 'Engaged in the refining and marketing of household salt and food seasonings. Financial leverage standards are compliant with Shariah criteria.',
    currentPrice: 185.00,
    prevClose: 198.00,
    change: -13.00,
    changePercent: -6.57,
    currency: 'NGN',
    volume: 1105000,
    marketCap: 490000000000,
    dividendYield: 6.49,
    peRatio: 11.8,
    description: 'NASCON Allied Industries PLC (formerly National Salt Company of Nigeria) is a subsidiary of Dangote Industries, specializing in industrial, culinary, and animal feed salt refining and seasoning products.',
    
    // Future Architecture Metrics
    recoveryScore: 82,
    confidenceScore: 80,
    catalystScore: 68,
    technicalScore: 40,
    fundamentalScore: 84,
    valuationScore: 78,
    recommendation: 'Hold',
    aiRecommendationReason: 'Short-term consolidation as distribution costs increase due to high logistics fuel prices in Nigeria. However, with solid dividend yield and robust market share in culinary salts, it remains a fantastic defensive holding. Safe debt ratios (debt-to-assets at 11.2%).',
    sentiment: 'Neutral',
    historicalSignals: [
      { date: '2026-06-10', type: 'HOLD', price: 195.00, reason: 'Margin pressure on seasoned lines due to input cost volatility.' }
    ],
    shariahComplianceDetails: {
      primaryActivity: 'Refining and packaging culinary salt and seasonings (Permissible)',
      debtToEquityRatio: 11.2,
      interestIncomeRatio: 1.1,
      cashAndInterestReceivablesRatio: 15.6,
      lastAuditDate: '2026-05-10'
    }
  },
  {
    ticker: 'OKOMUOIL',
    name: 'Okomu Oil Palm Company PLC',
    sector: 'Agriculture',
    industry: 'Crop Production',
    halalStatus: 'Halal',
    halalReason: 'Ethical agricultural production of palm oil and rubber products. No Shariah-restricted crop types. Debt and cash accounts fit the permissible financial ratios.',
    currentPrice: 1750.00,
    prevClose: 1630.00,
    change: 120.00,
    changePercent: 7.36,
    currency: 'NGN',
    volume: 312000,
    marketCap: 1670000000000,
    dividendYield: 4.25,
    peRatio: 14.8,
    description: 'The Okomu Oil Palm Company PLC is a major agricultural player in Nigeria, operating oil palm and rubber plantations, palm oil mills, and agricultural equipment rentals.',
    
    // Future Architecture Metrics
    recoveryScore: 88,
    confidenceScore: 90,
    catalystScore: 80,
    technicalScore: 85,
    fundamentalScore: 91,
    valuationScore: 68,
    recommendation: 'Buy',
    aiRecommendationReason: 'Exceptional tailwinds from global crude palm oil pricing and high domestic demand due to border restrictions on oil imports. Solid dividend track record. Leverage is highly disciplined, with a Shariah compliant debt ratio of 16.5%.',
    sentiment: 'Bullish',
    historicalSignals: [
      { date: '2026-06-05', type: 'BUY', price: 1618.90, reason: 'Record export revenues reported and expansion of plantation acreage.' }
    ],
    shariahComplianceDetails: {
      primaryActivity: 'Cultivation and processing of palm oil and rubber (Permissible)',
      debtToEquityRatio: 16.5,
      interestIncomeRatio: 0.5,
      cashAndInterestReceivablesRatio: 11.4,
      lastAuditDate: '2026-06-20'
    }
  },
  {
    ticker: 'ZENITHBANK',
    name: 'Zenith Bank PLC',
    sector: 'Financial Services',
    industry: 'Commercial Banking',
    halalStatus: 'Non-Halal',
    halalReason: 'Engaged in conventional commercial banking. The primary source of revenue is interest (Riba) derived from conventional lending, which is strictly prohibited under Islamic law.',
    currentPrice: 42.50,
    prevClose: 43.00,
    change: -0.50,
    changePercent: -1.16,
    currency: 'NGN',
    volume: 24500000,
    marketCap: 1334000000000,
    dividendYield: 9.41,
    peRatio: 4.2,
    description: 'Zenith Bank PLC is a leading commercial bank in Nigeria and Anglophone West Africa, providing financial services to corporate, commercial, and retail segments. It is a conventional financial institution.',
    
    // Future Architecture Metrics
    recoveryScore: 62,
    confidenceScore: 78,
    catalystScore: 55,
    technicalScore: 52,
    fundamentalScore: 85,
    valuationScore: 92,
    recommendation: 'Under Review',
    aiRecommendationReason: 'While highly profitable with conventional banking metrics, ZENITHBANK fails the primary activity screen of Shariah compliance, as over 90% of its operating income is derived from conventional interest (Riba). This stock cannot be included in a Halal portfolio and is filtered out.',
    sentiment: 'Neutral',
    shariahComplianceDetails: {
      primaryActivity: 'Conventional interest-bearing retail & corporate banking (Prohibited)',
      debtToEquityRatio: 92.5, // Exceeds threshold
      interestIncomeRatio: 84.6, // Exceeds threshold
      cashAndInterestReceivablesRatio: 88.0, // Exceeds threshold
      lastAuditDate: '2026-06-01'
    }
  },
  {
    ticker: 'GUINNESS',
    name: 'Guinness Nigeria PLC',
    sector: 'Consumer Goods',
    industry: 'Brewers & Distillers',
    halalStatus: 'Non-Halal',
    halalReason: 'Engaged in the manufacture, marketing, and sale of alcoholic beverages, which is explicitly prohibited under Shariah guidelines.',
    currentPrice: 65.00,
    prevClose: 64.80,
    change: 0.20,
    changePercent: 0.31,
    currency: 'NGN',
    volume: 540000,
    marketCap: 142000000000,
    dividendYield: 0.00,
    peRatio: -12.4,
    description: 'Guinness Nigeria PLC is a subsidiary of Diageo PLC, engaged in brewing and marketing of alcoholic beverages, stouts, and other lagers, alongside non-alcoholic malt drinks.',
    
    // Future Architecture Metrics
    recoveryScore: 45,
    confidenceScore: 50,
    catalystScore: 40,
    technicalScore: 45,
    fundamentalScore: 35,
    valuationScore: 48,
    recommendation: 'Sell',
    aiRecommendationReason: 'Guinness Nigeria is disqualified from investment based on ethical sector restrictions. Additionally, it faces high input cost pressures and foreign exchange losses on imported raw materials. Not suitable for Islamic investing.',
    sentiment: 'Bearish',
    shariahComplianceDetails: {
      primaryActivity: 'Brewing and distribution of alcoholic beverages (Prohibited)',
      debtToEquityRatio: 45.2,
      interestIncomeRatio: 4.8,
      cashAndInterestReceivablesRatio: 22.3,
      lastAuditDate: '2026-05-15'
    }
  },
  {
    ticker: 'UNILEVER',
    name: 'Unilever Nigeria PLC',
    sector: 'Consumer Goods',
    industry: 'Personal & Household Products',
    halalStatus: 'Halal',
    halalReason: 'Manufacturing permissible home and personal care goods. Financial debt leverage and cash holdings comply perfectly with Islamic investment criteria.',
    currentPrice: 19.20,
    prevClose: 18.90,
    change: 0.30,
    changePercent: 1.59,
    currency: 'NGN',
    volume: 1420000,
    marketCap: 110000000000,
    dividendYield: 3.91,
    peRatio: 13.2,
    description: 'Unilever Nigeria PLC is engaged in the manufacturing and marketing of nutrition, home care, and beauty & personal care brands such as Close Up, Pepsodent, Knorr, and Sunlight.',
    
    // Future Architecture Metrics
    recoveryScore: 80,
    confidenceScore: 82,
    catalystScore: 72,
    technicalScore: 68,
    fundamentalScore: 81,
    valuationScore: 74,
    recommendation: 'Buy',
    aiRecommendationReason: 'Successful restructuring of products and portfolio rationalization has led to improved operating cash flows. Clean balance sheet with debt well below the 33% threshold. Permissible consumer products sector makes it a stable halal choice.',
    sentiment: 'Bullish',
    shariahComplianceDetails: {
      primaryActivity: 'Manufacturing and sales of personal care, hygiene, and nutrition products (Permissible)',
      debtToEquityRatio: 12.1,
      interestIncomeRatio: 1.2,
      cashAndInterestReceivablesRatio: 14.8,
      lastAuditDate: '2026-05-30'
    }
  }
];

export const PRELOADED_HOLDINGS: Holding[] = [
  {
    stockTicker: 'DANGCEM',
    units: 202,
    averageCost: 1018.80,
    purchaseDate: '2026-01-10'
  },
  {
    stockTicker: 'MTNN',
    units: 29,
    averageCost: 807.00,
    purchaseDate: '2026-02-14'
  },
  {
    stockTicker: 'BUAFOODS',
    units: 46,
    averageCost: 918.60,
    purchaseDate: '2026-03-05'
  },
  {
    stockTicker: 'JAIZBANK',
    units: 2100,
    averageCost: 8.97,
    purchaseDate: '2026-01-20'
  },
  {
    stockTicker: 'NASCON',
    units: 35,
    averageCost: 200.00,
    purchaseDate: '2026-04-18'
  },
  {
    stockTicker: 'OKOMUOIL',
    units: 12,
    averageCost: 1618.90,
    purchaseDate: '2026-05-02'
  }
];
