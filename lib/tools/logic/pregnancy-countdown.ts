// Pregnancy countdown. Dating follows the usual 40-week rule (280 days from the first day of the
// last period). Milestone weeks follow the NHS trimester split (second trimester from week 13,
// third from week 27) and "term" from 37 weeks. It is an estimate: a dating scan can move the date.
import { addDays, diffDays, todayLocal } from './pregnancy-dates';

export type CountdownMode = 'lmp' | 'due';
export const FULL_TERM_DAYS = 280;
export const MAX_DAYS_IN = 294; // 42 weeks

export interface Milestone { key: 'tri2' | 'half' | 'tri3' | 'term' | 'due'; week: number; date: Date; reached: boolean }
export interface Countdown {
  lmp: Date;
  due: Date;
  daysIn: number;
  weeks: number;
  days: number;
  daysLeft: number; // negative once past the due date
  trimester: 1 | 2 | 3;
  percent: number; // 0-100
  milestones: Milestone[];
  next: Milestone | null;
}
export type CountdownResult = { ok: true; value: Countdown } | { ok: false; error: 'future' | 'too-old' };

const MILESTONES: { key: Milestone['key']; week: number }[] = [
  { key: 'tri2', week: 13 }, { key: 'half', week: 20 }, { key: 'tri3', week: 27 }, { key: 'term', week: 37 }, { key: 'due', week: 40 },
];

export function countdown(mode: CountdownMode, date: Date, today: Date = todayLocal()): CountdownResult {
  const lmp = mode === 'lmp' ? date : addDays(date, -FULL_TERM_DAYS);
  const daysIn = diffDays(lmp, today);
  if (daysIn < 0) return { ok: false, error: 'future' };
  if (daysIn > MAX_DAYS_IN) return { ok: false, error: 'too-old' };
  const due = addDays(lmp, FULL_TERM_DAYS);
  const milestones: Milestone[] = MILESTONES.map(m => {
    const d = addDays(lmp, m.week * 7);
    return { key: m.key, week: m.week, date: d, reached: diffDays(d, today) >= 0 };
  });
  return {
    ok: true,
    value: {
      lmp, due, daysIn,
      weeks: Math.floor(daysIn / 7), days: daysIn % 7,
      daysLeft: diffDays(today, due),
      trimester: daysIn < 13 * 7 ? 1 : daysIn < 27 * 7 ? 2 : 3,
      percent: Math.min(100, Math.round((daysIn / FULL_TERM_DAYS) * 100)),
      milestones,
      next: milestones.find(m => !m.reached) ?? null,
    },
  };
}

// ---- Optional "remember on this device" storage. Opt-in only; the page never sends it anywhere. ----
export const STORAGE_KEY = 'verm.pregnancy-countdown.v1';
export interface Saved { mode: CountdownMode; date: string }

export function serialise(s: Saved): string { return JSON.stringify(s); }
export function parseSaved(raw: string | null): Saved | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as Partial<Saved>;
    if ((v.mode !== 'lmp' && v.mode !== 'due') || typeof v.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v.date)) return null;
    return { mode: v.mode, date: v.date };
  } catch { return null; }
}
