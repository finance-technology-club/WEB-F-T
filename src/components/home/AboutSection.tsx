'use client';

import AnimatedSection from '@/components/AnimatedSection';
import { TrendingUp, Target, Users } from 'lucide-react';

export default function AboutSection() {
  const values = [
    {
      icon: TrendingUp,
      title: 'Excellence in Quant Finance',
      description: 'Pushing boundaries in algorithmic trading, quantitative research, and financial engineering with cutting-edge methodologies.',
    },
    {
      icon: Target,
      title: 'Real-World Impact',
      description: 'Building production-grade trading systems, ML models, and blockchain solutions that solve actual market problems.',
    },
    {
      icon: Users,
      title: 'Community & Collaboration',
      description: 'Learn from peers, industry experts, and alumni working at top HFT firms, hedge funds, and fintech companies.',
    },
  ];

  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What is <span className="gradient-text">Finance & Tech Club</span>?
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're a student-led organization dedicated to excellence in quantitative finance, 
              algorithmic trading, and financial technology. Our mission is to bridge the gap 
              between academic knowledge and industry practice.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <AnimatedSection key={value.title} delay={index * 0.1}>
              <div className="glass p-8 rounded-xl hover:glass-strong transition-all duration-300 h-full">
                <div className="w-16 h-16 rounded-xl bg-gradient-neon flex items-center justify-center mb-6">
                  <value.icon size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-neon-green">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
