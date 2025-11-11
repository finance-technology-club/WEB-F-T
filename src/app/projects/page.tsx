import { Metadata } from 'next';
import { generateSEOMetadata } from '@/lib/seo';
import AnimatedSection from '@/components/AnimatedSection';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Link from 'next/link';
import { projects } from '@/data/comprehensive-data';
import { Github, ExternalLink, TrendingUp } from 'lucide-react';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Projects | Finance & Technology Club',
  description: 'Explore our portfolio of quantitative trading systems, HFT bots, ML models, and blockchain projects built by club members.',
  keywords: ['quant projects', 'trading bots', 'HFT systems', 'ML finance', 'DeFi projects'],
});

/**
 * Projects page - Showcase of club projects
 */
export default function ProjectsPage() {
  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <div className="container mx-auto px-4 py-24">
      <AnimatedSection className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Our <span className="text-gradient-neon">Projects</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Real-world quantitative finance and fintech projects built by our community
        </p>
      </AnimatedSection>

      {/* Featured Projects */}
      <AnimatedSection className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-neon-green">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <AnimatedSection key={project.id} delay={index * 0.1}>
              <SpotlightCard className="h-full flex flex-col">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <div className="px-3 py-1 rounded-full bg-neon-green/10 text-neon-green text-xs font-medium">
                      {project.category}
                    </div>
                    {project.metrics && (
                      <TrendingUp className="h-5 w-5 text-neon-green" />
                    )}
                  </div>

                  <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded bg-white/5 text-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.metrics && (
                    <div className="grid grid-cols-3 gap-2 mb-4">
                      {Object.entries(project.metrics).map(([key, value]) => (
                        <div key={key} className="text-center p-2 rounded bg-white/5">
                          <div className="text-xs text-muted-foreground capitalize">{key}</div>
                          <div className="text-sm font-bold text-neon-green">{value}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex gap-3 mt-4">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-sm"
                    >
                      <Github className="h-4 w-4" />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-neon-green/10 text-neon-green hover:bg-neon-green/20 transition-colors text-sm"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Demo
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </AnimatedSection>
          ))}
        </div>
      </AnimatedSection>

      {/* Other Projects */}
      <AnimatedSection>
        <h2 className="text-3xl font-bold mb-8">More Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, index) => (
            <AnimatedSection key={project.id} delay={index * 0.1}>
              <SpotlightCard className="h-full flex flex-col">
                <div className="px-3 py-1 rounded-full bg-white/5 text-foreground text-xs font-medium mb-4 inline-block">
                  {project.category}
                </div>

                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded bg-white/5 text-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-muted-foreground hover:text-neon-green transition-colors"
                    >
                      View Code →
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-neon-green hover:text-neon-blue transition-colors"
                    >
                      Live Demo →
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </AnimatedSection>
          ))}
        </div>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection className="text-center mt-16">
        <div className="glass p-8 rounded-lg max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">Want to Contribute?</h3>
          <p className="text-muted-foreground mb-6">
            Join our project teams and work on exciting fintech challenges
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-neon text-black font-medium hover:shadow-lg hover:shadow-neon-green/50 transition-all"
          >
            Get Involved
          </Link>
        </div>
      </AnimatedSection>
    </div>
  );
}
