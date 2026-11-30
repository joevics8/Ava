// Checks every tool article: 1,200–1,480 words, ## headings, no h1, no links, no reviewer claims.
// Usage: node scripts/check-tool-articles.mjs [id ...]
import { readFileSync, readdirSync } from 'node:fs';
const dir = new URL('../lib/tools/defs/', import.meta.url);
const only = process.argv.slice(2);
let bad = 0;
for (const f of readdirSync(dir).filter(f => f.endsWith('.ts') && f !== 'index.ts').sort()) {
  const id = f.slice(0, -3); if (only.length && !only.includes(id)) continue;
  const s = readFileSync(new URL(f, dir), 'utf8');
  const a = (s.match(/article:\s*`([\s\S]*?)`/) || [])[1] || '';
  const words = a.trim().split(/\s+/).filter(Boolean).length;
  const h2 = (a.match(/^## /gm) || []).length;
  const faqs = (s.match(/\{ q: /g) || []).length;
  const errs = [];
  if (words < 1200 || words > 1480) errs.push(`words ${words}`);
  if (h2 < 5) errs.push(`only ${h2} headings`);
  if (/^# /m.test(a)) errs.push('has h1');
  if (/https?:\/\/|www\./i.test(a)) errs.push('has link');
  if (/medically reviewed|reviewed by|as a (doctor|nurse|midwife)|\bI am\b|\bwe are (doctors|experts)/i.test(a)) errs.push('reviewer/expert claim');
  if (/\$\{/.test(a)) errs.push('template ${');
  if (faqs < 4) errs.push(`only ${faqs} FAQs`);
  console.log(`${errs.length ? '✗' : '✓'} ${id} (${words} words, ${h2} headings, ${faqs} FAQs)${errs.length ? ' — ' + errs.join(', ') : ''}`);
  if (errs.length) bad++;
}
console.log(bad ? `${bad} need work` : 'all good');
