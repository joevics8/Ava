import { describe, expect, it } from 'vitest';
import { parseDate } from '@/lib/tools/calculators';
import { countdown, parseSaved, serialise } from '../pregnancy-countdown';

const d = (s: string) => parseDate(s) as Date;

describe('pregnancy countdown', () => {
  it('from a last period date: due date is 280 days later', () => {
    const r = countdown('lmp', d('2027-01-10'), d('2027-03-07'));
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.value.due.toISOString().slice(0, 10)).toBe('2027-10-17');
    expect(r.value.daysIn).toBe(56);
    expect(r.value.weeks).toBe(8);
    expect(r.value.days).toBe(0);
    expect(r.value.daysLeft).toBe(224);
    expect(r.value.trimester).toBe(1);
    expect(r.value.percent).toBe(20);
  });
  it('from a due date works backwards and gives the same result', () => {
    const a = countdown('lmp', d('2027-01-10'), d('2027-05-30'));
    const b = countdown('due', d('2027-10-17'), d('2027-05-30'));
    expect(a.ok && b.ok).toBe(true);
    if (a.ok && b.ok) { expect(b.value.daysIn).toBe(a.value.daysIn); expect(b.value.weeks).toBe(20); expect(b.value.trimester).toBe(2); }
  });
  it('flags milestones reached and the next one', () => {
    const r = countdown('lmp', d('2027-01-10'), d('2027-05-30'));
    if (!r.ok) throw new Error('expected ok');
    expect(r.value.milestones.filter(m => m.reached).map(m => m.key)).toEqual(['tri2', 'half']);
    expect(r.value.next?.key).toBe('tri3');
  });
  it('third trimester starts at 27 weeks and term at 37', () => {
    const r26 = countdown('lmp', d('2027-01-01'), d('2027-07-02')); // 182 days = 26w0d
    const r27 = countdown('lmp', d('2027-01-01'), d('2027-07-09')); // 189 days = 27w0d
    if (!r26.ok || !r27.ok) throw new Error('expected ok');
    expect(r26.value.trimester).toBe(2);
    expect(r27.value.trimester).toBe(3);
  });
  it('past the due date the days left go negative; after 42 weeks it is rejected', () => {
    const late = countdown('lmp', d('2027-01-01'), d('2027-10-15'));
    if (!late.ok) throw new Error('expected ok');
    expect(late.value.daysLeft).toBeLessThan(0);
    expect(late.value.next).toBeNull();
    expect(countdown('lmp', d('2027-01-01'), d('2027-12-01'))).toEqual({ ok: false, error: 'too-old' });
  });
  it('rejects a start date in the future', () => {
    expect(countdown('lmp', d('2027-06-01'), d('2027-05-01'))).toEqual({ ok: false, error: 'future' });
  });
  it('saved data round-trips and bad data is ignored', () => {
    const raw = serialise({ mode: 'due', date: '2027-10-17' });
    expect(parseSaved(raw)).toEqual({ mode: 'due', date: '2027-10-17' });
    expect(parseSaved(null)).toBeNull();
    expect(parseSaved('not json')).toBeNull();
    expect(parseSaved('{"mode":"x","date":"2027-10-17"}')).toBeNull();
    expect(parseSaved('{"mode":"lmp","date":"<script>"}')).toBeNull();
  });
});
