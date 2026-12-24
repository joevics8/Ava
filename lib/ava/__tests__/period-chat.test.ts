import { describe, it, expect } from 'vitest';
import { mightStatePeriodDate, recordPeriodDateFromChat } from '../period-chat';

describe('mightStatePeriodDate', () => {
  it('passes period statements and a bare date answering Ava', () => {
    expect(mightStatePeriodDate('my last period was November 9')).toBe(true);
    expect(mightStatePeriodDate('it came yesterday')).toBe(true);
    expect(mightStatePeriodDate('9 Nov', 'When did it last start? Send me the date.')).toBe(true);
  });
  it('ignores unrelated chat and bare dates nobody asked for', () => {
    expect(mightStatePeriodDate('why is my skin so dry')).toBe(false);
    expect(mightStatePeriodDate('9 Nov', 'Here are three remedies for acne')).toBe(false);
    expect(mightStatePeriodDate('x'.repeat(400))).toBe(false);
  });
});

describe('recordPeriodDateFromChat', () => {
  it('records once with the days-ago the extractor found', async () => {
    const calls: [string, number][] = [];
    const ok = await recordPeriodDateFromChat('u1', 'my last period was Nov 9', '', { extract: async () => 9, record: async (u, d) => { calls.push([u, d]); }, dates: async () => [addDaysStr(localDateStr(), -9)], confirm: async () => {} });
    expect(ok).toBe('recorded');
    expect(calls).toEqual([['u1', 9]]);
  });
  it('records nothing when no date is stated, or the gate says no', async () => {
    let recorded = false, extracted = false;
    const deps = { extract: async () => { extracted = true; return null; }, record: async () => { recorded = true; }, dates: async () => [], confirm: async () => {} };
    expect(await recordPeriodDateFromChat('u1', 'my last period was long', '', deps)).toBe(false);
    expect(await recordPeriodDateFromChat('u1', 'hello there', '', deps)).toBe(false);
    expect(recorded).toBe(false);
    expect(extracted).toBe(true); // only the first message reached the extractor
  });
});

import { isQuestionNotStatement } from '../ai';
import { localDateStr, addDaysStr } from '../period';
describe('questions never count as a period start', () => {
  it('treats a "?" message as a question unless Ava just asked one', () => {
    expect(isQuestionNotStatement('My period started today?')).toBe(true);
    expect(isQuestionNotStatement('when was my last period?')).toBe(true);
    expect(isQuestionNotStatement('my period started today')).toBe(false);
    expect(isQuestionNotStatement('9 Nov', 'When did your last period start?')).toBe(false);
    expect(isQuestionNotStatement('9 Nov?', 'When did your last period start?')).toBe(false);
    expect(isQuestionNotStatement('Started today?', 'Hope you feel better today.')).toBe(true);
  });
});

describe('asks before replacing a date on file', () => {
  it('asks instead of recording when the date is within 15 days of one on file', async () => {
    const onFile = addDaysStr(localDateStr(), -8);
    const asked: string[][] = []; let recorded = false;
    const out = await recordPeriodDateFromChat('u1', 'my period started today', '', {
      extract: async () => 0, record: async () => { recorded = true; },
      dates: async () => [onFile], confirm: async (_u: string, d: string, r: string | null) => { asked.push([d, r as string]); },
    });
    expect(out).toBe('asked');
    expect(recorded).toBe(false);
    expect(asked).toEqual([[localDateStr(), onFile]]);
  });
  it('asks before saving a genuinely new period too', async () => {
    let recorded = false; const asked: (string | null)[] = [];
    const out = await recordPeriodDateFromChat('u1', 'my period started today', '', {
      extract: async () => 0, record: async () => { recorded = true; },
      dates: async () => [addDaysStr(localDateStr(), -30)], confirm: async (_u: string, _d: string, r: string | null) => { asked.push(r); },
    });
    expect(out).toBe('asked');
    expect(recorded).toBe(false);
    expect(asked).toEqual([null]);
  });
  it('treats re-sending a date on file as a plain confirmation', async () => {
    let recorded = false;
    const out = await recordPeriodDateFromChat('u1', 'my period started today', '', {
      extract: async () => 0, record: async () => { recorded = true; },
      dates: async () => [localDateStr()], confirm: async () => { throw new Error('should not ask'); },
    });
    expect(out).toBe('recorded');
    expect(recorded).toBe(true);
  });
});
