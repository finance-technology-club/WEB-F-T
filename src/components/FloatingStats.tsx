'use client';

import { stats } from '@/data/mockData';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { formatNumber } from '@/lib/utils';

/**
 * Floating stats component for hero section
 */
export default function FloatingStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const IconComponent = (Icons as any)[stat.icon] || Icons.TrendingUp;
        
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="glass p-4 rounded-xl hover:glass-strong transition-all duration-300 group"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-neon-green/10 text-neon-green group-hover:bg-neon-green/20 transition-colors">
                <IconComponent size={24} />
              </div>
              <div>
                <div className="text-2xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
