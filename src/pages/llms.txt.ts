export const prerender = true;

import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = site?.toString().replace(/\/$/, '') || 'https://famemust.site';
  const reviews = await getCollection('review');
  const lifestyle = await getCollection('healthy');
  const works = await getCollection('work');
  const lps = await getCollection('lp');

  const lines: string[] = [
    '# famemust',
    '',
    '> Curated product reviews, evidence-based lifestyle & longevity guides, digital product craftsmanship, and free tools.',
    '',
    `Canonical Site: ${baseUrl}`,
    `Sitemap: ${baseUrl}/sitemap.xml`,
    '',
    '## Reviews (Product & Gear)',
    ...reviews.map(
      (r) =>
        `- [${r.data.title}](${baseUrl}/review/${r.data.category}/${r.id}): Rating ${r.data.rating}/10. ${r.data.summary}`
    ),
    '',
    '## Lifestyle & Health',
    ...lifestyle.map(
      (h) => `- [${h.data.title}](${baseUrl}/lifestyle/${h.id}): ${h.data.summary}`
    ),
    '',
    '## Work & Case Studies',
    ...works.map(
      (w) =>
        `- [${w.data.title}](${baseUrl}/work/${w.id}): Client ${w.data.client} (${w.data.role})`
    ),
    '',
    '## Free Tools & Notes',
    ...lps.map(
      (l) => `- [${l.data.headline}](${baseUrl}/free-tools): ${l.data.ctaText}`
    ),
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
