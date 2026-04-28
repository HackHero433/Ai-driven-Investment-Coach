import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Card = forwardRef(({ className, hover = true, children, ...props }, ref) => {
  return (
    <motion.div
      ref={ref}
      whileHover={hover ? { y: -4, transition: { duration: 0.25, ease: 'easeOut' } } : undefined}
      className={cn(
        "glass-panel rounded-2xl overflow-hidden transition-all duration-300",
        hover && "glass-hover cursor-default",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
});

Card.displayName = "Card";

export default Card;
