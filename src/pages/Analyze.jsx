import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, AlertTriangle, ShieldAlert, ChevronDown, ChevronUp, MessageCircle, Send, X, Loader2, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import ScrollReveal from '../components/ui/ScrollReveal';
import PageTransition from '../components/ui/PageTransition';
import useStore from '../store/useStore';

// Mock Data — UNCHANGED
const MOCK_ANALYSIS = [
  {
    ticker: 'TSLA',
    verdict: 'EXIT',
    sentiment: 'Bearish',
    confidence: 85,
    reasoning: 'High volatility detected with negative momentum. Overexposure in current portfolio context.',
    signal: 'Sell',
    news: 'Tesla misses delivery estimates for Q2; analysts downgrade to neutral.',
  },
  {
    ticker: 'NVDA',
    verdict: 'HOLD',
    sentiment: 'Bullish',
    confidence: 92,
    reasoning: 'Strong AI-driven growth cycle continues. Valuation is high but supported by earnings acceleration.',
    signal: 'Buy/Hold',
    news: 'NVIDIA announces new Blackwell chips; 4 hyperscalers commit to $10B+ orders.',
  }
];

export default function Analyze() {
  const { holdings, stocks } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [showGuardrail, setShowGuardrail] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { role: 'ai', text: 'Ask me anything about these insights or your overall portfolio risk.' }
  ]);

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!searchTerm) return;

    setIsAnalyzing(true);

    // Simulate AI processing
    setTimeout(() => {
      setIsAnalyzing(false);

      // Simulate Guardrail trigger if TSLA is in input (as a demo feature)
      if (searchTerm.toUpperCase().includes('TSLA') || searchTerm.toUpperCase().includes('GME')) {
        setShowGuardrail(true);
      } else {
        // Find mock analysis or generate default
        const result = MOCK_ANALYSIS.find(a => a.ticker === searchTerm.toUpperCase()) || {
          ticker: searchTerm.toUpperCase(),
          verdict: 'ANALYZE',
          sentiment: 'Neutral',
          confidence: 70,
          reasoning: 'Stable outlook. No immediate action required based on current portfolio health.',
          signal: 'Watch',
          news: 'Recent quarterly results show steady margins; industry outlook remains positive.'
        };
        setAnalysis(result);
        setShowResults(true);
      }
    }, 1500);
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsgs = [...chatMessages, { role: 'user', text: chatInput }];
    setChatMessages(newMsgs);
    setChatInput('');

    // Simulate AI response
    setTimeout(() => {
      setChatMessages(prev => [...prev, {
        role: 'ai',
        text: `Based on your ${searchTerm} analysis, the main risk is ${analysis?.reasoning.split('.')[0]}. Do you want me to simulate a 10% dip and show its impact on your portfolio?`
      }]);
    }, 1000);
  };

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-10 text-center">
          <ScrollReveal>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              AI Portfolio Intelligence
            </h1>
            <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
              Input any stock or upload your statement. Our AI analyzes technicals, sentiment, and your behavioral biases to provide a second opinion.
            </p>
          </ScrollReveal>
        </div>

        {/* Current Holdings Section */}
        <ScrollReveal>
          <div className="mb-12">
            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-2 h-6 bg-teal-500 rounded-full" />
              Your Current Holdings
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {holdings.slice(0, 3).map((holding) => (
                <Card key={holding.symbol} className="p-4 bg-white/60 hover:bg-white/90 transition-all border-gray-100/50">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-gray-900">{holding.symbol}</h3>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest">{holding.name}</p>
                    </div>
                    <div className={`px-2 py-1 rounded-lg text-[10px] font-bold ${holding.change >= 0 ? 'bg-teal-50 text-teal-600' : 'bg-rose-50 text-rose-600'} flex items-center gap-1`}>
                      {holding.change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                      {Math.abs(holding.changePct).toFixed(1)}%
                    </div>
                  </div>
                  <div className="mt-4 flex justify-between items-end">
                    <div>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Qty</p>
                      <p className="text-sm font-bold text-gray-700">{holding.shares}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Value</p>
                      <p className="text-sm font-bold text-gray-900">${(holding.shares * holding.price).toLocaleString()}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Search Bar */}
        <div className="mb-12">
          <ScrollReveal delay={0.1}>
            <form onSubmit={handleAnalyze} className="relative max-w-2xl mx-auto">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                {isAnalyzing ? <Loader2 className="w-5 h-5 text-teal-500 animate-spin" /> : <Search className="w-5 h-5 text-gray-400" />}
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Analyze a stock (e.g. RELIANCE, TSLA, TCS)..."
                className="w-full pl-14 pr-32 py-5 bg-white border border-gray-200/50 rounded-2xl shadow-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all font-medium text-gray-900"
              />
              <div className="absolute inset-y-2 right-2">
                <Button 
                  type="submit" 
                  disabled={isAnalyzing || !searchTerm}
                  className="h-full px-6 rounded-xl"
                >
                  Analyze
                </Button>
              </div>
            </form>
            <div className="mt-4 flex justify-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <span>Trending: NVDA, INFY, APPLE</span>
            </div>
          </ScrollReveal>
        </div>

        {/* Results / Analysis Display */}
        <AnimatePresence mode="wait">
          {showResults && analysis && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <Card className="p-8 bg-white/90 border border-teal-100 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50" />
                
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gray-900 text-white flex items-center justify-center font-bold text-xl">
                      {analysis.ticker[0]}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 font-heading">{analysis.ticker}</h2>
                      <p className="text-xs text-gray-500">AI Analysis Result • {new Date().toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${
                      analysis.verdict === 'EXIT' ? 'bg-rose-100 text-rose-600' : 
                      analysis.verdict === 'HOLD' ? 'bg-amber-100 text-amber-600' : 'bg-teal-100 text-teal-600'
                    }`}>
                      Verdict: {analysis.verdict}
                    </span>
                    <div className="mt-2 flex items-center gap-1.5">
                      <div className="w-12 h-1 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-teal-500" style={{ width: `${analysis.confidence}%` }} />
                      </div>
                      <span className="text-[10px] font-bold text-gray-400">{analysis.confidence}% Confidence</span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4 text-rose-500" /> AI Reasoning
                    </h3>
                    <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                      {analysis.reasoning}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Search className="w-4 h-4 text-teal-500" /> Market Context
                    </h3>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {analysis.news}
                    </p>
                    <div className="mt-4 flex gap-2">
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg">#Sentiment: {analysis.sentiment}</span>
                      <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg">#Signal: {analysis.signal}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-100">
                  <Button className="flex-1 rounded-xl py-3" onClick={() => setIsChatOpen(true)}>
                    <MessageCircle className="w-4 h-4 mr-2" /> Ask AI Expert
                  </Button>
                  <Button variant="outline" className="flex-1 rounded-xl py-3" onClick={() => setShowResults(false)}>
                    Close Analysis
                  </Button>
                </div>
              </Card>
            </motion.div>
          )}

          {showGuardrail && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <Card className="p-8 border-rose-200 bg-rose-50/30 text-center shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1.5 bg-rose-500" />
                <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-rose-900 mb-2 font-heading">AI Guardrail Triggered</h2>
                <p className="text-rose-700/80 max-w-md mx-auto mb-8 text-sm">
                  This trade shows high behavioral bias (FOMO). Historical data suggests this pattern leads to a 75% probability of a loss within 10 days.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-3 rounded-xl shadow-lg shadow-rose-200"
                    onClick={() => setShowGuardrail(false)}
                  >
                    Abort Trade
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-rose-200 text-rose-600 hover:bg-rose-50 px-8 py-3 rounded-xl"
                    onClick={() => {
                      setShowGuardrail(false);
                      setAnalysis(MOCK_ANALYSIS[0]);
                      setShowResults(true);
                    }}
                  >
                    Analyze Anyway
                  </Button>
                </div>
                <p className="mt-8 text-[10px] text-rose-400 font-bold uppercase tracking-[0.2em]">Safety First • Disciplined Investing</p>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Portfolio Stats Summary */}
        {!showResults && !showGuardrail && (
          <ScrollReveal delay={0.3}>
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: 'Risk Score', value: 'Moderate', color: 'teal' },
                { label: 'Diversification', value: 'Good', color: 'teal' },
                { label: 'Guardrails', value: '4 Active', color: 'violet' },
                { label: 'AI Sentiment', value: 'Neutral', color: 'gray' },
              ].map(stat => (
                <div key={stat.label} className="p-4 bg-white/40 rounded-2xl border border-gray-100/50 text-center">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className={`text-sm font-bold text-${stat.color}-600`}>{stat.value}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        )}
      </div>

      {/* Floating Chat Window */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[100] w-full max-w-[350px] overflow-hidden"
          >
            <div className="glass rounded-3xl shadow-2xl border border-white/40 flex flex-col h-[450px]">
              <div className="bg-gray-900 p-4 flex justify-between items-center">
                <div className="flex items-center gap-2 text-white">
                  <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
                  <span className="text-xs font-bold font-heading uppercase tracking-widest">AI Financial Expert</span>
                </div>
                <button onClick={() => setIsChatOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-xs leading-relaxed ${
                      msg.role === 'user' ? 'bg-teal-600 text-white rounded-tr-none' : 'bg-white text-gray-700 rounded-tl-none border border-gray-100'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-white/80 border-t border-gray-100">
                <form onSubmit={handleChatSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Type your question..."
                    className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2 text-xs focus:ring-1 focus:ring-teal-500 outline-none"
                  />
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="w-9 h-9 rounded-xl bg-gray-900 text-white flex items-center justify-center hover:bg-gray-800 transition-colors shrink-0"
                  >
                    <Send className="w-4 h-4" />
                  </motion.button>
                </form>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
