// IVF / frozen embryo transfer due date. Standard convention (StatPearls, "Estimated date of delivery"):
//   day-5 blastocyst transfer: due = transfer + 261 days
//   day-3 embryo transfer:     due = transfer + 263 days
//   egg retrieval / fertilisation date (fresh IVF): due = retrieval + 266 days
// Gestational age is counted as if from a last period 14 days before conception, so a 40-week
// pregnancy is 280 days. Gestational age at the anchor date = 280 - offset.
// It is an estimate: the clinic's own date always wins.
import { addDays, diffDays, todayLocal } from './pregnancy-dates';

export type IvfAnchor = 'day5' | 'day3' | 'retrieval';
export const FULL_TERM_DAYS = 280;
export const MAX_DAYS_IN = 294; // 42 weeks
export const OFFSETS: Record<IvfAnchor, number> = { day5: 261, day3: 263, retrieval: 266 };

export interface IvfMilestone { key: 'tri2' | 'half' | 'tri3' | 'term' | 'due'; week: number; date: Date; reached: boolean }
export interface IvfDueDate {
  anchor: Date;
  offset: number;
  dayAtAnchor: number; // gestational days on the anchor date
  due: Date;
  equivalentLmp: Date; // 40 weeks before the due date
  daysIn: number;
  weeks: number;
  days: number;
  daysLeft: number; // negative once past the due date
  trimester: 1 | 2 | 3;
  percent: number;
  milestones: IvfMilestone[];
  next: IvfMilestone | null;
}
export type IvfResult = { ok: true; value: IvfDueDate } | { ok: false; error: 'future' | 'too-old' };

const MILESTONES: { key: IvfMilestone['key']; week: number }[] = [
  { key: 'tri2', week: 13 }, { key: 'half', week: 20 }, { key: 'tri3', week: 27 }, { key: 'term', week: 37 }, { key: 'due', week: 40 },
];

export function ivfDueDate(anchorType: IvfAnchor, anchorDate: Date, today: Date = todayLocal()): IvfResult {
  const offset = OFFSETS[anchorType];
  const dayAtAnchor = FULL_TERM_DAYS - offset;
  const due = addDays(anchorDate, offset);
  const equivalentLmp = addDays(due, -FULL_TERM_DAYS);
  const sinceAnchor = diffDays(anchorDate, today);
  if (sinceAnchor < 0) return { ok: false, error: 'future' };
  const daysIn = sinceAnchor + dayAtAnchor;
  if (daysIn > MAX_DAYS_IN) return { ok: false, error: 'too-old' };
  const milestones: IvfMilestone[] = MILESTONES.map(m => {
    const date = addDays(equivalentLmp, m.week * 7);
    return { key: m.key, week: m.week, date, reached: diffDays(date, today) >= 0 };
  });
  return {
    ok: true,
    value: {
      anchor: anchorDate, offset, dayAtAnchor, due, equivalentLmp, daysIn,
      weeks: Math.floor(daysIn / 7), days: daysIn % 7,
      daysLeft: diffDays(today, due),
      trimester: daysIn < 13 * 7 ? 1 : daysIn < 27 * 7 ? 2 : 3,
      percent: Math.min(100, Math.round((daysIn / FULL_TERM_DAYS) * 100)),
      milestones,
      next: milestones.find(m => !m.reached) ?? null,
    },
  };
}
