/**
 * Content structure for future internationalization
 * 
 * When ready to add Uzbek language:
 * 1. Create /uz/ routes (e.g., src/pages/uz/index.astro)
 * 2. Import content from this file
 * 3. Add language switcher in Navigation component
 */

export const content = {
  en: {
    // Home page
    home: {
      hero: {
        title: 'Connecting waste to value in Uzbekistan',
        subtitle: 'A transparent marketplace connecting waste generators with verified collectors and recyclers. Making circular economy accessible for businesses.',
      },
      // ... more content
    },
  },
  uz: {
    // Uzbek content here when ready
    home: {
      hero: {
        title: 'O\'zbekistonda chiqindilarni qiymatga aylantirish',
        subtitle: 'Chiqindi ishlab chiqaruvchilarni tasdiqlangan yig\'uvchilar va qayta ishlashchilar bilan bog\'lovchi shaffof bozor.',
      },
    },
  },
};
