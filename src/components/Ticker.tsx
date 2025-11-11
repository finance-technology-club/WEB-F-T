'use client';

import { tickerData } from '@/data/mockData';
import { formatCurrency } from '@/lib/utils';
import { TrendingDown, TrendingUp } from 'lucide-react';

/**
 * Animated financial ticker component
 */
export default function Ticker() {
  // Duplicate data for seamless loop
  const duplicatedData = [...tickerData, ...tickerData];

  return (
    <div className="relative w-full overflow-hidden bg-fintech-card border-y border-neon-green/10 py-3">
      {/* Gradient overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-fintech-card to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-fintech-card to-transparent z-10" />
      
      {/* Scrolling ticker */}
      <div className="flex animate-ticker">
        {duplicatedData.map((item, index) => (
          <div
            key={`${item.symbol}-${index}`}
            className="flex items-center gap-3 px-6 whitespace-nowrap"
          >
            <span className="font-mono font-bold text-neon-green">
              {item.symbol}
            </span>
            <span className="font-mono text-foreground">
              {formatCurrency(item.price)}
            </span>
            <span
              className={`flex items-center gap-1 font-mono text-sm ${
                item.change >= 0 ? 'text-neon-green' : 'text-red-500'
              }`}
            >
              {item.change >= 0 ? (
                <TrendingUp size={14} />
              ) : (
                <TrendingDown size={14} />
              )}
              {Math.abs(item.changePercent).toFixed(2)}%
            </span>
            <span className="text-muted-foreground">|</span>
          </div>
        ))}
      </div>
    </div>
  );
}
