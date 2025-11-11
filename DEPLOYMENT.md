# 🚀 Deployment Guide - Finance & Technology Club Website

## Quick Deploy to Vercel (5 minutes)

### Option 1: GitHub + Vercel (Recommended)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit: Finance & Tech Club website"
git branch -M main
git remote add origin https://github.com/your-username/finance-tech-club.git
git push -u origin main
```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js
   - Click "Deploy"

3. **Add Environment Variables**
   - In Vercel Dashboard → Settings → Environment Variables
   - Add:
     ```
     NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
     RESEND_API_KEY=your_api_key
     CONTACT_EMAIL=contact@yourclub.com
     ```

### Option 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

## 📋 Pre-Deployment Checklist

### 1. Fix NPM Installation Issues

The project has npm installation issues. Fix them before deployment:

```bash
# Remove node_modules and package-lock
rm -rf node_modules package-lock.json

# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

If issues persist, try:
```bash
# Use --legacy-peer-deps
npm install --legacy-peer-deps

# Or use yarn
npm install -g yarn
yarn install
```

### 2. Environment Variables

Create `.env.local`:
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=your_test_key
CONTACT_EMAIL=test@example.com
```

### 3. Test Locally

```bash
# Development
npm run dev

# Production build test
npm run build
npm start
```

### 4. Update Content

Edit `src/data/mockData.ts`:
- Update club information
- Add real project data
- Add team member photos
- Update event details
- Customize domain descriptions

### 5. Configure SEO

Edit `src/lib/seo.ts`:
- Update site name
- Change default metadata
- Update social media links
- Modify keywords for your club

## 🌐 Custom Domain Setup

### Vercel Custom Domain

1. Go to Vercel Dashboard → Settings → Domains
2. Add your custom domain (e.g., `financetech.club`)
3. Add DNS records as instructed:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21
   
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

### Update Environment Variables

After adding custom domain:
```env
NEXT_PUBLIC_SITE_URL=https://your-custom-domain.com
```

## 📧 Email Setup for Contact Form

### Option 1: Resend (Recommended)

1. Sign up at [resend.com](https://resend.com)
2. Get API key
3. Add to environment variables:
   ```env
   RESEND_API_KEY=re_xxxxxxxxxxxxx
   CONTACT_EMAIL=your-email@domain.com
   ```

### Option 2: SendGrid

1. Sign up at [sendgrid.com](https://sendgrid.com)
2. Create API key
3. Update contact form to use SendGrid API

## 🎨 Customization Guide

### 1. Colors & Branding

`tailwind.config.ts`:
```typescript
colors: {
  'neon-green': '#00ff88',  // Your primary color
  'neon-blue': '#00d4ff',    // Your secondary color
  // ...customize more
}
```

### 2. Logo & Images

1. Add logo to `public/logo.png`
2. Add OG image to `public/og-image.jpg` (1200x630px)
3. Add team photos to `public/team/`
4. Add project images to `public/projects/`
5. Add event images to `public/events/`

### 3. Content

Update in `src/data/mockData.ts`:
- Navigation items
- Domains (add/remove/edit)
- Projects with real data
- Team members
- Events
- Resources

### 4. About Section

Edit `src/components/home/AboutSection.tsx` to match your club's mission and values.

## 🔧 Troubleshooting

### Build Errors

**TypeScript errors:**
```bash
# Check for errors
npm run lint

# Fix auto-fixable issues
npm run lint -- --fix
```

**Module not found:**
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### Performance Issues

**Slow animations:**
- Reduce particle count in HeroSection
- Disable GSAP ScrollTrigger on mobile
- Use CSS animations instead of JS

**Large bundle size:**
```bash
# Analyze bundle
npm install @next/bundle-analyzer
```

Add to `next.config.js`:
```javascript
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer(nextConfig)
```

Run: `ANALYZE=true npm run build`

## 📊 Analytics Setup

### Google Analytics

1. Get GA4 tracking ID
2. Add to `.env.local`:
   ```env
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

3. Add to `src/app/layout.tsx`:
```typescript
import Script from 'next/script'

// In <head>:
{process.env.NEXT_PUBLIC_GA_ID && (
  <>
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
      strategy="afterInteractive"
    />
    <Script id="google-analytics" strategy="afterInteractive">
      {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
      `}
    </Script>
  </>
)}
```

### Vercel Analytics

Already integrated! Just enable in Vercel Dashboard.

## 🔐 Security Headers

Already configured in `vercel.json`. Includes:
- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection
- Referrer-Policy

## 🚀 Performance Optimization

### 1. Image Optimization

Use Next.js Image component:
```typescript
import Image from 'next/image'

<Image
  src="/team/member.jpg"
  alt="Member name"
  width={400}
  height={400}
  quality={85}
/>
```

### 2. Font Optimization

Already configured with `next/font/google`:
- Inter for body text
- JetBrains Mono for code

### 3. Code Splitting

Use dynamic imports for heavy components:
```typescript
import dynamic from 'next/dynamic'

const HeavyChart = dynamic(() => import('@/components/HeavyChart'), {
  loading: () => <p>Loading...</p>,
  ssr: false
})
```

## 📱 Mobile Optimization

### Testing

```bash
# Test on mobile viewport
npm run dev

# Use Chrome DevTools → Toggle device toolbar
```

### Responsive Breakpoints

```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
2xl: 1536px
```

## 🎯 SEO Checklist

- ✅ Unique title tags for each page
- ✅ Meta descriptions (150-160 chars)
- ✅ OpenGraph images (1200x630px)
- ✅ JSON-LD structured data
- ✅ Sitemap.xml auto-generated
- ✅ Robots.txt configured
- ✅ Canonical URLs
- ✅ Alt text for images
- ✅ Semantic HTML (h1, h2, etc.)
- ✅ Mobile-friendly
- ✅ Fast loading (< 3s)

## 📈 Post-Launch

### 1. Submit to Search Engines

- Google Search Console: [search.google.com/search-console](https://search.google.com/search-console)
- Bing Webmaster: [bing.com/webmasters](https://www.bing.com/webmasters)

### 2. Monitor Performance

- Vercel Analytics
- Google Analytics
- Lighthouse CI

### 3. Continuous Updates

```bash
# Update dependencies monthly
npm update

# Security audit
npm audit

# Fix vulnerabilities
npm audit fix
```

## 🆘 Support

### Common Issues

**"Cannot find module 'react'"**
```bash
npm install react react-dom next
```

**Build fails on Vercel**
- Check build logs
- Ensure all environment variables are set
- Verify Node.js version (18+)

**Contact form not working**
- Verify RESEND_API_KEY is set
- Check email delivery in Resend dashboard
- Test with different email addresses

### Getting Help

1. Check [Next.js documentation](https://nextjs.org/docs)
2. Search [GitHub Issues](https://github.com/vercel/next.js/issues)
3. Ask in [Next.js Discord](https://nextjs.org/discord)

---

## ✅ Final Launch Steps

1. [ ] Fix npm installation issues
2. [ ] Test all pages locally
3. [ ] Update all content with real data
4. [ ] Add team member photos
5. [ ] Configure environment variables
6. [ ] Deploy to Vercel
7. [ ] Add custom domain
8. [ ] Set up email service
9. [ ] Enable analytics
10. [ ] Submit to search engines
11. [ ] Share with team!

**Your website is ready to launch! 🎉**
