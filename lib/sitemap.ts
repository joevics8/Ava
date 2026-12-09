import { ENABLED_LANGS, absolute } from '@/lib/site';

// Shared helpers for the three child sitemaps (pages, tools, blogs) and their index.

export type Entry = { loc: string; lastmod?: string | null; alt?: Record<string, string> };

/** xhtml:link alternates for a hreflang group, plus x-default → English. Empty unless the group has 2+ members. */
export function alternates(group: Partial<Record<string, string>> | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!group || Object.keys(group).length < 2) return out;
  for (const l of ENABLED_LANGS) if (group[l]) out[l] = absolute(group[l]!);
  if (group.en) out['x-default'] = absolute(group.en);
  return out;
}

export function urlset(entries: Entry[]): string {
  const body = entries.map(u =>
    `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}${Object.entries(u.alt ?? {}).map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${h}"/>`).join('')}</url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>`;
}

export function xmlResponse(xml: string, maxAge: number): Response {
  return new Response(xml, { headers: { 'Content-Type': 'application/xml', 'Cache-Control': `public, s-maxage=${maxAge}, stale-while-revalidate` } });
}
