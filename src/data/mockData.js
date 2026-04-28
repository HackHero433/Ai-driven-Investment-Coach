export const mockPortfolioData = [
  { name: 'Jan', value: 40000, pnl: 1200 },
  { name: 'Feb', value: 42000, pnl: 2000 },
  { name: 'Mar', value: 38000, pnl: -4000 },
  { name: 'Apr', value: 45000, pnl: 7000 },
  { name: 'May', value: 48000, pnl: 3000 },
  { name: 'Jun', value: 52000, pnl: 4000 },
  { name: 'Jul', value: 55000, pnl: 3000 },
];

export const mockAllocationData = [
  { name: 'Stocks', value: 60, color: '#00f3ff' },
  { name: 'Crypto', value: 15, color: '#b026ff' },
  { name: 'Bonds', value: 15, color: '#3b82f6' },
  { name: 'Cash', value: 10, color: '#10b981' },
];

export const mockBehaviorData = {
  persona: 'Panic Seller',
  emoji: '😨',
  description: 'You tend to sell assets quickly when the market drops, locking in losses instead of holding for recovery.',
  stats: [
    { label: 'Avg Holding Time', value: '14 Days', progress: 20, color: 'bg-red-500' },
    { label: 'Loss Reaction', value: 'High', progress: 85, color: 'bg-orange-500' },
    { label: 'Trade Frequency', value: 'Very High', progress: 90, color: 'bg-purple-500' },
  ]
};

export const insights = [
  { title: 'Risk Level', value: 'Aggressive', icon: 'Flame', color: 'text-orange-500' },
  { title: 'Diversification', value: 'Good', icon: 'PieChart', color: 'text-green-500' },
  { title: 'Market Sentiment', value: 'Bullish', icon: 'TrendingUp', color: 'text-blue-500' },
];
