import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, BarChart3, BrainCircuit, Lightbulb, Home, Activity } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  { path: '/analyze', label: 'Analyze', icon: Activity },
  { path: '/coach', label: 'AI Coach', icon: BrainCircuit },
  { path: '/discover', label: 'Discover', icon: Lightbulb },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <>
      {/* ===== DESKTOP TOP NAV ===== */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass py-2.5 shadow-sm'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">

            {/* Logo */}
            <NavLink to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <span className="text-white font-bold text-sm" style={{ fontFamily: 'var(--font-heading)' }}>IQ</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900" style={{ fontFamily: 'var(--font-heading)' }}>
                Portfolio<span className="text-teal-600">IQ</span>
              </span>
            </NavLink>

            {/* Desktop Nav Pills */}
            <div className="hidden md:flex items-center glass rounded-full px-1.5 py-1">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-200 ${
                      isActive ? 'text-teal-700' : 'text-gray-500 hover:text-gray-900'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-white rounded-full shadow-sm border border-gray-100/50"
                        style={{ zIndex: 0 }}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </span>
                  </NavLink>
                );
              })}
            </div>

            {/* Actions */}
            <div className="hidden md:flex items-center gap-2">
              <button className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors rounded-full hover:bg-gray-100/50">
                Log in
              </button>
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2 text-sm font-bold text-white bg-gray-900 rounded-full hover:bg-gray-800 transition-all shadow-md hover:shadow-lg"
              >
                Connect Broker
              </motion.button>
            </div>

            {/* Mobile hamburger — only for sheet menu, not bottom nav */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100/50 transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile dropdown sheet */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="md:hidden glass border-t border-white/30 overflow-hidden"
            >
              <div className="px-3 pt-3 pb-4 space-y-1">
                {navItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                        isActive
                          ? 'text-teal-700 bg-teal-50/70'
                          : 'text-gray-700 hover:bg-gray-100/50'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </NavLink>
                  );
                })}
                <div className="pt-3 border-t border-gray-100 mt-2 flex gap-2">
                  <button className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 bg-gray-100 rounded-xl">Log in</button>
                  <button className="flex-1 px-4 py-2.5 text-sm font-bold text-white bg-gray-900 rounded-xl">Connect</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ===== MOBILE BOTTOM NAV ===== */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/30">
        <div className="flex items-center justify-around py-2 px-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className="flex flex-col items-center gap-0.5 py-1 px-3 relative"
              >
                {isActive && (
                  <motion.div
                    layoutId="mobile-tab"
                    className="absolute -top-2 w-8 h-1 bg-teal-500 rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-teal-600' : 'text-gray-400'}`} />
                <span className={`text-[10px] font-bold transition-colors ${isActive ? 'text-teal-700' : 'text-gray-400'}`}>
                  {item.label}
                </span>
              </NavLink>
            );
          })}
        </div>
      </div>
    </>
  );
}
