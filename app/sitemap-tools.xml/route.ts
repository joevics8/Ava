import { ENABLED_LANGS, absolute, toolPath } from '@/lib/site';
import { TOOLS, toolAlternates } from '@/lib/tools/registry';
import { Entry, alternates, urlset, xmlResponse } from '@/lib/sitemap';
export const revalidate = 86400;

// Every tool page in every enabled language, each with its reciprocal hreflang group.
export function GET() {
  const entries: Entry[] = [];
  for (const tool of TOOLS) {
    const alt = alternates(toolAlternates(tool));
    for (const lang of ENABLED_LANGS) {
      const t = tool.text[lang];
      if (t) entries.push({ loc: absolute(toolPath(lang, t.slug)), alt });
    }
  }
  return xmlResponse(urlset(entries), 86400);
}
