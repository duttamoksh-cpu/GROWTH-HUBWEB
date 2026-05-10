import { ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'motion/react';
import { cn } from '../lib/utils';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'cyan' | 'yellow';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  ...props 
}: ButtonProps) {
  const variants = {
    primary: 'gradient-purple text-white shadow-brand',
    secondary: 'bg-white text-brand-purple hover:bg-slate-50',
    outline: 'border-2 border-brand-purple text-brand-purple bg-transparent hover:bg-brand-purple/5',
    ghost: 'bg-transparent text-slate-600 hover:bg-slate-100',
    cyan: 'bg-brand-cyan text-white shadow-lg shadow-brand-cyan/20',
    yellow: 'bg-brand-yellow text-slate-900 shadow-lg shadow-brand-yellow/20',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg font-bold',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'rounded-full font-semibold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}

interface CardProps {
  children: ReactNode;
  className?: string;
  animate?: boolean;
  delay?: number;
}

export function Card({ children, className, animate = true, delay = 0 }: CardProps) {
  const Content = (
    <div className={cn('bg-white rounded-2xl p-6 shadow-soft border border-slate-100', className)}>
      {children}
    </div>
  );

  if (!animate) return Content;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      {Content}
    </motion.div>
  );
}
