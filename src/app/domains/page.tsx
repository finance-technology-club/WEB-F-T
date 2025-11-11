import { Metadata } from 'next';
import { generateSEOMetadata } from '@/lib/seo';
import AnimatedSection from '@/components/AnimatedSection';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Link from 'next/link';
import { domains } from '@/data/comprehensive-data';
import { Zap, LineChart, Brain, Link as LinkIcon, Activity, Calculator } from 'lucide-react';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Domains | Finance & Technology Club',
  description: 'Explore our focus areas: High-Frequency Trading, Quantitative Research, AI/ML in Finance, Blockchain & DeFi, Algorithmic Trading, and Financial Engineering.',
  keywords: ['HFT', 'quantitative research', 'AI in finance', 'blockchain', 'algo trading', 'financial engineering'],
});

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Zap,
  LineChart,
  Brain,
  Link: LinkIcon,
  Activity,
  Calculator,
};

/**
 * Domains page - Overview of all technical domains
 */
export default function DomainsPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <AnimatedSection className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Our <span className="text-gradient-neon">Domains</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Deep dive into cutting-edge areas of quantitative finance and financial technology
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {domains.map((domain, index) => {
          const Icon = iconMap[domain.icon];
          
          return (
            <AnimatedSection key={domain.id} delay={index * 0.1}>
              <Link href={`/domains/${domain.slug}`}>
                <SpotlightCard className="h-full">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`p-3 rounded-lg bg-${domain.color}/10`}>
                      <Icon className={`h-7 w-7 text-${domain.color}`} />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold mb-2">{domain.title}</h2>
                      <p className="text-muted-foreground">{domain.description}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-neon-green uppercase mb-3">
                        Key Topics
                      </h3>
                      <ul className="space-y-2">
                        {domain.topics.map((topic) => (
                          <li key={topic} className="text-sm text-muted-foreground flex items-center gap-2">
                            <span className="text-neon-green">▹</span> {topic}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-neon-blue uppercase mb-3">
                        Tools & Technologies
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {domain.tools.map((tool) => (
                          <span
                            key={tool}
                            className="text-xs px-3 py-1 rounded-full bg-white/5 text-foreground border border-white/10"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 text-neon-green font-medium flex items-center gap-2">
                    Learn More →
                  </div>
                </SpotlightCard>
              </Link>
            </AnimatedSection>
          );
        })}
      </div>
    </div>
  );
}
