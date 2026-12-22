import { describe, it, expect } from 'vitest';
import { lookupKind, groundedAnswer } from '../grounded';

const cycle: any = { period_start_dates: ['2026-11-09', '2026-12-13'], avg_cycle_length: 31, period_duration: 5 };
const noon = (d: string) => new Date(`${d}T11:00:00Z`);

describe('lookupKind', () => {
  it('recognises plain lookups', () => {
    expect(lookupKind('when was my last period?')).toBe('last_period');
    expect(lookupKind('When did my last period start')).toBe('last_period');
    expect(lookupKind('what cycle day am I on?')).toBe('cycle_day');
    expect(lookupKind('when is my next period')).toBe('next_period');
    expect(lookupKind('when will I get my period?')).toBe('next_period');
    expect(lookupKind('when is my fertile window?')).toBe('fertile');
    expect(lookupKind('when do I ovulate')).toBe('fertile');
  });
  it('leaves judgement and pattern questions to the chat', () => {
    expect(lookupKind('why is my last period so heavy?')).toBeNull();
    expect(lookupKind('do I usually get headaches before my period')).toBeNull();
    expect(lookupKind('when I took ibuprofen my last period was easier, should I take it again')).toBeNull();
    expect(lookupKind('hello')).toBeNull();
  });
});

describe('groundedAnswer', () => {
  it('states the stored last period date and how long ago', () => {
    const a = groundedAnswer('when was my last period?', cycle, noon('2026-12-22'))!;
    expect(a).toContain('Sunday 13 December');
    expect(a).toContain('9 days ago');
  });
  it('states the cycle day from the stored date', () => {
    expect(groundedAnswer('what cycle day am I on', cycle, noon('2026-12-22'))).toContain('cycle day 10');
  });
  it('gives the next period from last start plus cycle length', () => {
    const a = groundedAnswer('when is my next period?', cycle, noon('2026-12-22'))!;
    expect(a).toContain('Wednesday 13 January');
    expect(a).toContain('22 days');
  });
  it('says so when the next period is overdue', () => {
    expect(groundedAnswer('when is my next period', cycle, noon('2027-01-20'))).toContain('past that');
  });
  it('does not guess when she has no dates, or the last one is very old', () => {
    expect(groundedAnswer('when was my last period?', { period_start_dates: [] } as any)).toBeNull();
    expect(groundedAnswer('what cycle day am I on', cycle, noon('2027-05-01'))).toContain("can't place you");
  });
  it('estimates ovulation about 14 days before the next period', () => {
    const a = groundedAnswer('when do I ovulate', cycle, noon('2026-12-22'))!;
    expect(a).toContain('Wednesday 30 December');
  });
});
