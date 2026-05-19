import * as React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'full';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-brand-black text-white hover:bg-zinc-800',
      secondary: 'bg-white text-brand-black hover:bg-zinc-100 border border-black/5',
      outline: 'bg-transparent border border-brand-black text-brand-black hover:bg-brand-black hover:text-white',
      ghost: 'bg-transparent hover:bg-zinc-100 text-brand-black',
    };

    const sizes = {
      sm: 'px-6 py-2 text-[10px] uppercase tracking-[0.2em] font-bold',
      md: 'px-10 py-4 text-[11px] uppercase tracking-[0.2em] font-bold',
      lg: 'px-14 py-5 text-[12px] uppercase tracking-[0.2em] font-black',
      full: 'w-full py-4 text-[11px] uppercase tracking-[0.2em] font-bold',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
