'use client';

import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

/**
 * Spotlight card with hover effect - used for domain and project cards
 */
interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

export default function SpotlightCard({ 
  children, 
  className,
  spotlightColor = 'rgba(0, 255, 136, 0.1)'
}: SpotlightCardProps) {
  return (
    <div 
      className={cn(
        'relative group overflow-hidden rounded-xl glass p-6 transition-all duration-300 hover:scale-[1.02]',
        className
      )}
      style={{
        background: 'rgba(18, 18, 24, 0.6)',
        backdropFilter: 'blur(10px)',
      }}
    >
      {/* Spotlight effect */}
      <div 
        className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), ${spotlightColor}, transparent 40%)`,
        }}
      />
      
      {/* Border glow */}
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute inset-0 rounded-xl border border-neon-green/20" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
