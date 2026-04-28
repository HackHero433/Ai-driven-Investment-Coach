import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { Settings2, Plus, Star, Eye, TrendingUp, Bookmark } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ScrollReveal from '../components/ui/ScrollReveal';
import PageTransition from '../components/ui/PageTransition';

import useStore from '../store/useStore';

const COLORS = ['#14b8a6', '#8b5cf6', '#d4af37', '#f43f5e', '#64748b'];

// Mock Data — UNCHANGED logic
const MOCK_IDEAS = [
  { symbol: 'HDFCBANK', name: 'HDFC Bank Ltd', score: 94, reason: 'Strong fundamentals, consistent ROE. Fills private banking gap in your portfolio.', sector: 'Banking' },
  { symbol: 'NIFTYBEES', name: 'Nippon Nifty 50 ETF', score: 88, reason: 'Provides baseline stability with broad market exposure at minimal cost.', sector: 'ETF' },
  { symbol: 'TITAN', name: 'Titan Company Ltd', score: 82, reason: 'High growth potential in consumer discretionary. Strong brand moat.', sector: 'Consumer' },
  { symbol: 'ASIANPAINT', name: 'Asian Paints Ltd', score: 78, reason: 'Market leader with consistent cash flows. Good defensive pick.', sector: 'Paints' },
];

