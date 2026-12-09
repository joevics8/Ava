import { describe, expect, it } from 'vitest';
import { TOOLS } from '../registry';
import { TOOL_META } from '../sources';
import { INFO_PAGES } from '@/lib/site';

describe('tool E-E-A-T metadata', () => {
  it('every tool has sources, an update date and no orphan entries', () => {
    for (const tool of TOOLS) {
      const m = TOOL_META[tool.id];
      expect(m, `missing meta for ${tool.id}`).toBeTruthy();
      expect(m.sources.length, tool.id).toBeGreaterThanOrEqual(1);
      expect(m.updated, tool.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      for (const s of m.sources) {
        expect(s.url, tool.id).toMatch(/^https:\/\//);
        expect(s.label.length, tool.id).toBeGreaterThan(5);
      }
    }
    const ids = new Set(TOOLS.map(t => t.id));
    for (const id of Object.keys(TOOL_META)) expect(ids.has(id), `orphan meta ${id}`).toBe(true);
  });

  it('higher-risk topics carry a safety notice', () => {
    for (const id of ['emergency-contraception-window', 'missed-pill-calculator', 'sti-hiv-window-period', 'safe-period-calculator', 'widal-test-explainer', 'lab-reference-ranges']) {
      expect(TOOL_META[id].caution, id).toBeTruthy();
    }
  });

  it('technical pages are all listed for the footer and sitemap', () => {
    const paths = INFO_PAGES.map(p => p.path);
    for (const p of ['/about', '/contact', '/editorial-policy', '/medical-disclaimer', '/privacy', '/terms', '/cookie-policy']) expect(paths).toContain(p);
  });
});
