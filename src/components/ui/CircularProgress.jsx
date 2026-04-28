import { motion } from 'framer-motion';

export default function CircularProgress({ value, size = 160, strokeWidth = 12, color = 'teal' }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (value / 100) * circumference;

  const colorMap = {
    teal: { stroke: '#14b8a6', bg: '#f0fdfa', glow: 'drop-shadow(0 0 8px rgba(20,184,166,0.3))' },
    rose: { stroke: '#f43f5e', bg: '#fff1f2', glow: 'drop-shadow(0 0 8px rgba(244,63,94,0.3))' },
    amber: { stroke: '#f59e0b', bg: '#fffbeb', glow: 'drop-shadow(0 0 8px rgba(245,158,11,0.3))' },
  };

  const c = colorMap[color] || colorMap.teal;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#f3f4f6"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        {/* Animated progress */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={c.stroke}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          strokeLinecap="round"
          style={{ filter: c.glow }}
        />
      </svg>
      {/* Center label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <motion.span
          className="text-4xl font-bold text-gray-900"
          style={{ fontFamily: 'var(--font-heading)' }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          {value}
        </motion.span>
        <span className="text-[10px] text-gray-400 uppercase tracking-[0.15em] font-bold mt-0.5">Score</span>
      </div>
    </div>
  );
}
