import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const siteUrl = (process.env.VITE_SITE_URL || 'https://convertlytool.com').replace(/\/$/, '');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function loadRoutes() {
  // Dynamically import TS modules using Node 22 strip-types if available, or fallback parser
  const dataFiles = [
    path.join(rootDir, 'src/data/pdfTools.ts'),
    path.join(rootDir, 'src/data/imageTools.ts'),
    path.join(rootDir, 'src/data/utilityTools.ts'),
  ];

  const routes = [];

  for (const filePath of dataFiles) {
    const src = fs.readFileSync(filePath, 'utf8');
    // Split per tool block starting with `id: '`
    const blocks = src.split(/\n\s*\{\s*\n\s*id:\s*'/g).slice(1);
    for (const block of blocks) {
      const slug = block.match(/slug:\s*'([^']+)'/)?.[1];
      const seoTitle = block.match(/seoTitle:\s*(?:\r?\n\s*)?'([^']+)'/)?.[1];
      const seoDesc = block.match(/seoDescription:\s*(?:\r?\n\s*)?'([^']+)'/)?.[1];
      const h1 = block.match(/h1:\s*'([^']+)'/)?.[1];
      const desc = block.match(/description:\s*'([^']+)'/)?.[1];
      if (slug && seoTitle && seoDesc) {
        routes.push({
          slug,
          title: seoTitle,
          description: seoDesc,
          h1: h1 || seoTitle,
          intro: desc || seoDesc,
          priority: '0.9',
          changefreq: 'weekly',
        });
      }
    }
  }

  const staticRoutes = [
    {
      slug: '',
      title: 'Convertly Tool – Free Online Tools to Convert, Compress and Simplify',
      description:
        'Free online PDF, image, text, QR code, and calculator tools by Convertly Tool. Fast, private, browser-based utilities for India and worldwide—no signup required.',
      h1: 'Free Online Tools for Everyday Tasks',
      intro: 'Convert, compress and manage your files with simple, fast and free online tools.',
      priority: '1.0',
      changefreq: 'daily',
    },
    {
      slug: 'tools',
      title: 'All Free Online Tools Directory | Convertly Tool',
      description:
        'Browse all 24 free online PDF, image, text, QR code, password, and calculator tools on Convertly Tool.',
      h1: 'All Free Online Utility Tools',
      intro: 'Explore all 24 browser-based PDF, image, text, QR code, and calculator utilities.',
      priority: '0.8',
      changefreq: 'weekly',
    },
    {
      slug: 'about',
      title: 'About Us – Convertly Tool',
      description:
        'Learn about Convertly Tool, our mission to provide fast, privacy-first, free online PDF, image, and productivity utilities for users in India and worldwide.',
      h1: 'About Convertly Tool',
      intro: 'Free Online Tools to Convert, Compress and Simplify.',
      priority: '0.6',
      changefreq: 'monthly',
    },
    {
      slug: 'contact',
      title: 'Contact Us – Convertly Tool',
      description:
        'Get in touch with Convertly Tool for support, bug reports, feature requests, or compliance inquiries.',
      h1: 'Contact Convertly Tool',
      intro: 'Have a question or feedback? Contact Convertly Tool anytime.',
      priority: '0.5',
      changefreq: 'monthly',
    },
    {
      slug: 'privacy-policy',
      title: 'Privacy Policy – Convertly Tool',
      description:
        'Read how Convertly Tool handles local browser file processing, preferences, analytics, and Google AdSense advertising compliance.',
      h1: 'Privacy Policy',
      intro: 'Convertly Tool processes files locally inside your browser.',
      priority: '0.4',
      changefreq: 'monthly',
    },
    {
      slug: 'terms',
      title: 'Terms and Conditions – Convertly Tool',
      description:
        'Read the Terms and Conditions governing use of Convertly Tool free online PDF, image, and utility tools.',
      h1: 'Terms and Conditions',
      intro: 'Terms of service for using Convertly Tool.',
      priority: '0.4',
      changefreq: 'monthly',
    },
    {
      slug: 'disclaimer',
      title: 'Disclaimer – Convertly Tool',
      description:
        'Important accuracy, financial calculation, and browser-processing disclaimers for Convertly Tool.',
      h1: 'Disclaimer',
      intro: 'Important disclaimers for using Convertly Tool utilities.',
      priority: '0.4',
      changefreq: 'monthly',
    },
  ];

  return [...staticRoutes, ...routes];
}

function buildSitemapXml(routes) {
  const today = new Date().toISOString().split('T')[0];
  const entries = routes
    .map((r) => {
      const loc = r.slug ? `${siteUrl}/${r.slug}` : `${siteUrl}/`;
      return `  <url>
    <loc>${escapeHtml(loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function injectRouteMeta(templateHtml, route) {
  const canonical = route.slug ? `${siteUrl}/${route.slug}` : `${siteUrl}/`;
  const titleEsc = escapeHtml(route.title);
  const descEsc = escapeHtml(route.description);
  const canonEsc = escapeHtml(canonical);

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${descEsc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${canonEsc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${titleEsc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${descEsc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${canonEsc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${titleEsc}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${descEsc}" />`
  );

  // Inject crawler-friendly semantic fallback inside #root (replaced automatically when React mounts)
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root"><main style="max-width:48rem;margin:3rem auto;padding:0 1rem;font-family:system-ui,sans-serif"><h1>${escapeHtml(
      route.h1
    )}</h1><p>${escapeHtml(route.intro)}</p></main></div>`
  );

  return html;
}

async function main() {
  const routes = await loadRoutes();
  const sitemapXml = buildSitemapXml(routes);

  const publicDir = path.join(rootDir, 'public');
  fs.mkdirSync(publicDir, { recursive: true });
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

  // Update robots.txt sitemap line to match VITE_SITE_URL
  fs.writeFileSync(
    path.join(publicDir, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
    'utf8'
  );

  const sitemapOnly = process.argv.includes('--sitemap-only');
  const distDir = path.join(rootDir, 'dist');
  const distIndexPath = path.join(distDir, 'index.html');

  if (!sitemapOnly && fs.existsSync(distIndexPath)) {
    const templateHtml = fs.readFileSync(distIndexPath, 'utf8');
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

    for (const route of routes) {
      if (!route.slug) continue;
      const routeDir = path.join(distDir, route.slug);
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), injectRouteMeta(templateHtml, route), 'utf8');
    }
    console.log(`Generated sitemap.xml and ${routes.length - 1} SEO route pages in dist/`);
  } else {
    console.log(`Generated public/sitemap.xml with ${routes.length} URLs`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
