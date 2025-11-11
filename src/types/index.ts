/**
 * Type definitions for Finance & Technology Club website
 */

export interface NavItem {
  title: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface Domain {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  features: string[];
  keywords: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  domain: string;
  tags: string[];
  github?: string;
  demo?: string;
  date: string;
  featured?: boolean;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  type: 'workshop' | 'seminar' | 'competition' | 'meetup';
  image: string;
  registrationLink?: string;
  isPast?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  social: {
    linkedin?: string;
    github?: string;
    twitter?: string;
    email?: string;
  };
  department?: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'paper' | 'video' | 'code' | 'book';
  tags: string[];
  url: string;
  author: string;
  date: string;
  readingTime?: number;
}

export interface TickerItem {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface ChartDataPoint {
  time: string | number;
  value: number;
  open?: number;
  high?: number;
  low?: number;
  close?: number;
  volume?: number;
}

export interface SEOData {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: string;
  canonicalUrl?: string;
}
