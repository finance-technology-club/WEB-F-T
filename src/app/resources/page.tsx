import { Metadata } from 'next';
import { generateSEOMetadata } from '@/lib/seo';
import AnimatedSection from '@/components/AnimatedSection';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Link from 'next/link';
import { resources } from '@/data/comprehensive-data';
import { Clock, User, Tag } from 'lucide-react';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Resources | Finance & Technology Club',
  description: 'Curated library of tutorials, research papers, and learning materials on quantitative finance, algorithmic trading, and fintech.',
  keywords: ['quant finance tutorials', 'trading resources', 'finance learning materials', 'algo trading guides'],
});

/**
 * Resources page - Educational materials and articles
 */
export default function ResourcesPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <AnimatedSection className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          <span className="text-gradient-neon">Resources</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Curated tutorials, guides, and research materials for quantitative finance
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource, index) => (
          <AnimatedSection key={resource.id} delay={index * 0.1}>
            <Link href={`/resources/${resource.slug}`}>
              <SpotlightCard className="h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-neon-blue/10 text-neon-blue text-xs font-medium">
                    {resource.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {resource.readTime}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3">{resource.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">
                  {resource.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {resource.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded bg-white/5 text-foreground flex items-center gap-1"
                    >
                      <Tag className="h-3 w-3" />
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-white/5">
                  <div className="flex items-center gap-1">
                    <User className="h-3 w-3" />
                    {resource.author}
                  </div>
                  <div>
                    {new Date(resource.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </div>
                </div>

                <div className="mt-4 text-neon-green font-medium">
                  Read More →
                </div>
              </SpotlightCard>
            </Link>
          </AnimatedSection>
        ))}
      </div>

      {/* CTA */}
      <AnimatedSection className="text-center mt-16">
        <div className="glass p-8 rounded-lg max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">Want to Contribute?</h3>
          <p className="text-muted-foreground mb-6">
            Share your knowledge and write for our resource library
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 font-medium transition-colors"
          >
            Submit Article
          </Link>
        </div>
      </AnimatedSection>
    </div>
  );
}
