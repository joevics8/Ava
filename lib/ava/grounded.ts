// Plain facts about her own cycle, answered in code.
//
// "When was my last period?", "what cycle day am I on?" and "when is my next period?" have exactly one
// right answer, and it is already stored. Letting the model write it from a context block risked a
// confident wrong date, so these are answered here from cycle_data and the model is not involved.
// Anything that needs judgement (why, patterns, symptoms) still goes to the normal chat.

import { latestPeriodStart } from './period';
import { getCycleStatus, wholeDaysBetween } from './cycle';
import { wallClock } from './timezone';
import type { CycleData } from '@/types';

type Kind = 'last_period' | 'cycle_day' | 'next_period' | 'fertile';

const T = {
  last: /\b(when|what\s+(day|date))\b.*\b(was|were|did|is)\b.*\b(my\s+)?(last|latest|previous|most recent)\b.*\bperiod\b|\bwhen\s+did\s+my\s+(last\s+)?period\s+(start|begin|come|come on)\b|\bwhen\s+(was|is)\s+my\s+last\s+period\b/i,
  day: /\bwhat\s+(cycle\s+)?day\b.*\b(am\s+i|of\s+my\s+cycle|is\s+it)\b|\bwhich\s+day\s+of\s+my\s+cycle\b|\bwhat\s+cycle\s+day\b|\bcycle\s+day\s+(am\s+i|today)\b|\bwhat\s+day\s+am\s+i\s+on\b/i,
  next: /\bwhen\b.*\b(is|will|should|do\s+i|am\s+i)\b.*\b(my\s+)?next\s+period\b|\bwhen\s+(do|will|should)\s+i\s+(get|see|have|start)\s+(my\s+)?(next\s+)?period\b|\bwhen\s+is\s+my\s+period\s+(due|coming|expected)\b|\bwhen\s+(is|will)\s+my\s+period\s+(come|start|begin)\b/i,
  fertile: /\bwhen\b.*\b(is|will|are)\b.*\b(my\s+)?(next\s+)?(fertile\s+(window|days?)|ovulation|ovulating)\b|\bwhen\s+(do|will)\s+i\s+ovulate\b/i,
};

// Past-tense / hypothetical / pattern questions are for the normal chat.
const NOT_A_LOOKUP = /\b(usually|normally|always|every\s+month|pattern|average|why|if\s+i|could\s+i|can\s+i|should\s+i\s+(take|eat|do)|because|but\s+i)\b/i;

export function lookupKind(text: string): Kind | null {
  const t = text.trim();
  if (!t || t.length > 120 || NOT_A_LOOKUP.test(t)) return null;
  if (T.last.test(t)) return 'last_period';
  if (T.day.test(t)) return 'cycle_day';
  if (T.next.test(t)) return 'next_period';
  if (T.fertile.test(t)) return 'fertile';
  return null;
}

const MS_DAY = 86_400_000;
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * MS_DAY);
const fmt = (d: Date) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
const fmtShort = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' });
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;

/** The answer, or null when the question is not a plain lookup or we do not have the data (the chat then handles it). */
export function groundedAnswer(text: string, cycle: CycleData | null | undefined, now: Date = new Date()): string | null {
  const kind = lookupKind(text);
  if (!kind) return null;
  const last = latestPeriodStart(cycle);
  if (!cycle || !last) return null;

  const avg = Number(cycle.avg_cycle_length) || 28;
  const duration = cycle.period_duration || 5;
  const today = wallClock(now);
  const since = wholeDaysBetween(last, today);
  const status = getCycleStatus(last, avg, duration, now);
  const ago = since === 0 ? 'today' : since === 1 ? 'yesterday' : `${plural(since, 'day')} ago`;
  const askUpdate = ` If that's not right, tell me the date and I'll fix it.`;

  if (kind === 'last_period') {
    return `Your last period started on ${fmt(last)} (${ago}).${askUpdate}`;
  }

  if (kind === 'cycle_day') {
    if (status.stale) return `Your last logged period was ${plural(since, 'day')} ago (${fmtShort(last)}), so I can't place you in a cycle day yet. Tell me when your latest period started and I'll work it out 🌸`;
    if (status.day > avg) return `It's day ${status.day} since your period started on ${fmtShort(last)}. Your usual cycle is about ${avg} days, so your next one is due about now.`;
    return `You're on cycle day ${status.day} (your period started ${fmtShort(last)}, ${ago}).${askUpdate}`;
  }

  if (kind === 'next_period') {
    const expected = addDays(last, avg);
    const toGo = -(status.daysPastExpected);
    if (status.stale) return `Your last logged period was ${plural(since, 'day')} ago, so I can't predict the next one yet. Tell me when your latest started and I'll update it 🌸`;
    if (status.daysPastExpected > 2) return `Based on your ~${avg}-day cycle it was expected around ${fmt(expected)}, so it's ${plural(status.daysPastExpected, 'day')} past that. If it has started, tell me the date and I'll update it 🌸`;
    if (status.daysPastExpected >= -2) return `It's due about now: most likely around ${fmt(expected)} (anytime from ${fmtShort(addDays(expected, -2))} to ${fmtShort(addDays(expected, 2))}).`;
    return `Your next period is most likely around ${fmt(expected)}, in about ${plural(toGo, 'day')} (anytime from ${fmtShort(addDays(expected, -2))} to ${fmtShort(addDays(expected, 2))}). That's based on your last period on ${fmtShort(last)} and your ~${avg}-day cycle.`;
  }

  // fertile window: ovulation is about 14 days before the next period; fertile window = the 5 days up to and including it
  if (status.stale) return `I'd need your latest period date to estimate that. Tell me when it last started and I'll work it out 🌸`;
  const ovulation = addDays(last, avg - 14);
  const wStart = addDays(ovulation, -5);
  const wEnd = addDays(ovulation, 1);
  const toOv = wholeDaysBetween(today, ovulation);
  const when = toOv > 0 ? `in about ${plural(toOv, 'day')}` : toOv === 0 ? 'around today' : `${plural(-toOv, 'day')} ago`;
  return `Ovulation is most likely around ${fmt(ovulation)} (${when}), with your fertile window roughly ${fmtShort(wStart)} to ${fmtShort(wEnd)}. It's an estimate from your last period and ~${avg}-day cycle, not a measurement.`;
}
