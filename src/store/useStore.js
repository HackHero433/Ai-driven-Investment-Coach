import { create } from 'zustand';
import { STOCKS, PORTFOLIO, NEWS, AI_INSIGHTS, AI_RECOMMENDATIONS, MARKET_INDICES, SECTORS } from '../backend/stocks';
import { generatePortfolioHistory, computeRiskMetrics, generatePriceHistory } from '../backend/generator';

// Initial data processing
const portfolioDays = 180;
const portfolioHistory = generatePortfolioHistory(PORTFOLIO.holdings, STOCKS, portfolioDays);
const currentStatus = portfolioHistory[portfolioHistory.length - 1];

// Calculate simple allocation data from PORTFOLIO.holdings
const allocationMap = PORTFOLIO.holdings.reduce((acc, h) => {
  const stock = STOCKS[h.symbol];
  if (!stock) return acc;
  const sector = stock.sector;
  const value = h.shares * stock.price;
  acc[sector] = (acc[sector] || 0) + value;
  return acc;
}, {});

const totalValue = Object.values(allocationMap).reduce((a, b) => a + b, 0) + PORTFOLIO.cashBalance;
const allocationData = Object.entries(allocationMap).map(([name, value]) => ({
  name,
  value: +((value / totalValue) * 100).toFixed(1),
  color: SECTORS[name]?.color || '#cbd5e1'
}));

// Add cash to allocation
allocationData.push({
  name: 'Cash',
  value: +((PORTFOLIO.cashBalance / totalValue) * 100).toFixed(1),
  color: '#64748b'
});

const useStore = create((set) => ({
  // Core Portfolio State
  user: PORTFOLIO.owner,
  cashBalance: PORTFOLIO.cashBalance,
  holdings: PORTFOLIO.holdings.map(h => ({
    ...h,
    ...STOCKS[h.symbol]
  })),
  totalValue,
  pnl: currentStatus.pnl,
  pnlPct: currentStatus.pnlPct,
  portfolioHistory,
  allocationData,
  
  // Market Data
  stocks: STOCKS,
  news: NEWS,
  indices: MARKET_INDICES,
  
  // AI Insights
  insights: AI_INSIGHTS,
  recommendations: AI_RECOMMENDATIONS,
  healthScore: 84, // Can be computed based on risk metrics later
  
  // Behavior State
  behaviorData: {
    persona: 'The Disciplined Sage',
    consistency: 92,
    shieldCount: 4,
  },
  
  // UI State
  guardrailWarning: false,
  
  // Actions
  triggerGuardrail: () => set({ guardrailWarning: true }),
  clearGuardrail: () => set({ guardrailWarning: false }),
}));

export default useStore;
