import { motion } from 'framer-motion';
import { Activity, Clock, AlertCircle, CheckCircle2, Target } from 'lucide-react';
import useStore from '../store/useStore';
import Card from '../components/ui/Card';
import CircularProgress from '../components/ui/CircularProgress';
import ScrollReveal from '../components/ui/ScrollReveal';
import PageTransition from '../components/ui/PageTransition';

// Data — UNCHANGED
const TIMELINE = [
  { id: 1, date: 'Today, 10:30 AM', action: 'Attempted to buy GME', aiReaction: 'Blocked (FOMO Guardrail)', type: 'warning' },
  { id: 2, date: 'Yesterday', action: 'Sold NVDA (-5% dip)', aiReaction: 'Identified as Panic Selling', type: 'danger' },
  { id: 3, date: 'Mar 15', action: 'Rebalanced Portfolio', aiReaction: 'Excellent adherence to plan', type: 'success' },
  { id: 4, date: 'Mar 10', action: 'Added SIP to NIFTY 50 ETF', aiReaction: 'Disciplined long-term move', type: 'success' },
  { id: 5, date: 'Mar 5', action: 'Doubled position in TATAMOTORS after crash', aiReaction: 'Revenge trading detected', type: 'danger' },
];

const BIASES = [
  { name: 'Panic Selling', severity: 82, level: 'High', color: 'rose', desc: 'You tend to exit positions when the market drops more than 3% in a single day.' },
  { name: 'FOMO Buying', severity: 55, level: 'Medium', color: 'amber', desc: 'Entering trades after a 10%+ run-up without technical support.' },
  { name: 'Revenge Trading', severity: 35, level: 'Low', color: 'blue', desc: 'Occasionally doubling down after a loss to "make it back".' },
];

export default function Coach() {
  const { insights } = useStore();

  return (
    <PageTransition>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10">
          <ScrollReveal>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900" style={{ fontFamily: 'var(--font-heading)' }}>
                  Behavioral Coach
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  Investing is 80% psychology. AI identifies emotional biases and coaches disciplined behavior.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* ===== LEFT COLUMN: Score & Biases ===== */}
          <div className="lg:col-span-1 space-y-6">
            <ScrollReveal>
              <Card className="p-8 flex flex-col items-center text-center bg-white/80">
                <h3 className="text-sm font-bold text-gray-500 mb-6 uppercase tracking-[0.12em]">Discipline Score</h3>
                <CircularProgress value={64} size={180} strokeWidth={14} />
                <p className="mt-6 text-gray-500 text-sm leading-relaxed">
                  Dropped <span className="text-rose-600 font-bold">12 points</span> this week due to reactive trading.
                </p>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <Card className="p-6 bg-rose-50/40 border-rose-100/50">
                <h3 className="text-base font-bold mb-5 text-rose-900 flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  <AlertCircle className="w-5 h-5" />
                  Top Biases Detected
                </h3>
                <div className="space-y-4">
                  {BIASES.map((bias, idx) => (
                    <motion.div
                      key={bias.name}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + idx * 0.1 }}
                      className="bg-white p-4 rounded-xl shadow-sm border border-gray-100/50"
                    >
                      <div className="flex justify-between items-start mb-2.5">
                        <span className={`font-bold text-${bias.color}-700 text-sm`}>{bias.name}</span>
                        <span className={`text-[10px] font-bold bg-${bias.color}-100 text-${bias.color}-800 px-2 py-0.5 rounded-full`}>{bias.level}</span>
                      </div>
                      <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden mb-2">
                        <motion.div
                          className={`h-full rounded-full bg-${bias.color}-500`}
                          initial={{ width: 0 }}
                          animate={{ width: `${bias.severity}%` }}
                          transition={{ duration: 1, delay: 0.5 + idx * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                        />
                      </div>
                      <p className="text-xs text-gray-500 leading-relaxed">{bias.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </ScrollReveal>
          </div>

          {/* ===== RIGHT COLUMN: Timeline & Insights ===== */}
          <div className="lg:col-span-2 space-y-6">
            <ScrollReveal delay={0.1}>
              <Card className="p-6 bg-white/80 flex flex-col">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ fontFamily: 'var(--font-heading)' }}>
                  <Clock className="w-5 h-5 text-teal-600" />
                  Actions Timeline
                </h3>

                <div className="relative border-l-2 border-gray-100 ml-3 space-y-6">
                  {TIMELINE.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="pl-6 relative group"
                    >
                      <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-white shadow-sm transition-transform group-hover:scale-125 ${
                        item.type === 'warning' ? 'bg-amber-500' :
                        item.type === 'danger' ? 'bg-rose-500' : 'bg-teal-500'
                      }`} />

                      <div className="text-xs text-gray-400 font-mono-data mb-1">{item.date}</div>
                      <div className="font-bold text-gray-900 mb-1.5 text-sm">{item.action}</div>
                      <div className={`text-xs inline-flex items-center px-2.5 py-1 rounded-lg font-medium ${
                        item.type === 'warning' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                        item.type === 'danger' ? 'bg-rose-50 text-rose-700 border border-rose-100' :
                        'bg-teal-50 text-teal-700 border border-teal-100'
                      }`}>
                        AI: {item.aiReaction}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {insights.map((insight, i) => (
                  <ScrollReveal key={insight.id} delay={i * 0.1}>
                    <Card className={`p-6 h-full border-l-4 transition-all hover:translate-y-[-4px] ${
                      insight.priority === 'high' ? 'border-rose-400 bg-rose-50/20' : 
                      insight.priority === 'medium' ? 'border-amber-400 bg-amber-50/20' : 
                      'border-teal-400 bg-teal-50/20'
                    }`}>
                      <div className="flex justify-between items-start mb-4">
                        <div className={`p-2 rounded-lg ${
                          insight.priority === 'high' ? 'bg-rose-100 text-rose-600' : 
                          insight.priority === 'medium' ? 'bg-amber-100 text-amber-600' : 
                          'bg-teal-100 text-teal-600'
                        }`}>
                          {insight.type === 'risk' ? <AlertCircle className="w-5 h-5" /> : 
                           insight.type === 'opportunity' ? <Target className="w-5 h-5" /> : 
                           <Activity className="w-5 h-5" />}
                        </div>
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-full ${
                          insight.priority === 'high' ? 'bg-rose-100 text-rose-600' : 
                          insight.priority === 'medium' ? 'bg-amber-100 text-amber-600' : 
                          'bg-teal-100 text-teal-600'
                        }`}>
                          {insight.priority} Priority
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-gray-900 mb-2 leading-tight">{insight.title}</h3>
                      <p className="text-xs text-gray-500 leading-relaxed mb-6 flex-grow">{insight.body}</p>
                      <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                        <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest">{insight.impact}</span>
                        <button className="text-[10px] font-bold text-gray-400 hover:text-gray-900 transition-colors uppercase tracking-widest">
                          Take Action
                        </button>
                      </div>
                    </Card>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
