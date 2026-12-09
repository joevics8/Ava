import { ENABLED_LANGS, HUB_MIN_PAGES, INFO_PAGES, absolute, homePath, hubPath } from '@/lib/site';
import { toolsFor } from '@/lib/tools/registry';
import { homeGroup, isIndexableHome } from '@/lib/seo';
import { Entry, alternates, urlset, xmlResponse } from '@/lib/sitemap';
export const revalidate = 86400;

// Pages sitemap: home pages, the tools hub and the legal pages. Individual tools
// are in sitemap-tools.xml and posts in sitemap-blogs.xml.
// Hub-withholding rule (CLAUDE.md): a non-English home or tools hub only enters
// the sitemap once it has HUB_MIN_PAGES tools. This uses the same predicate that
// sets noindex on those pages, so the sitemap and the robots meta never disagree.
export function GET() {
  const entries: Entry[] = [{ loc: absolute('/'), alt: alternates(homeGroup()) }, ...INFO_PAGES.map(p => ({ loc: absolute(p.path) }))];

  const liveHubs = ENABLED_LANGS.filter(l => (l === 'en' ? toolsFor(l).length > 0 : toolsFor(l).length >= HUB_MIN_PAGES));
  const hubAlt = alternates(liveHubs.length > 1 ? Object.fromEntries(liveHubs.map(l => [l, hubPath(l, 'tools')])) : undefined);
  for (const lang of ENABLED_LANGS) {
    if (lang !== 'en' && isIndexableHome(lang)) entries.push({ loc: absolute(homePath(lang)), alt: alternates(homeGroup()) });
    if (liveHubs.includes(lang)) entries.push({ loc: absolute(hubPath(lang, 'tools')), alt: hubAlt });
  }
  return xmlResponse(urlset(entries), 86400);
}
