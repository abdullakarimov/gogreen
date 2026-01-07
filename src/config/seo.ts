import { brand } from './brand';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  article?: boolean;
  canonicalURL?: string;
}

export function getSEO({
  title,
  description = brand.seo.defaultDescription,
  image = brand.seo.defaultImage,
  article = false,
  canonicalURL,
}: SEOProps = {}) {
  const finalTitle = title 
    ? `${title} | ${brand.brandName}` 
    : brand.seo.defaultTitle;
  
  const siteURL = `https://${brand.domain}`;
  const imageURL = image.startsWith('http') ? image : `${siteURL}${image}`;
  const canonical = canonicalURL || siteURL;

  return {
    title: finalTitle,
    description,
    canonical,
    openGraph: {
      basic: {
        title: finalTitle,
        type: article ? 'article' : 'website',
        image: imageURL,
        url: canonical,
      },
      optional: {
        description,
        siteName: brand.brandName,
      },
    },
    twitter: {
      card: 'summary_large_image',
      site: brand.seo.twitterHandle,
      title: finalTitle,
      description,
      image: imageURL,
    },
  };
}
