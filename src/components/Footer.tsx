'use client';

import Link from 'next/link';
import { Github, Linkedin, Twitter, Mail, ArrowUp } from 'lucide-react';
import { navItems } from '@/data/mockData';
import { useState, useEffect } from 'react';

/**
 * Footer component with social links and back-to-top
 */
export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Github, href: 'https://github.com/finance-tech-club', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/company/finance-tech-club', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com/financetechclub', label: 'Twitter' },
    { icon: Mail, href: 'mailto:contact@financetech.club', label: 'Email' },
  ];

  return (
    <footer className="relative bg-fintech-darker border-t border-neon-green/10 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-neon flex items-center justify-center font-bold text-white">
                F&T
              </div>
              <span className="font-bold text-lg gradient-text">
                Finance & Tech Club
              </span>
            </div>
            <p className="text-muted-foreground mb-4 max-w-md">
              Empowering students to excel in quantitative finance, algorithmic trading, 
              and financial technology through hands-on projects and industry collaboration.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg glass hover:glass-strong flex items-center justify-center transition-all hover:text-neon-green"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-neon-green">Quick Links</h3>
            <ul className="space-y-2">
              {navItems.slice(0, 4).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground hover:text-neon-green transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-neon-green">Resources</h3>
            <ul className="space-y-2">
              {navItems.slice(4).map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-muted-foreground hover:text-neon-green transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-neon-green/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Finance & Technology Club. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-neon-green transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-neon-green transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Back to top button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-neon flex items-center justify-center shadow-lg hover:shadow-[0_0_30px_rgba(0,255,136,0.5)] transition-all duration-300 z-40"
          aria-label="Back to top"
        >
          <ArrowUp size={24} className="text-white" />
        </button>
      )}
    </footer>
  );
}
