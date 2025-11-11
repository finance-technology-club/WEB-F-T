'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { navItems } from '@/data/mockData';
import ThemeToggle from './ui/ThemeToggle';
import GradientButton from './ui/GradientButton';
import { cn } from '@/lib/utils';

/**
 * Glassmorphism navbar with scroll effects
 */
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'glass-strong shadow-lg'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-neon flex items-center justify-center font-bold text-white">
              F&T
            </div>
            <span className="font-bold text-lg gradient-text hidden sm:block">
              Finance & Tech Club
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/5 hover:text-neon-green"
              >
                {item.title}
              </Link>
            ))}
          </div>

          {/* Right side buttons */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <GradientButton
              size="sm"
              className="hidden md:inline-flex"
              onClick={() => window.location.href = '/contact'}
            >
              Join Us
            </GradientButton>
            
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-lg glass hover:glass-strong transition-all"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 glass-strong rounded-b-xl mt-2">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/5 hover:text-neon-green"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.title}
                </Link>
              ))}
              <div className="px-4 pt-2">
                <GradientButton
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    window.location.href = '/contact';
                  }}
                >
                  Join Us
                </GradientButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
