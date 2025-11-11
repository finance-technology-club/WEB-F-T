import { Metadata } from 'next';
import { generateSEOMetadata, generateEventSchema } from '@/lib/seo';
import AnimatedSection from '@/components/AnimatedSection';
import SpotlightCard from '@/components/ui/SpotlightCard';
import Link from 'next/link';
import { upcomingEvents, pastEvents } from '@/data/comprehensive-data';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Events | Finance & Technology Club',
  description: 'Join our workshops, hackathons, guest lectures, and networking events on quantitative finance, HFT, AI/ML, and blockchain.',
  keywords: ['quant workshops', 'trading hackathons', 'finance events', 'fintech meetups'],
});

/**
 * Events page - Upcoming and past events
 */
export default function EventsPage() {
  return (
    <div className="container mx-auto px-4 py-24">
      <AnimatedSection className="text-center mb-16">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          <span className="text-gradient-neon">Events</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Workshops, hackathons, and networking opportunities to accelerate your quant finance journey
        </p>
      </AnimatedSection>

      {/* Upcoming Events */}
      <AnimatedSection className="mb-20">
        <h2 className="text-4xl font-bold mb-8 text-neon-green">Upcoming Events</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingEvents.map((event, index) => {
            const eventSchema = generateEventSchema({
              name: event.title,
              description: event.description,
              startDate: event.date,
              endDate: event.date,
              location: event.location,
            });

            return (
              <AnimatedSection key={event.id} delay={index * 0.1}>
                <script
                  type="application/ld+json"
                  dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
                />
                <SpotlightCard className="h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-neon-green/10 text-neon-green text-xs font-medium">
                      {event.category}
                    </span>
                    {event.seats && event.seatsLeft && (
                      <span className="text-xs text-muted-foreground">
                        {event.seatsLeft}/{event.seats} seats left
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold mb-3">{event.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 flex-1">{event.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {new Date(event.date).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      {event.time}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {event.location}
                    </div>
                  </div>

                  {event.speakers && event.speakers.length > 0 && (
                    <div className="mb-4">
                      <div className="text-xs font-semibold text-muted-foreground uppercase mb-2">
                        Speakers
                      </div>
                      <div className="text-sm">{event.speakers.join(', ')}</div>
                    </div>
                  )}

                  {event.prizes && (
                    <div className="mb-4 p-3 rounded-lg bg-neon-green/5 border border-neon-green/20">
                      <div className="text-sm font-bold text-neon-green">{event.prizes}</div>
                    </div>
                  )}

                  <Link
                    href={event.registrationLink}
                    className="block text-center px-4 py-3 rounded-full bg-gradient-neon text-black font-medium hover:shadow-lg hover:shadow-neon-green/50 transition-all"
                  >
                    Register Now
                  </Link>
                </SpotlightCard>
              </AnimatedSection>
            );
          })}
        </div>
      </AnimatedSection>

      {/* Past Events */}
      <AnimatedSection>
        <h2 className="text-4xl font-bold mb-8">Past Events</h2>
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {pastEvents.map((event, index) => (
            <AnimatedSection key={event.id} delay={index * 0.1}>
              <div className="glass-hover p-6 rounded-lg text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-neon/10 mx-auto mb-4 flex items-center justify-center">
                  <Calendar className="h-8 w-8 text-neon-green" />
                </div>
                <h3 className="font-bold mb-2">{event.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  {new Date(event.date).toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
                <div className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
                  <Users className="h-3 w-3" />
                  {event.attendees} attendees
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection className="text-center mt-16">
        <div className="glass p-8 rounded-lg max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">Want to Organize an Event?</h3>
          <p className="text-muted-foreground mb-6">
            Have an idea for a workshop or want to speak at our club?
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 font-medium transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </AnimatedSection>
    </div>
  );
}
