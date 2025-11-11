'use client';

import AnimatedSection from '@/components/AnimatedSection';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { domains } from '@/data/mockData';
import * as Icons from 'lucide-react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function DomainsSection() {
  return (
    <section id="domains" className="py-24 bg-fintech-card/30">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="gradient-text">Domains</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore cutting-edge domains in quantitative finance and financial technology
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {domains.map((domain, index) => {
            const IconComponent = (Icons as any)[domain.icon] || Icons.TrendingUp;
            
            return (
              <AnimatedSection key={domain.id} delay={index * 0.1}>
                <Link href={`/domains#${domain.id}`}>
                  <SpotlightCard className="h-full cursor-pointer">
                    <div className={`w-14 h-14 rounded-lg bg-${domain.color}/10 flex items-center justify-center mb-4`}>
                      <IconComponent size={28} className={`text-${domain.color}`} />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{domain.title}</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {domain.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {domain.features.slice(0, 3).map((feature) => (
                        <li key={feature} className="flex items-center text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 rounded-full bg-neon-green mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center text-neon-green font-medium group-hover:gap-2 transition-all">
                      Learn more
                      <ArrowRight size={16} className="ml-1" />
                    </div>
                  </SpotlightCard>
                </Link>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
