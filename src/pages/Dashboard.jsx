import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Wallet, Activity, ShieldCheck, ArrowUpRight, ArrowDownRight, IndianRupee } from 'lucide-react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import CircularProgress from '../components/ui/CircularProgress';
import ScrollReveal from '../components/ui/ScrollReveal';
import PageTransition from '../components/ui/PageTransition';

export default function Dashboard() {
  const { 
    user, 
    totalValue, 
    pnlPct, 
    portfolioHistory, 
    allocationData, 
    healthScore,
    behaviorData
  } = useStore();

  // Format currency
  const formatCurrency = (val) => new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(val);

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'var(--font-heading)' }}>
              Executive Summary
            </h1>
            <p className="text-sm text-gray-500 mt-1">Welcome back, {user.split(' ')[0]}. Your portfolio is looking healthy today.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="glass px-4 py-2 rounded-xl flex items-center gap-2 border border-gray-100">
              <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
              <span className="text-xs font-bold text-gray-600">Market Open: NYSE/NASDAQ</span>
            </div>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Main Portfolio Chart - 8 cols */}
          <div className="md:col-span-8 h-full">
            <ScrollReveal>
              <Card className="p-6 h-full bg-white/80">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Portfolio Performance</h3>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-3xl font-bold text-gray-900 font-heading">{formatCurrency(totalValue)}</span>
                      <span className={`text-sm font-bold flex items-center ${pnlPct >= 0 ? 'text-teal-600' : 'text-rose-600'}`}>
                        {pnlPct >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />} 
                        {Math.abs(pnlPct).toFixed(2)}%
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {['1W', '1M', '3M', '1Y', 'ALL'].map(t => (
                      <button key={t} className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${t === '1M' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={portfolioHistory}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9ca3af'}} dy={10} hide={true} />
                      <YAxis hide domain={['auto', 'auto']} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 24px -4px rgba(0, 0, 0, 0.1)', fontSize: '12px' }}
                      />
                      <Area type="monotone" dataKey="value" stroke="#14b8a6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" animationDuration={1500} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </ScrollReveal>
          </div>

          {/* AI Health Score - 4 cols */}
          <div className="md:col-span-4 h-full">
            <ScrollReveal delay={0.1}>
              <Card className="p-6 h-full bg-white/80 flex flex-col items-center justify-center text-center">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">AI Health Score</h3>
                <CircularProgress value={healthScore} size={180} strokeWidth={12} color="teal" />
                <div className="mt-6">
                  <p className="text-gray-900 font-bold">{healthScore > 80 ? 'Excellent Standing' : 'Good Standing'}</p>
                  <p className="text-xs text-gray-500 mt-1 max-w-[200px]">Your portfolio is well-balanced. Minimal risk detected in current exposure.</p>
                </div>
                <button className="mt-6 w-full py-2.5 rounded-xl border border-gray-100 text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all">
                  Improve Score
                </button>
              </Card>
            </ScrollReveal>
          </div>

          {/* Asset Allocation - 4 cols */}
          <div className="md:col-span-4">
            <ScrollReveal delay={0.2}>
              <Card className="p-6 bg-white/80">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Allocation</h3>
                <div className="h-[200px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={allocationData}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                        animationDuration={1200}
                      >
                        {allocationData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-2 mt-4">
                  {allocationData.map(item => (
                    <div key={item.name} className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-gray-600">{item.name}</span>
                      </div>
                      <span className="font-bold text-gray-900">{item.value}%</span>
                    </div>
                  ))}
                </div>
              </Card>
            </ScrollReveal>
          </div>

          {/* Behavior Persona - 4 cols */}
          <div className="md:col-span-4">
            <ScrollReveal delay={0.3}>
              <Card className="p-6 bg-gradient-to-br from-violet-50/50 to-white border-violet-100">
                <h3 className="text-xs font-bold text-violet-600 uppercase tracking-widest mb-4">Persona</h3>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-violet-100 flex items-center justify-center text-2xl">
                    🧙‍♂️
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900 font-heading">{behaviorData.persona}</p>
                    <p className="text-[10px] text-violet-500 font-bold uppercase tracking-widest">Consistency: {behaviorData.consistency}%</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">
                  You rarely trade on emotion and follow your long-term plan with high fidelity. Your FOMO resistance is in the top 5% of users.
                </p>
                <div className="mt-6 p-3 bg-white rounded-xl border border-violet-100 text-[10px] flex items-center gap-2">
                  <ShieldCheck className="w-3 h-3 text-violet-600" />
                  <span className="font-bold text-violet-700">Protected by {behaviorData.shieldCount} active Guardrails</span>
                </div>
              </Card>
            </ScrollReveal>
          </div>

          {/* Recent Activity - 4 cols */}
          <div className="md:col-span-4">
            <ScrollReveal delay={0.4}>
              <Card className="p-6 bg-white/80 h-full">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {[
                    { symbol: 'PLTR', date: 'Apr 21', type: 'BUY', amount: '$11,320', status: 'Completed' },
                    { symbol: 'AAPL', date: 'Apr 10', type: 'BUY', amount: '$9,605', status: 'Completed' },
                    { symbol: 'TSLA', date: 'Mar 15', type: 'SELL', amount: '$8,196', status: 'Completed' },
                  ].map((trade, i) => (
                    <div key={i} className="flex justify-between items-center group">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold ${trade.type === 'BUY' ? 'bg-teal-50 text-teal-600' : 'bg-rose-50 text-rose-600'}`}>
                          {trade.type[0]}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-gray-900">{trade.symbol}</p>
                          <p className="text-[10px] text-gray-400">{trade.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs font-bold text-gray-900">{trade.amount}</p>
                        <p className="text-[10px] text-teal-500 font-bold uppercase tracking-widest">{trade.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-6 w-full py-2 rounded-xl text-[10px] font-bold text-gray-400 hover:text-gray-600 transition-all uppercase tracking-widest">
                  View Full History
                </button>
              </Card>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
