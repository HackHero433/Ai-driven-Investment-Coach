import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="min-h-screen text-gray-900 relative bg-[#faf8f4] overflow-x-hidden">
      
      {/* Ambient background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-[10%] left-[5%] w-[500px] h-[500px] bg-teal-200/25 rounded-full blur-[100px] animate-pulse-glow" />
        <div className="absolute top-[50%] right-[5%] w-[400px] h-[400px] bg-violet-200/20 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-[10%] left-[30%] w-[350px] h-[350px] bg-amber-200/15 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '4s' }} />
      </div>

      <Navbar />

      {/* Main Content Area */}
      <main className="relative z-10 pt-20 pb-16 min-h-screen">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-200/50 bg-white/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center">
                <span className="text-white font-bold text-xs" style={{ fontFamily: 'var(--font-heading)' }}>IQ</span>
              </div>
              <span className="font-bold text-sm text-gray-900" style={{ fontFamily: 'var(--font-heading)' }}>
                Portfolio<span className="text-teal-600">IQ</span>
              </span>
            </div>
            <p className="text-xs text-gray-400">
              For educational purposes only. Not financial advice. AI-generated insights should be independently verified.
            </p>
            <div className="flex gap-4 text-xs text-gray-400">
              <span className="hover:text-gray-600 cursor-pointer transition-colors">Privacy</span>
              <span className="hover:text-gray-600 cursor-pointer transition-colors">Terms</span>
              <span className="hover:text-gray-600 cursor-pointer transition-colors">Support</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
