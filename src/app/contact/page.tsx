import { Metadata } from 'next';
import ContactForm from './ContactForm';
import { generateSEOMetadata } from '@/lib/seo';
import { Mail, MapPin, Phone } from 'lucide-react';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Contact Us | Finance & Technology Club',
  description: 'Get in touch with the Finance & Technology Club. Join our community, ask questions, or collaborate on projects.',
  canonicalUrl: 'https://financetech.club/contact',
});

export default function ContactPage() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'contact@financetech.club',
      href: 'mailto:contact@financetech.club',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 XXX XXX XXXX',
      href: 'tel:+91XXXXXXXXXX',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Your University Campus, City',
      href: '#',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions about our club? Want to join or collaborate? 
            We'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
            
            <div className="space-y-6 mb-12">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-start gap-4 p-4 rounded-xl glass hover:glass-strong transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-neon flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <item.icon size={24} className="text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">
                      {item.label}
                    </div>
                    <div className="font-medium text-lg">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xl font-bold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                {['LinkedIn', 'GitHub', 'Twitter', 'Instagram'].map((platform) => (
                  <a
                    key={platform}
                    href="#"
                    className="w-12 h-12 rounded-lg glass hover:glass-strong flex items-center justify-center transition-all hover:text-neon-green"
                  >
                    <span className="text-sm">{platform.charAt(0)}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="glass-strong p-8 rounded-xl">
              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
