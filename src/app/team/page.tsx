import { Metadata } from 'next';
import { generateSEOMetadata } from '@/lib/seo';
import AnimatedSection from '@/components/AnimatedSection';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Link from 'next/link';
import { teamMembers } from '@/data/comprehensive-data';
import { Linkedin, Github, Mail } from 'lucide-react';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Team | Finance & Technology Club',
  description: 'Meet the passionate students leading Finance & Technology Club and driving innovation in quantitative finance.',
  keywords: ['club team', 'student leaders', 'quant community'],
});

/**
 * Team page - Leadership and core team members
 */
export default function TeamPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <AnimatedSection className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Our <span className="text-gradient-neon">Team</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Passionate individuals building the future of quantitative finance
        </p>
      </AnimatedSection>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {teamMembers.map((member, index) => (
          <AnimatedSection key={member.id} delay={index * 0.1}>
            <SpotlightCard className="text-center h-full flex flex-col">
              {/* Avatar */}
              <div className="w-32 h-32 rounded-full bg-gradient-neon mx-auto mb-4" />

              {/* Info */}
              <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
              <p className="text-neon-green font-medium mb-2">{member.role}</p>
              <p className="text-xs text-muted-foreground uppercase mb-3">{member.domain}</p>
              <p className="text-sm text-muted-foreground mb-6 flex-1">{member.bio}</p>

              {/* Social Links */}
              <div className="flex items-center justify-center gap-4">
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full glass-hover hover:text-neon-blue transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full glass-hover hover:text-neon-green transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
              </div>
            </SpotlightCard>
          </AnimatedSection>
        ))}
      </div>

      {/* Join Team CTA */}
      <AnimatedSection className="text-center mt-16">
        <div className="glass p-8 rounded-lg max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">Want to Join Our Team?</h3>
          <p className="text-muted-foreground mb-6">
            We're always looking for passionate individuals to join our leadership team
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-neon text-black font-medium hover:shadow-lg hover:shadow-neon-green/50 transition-all"
          >
            Apply Now
          </Link>
        </div>
      </AnimatedSection>
    </div>
  );
}
