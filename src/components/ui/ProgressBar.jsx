import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export default function ProgressBar({ progress, colorClass = "bg-[#00f3ff]", className }) {
  return (
    <div className={cn("h-2 w-full bg-white/10 rounded-full overflow-hidden", className)}>
      <motion.div
        className={cn("h-full rounded-full", colorClass)}
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
      />
    </div>
  );
}
