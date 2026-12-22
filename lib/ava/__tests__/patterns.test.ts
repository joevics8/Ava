import { describe, it, expect } from 'vitest';
import { symptomPattern, patternAnswer, symptomIn } from '../patterns';

const periods = ['2026-09-10', '2026-10-11', '2026-11-09', '2026-12-13'];
const log = (date: string, summary: string, extra: any = {}): any => ({ id: date + summary, user_id: 'u', category: 'symptom', summary, logged_at: date + 'T08:00:00Z', event_date: date, source: 'user', ...extra });

describe('symptomIn', () => {
  it('finds the symptom a message is about', () => {
    expect(symptomIn('when do I usually get cramps?')?.key).toBe('cramps');
    expect(symptomIn('do I get headaches before my period')?.key).toBe('headache');
    expect(symptomIn('what should I eat')).toBeNull();
  });
});

describe('symptomPattern', () => {
  // cramps 2 days before each of three periods (next starts 10-11, 11-09, 12-13)
  const logs = [log('2026-10-09', 'Cramps'), log('2026-11-07', 'Cramps'), log('2026-12-11', 'Cramps'), log('2026-12-11', 'Cramps again')];
  it('finds the days before the period across cycles, one count per day', () => {
    const p = symptomPattern('cramps', logs, periods)!;
    expect(p.days).toBe(3);
    expect(p.cycles).toBe(3);
    expect(p.beforePeriod).toEqual({ min: 2, max: 2, cycles: 3 });
  });
  it('uses the earliest day in each cycle', () => {
    const l = [log('2026-10-06', 'Cramps'), log('2026-10-09', 'Cramps'), log('2026-11-04', 'Cramps'), log('2026-11-07', 'Cramps')];
    expect(symptomPattern('cramps', l, periods)!.beforePeriod).toEqual({ min: 5, max: 5, cycles: 2 });
  });
  it('ignores Ava\'s own notes and period-start rows', () => {
    const l = [log('2026-10-09', 'Cramps', { source: 'ava' }), log('2026-11-07', 'Cramps', { category: 'cycle' }), log('2026-12-11', 'Cramps')];
    expect(symptomPattern('cramps', l, periods)).toBeNull();
  });
  it('returns null with no period dates or fewer than two days', () => {
    expect(symptomPattern('cramps', logs, [])).toBeNull();
    expect(symptomPattern('cramps', [log('2026-10-09', 'Cramps')], periods)).toBeNull();
  });
});

describe('patternAnswer', () => {
  const logs = [log('2026-10-09', 'Cramps'), log('2026-11-07', 'Cramps'), log('2026-12-11', 'Cramps')];
  it('answers from the data and calls it a tendency', () => {
    const a = patternAnswer('when do I usually get cramps?', logs, periods)!;
    expect(a).toContain('about 2 days before your period');
    expect(a).toContain('tendency, not a rule');
  });
  it('says plainly when there is not enough to see a pattern', () => {
    expect(patternAnswer('when do I usually get cramps?', [log('2026-12-11', 'Cramps')], periods)).toContain("don't have enough");
  });
  it('leaves other questions alone', () => {
    expect(patternAnswer('I have cramps right now', logs, periods)).toBeNull();
    expect(patternAnswer('what do I usually eat', logs, periods)).toBeNull();
  });
});
