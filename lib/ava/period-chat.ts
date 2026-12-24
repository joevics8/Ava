// ONE place where a period date typed in chat reaches cycle_data (the only
// source the morning digest, /today, the dashboard and the chat context read).
// It runs on every free-text message BEFORE the message is classified, so it no
// longer depends on the classifier calling the message a "LOG" (a date typed in
// answer to Ava's question used to be classed as CONVERSATION and never saved).

const MENTIONS_PERIOD = /period|menstru|menses|bleed|spotting|\bflow\b|\bday\s*(one|1)\b|\bstarted\b|\bcame\b|\bshowed\b|\bcame on\b/i;
const ASKED_FOR_DATE = /when did|send me the date|last start|latest one start|your last period|period out|did your period/i;

/** Cheap gate so the date check (one small AI call) only runs when it could matter. */
export function mightStatePeriodDate(text: string, lastAvaText = ''): boolean {
  if (!text || text.length > 300) return false;
  if (MENTIONS_PERIOD.test(text)) return true;
  // A bare date ("9 Nov") answering Ava's own question.
  return ASKED_FOR_DATE.test(lastAvaText) && /\d|jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|today|yesterday|monday|tuesday|wednesday|thursday|friday|saturday|sunday/i.test(text);
}

export interface PeriodChatDeps {
  extract: (message: string, lastAvaText: string) => Promise<number | null>;
  record: (userId: string, daysAgo: number) => Promise<void>;
  /** Her period dates on file. */
  dates: (userId: string) => Promise<string[]>;
  /** Ask her to confirm replacing `replaces` with `date`. */
  confirm: (userId: string, date: string, replaces: string | null) => Promise<void>;
}

/**
 * 'recorded' - saved as a new period (or confirmed an existing date)
 * 'asked'    - it would replace a date on file, so she was asked first and nothing changed yet
 * false      - the message did not state a period date
 */
export async function recordPeriodDateFromChat(
  userId: string, text: string, lastAvaText: string, deps: PeriodChatDeps,
): Promise<'recorded' | 'asked' | false> {
  if (!mightStatePeriodDate(text, lastAvaText)) return false;
  const daysAgo = await deps.extract(text, lastAvaText);
  if (daysAgo === null) return false;
  const { localDateStr, addDaysStr, classifyPeriodChange } = await import('./period');
  const date = addDaysStr(localDateStr(), -daysAgo);
  const change = classifyPeriodChange(await deps.dates(userId), date);
  if (change.kind === 'change') {
    await deps.confirm(userId, date, change.replaces);
    return 'asked';
  }
  if (change.kind === 'new') {
    // Every new date stated in chat is confirmed before it is saved.
    await deps.confirm(userId, date, null);
    return 'asked';
  }
  await deps.record(userId, daysAgo);
  return 'recorded';
}
