/**
 * Brand Configuration
 * 
 * CENTRAL SOURCE OF TRUTH for branding.
 * To rebrand from GoGreen → EkoAylana or Qayta:
 * 1. Update brandName
 * 2. Update colors if needed
 * 3. Update tagline and description
 * 4. Update social links
 * 5. Replace logo file in public/ folder
 */

export const brand = {
  // Current brand name
  brandName: 'GoGreen',
  
  // Future brand name candidates
  futureNames: ['EkoAylana', 'Qayta'],
  
  // Tagline & Description
  tagline: 'Connecting waste to value in Uzbekistan',
  description: 'A transparent marketplace connecting waste generators with verified collectors and recyclers. Making circular economy accessible for businesses.',
  
  // Domain & Contact
  domain: 'gogreen.uz',
  email: 'hello@gogreen.uz',
  telegramUrl: 'https://t.me/gogreen_uz', // Update with actual channel
  
  // Social media (placeholders)
  social: {
    telegram: 'https://t.me/gogreen_uz',
    linkedin: 'https://linkedin.com/company/gogreen-uz',
    developer: 'https://www.linkedin.com/in/abdulla-karimov/',
  },
  
  // Primary CTA
  primaryCTA: {
    label: 'Join the Waitlist',
    url: '/contact',
  },
  
  secondaryCTA: {
    label: 'How It Works',
    url: '/how-it-works',
  },
  
  // Brand colors (Tailwind classes)
  // These reference the 'brand' color scale in tailwind.config.cjs
  colors: {
    primary: 'brand-600',
    primaryHover: 'brand-700',
    primaryLight: 'brand-50',
    accent: 'brand-500',
  },
  
  // Footer
  footer: {
    copyright: `© ${new Date().getFullYear()} GoGreen. All rights reserved.`,
    companyInfo: 'Piloting in Uzbekistan',
  },
  
  // SEO defaults
  seo: {
    defaultTitle: 'GoGreen - Waste & Recycling Marketplace for Uzbekistan',
    titleTemplate: '%s | GoGreen',
    defaultDescription: 'Connect with verified waste collectors and recyclers in Uzbekistan. Transparent pricing, scheduled pickups, and full traceability for your business waste.',
    defaultImage: '/og-image.png',
    twitterHandle: '@gogreen_uz',
  },
};

// Navigation structure
export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'For Business', href: '/for-business' },
  { label: 'For Partners', href: '/for-partners' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];
