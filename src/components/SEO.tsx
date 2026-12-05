import { useEffect } from 'react';
import { siteConfig } from '../config/site';

interface SEOProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SEO({
  title,
  description,
  canonicalPath,
  ogType = 'website',
  noindex = false,
  structuredData,
}: SEOProps) {
  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${siteConfig.url}${normalizedPath === '/' ? '/' : normalizedPath}`;

  useEffect(() => {
    document.title = title;
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');

    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:site_name', siteConfig.name);
    setMetaTag('property', 'og:title', title);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', `${siteConfig.url}/og-cover.svg`);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title);
    setMetaTag('name', 'twitter:description', description);

    if (siteConfig.gscVerification) {
      setMetaTag('name', 'google-site-verification', siteConfig.gscVerification);
    }

    setCanonicalLink(canonicalUrl);

    const existingScripts = document.head.querySelectorAll('script[data-convertly-ld="true"]');
    existingScripts.forEach((node) => node.remove());

    if (structuredData) {
      const items = Array.isArray(structuredData) ? structuredData : [structuredData];
      for (const item of items) {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-convertly-ld', 'true');
        script.textContent = JSON.stringify(item);
        document.head.appendChild(script);
      }
    }
  }, [title, description, canonicalUrl, ogType, noindex, structuredData]);

  return null;
}
