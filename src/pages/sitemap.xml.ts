export const prerender = true;

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = site?.toString().replace(/\/$/, '') || 'https://famemust.site';
  const reviews = await getCollection('review');
  const lifestyle = await getCollection('healthy');
  const works = await getCollection('work');

  const staticRoutes = [
    { loc: `${baseUrl}/`, priority: '1.0', changefreq: 'daily' },
    { loc: `${baseUrl}/review`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/lifestyle`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/work`, priority: '0.8', changefreq: 'monthly' },
    { loc: `${baseUrl}/free-tools`, priority: '0.8', changefreq: 'weekly' },
  ];

  const dynamicRoutes = [
    ...reviews.map((item) => ({
      loc: `${baseUrl}/review/${item.data.category}/${item.id}`,
      lastmod: item.data.publishedAt?.toISOString().split('T')[0],
      priority: '0.9',
      changefreq: 'monthly',
    })),
    ...lifestyle.map((item) => ({
      loc: `${baseUrl}/lifestyle/${item.id}`,
      lastmod: item.data.publishedAt?.toISOString().split('T')[0],
      priority: '0.8',
      changefreq: 'monthly',
    })),
    ...works.map((item) => ({
      loc: `${baseUrl}/work/${item.id}`,
      lastmod: undefined,
      priority: '0.7',
      changefreq: 'monthly',
    })),
  ];

  const allUrls = [...staticRoutes, ...dynamicRoutes];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>${u.lastmod ? `\n    <lastmod>${u.lastmod}</lastmod>` : ''}
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
