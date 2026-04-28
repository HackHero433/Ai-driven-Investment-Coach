import { motion } from 'framer-motion';

export default function BackgroundMesh() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#0B0F19]">
      {/* Primary blob - Blue */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute -top-[10%] -left-[5%] w-[50vw] h-[50vw] rounded-full bg-blue-600/40 blur-[140px] mix-blend-screen"
      />
      
      {/* Secondary blob - Purple */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.15, 0.2, 0.15],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
        className="absolute bottom-[0%] -right-[5%] w-[45vw] h-[45vw] rounded-full bg-purple-600/40 blur-[140px] mix-blend-screen"
      />

      {/* Tertiary blob - Cyan (Adds depth) */}
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.15, 0.1],
          x: [0, 60, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5
        }}
        className="absolute top-[30%] left-[30%] w-[30vw] h-[30vw] rounded-full bg-cyan-500/30 blur-[120px] mix-blend-screen"
      />
    </div>
  );
}
