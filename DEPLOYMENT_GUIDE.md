# Finance & Technology Club - Deployment Guide

## 🚀 Vercel Deployment (Recommended)

### Prerequisites
- GitHub repository with your code
- Vercel account (sign up at vercel.com)

### Steps

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js
   - Click "Deploy"

3. **Configure Environment Variables**
   In Vercel Dashboard → Settings → Environment Variables, add:
   ```
   NEXT_PUBLIC_BASE_URL=https://your-domain.vercel.app
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
   ```

   Optional (for contact form):
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASSWORD=your-app-password
   CONTACT_EMAIL=contact@financetechclub.com
   ```

4. **Custom Domain (Optional)**
   - Go to Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

## 📦 Local Development

### Install Dependencies
```bash
npm install
```

### Environment Variables
Create `.env.local` from `.env.example`:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your values.

### Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
npm start
```

## 🎨 Customization

### Update Site Content
- **Mock Data**: Edit `src/data/comprehensive-data.ts`
- **SEO**: Update `src/lib/seo.ts` with your URLs and social links
- **Colors**: Modify `src/app/globals.css` and `tailwind.config.ts`

### Add Images
Place images in `public/` directory:
```
public/
  ├── logo.png
  ├── og-image.jpg
  ├── projects/
  ├── events/
  ├── team/
  └── resources/
```

Update image paths in `src/data/comprehensive-data.ts`

## 🔧 Performance Optimization

### Already Configured
- ✅ Image optimization
- ✅ Code splitting
- ✅ Static generation where possible
- ✅ Font optimization (Google Fonts)
- ✅ CSS optimization (Tailwind purge)

### Lighthouse Score
Target: 95+ across all metrics
- Run: `npm run build` then test with Lighthouse

## 📊 Analytics (Optional)

### Google Analytics
1. Create GA4 property
2. Add tracking ID to `.env.local`:
   ```
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```
3. Implement tracking in `src/app/layout.tsx`

## 🐛 Troubleshooting

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### TypeScript Errors
```bash
# Type check
npm run type-check
```

### Styling Issues
```bash
# Rebuild Tailwind
npx tailwindcss -i ./src/app/globals.css -o ./dist/output.css
```

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Recharts](https://recharts.org/)

## 🤝 Support

For issues or questions:
1. Check existing GitHub issues
2. Create new issue with details
3. Contact: contact@financetechclub.com

---

**Built with ❤️ by Finance & Technology Club**
