'use client';

import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, forwardRef } from 'react';

/**
 * Gradient button component with neon glow effect
 */
export interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const GradientButton = forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const baseStyles = 'relative inline-flex items-center justify-center font-semibold transition-all duration-300 rounded-lg overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variants = {
      default: 'bg-gradient-neon text-white hover:shadow-[0_0_30px_rgba(0,255,136,0.5)]',
      outline: 'border-2 border-neon-green text-neon-green hover:bg-neon-green/10',
      ghost: 'text-neon-green hover:bg-neon-green/10',
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        <span className="relative z-10">{children}</span>
        {variant === 'default' && (
          <span className="absolute inset-0 bg-gradient-to-r from-neon-green via-neon-blue to-neon-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        )}
      </button>
    );
  }
);

GradientButton.displayName = 'GradientButton';

export default GradientButton;
