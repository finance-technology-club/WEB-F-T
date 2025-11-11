'use client';

import AnimatedSection from '@/components/AnimatedSection';
import SpotlightCard from '@/components/ui/SpotlightCard';
import GradientButton from '@/components/ui/GradientButton';
import { projects } from '@/data/mockData';
import { Github, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function ProjectsSection() {
  const featuredProjects = projects.filter(p => p.featured);

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real-world implementations of quantitative finance and trading systems
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <AnimatedSection key={project.id} delay={index * 0.1}>
              <SpotlightCard className="h-full flex flex-col">
                <div className="relative h-48 mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-neon-green/20 to-neon-blue/20">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl font-bold opacity-10">
                      {project.title.charAt(0)}
                    </span>
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs px-2 py-1 rounded-full bg-neon-green/10 text-neon-green">
                      {project.domain.toUpperCase()}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 rounded-md bg-white/5 text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-white/5">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-neon-green transition-colors"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-neon-green transition-colors"
                    >
                      <ExternalLink size={16} />
                      Demo
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center">
          <Link href="/projects">
            <GradientButton size="lg" variant="outline">
              View All Projects
            </GradientButton>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