export default function Discover() {
  const { recommendations } = useStore();
  const [activeTab, setActiveTab] = useState('opportunities');
  const [risk, setRisk] = useState('Moderate');
  const [horizon, setHorizon] = useState('Long Term (5+ yrs)');
  const [capital, setCapital] = useState('5,00,000');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showPlan, setShowPlan] = useState(false);
  const [watchlist, setWatchlist] = useState({});

  const handleGenerate = (e) => {
    e.preventDefault();
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowPlan(true);
    }, 1500);
  };

  const toggleWatchlist = (symbol) => {
    setWatchlist(prev => ({ ...prev, [symbol]: !prev[symbol] }));
  };

  const chartData = [
    { name: 'Large Cap', value: risk === 'Aggressive' ? 25 : 40 },
    { name: 'Mid Cap', value: risk === 'Aggressive' ? 30 : 25 },
    { name: 'Small Cap', value: risk === 'Aggressive' ? 25 : 10 },
    { name: 'Debt/Gold', value: risk === 'Aggressive' ? 10 : 20 },
    { name: 'International', value: risk === 'Aggressive' ? 10 : 5 },
  ];

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <ScrollReveal>
          <div className="mb-10 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center">
                <Star className="w-6 h-6" style={{ color: '#d4af37' }} />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900" style={{ fontFamily: 'var(--font-heading)' }}>
                  Discover Opportunities
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  AI generates an allocation plan designed to complement your current holdings.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid lg:grid-cols-12 gap-6">

          {/* Input Parameters */}
          <div className="lg:col-span-4">
            <ScrollReveal>
              <Card className="p-6 bg-white/80 sticky top-24">
                <h3 className="text-base font-bold mb-6 flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  <Settings2 className="w-5 h-5 text-gray-400" />
                  Parameters
                </h3>

                <form onSubmit={handleGenerate} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Available Capital (₹)</label>
                    <input
                      type="text"
                      value={capital}
                      onChange={(e) => setCapital(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all font-mono-data text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Risk Tolerance</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Conservative', 'Moderate', 'Aggressive'].map(r => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRisk(r)}
                          className={`py-2 px-3 rounded-xl text-xs font-bold transition-all ${
                            risk === r
                              ? 'bg-gray-900 text-white shadow-md'
                              : 'bg-gray-50 text-gray-600 border border-gray-200 hover:bg-gray-100'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">Time Horizon</label>
                    <select
                      value={horizon}
                      onChange={(e) => setHorizon(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-3 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all text-sm"
                    >
                      <option>Short Term (0-2 yrs)</option>
                      <option>Medium Term (2-5 yrs)</option>
                      <option>Long Term (5+ yrs)</option>
                    </select>
                  </div>

                  <Button type="submit" className="w-full" disabled={isGenerating}>
                    {isGenerating ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-smooth-spin" />
                        Computing...
                      </span>
                    ) : 'Generate Plan'}
                  </Button>
                </form>
              </Card>
            </ScrollReveal>
          </div>

          {/* Results */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {showPlan ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="space-y-6"
                >
                  {/* Allocation Chart */}
                  <ScrollReveal>
                    <Card className="p-6 bg-white/80">
                      <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="w-full md:w-1/2 h-[260px]">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={chartData}
                                innerRadius={65}
                                outerRadius={105}
                                paddingAngle={4}
                                dataKey="value"
                                stroke="none"
                                animationBegin={0}
                                animationDuration={1200}
                                animationEasing="ease-out"
                              >
                                {chartData.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                              </Pie>
                              <RechartsTooltip
                                contentStyle={{
                                  borderRadius: '12px',
                                  border: 'none',
                                  boxShadow: '0 8px 24px -4px rgba(0, 0, 0, 0.1)',
                                  fontFamily: 'var(--font-body)',
                                  fontSize: '13px',
                                }}
                                itemStyle={{ color: '#1f2937', fontWeight: 'bold' }}
                              />
                            </PieChart>
                          </ResponsiveContainer>
                        </div>

                        <div className="w-full md:w-1/2 space-y-4">
                          <h3 className="text-xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Target Allocation</h3>
                          <div className="space-y-3">
                            {chartData.map((item, idx) => (
                              <div key={item.name} className="flex items-center justify-between group">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-3 h-3 rounded-full shadow-sm" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                                  <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{item.name}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden hidden sm:block">
                                    <motion.div
                                      className="h-full rounded-full"
                                      style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                                      initial={{ width: 0 }}
                                      animate={{ width: `${item.value}%` }}
                                      transition={{ duration: 0.8, delay: 0.3 + idx * 0.1 }}
                                    />
                                  </div>
                                  <span className="font-bold font-mono-data text-sm w-8 text-right">{item.value}%</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </ScrollReveal>

                  {/* AI Picks */}
                  <ScrollReveal delay={0.1}>
                    <h3 className="text-xl font-bold pt-2 mb-1" style={{ fontFamily: 'var(--font-heading)' }}>Top AI Picks for You</h3>
                    <p className="text-sm text-gray-400 mb-5">Based on your risk profile and current portfolio gaps.</p>
                  </ScrollReveal>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {MOCK_IDEAS.map((idea, idx) => (
                      <ScrollReveal key={idea.symbol} delay={0.15 + idx * 0.08}>
                        <Card className="p-5 bg-white/90 h-full border border-gray-100/50">
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <div className="flex items-center gap-2 mb-0.5">
                                <h4 className="font-bold text-lg" style={{ fontFamily: 'var(--font-heading)' }}>{idea.symbol}</h4>
                                <span className="text-[10px] font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{idea.sector}</span>
                              </div>
                              <span className="text-xs text-gray-500">{idea.name}</span>
                            </div>
                            <div className="flex flex-col items-end gap-1">
                              <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-100">
                                {idea.score}/100
                              </span>
                            </div>
                          </div>

                          {/* Score bar */}
                          <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden mb-3">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-teal-400 to-teal-500"
                              initial={{ width: 0 }}
                              animate={{ width: `${idea.score}%` }}
                              transition={{ duration: 0.8, delay: 0.4 + idx * 0.1 }}
                            />
                          </div>

                          <p className="text-sm text-gray-500 mb-4 leading-relaxed">{idea.reason}</p>

                          <div className="flex gap-2">
                            <Button
                              variant={watchlist[idea.symbol] ? 'secondary' : 'outline'}
                              size="sm"
                              className="flex-1 text-xs"
                              icon={watchlist[idea.symbol] ? Bookmark : Plus}
                              onClick={() => toggleWatchlist(idea.symbol)}
                            >
                              {watchlist[idea.symbol] ? 'Watching' : 'Add to Watchlist'}
                            </Button>
                          </div>
                        </Card>
                      </ScrollReveal>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[400px] flex items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl bg-white/20 backdrop-blur-sm"
                >
                  <div className="text-center text-gray-400 px-6">
                    <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
                      <Eye className="w-8 h-8 text-gray-300" />
                    </div>
                    <p className="font-semibold mb-1">No plan generated yet</p>
                    <p className="text-sm">Adjust parameters and hit Generate to see AI recommendations.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
