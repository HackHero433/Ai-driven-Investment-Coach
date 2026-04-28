import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, TrendingUp, Zap, Users, BarChart3, Brain } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ScrollReveal from '../components/ui/ScrollReveal';
import PageTransition from '../components/ui/PageTransition';
import useStore from '../store/useStore';

const STATS = [
  { label: "Portfolios Analyzed", value: "12,400+", icon: BarChart3 },
  { label: "Bad Trades Blocked", value: "3,200+", icon: ShieldCheck },
  { label: "Active Users", value: "8,500+", icon: Users },
];

export default function Home() {
  const { indices } = useStore();
  
  return (
    <PageTransition>
      <div className="relative overflow-hidden">

        {/* ===== LIVE TICKER STRIP ===== */}
        <div className="w-full bg-white/40 backdrop-blur-md border-y border-gray-100 overflow-hidden py-3">
          <div className="flex animate-marquee whitespace-nowrap gap-12 items-center">
            {[...indices, ...indices].map((ticker, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="font-bold text-xs text-gray-900">{ticker.name}</span>
                <span className="font-mono-data text-xs text-gray-600">{ticker.value.toLocaleString()}</span>
                <span className={`text-[10px] font-bold ${ticker.change >= 0 ? 'text-teal-600' : 'text-rose-600'}`}>
                  {ticker.change >= 0 ? '+' : ''}{ticker.changePct}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ===== HERO ===== */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto pt-16 sm:pt-24 pb-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
                className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-teal-50 border border-teal-100 text-teal-700 text-sm font-bold mb-8 shadow-sm"
              >
                <Brain className="w-3.5 h-3.5" />
                AI-Powered Intelligence for Indian Investors
              </motion.span>

              <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-gray-900 leading-[1.1] mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
                AI detects your investing{' '}
                <br className="hidden sm:block" />
                mistakes{' '}
                <span className="text-gradient">before the market</span>
                <br />
                <span className="text-gradient">punishes you.</span>
              </h1>

              <p className="text-lg sm:text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
                Connect your portfolio. Let our intelligence engine score your health,
                block emotional trades, and discover asymmetric opportunities — built for India.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link to="/analyze">
                  <Button size="lg" icon={ArrowRight} className="w-full sm:w-auto px-8 shadow-lg shadow-gray-900/10">
                    Analyze Portfolio
                  </Button>
                </Link>
                <Link to="/coach">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto px-8">
                    View AI Coach
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* ===== STATS BAR ===== */}
          <ScrollReveal>
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto mb-20">
              {STATS.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  className="text-center"
                >
                  <stat.icon className="w-5 h-5 mx-auto text-teal-500 mb-1.5" />
                  <div className="text-2xl sm:text-3xl font-bold text-gray-900" style={{ fontFamily: 'var(--font-heading)' }}>{stat.value}</div>
                  <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>

          {/* ===== FEATURE CARDS ===== */}
          <ScrollReveal>
            <div className="grid md:grid-cols-3 gap-5 mb-20">
              {[
                {
                  icon: ShieldCheck,
                  color: 'teal',
                  title: 'Proactive Guardrails',
                  desc: 'AI intercepts FOMO and panic selling before you execute the trade. Real-time behavioral analysis.',
                },
                {
                  icon: Zap,
                  color: 'violet',
                  title: 'Behavioral Coach',
                  desc: 'Learn your biases with a continuous timeline of your emotional investing mistakes and corrections.',
                },
                {
                  icon: TrendingUp,
                  color: 'amber',
                  title: 'Smart Discovery',
                  desc: 'Find asymmetric opportunities scored dynamically against your current portfolio gaps.',
                },
              ].map((feat, idx) => (
                <ScrollReveal key={feat.title} delay={idx * 0.1}>
                  <Card className="p-7 bg-white/60 h-full">
                    <div className={`w-12 h-12 rounded-2xl bg-${feat.color}-50 flex items-center justify-center mb-5 text-${feat.color}-600`}>
                      <feat.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'var(--font-heading)' }}>{feat.title}</h3>
                    <p className="text-gray-500 leading-relaxed text-sm">{feat.desc}</p>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          {/* ===== BROKER INTEGRATIONS ===== */}
          <ScrollReveal>
            <div className="text-center pb-16">
              <p className="text-xs font-bold text-gray-400 mb-6 uppercase tracking-[0.15em]">Seamlessly Integrates With</p>
              <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 opacity-40">
                {['Zerodha', 'Groww', 'Upstox', 'Angel One', 'ICICI Direct'].map(name => (
                  <span key={name} className="text-xl font-bold text-gray-700" style={{ fontFamily: 'var(--font-heading)' }}>{name}</span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </PageTransition>
  );
}
