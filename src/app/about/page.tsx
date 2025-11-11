import { Metadata } from 'next';
import { generateSEOMetadata, generateBreadcrumbSchema } from '@/lib/seo';
import AnimatedSection from '@/components/AnimatedSection';
import { teamMembers } from '@/data/comprehensive-data';
import Link from 'next/link';
import { motion } from 'framer-motion';

export const metadata: Metadata = generateSEOMetadata({
  title: 'About Us | Finance & Technology Club',
  description: 'Learn about our mission to democratize quant finance education and build the next generation of quantitative traders, researchers, and financial engineers.',
  keywords: ['about finance club', 'quant finance education', 'student fintech community', 'quantitative trading club'],
});

/**
 * About page - Mission, vision, history, and team
 */
export default function AboutPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'About', url: '/about' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="container mx-auto px-4 py-24">
        {/* Hero */}
        <AnimatedSection direction="fade" className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="text-gradient-neon">Us</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Building India's most vibrant community of quantitative finance enthusiasts
          </p>
        </AnimatedSection>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <AnimatedSection direction="up" className="glass p-8 rounded-lg">
            <h2 className="text-3xl font-bold mb-4 text-neon-green">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              To democratize access to world-class quantitative finance education and empower
              students with the skills, knowledge, and network needed to excel in the rapidly
              evolving fintech industry. We bridge the gap between academic theory and industry
              practice through hands-on projects, workshops, and mentorship.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="up" delay={0.2} className="glass p-8 rounded-lg">
            <h2 className="text-3xl font-bold mb-4 text-neon-blue">Our Vision</h2>
            <p className="text-muted-foreground leading-relaxed">
              To be the premier launchpad for aspiring quants, traders, and fintech innovators
              in India. We envision a future where our community members drive innovation in
              global financial markets, develop breakthrough trading strategies, and shape the
              future of finance through technology.
            </p>
          </AnimatedSection>
        </div>

        {/* Timeline */}
        <AnimatedSection direction="fade" className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12">
            Our <span className="text-gradient-neon">Journey</span>
          </h2>
          
          <div className="space-y-8 max-w-3xl mx-auto">
            {[
              { year: '2023', title: 'Foundation', desc: 'Club founded by a group of passionate quant enthusiasts' },
              { year: '2023', title: 'First HFT Workshop', desc: 'Hosted our first workshop on high-frequency trading with 100+ participants' },
              { year: '2024', title: 'Industry Partnerships', desc: 'Established partnerships with leading prop trading firms and hedge funds' },
              { year: '2024', title: 'Hackathon Success', desc: 'Organized the largest quant finance hackathon in India' },
              { year: '2025', title: 'Global Recognition', desc: 'Recognized as a leading student fintech community by industry publications' },
            ].map((milestone, index) => (
              <AnimatedSection
                key={index}
                direction="up"
                delay={index * 0.1}
                className="flex gap-8 items-start glass-hover p-6 rounded-lg"
              >
                <div className="text-4xl font-bold text-neon-green">{milestone.year}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                  <p className="text-muted-foreground">{milestone.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* What We Do */}
        <AnimatedSection direction="fade" className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12">
            What We <span className="text-gradient-neon">Do</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: '📚',
                title: 'Workshops & Bootcamps',
                desc: 'Intensive learning sessions on algo trading, ML for finance, and more',
              },
              {
                icon: '🏗️',
                title: 'Project Teams',
                desc: 'Collaborative projects building real trading systems and research tools',
              },
              {
                icon: '🎤',
                title: 'Guest Lectures',
                desc: 'Industry experts share insights from prop trading, hedge funds, and fintech',
              },
              {
                icon: '🏆',
                title: 'Competitions',
                desc: 'Quant trading competitions and hackathons with prizes and recognition',
              },
              {
                icon: '🤝',
                title: 'Networking',
                desc: 'Connect with peers, alumni, and professionals in quantitative finance',
              },
              {
                icon: '📖',
                title: 'Resources',
                desc: 'Curated library of papers, tutorials, and open-source projects',
              },
            ].map((item, index) => (
              <AnimatedSection
                key={index}
                direction="fade"
                delay={index * 0.1}
                className="glass-hover p-6 rounded-lg text-center"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Leadership Team Preview */}
        <AnimatedSection direction="fade" className="text-center">
          <h2 className="text-4xl font-bold mb-6">
            Meet Our <span className="text-gradient-neon">Leadership</span>
          </h2>
          <p className="text-muted-foreground mb-12 max-w-2xl mx-auto">
            Passionate individuals driving our mission forward
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {teamMembers.slice(0, 3).map((member, index) => (
              <AnimatedSection
                key={member.id}
                direction="up"
                delay={index * 0.1}
                className="glass-hover p-6 rounded-lg"
              >
                <div className="w-24 h-24 rounded-full bg-gradient-neon mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <p className="text-sm text-neon-green mb-2">{member.role}</p>
                <p className="text-xs text-muted-foreground">{member.bio}</p>
              </AnimatedSection>
            ))}
          </div>

          <Link
            href="/team"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass-hover font-medium hover:text-neon-green transition-colors"
          >
            View Full Team →
          </Link>
        </AnimatedSection>
      </div>
    </>
  );
}


