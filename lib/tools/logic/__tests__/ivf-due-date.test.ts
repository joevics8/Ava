import { describe, expect, it } from 'vitest';
import { parseDate } from '@/lib/tools/calculators';
import { ivfDueDate, OFFSETS } from '../ivf-due-date';

const d = (s: string) => parseDate(s) as Date;
const iso = (x: Date) => x.toISOString().slice(0, 10);

describe('IVF due date', () => {
  it('uses the standard offsets', () => {
    expect(OFFSETS).toEqual({ day5: 261, day3: 263, retrieval: 266 });
  });
  it('day-5 transfer on 1 March 2027 is due 17 November 2027', () => {
    const r = ivfDueDate('day5', d('2027-03-01'), d('2027-03-29'));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(iso(r.value.due)).toBe('2027-11-17');
    expect(iso(r.value.equivalentLmp)).toBe('2027-02-10');
    expect(r.value.dayAtAnchor).toBe(19);
    expect(r.value.daysIn).toBe(47);
    expect(r.value.weeks).toBe(6);
    expect(r.value.days).toBe(5);
    expect(r.value.trimester).toBe(1);
    expect(r.value.milestones.map(m => iso(m.date))).toEqual(['2027-05-12', '2027-06-30', '2027-08-18', '2027-10-27', '2027-11-17']);
  });
  it('gestational age on the transfer day itself', () => {
    const a = ivfDueDate('day5', d('2027-03-01'), d('2027-03-01'));
    const b = ivfDueDate('day3', d('2027-03-01'), d('2027-03-01'));
    const c = ivfDueDate('retrieval', d('2027-03-01'), d('2027-03-01'));
    if (!a.ok || !b.ok || !c.ok) throw new Error('expected ok');
    expect([a.value.weeks, a.value.days]).toEqual([2, 5]);
    expect([b.value.weeks, b.value.days]).toEqual([2, 3]);
    expect([c.value.weeks, c.value.days]).toEqual([2, 0]);
  });
  it('day-3 transfer on 10 February 2027 is due 31 October 2027', () => {
    const r = ivfDueDate('day3', d('2027-02-10'), d('2027-02-10'));
    if (!r.ok) throw new Error('expected ok');
    expect(iso(r.value.due)).toBe('2027-10-31');
    expect(iso(r.value.equivalentLmp)).toBe('2027-01-24');
  });
  it('retrieval on 5 January 2027 is due 28 September 2027', () => {
    const r = ivfDueDate('retrieval', d('2027-01-05'), d('2027-01-05'));
    if (!r.ok) throw new Error('expected ok');
    expect(iso(r.value.due)).toBe('2027-09-28');
    expect(iso(r.value.equivalentLmp)).toBe('2026-12-22');
  });
  it('crosses a leap day and a trimester boundary', () => {
    const r = ivfDueDate('day5', d('2027-06-15'), d('2027-08-20'));
    if (!r.ok) throw new Error('expected ok');
    expect(iso(r.value.due)).toBe('2028-03-02');
    expect(r.value.daysIn).toBe(85);
    expect([r.value.weeks, r.value.days]).toEqual([12, 1]);
    expect(r.value.daysLeft).toBe(195);
    expect(r.value.trimester).toBe(1);
    expect(r.value.next?.key).toBe('tri2');
  });
  it('day 91 starts the second trimester and daysLeft hits zero and goes negative', () => {
    const t = ivfDueDate('day5', d('2027-03-01'), d('2027-05-12'));
    if (!t.ok) throw new Error('expected ok');
    expect(t.value.daysIn).toBe(91);
    expect(t.value.trimester).toBe(2);
    const due = ivfDueDate('day5', d('2027-03-01'), d('2027-11-17'));
    if (!due.ok) throw new Error('expected ok');
    expect(due.value.daysLeft).toBe(0);
    expect(due.value.next).toBeNull();
    const past = ivfDueDate('day5', d('2027-03-01'), d('2027-11-20'));
    if (!past.ok) throw new Error('expected ok');
    expect(past.value.daysLeft).toBe(-3);
  });
  it('rejects a future date and a date more than 42 weeks along', () => {
    const f = ivfDueDate('day5', d('2027-03-01'), d('2027-02-28'));
    expect(f.ok).toBe(false);
    if (!f.ok) expect(f.error).toBe('future');
    const o = ivfDueDate('day5', d('2027-03-01'), d('2027-12-31'));
    expect(o.ok).toBe(false);
    if (!o.ok) expect(o.error).toBe('too-old');
  });
});
