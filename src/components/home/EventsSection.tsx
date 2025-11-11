'use client';

import AnimatedSection from '@/components/AnimatedSection';
import SpotlightCard from '@/components/ui/SpotlightCard';
import GradientButton from '@/components/ui/GradientButton';
import { events } from '@/data/mockData';
import { Calendar, Clock, MapPin, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';

export default function EventsSection() {
  const upcomingEvents = events.filter(e => !e.isPast).slice(0, 3);

  const eventTypeColors: Record<string, string> = {
    workshop: 'neon-blue',
    seminar: 'neon-purple',
    competition: 'neon-pink',
    meetup: 'neon-yellow',
  };

  return (
    <section id="events" className="py-24 bg-fintech-card/30">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Upcoming <span className="gradient-text">Events</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Join our workshops, competitions, and networking sessions
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {upcomingEvents.map((event, index) => (
            <AnimatedSection key={event.id} delay={index * 0.1}>
              <SpotlightCard className="h-full flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs px-3 py-1 rounded-full bg-${eventTypeColors[event.type]}/10 text-${eventTypeColors[event.type]} uppercase font-semibold`}>
                    {event.type}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {formatDate(event.date)}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-3">{event.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 flex-1">
                  {event.description}
                </p>

                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar size={16} className="text-neon-green" />
                    {formatDate(event.date)}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock size={16} className="text-neon-green" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin size={16} className="text-neon-green" />
                    {event.location}
                  </div>
                </div>

                {event.registrationLink && (
                  <a
                    href={event.registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                  >
                    <GradientButton size="sm" className="w-full">
                      Register Now
                      <ExternalLink size={16} className="ml-2" />
                    </GradientButton>
                  </a>
                )}
              </SpotlightCard>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center">
          <Link href="/events">
            <GradientButton size="lg" variant="outline">
              View All Events
            </GradientButton>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
