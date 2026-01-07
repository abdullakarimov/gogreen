# GoGreen - Waste & Recycling Marketplace

A production-ready static marketing website built with Astro + Tailwind CSS for GoGreen, a B2B waste and recycling marketplace in Uzbekistan.

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:4321` to see your site.

### Build for Production

```bash
npm run build
```

The static files will be in the `dist/` folder, ready to deploy.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
gogreen/
├── public/
│   ├── favicon.svg          # Site favicon
│   ├── og-image.svg         # OpenGraph social share image (replace with PNG)
│   ├── robots.txt           # Search engine crawling rules
│   └── sitemap.xml          # Static sitemap
├── src/
│   ├── components/
│   │   ├── Button.astro     # Reusable CTA button component
│   │   ├── FeatureCard.astro # Feature/benefit card component
│   │   ├── Footer.astro     # Site footer
│   │   ├── Navigation.astro # Header navigation with mobile menu
│   │   └── Section.astro    # Page section wrapper
│   ├── config/
│   │   ├── brand.ts         # 🎨 BRAND CONFIGURATION (single source of truth)
│   │   └── seo.ts           # SEO meta tag utilities
│   ├── layouts/
│   │   └── BaseLayout.astro # Main layout with SEO, fonts, navigation
│   └── pages/
│       ├── index.astro      # Home page
│       ├── how-it-works.astro
│       ├── for-business.astro
│       ├── for-partners.astro
│       ├── faq.astro
│       └── contact.astro
├── astro.config.mjs         # Astro configuration
├── tailwind.config.cjs      # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json
```

## 🎨 Rebranding Guide

**To rebrand from GoGreen → EkoAylana or Qayta:**

1. **Open `src/config/brand.ts`** - This is the SINGLE SOURCE OF TRUTH for all branding
2. **Update the following fields:**
   ```ts
   brandName: 'EkoAylana',  // or 'Qayta'
   tagline: 'Your new tagline',
   email: 'hello@ekoaylana.uz',
   domain: 'ekoaylana.uz',
   // Update social links, CTAs, etc.
   ```
3. **Update colors (optional):** 
   - Edit `tailwind.config.cjs` → `theme.extend.colors.brand` to change the green color palette
4. **Replace logo assets:**
   - Update `public/favicon.svg` with new logo icon
   - Replace `public/og-image.svg` (or create `og-image.png`) with new brand image
5. **Update site URL:**
   - In `astro.config.mjs`, change the `site` field to your new domain

That's it! The entire site will automatically use the new brand name, colors, and links.

## 🌍 Internationalization (Future)

The site is structured for easy bilingual support (English/Uzbek). Content is organized in a way that allows for future i18n implementation:

- Keep page content in centralized objects
- Use Astro's file-based routing to add `/uz/` routes
- Consider using `astro-i18next` or similar when ready

## 📝 Content Updates

### Adding a new FAQ

Edit `src/pages/faq.astro` and add a new question block following the existing pattern.

### Updating contact form

The contact form uses Formspree (placeholder). To activate:
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form and get your form ID
3. Update the `action` attribute in `src/pages/contact.astro`:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

### Adding new pages

Create a new `.astro` file in `src/pages/` and it will automatically become a route.

## 🎯 SEO & Performance

- All pages have proper meta tags (title, description, OG tags, Twitter cards)
- Semantic HTML for accessibility
- Responsive design (mobile-first)
- Minimal JavaScript (only for mobile menu and contact form feedback)
- Static generation for fast loading
- Google Fonts preconnect for font performance

## 🚢 Deployment

This is a static site that can be deployed anywhere:

- **Vercel**: Connect your GitHub repo (auto-deploys)
- **Netlify**: Drag & drop the `dist/` folder or connect repo
- **Cloudflare Pages**: Connect repo or upload dist folder
- **Traditional hosting**: Upload `dist/` folder contents via FTP

### Environment Variables

No environment variables needed for basic deployment. If you add backend features later, configure them in your hosting platform.

## 📦 Tech Stack

- **Astro 4.x** - Static site generator
- **Tailwind CSS 3.x** - Utility-first CSS framework
- **TypeScript** - Type safety for configuration
- **@tailwindcss/typography** - Prose styling
- **No framework** - Pure Astro components (no React/Vue overhead)

## 🔧 Customization

### Colors

Edit `tailwind.config.cjs` → `theme.extend.colors.brand` to change the primary color palette.

### Fonts

The site uses Inter from Google Fonts. To change:
1. Update the Google Fonts link in `src/layouts/BaseLayout.astro`
2. Update `tailwind.config.cjs` → `theme.extend.fontFamily.sans`

### Components

All components are in `src/components/` and can be customized. They use Tailwind classes for styling.

## 📄 License

Private project. All rights reserved.

## 🤝 Support

For questions or issues, contact: hello@gogreen.uz
