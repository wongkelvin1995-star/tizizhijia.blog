import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { getAllBrands } from '../lib/brands';
import { DEVICE_GUIDES, CLIENTS, SCENARIOS, ORIGINAL_ARTICLES } from '../data/content';

export const GET: APIRoute = () => {
  const staticUrls = [
    { path: '/', lastmod: SITE.updatedDate },
    { path: '/brands/', lastmod: SITE.sourceDate },
    { path: '/devices/', lastmod: SITE.updatedDate },
    { path: '/clients/', lastmod: SITE.updatedDate },
    { path: '/plans/', lastmod: SITE.sourceDate },
    { path: '/plans/billing/', lastmod: SITE.updatedDate },
    { path: '/tools/data-estimator/', lastmod: SITE.updatedDate },
    { path: '/guides/', lastmod: SITE.updatedDate },
    { path: '/guides/buying/', lastmod: SITE.updatedDate },
    { path: '/guides/free-services/', lastmod: SITE.updatedDate },
    { path: '/guides/subscriptions/', lastmod: SITE.updatedDate },
    { path: '/guides/troubleshooting/', lastmod: SITE.updatedDate },
    { path: '/guides/security/', lastmod: SITE.updatedDate },
    { path: '/guides/device-migration/', lastmod: SITE.updatedDate },
    { path: '/scenarios/', lastmod: SITE.updatedDate },
    { path: '/network/', lastmod: SITE.updatedDate },
    { path: '/articles/', lastmod: SITE.updatedDate },
    { path: '/updates/', lastmod: SITE.updatedDate },
    { path: '/faq/', lastmod: SITE.updatedDate },
    { path: '/about/', lastmod: SITE.updatedDate },
    { path: '/methodology/', lastmod: SITE.updatedDate },
    { path: '/disclosure/', lastmod: SITE.updatedDate },
    { path: '/corrections/', lastmod: SITE.updatedDate },
    { path: '/privacy/', lastmod: SITE.updatedDate },
  ];

  const brandUrls = getAllBrands().map((b) => ({ path: b.url, lastmod: b.sourceDate }));
  const deviceUrls = DEVICE_GUIDES.map((d) => ({ path: d.url, lastmod: SITE.updatedDate }));
  const clientUrls = CLIENTS.map((c) => ({ path: c.url, lastmod: c.verifiedDate }));
  const scenarioUrls = SCENARIOS.map((s) => ({ path: s.url, lastmod: SITE.updatedDate }));
  const articleUrls = ORIGINAL_ARTICLES.map((a) => ({ path: a.url, lastmod: a.updatedAt }));

  const all = [...staticUrls, ...brandUrls, ...deviceUrls, ...clientUrls, ...scenarioUrls, ...articleUrls];

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...all.map(
      (item) =>
        `  <url><loc>${SITE.domain}${item.path}</loc><lastmod>${item.lastmod}</lastmod></url>`
    ),
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
