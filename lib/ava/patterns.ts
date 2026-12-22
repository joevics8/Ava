// Symptom patterns worked out in code from her own logs.
//
// "Your cramps tend to start 2 days before your period" is something only her own data can say. It is
// counted here (which cycle each log falls in, how many days before the next period it was) and the
// result is stated plainly. Nothing is claimed unless it showed up in at least 2 different cycles.

import { sortedPeriodDates } from './period';
import type { MemoryLog } from '@/types';

export const SYMPTOMS: { key: string; label: string; words: RegExp }[] = [
  { key: 'cramps', label: 'cramps', words: /cramp|period pain|abdominal pain|pelvic pain/i },
  { key: 'headache', label: 'headaches', words: /headache|migraine/i },
  { key: 'bloating', label: 'bloating', words: /bloat/i },
  { key: 'breast', label: 'breast tenderness', words: /breast|boob|nipple/i },
  { key: 'fatigue', label: 'tiredness', words: /fatigue|tired|exhaust|low energy/i },
  { key: 'mood', label: 'low mood or mood swings', words: /mood|irritab|anxi|sad|tearful|cry/i },
  { key: 'acne', label: 'breakouts', words: /acne|breakout|pimple/i },
  { key: 'nausea', label: 'nausea', words: /nausea|nauseous|queasy/i },
  { key: 'backache', label: 'back pain', words: /back\s*(pain|ache)|lower back/i },
  { key: 'cravings', label: 'cravings', words: /crav|appetite/i },
];

const MS_DAY = 86_400_000;
const day = (iso: string) => Math.floor(new Date(iso.slice(0, 10) + 'T00:00:00Z').getTime() / MS_DAY);

export interface SymptomPattern {
  key: string; label: string;
  /** distinct days it was logged, and in how many different cycles */
  days: number; cycles: number;
  /** range of "days before the next period" across the cycles where a next period is known; null if not enough */
  beforePeriod: { min: number; max: number; cycles: number } | null;
  /** typical cycle day range (days since the period started) */
  cycleDays: { min: number; max: number };
  /** how many of the logged days fell on the period itself (cycle day 1-5) */
  onPeriod: number;
}

/** Match a message to one of the symptoms above. */
export function symptomIn(text: string): (typeof SYMPTOMS)[number] | null {
  return SYMPTOMS.find(s => s.words.test(text)) ?? null;
}

export function symptomPattern(symptomKey: string, logs: readonly MemoryLog[], periodDates: readonly string[] | null | undefined): SymptomPattern | null {
  const sym = SYMPTOMS.find(s => s.key === symptomKey);
  if (!sym) return null;
  const starts = sortedPeriodDates(periodDates).map(day).sort((a, b) => a - b);
  if (!starts.length) return null;

  const seen = new Set<number>();
  const rows: { d: number; cycle: number; cycleDay: number; before: number | null }[] = [];
  for (const l of logs) {
    if (l.source === 'ava' || l.category === 'cycle') continue;
    if (!sym.words.test(`${l.summary} ${l.detail ?? ''}`)) continue;
    const iso = (l.event_date || l.logged_at || '').slice(0, 10);
    if (!iso) continue;
    const d = day(iso);
    if (seen.has(d)) continue;
    seen.add(d);
    let ci = -1;
    for (let i = 0; i < starts.length; i++) if (starts[i] <= d) ci = i;
    if (ci < 0) continue;
    const next = starts[ci + 1];
    rows.push({ d, cycle: ci, cycleDay: d - starts[ci] + 1, before: next !== undefined ? next - d : null });
  }
  if (rows.length < 2) return null;
  const cycles = new Set(rows.map(r => r.cycle)).size;

  // Earliest day in each completed cycle: "starts N days before the period".
  const firstBefore = new Map<number, number>();
  rows.forEach(r => { if (r.before !== null && r.cycleDay > 5 && (!firstBefore.has(r.cycle) || r.before > firstBefore.get(r.cycle)!)) firstBefore.set(r.cycle, r.before); });
  const bf = Array.from(firstBefore.values());
  return {
    key: sym.key, label: sym.label, days: rows.length, cycles,
    beforePeriod: bf.length >= 2 ? { min: Math.min(...bf), max: Math.max(...bf), cycles: bf.length } : null,
    cycleDays: { min: Math.min(...rows.map(r => r.cycleDay)), max: Math.max(...rows.map(r => r.cycleDay)) },
    onPeriod: rows.filter(r => r.cycleDay <= 5).length,
  };
}

const PLURAL = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;

export function describePattern(p: SymptomPattern | null, label: string): string {
  if (!p || p.cycles < 2) {
    return `I don't have enough logged yet to see a pattern in your ${label}. Tell me each time you get it and after a couple of cycles I can show you when it tends to come 🌸`;
  }
  const parts: string[] = [];
  if (p.beforePeriod) {
    const { min, max, cycles } = p.beforePeriod;
    parts.push(min === max
      ? `Over ${cycles} cycles your ${p.label} first showed up about ${PLURAL(min, 'day')} before your period.`
      : `Over ${cycles} cycles your ${p.label} first showed up ${min} to ${max} days before your period.`);
  }
  if (p.onPeriod >= Math.ceil(p.days / 2)) parts.push(`Most of the times you logged it were during your period itself.`);
  if (!parts.length) {
    parts.push(p.cycleDays.min === p.cycleDays.max
      ? `You've logged ${p.label} on cycle day ${p.cycleDays.min}.`
      : `You've logged ${p.label} between cycle days ${p.cycleDays.min} and ${p.cycleDays.max}.`);
  }
  return `${parts.join(' ')} That's from ${PLURAL(p.days, 'day')} you logged across ${p.cycles} cycles, so it's a tendency, not a rule. If it's severe or changing, it's worth mentioning to a doctor 🌸`;
}

const ASKS_PATTERN = /\b(usually|normally|typically|tend to|every (month|cycle)|pattern|when (do|will|does) (i|my)\b.*\b(get|have|start|come)|how often|before my period|around my period)\b/i;

/** Answer "when do I usually get cramps?" from her logs, or null if it is not that kind of question. */
export function patternAnswer(text: string, logs: readonly MemoryLog[], periodDates: readonly string[] | null | undefined): string | null {
  if (text.length > 160 || !ASKS_PATTERN.test(text)) return null;
  const sym = symptomIn(text);
  if (!sym) return null;
  return describePattern(symptomPattern(sym.key, logs, periodDates), sym.label);
}
