import { forwardRef, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Button = forwardRef(({ className, variant = 'primary', size = 'default', children, icon: Icon, ...props }, ref) => {
  const btnRef = useRef(null);

  const baseStyles = "relative inline-flex items-center justify-center font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-white overflow-hidden";

  const variants = {
    primary: "bg-gray-900 text-white hover:bg-gray-800 shadow-md hover:shadow-xl",
    secondary: "bg-teal-50 text-teal-700 hover:bg-teal-100 border border-teal-200",
    outline: "border border-gray-200 bg-white hover:bg-gray-50 text-gray-900 shadow-sm hover:shadow-md",
    ghost: "hover:bg-gray-100 hover:text-gray-900 text-gray-600",
    danger: "bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200",
  };

  const sizes = {
    default: "h-10 py-2 px-5 rounded-full text-sm",
    sm: "h-9 px-3 rounded-full text-xs",
    lg: "h-12 px-8 rounded-full text-base",
    icon: "h-10 w-10 rounded-full",
  };

  const handleRipple = useCallback((e) => {
    const btn = btnRef.current || (ref && ref.current);
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const ripple = document.createElement('span');
    ripple.className = 'ripple-span';
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  }, [ref]);

  return (
    <motion.button
      ref={btnRef}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.97 }}
      onClick={(e) => {
        handleRipple(e);
        props.onClick && props.onClick(e);
      }}
      className={cn("btn-ripple", baseStyles, variants[variant], sizes[size], className)}
      {...{ ...props, onClick: undefined }}
    >
      {Icon && <Icon className={cn("mr-2", size === 'lg' ? 'w-5 h-5' : 'w-4 h-4')} />}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
});

Button.displayName = "Button";

export default Button;
