import { compactLogs } from './memory';
import { REFERRAL_REWARDS, tierForUser, formatTotals } from './pricing';
import { must, logged } from '@/lib/supabase-util';
import { supabaseAdmin } from '@/lib/supabase';
import type { AvaUser, CycleData, MemoryLog, LogCategory, ChatTurn } from '@/types';

// ─── Users ────────────────────────────────────────────────────────────────────

export async function getUser(telegramId: number): Promise<AvaUser | null> {
  const { data, error } = await supabaseAdmin
    .from('users')
    .select('*')
    .eq('telegram_id', telegramId)
    .single();

  if (error || !data) return null;
  return data as AvaUser;
}

export async function createUser(telegramId: number, referredByCode?: string): Promise<AvaUser | null> {
  const referralCode = await generateUniqueReferralCode();

  let referredBy: string | null = null;
  if (referredByCode) {
    const { data: referrer } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('referral_code', referredByCode.toUpperCase())
      .single();
    if (referrer) referredBy = referrer.id;
  }

  const { data, error } = await supabaseAdmin
    .from('users')
    .insert({
      telegram_id: telegramId,
      onboarding_step: 0,
      referral_code: referralCode,
      referred_by: referredBy,
    })
    .select()
    .single();

  if (error || !data) return null;

  // Log the referral relationship for payout tracking. Self-referral (a
  // referrer somehow referring their own second account) isn't blocked at
  // this layer — telegram_id uniqueness prevents the exact same account,
  // but a determined person could still create a second Telegram account.
  // Flagging that as a known gap rather than solving it now: at current
  // scale, manual review before payout is the practical guard.
  if (referredBy) {
    // The reward follows the referrer's own region: naira for Nigeria, dollars elsewhere.
    const { data: referrer } = await supabaseAdmin.from('users').select('country, food_region, timezone').eq('id', referredBy).single();
    const reward = REFERRAL_REWARDS[tierForUser(referrer)];
    await logged('referrals write', supabaseAdmin.from('referrals').insert({
      referrer_id: referredBy,
      referred_id: data.id,
      status: 'pending',
      payout_amount: reward.amount,
      payout_currency: reward.currency,
    }));
  }

  return data as AvaUser;
}

// ─── Referrals ────────────────────────────────────────────────────────────────

async function generateUniqueReferralCode(): Promise<string> {
  const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O/1/I/L — avoids ambiguity
  for (let attempt = 0; attempt < 5; attempt++) {
    let code = '';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    const { data } = await supabaseAdmin.from('users').select('id').eq('referral_code', code).single();
    if (!data) return code;
  }
  // Extremely unlikely fallback — timestamp-based, still short
  return 'R' + Date.now().toString(36).toUpperCase().slice(-5);
}

export async function getReferralStats(userId: string): Promise<{
  code: string | null;
  pending: number;
  qualified: number;
  paid: number;
  totalEarned: string;
}> {
  const { data: user } = await supabaseAdmin.from('users').select('referral_code').eq('id', userId).single();
  const { data: referrals } = await supabaseAdmin.from('referrals').select('status, payout_amount, payout_currency').eq('referrer_id', userId);

  const rows = referrals || [];
  const pending = rows.filter(r => r.status === 'pending').length;
  const qualified = rows.filter(r => r.status === 'qualified').length;
  const paid = rows.filter(r => r.status === 'paid').length;
  const totalEarned = formatTotals(rows.filter(r => r.status === 'paid').map(r => ({ amount: r.payout_amount, currency: r.payout_currency })));

  return { code: user?.referral_code || null, pending, qualified, paid, totalEarned };
}

// Called when a user's premium payment is confirmed — qualifies the referral
// exactly once (transitions pending -> qualified). Renewal payments find the
// row already past 'pending' and this is a no-op, so referrers aren't
// double-credited for the same person renewing month after month.
//
// Fraud check: Paystack gives us a coarse card fingerprint (bin-last4-bank)
// on every successful charge even though the "customer" email is synthetic
// per telegram_id. Before qualifying, check whether this same card has paid
// for the referrer's own account, or for another account this same referrer
// has referred — both are strong signals of one person controlling both
// ends of the referral. Those get marked 'invalid' instead of 'qualified'.
// A match against some unrelated third party's card is a weaker signal
// (could be a shared family card) — still qualifies, but with a note left
// for manual review rather than a hard block.
export async function qualifyReferralIfAny(referredUserId: string, fingerprint?: string | null): Promise<void> {
  const { data: referral } = await supabaseAdmin
    .from('referrals')
    .select('id, referrer_id')
    .eq('referred_id', referredUserId)
    .eq('status', 'pending')
    .single();

  if (!referral) return;

  if (fingerprint) {
    const { data: matches } = await supabaseAdmin
      .from('user_payments')
      .select('user_id')
      .eq('fingerprint', fingerprint)
      .neq('user_id', referredUserId);

    if (matches && matches.length > 0) {
      const matchedUserIds = new Set(matches.map(m => m.user_id));

      if (matchedUserIds.has(referral.referrer_id)) {
        await logged('referrals write', supabaseAdmin.from('referrals').update({
          status: 'invalid',
          fraud_note: 'Same card as referrer\'s own payment — likely self-referral',
        }).eq('id', referral.id));
        return;
      }

      const { data: siblingReferrals } = await supabaseAdmin
        .from('referrals')
        .select('referred_id')
        .eq('referrer_id', referral.referrer_id)
        .neq('referred_id', referredUserId);
      const siblingIds = new Set((siblingReferrals || []).map(r => r.referred_id));

      const matchesSibling = Array.from(matchedUserIds).some(id => siblingIds.has(id));
      if (matchesSibling) {
        await logged('referrals write', supabaseAdmin.from('referrals').update({
          status: 'invalid',
          fraud_note: 'Card matches another account referred by the same person',
        }).eq('id', referral.id));
        return;
      }

      // Unrelated match — qualify, but flag for a human to glance at
      await logged('referrals write', supabaseAdmin.from('referrals').update({
        status: 'qualified',
        qualified_at: new Date().toISOString(),
        fraud_note: 'Card fingerprint also seen on another unrelated account — worth a quick manual check',
      }).eq('id', referral.id));
      return;
    }
  }

  await logged('referrals write', supabaseAdmin
    .from('referrals')
    .update({ status: 'qualified', qualified_at: new Date().toISOString() })
    .eq('id', referral.id));
}

export async function recordPayment(
  userId: string,
  reference: string,
  amount: number,
  authorization?: { bin?: string; last4?: string; bank?: string; card_type?: string; authorization_code?: string }
): Promise<string | null> {
  const fingerprint = authorization?.bin && authorization?.last4
    ? `${authorization.bin}-${authorization.last4}-${authorization.bank || ''}`
    : null;

  await logged('user_payments write', supabaseAdmin.from('user_payments').insert({
    user_id: userId,
    reference,
    amount,
    card_bin: authorization?.bin || null,
    card_last4: authorization?.last4 || null,
    bank: authorization?.bank || null,
    card_type: authorization?.card_type || null,
    authorization_code: authorization?.authorization_code || null,
    fingerprint,
  }));

  return fingerprint;
}

export async function getAdminReferralSummary(): Promise<{
  qualified: Array<{ referrerName: string; referrerTelegramId: number; referredName: string; amount: number; currency: string }>;
  flagged: Array<{ referrerName: string; referredName: string; note: string }>;
  totals: { qualifiedCount: number; qualifiedAmount: string; paidCount: number; paidAmount: string };
}> {
  const { data: rows } = await supabaseAdmin
    .from('referrals')
    .select('status, payout_amount, payout_currency, fraud_note, referrer:referrer_id(name, telegram_id), referred:referred_id(name)')
    .in('status', ['qualified', 'paid'])
    .order('created_at', { ascending: true });

  const all = (rows || []) as any[];
  const qualified = all
    .filter(r => r.status === 'qualified')
    .map(r => ({
      referrerName: r.referrer?.name || 'Unknown',
      referrerTelegramId: r.referrer?.telegram_id,
      referredName: r.referred?.name || 'Unknown',
      amount: r.payout_amount,
      currency: r.payout_currency || 'USD',
    }));
  const flagged = all
    .filter(r => r.fraud_note)
    .map(r => ({ referrerName: r.referrer?.name || 'Unknown', referredName: r.referred?.name || 'Unknown', note: r.fraud_note }));

  const paidRows = all.filter(r => r.status === 'paid');

  return {
    qualified,
    flagged,
    totals: {
      qualifiedCount: qualified.length,
      qualifiedAmount: formatTotals(qualified),
      paidCount: paidRows.length,
      paidAmount: formatTotals(paidRows.map(r => ({ amount: r.payout_amount, currency: r.payout_currency }))),
    },
  };
}

export async function updateUser(
  telegramId: number,
  updates: Partial<AvaUser>
): Promise<void> {
  await must('updateUser', supabaseAdmin
    .from('users')
    .update(updates)
    .eq('telegram_id', telegramId));
}

// ─── Cycle Data ───────────────────────────────────────────────────────────────

export async function getCycleData(userId: string): Promise<CycleData | null> {
  const { data, error } = await supabaseAdmin
    .from('cycle_data')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error || !data) return null;
  // Forecast fields are always recalculated from period_start_dates (see freshForecast).
  const { withFreshForecast } = await import('./cycle');
  return withFreshForecast(data as CycleData);
}

export async function upsertCycleData(
  userId: string,
  data: Partial<CycleData>
): Promise<void> {
  // cycle_data's primary key is `id`; the row is identified by UNIQUE(user_id).
  // Without onConflict this became an INSERT that violated that constraint, and
  // because the error was never checked, every update to an existing row (a new
  // period date, a corrected cycle length) silently did nothing.
  const { error } = await supabaseAdmin
    .from('cycle_data')
    .upsert({ user_id: userId, ...data, updated_at: new Date().toISOString() }, { onConflict: 'user_id' });
  if (error) throw new Error(`cycle_data save failed: ${error.message}`);
}

// Records an actual period start and recalculates predictions from it. This
// used to only happen when the user replied "yes" to the cron's specific
// confirmation prompt — if someone just said "my period started today" (or
// "started 2 days ago") in normal conversation, it was saved to memory_log
// (so the AI could reference it in chat) but cycle_data — the table that
// actually drives /today and the morning digest's predicted date — was
// never touched. That's why the digest kept showing the old predicted date
// after an early/late period was mentioned in free text.
export async function recordPeriodStart(userId: string, daysAgo: number = 0): Promise<void> {
  const { predictNextPeriod, predictOvulationWindow, learnCycleLength, predictionConfidence } = await import('./cycle');

  // Local (UTC+1) calendar date, so a period logged at 00:30 Lagos time is
  // recorded on the right day instead of "yesterday" in UTC.
  const { localDateStr, addDaysStr, mergePeriodStart, latestPeriodStartStr } = await import('./period');
  const startDateStr = addDaysStr(localDateStr(), -daysAgo);

  // The ONE memory row for a period start, with the real date in it (it used to be
  // a generic "Period start date" that said nothing about when).
  const { shortDate } = await import('./memory');
  await addMemoryLog(userId, 'cycle', `Period started ${shortDate(startDateStr)}`, { eventDate: startDateStr, cycleDay: 1, source: 'user' });

  const existing = await getCycleData(userId);
  const stated = Number(existing?.avg_cycle_length) || 28;
  const existingDates: string[] = existing?.period_start_dates || [];

  if (existingDates.map((d) => String(d).slice(0, 10)).includes(startDateStr)) {
    // She re-sent a date we already have: that is her confirming it, so the
    // "I may be out of date" line should stop if this is her latest period.
    await confirmLastPeriodDate(userId);
    return; // already recorded
  }

  // A date within ~2 weeks of an existing one is a correction of that period
  // ("it was actually the 2nd"), so it replaces it rather than becoming a second
  // period. Without this the old date stayed on file beside the new one.
  const allDates = mergePeriodStart(existingDates, startDateStr);

  // Predictions always run from the NEWEST period on file, so a correction to an
  // older date can never drag the prediction backwards.
  const latestStr = latestPeriodStartStr({ period_start_dates: allDates })!;
  const latest = new Date(latestStr);

  // The average used to be whatever she typed at onboarding, forever. Learn it
  // from the real gaps between her logged periods (ignoring gaps that look
  // like a missed log), and widen the prediction window when her cycles vary.
  const { avg, samples, variability } = learnCycleLength(allDates, stated);
  const variation = Math.max(2, Math.min(5, Math.round(variability)));

  const { start: ns, end: ne } = predictNextPeriod(latest, avg, variation);
  const { start: os, end: oe } = predictOvulationWindow(ns, avg);

  await upsertCycleData(userId, {
    period_start_dates: allDates,
    avg_cycle_length: avg,
    confidence_pct: predictionConfidence(samples, variability),
    next_period_start: ns.toISOString().split('T')[0],
    next_period_end: ne.toISOString().split('T')[0],
    next_ovulation_start: os.toISOString().split('T')[0],
    next_ovulation_end: oe.toISOString().split('T')[0],
  } as any);
}

/** She confirmed her newest period date on file is still current: stop the "may be out of date" line for it. */
export async function confirmLastPeriodDate(userId: string): Promise<void> {
  const { latestPeriodStartStr } = await import('./period');
  const cycle = await getCycleData(userId);
  const latest = latestPeriodStartStr(cycle);
  if (!latest) return;
  const { error } = await supabaseAdmin
    .from('cycle_data')
    .update({ last_period_confirmed_for: latest })
    .eq('user_id', userId);
  // If this fails the migration 20261114190000_last_period_confirmed.sql has not been run.
  if (error) console.error('Period date confirmation not saved (run the migration):', error.message);
}

/** She answered the "is your period out?" question (Yes or No): restart the unresponsive count. */
export async function markPeriodCheckAnswered(userId: string): Promise<void> {
  const { localDateStr } = await import('./period');
  await logged('markPeriodCheckAnswered', supabaseAdmin
    .from('cycle_data')
    .update({ period_check_answered_on: localDateStr(), period_check_unanswered: 0 })
    .eq('user_id', userId));
}

// ─── Memory Log ───────────────────────────────────────────────────────────────

export interface MemoryLogOptions {
  /** When it happened (YYYY-MM-DD). Defaults to today (West Africa). */
  eventDate?: string;
  cycleDay?: number | null;
  /** Her own words, trimmed. Only for things she said. */
  detail?: string;
  /** 'ava' for Ava's own notes. Defaults: chat/insight rows are Ava's, everything else is hers. */
  source?: 'user' | 'ava';
}

/**
 * Saves one memory event. Returns false when the same event is already on file
 * (so one thing she says is one row, not five) or the save failed. Memory is
 * best-effort: a failure is logged, never thrown into the chat.
 */
export async function addMemoryLog(
  userId: string,
  category: LogCategory,
  summary: string,
  opts: MemoryLogOptions = {}
): Promise<boolean> {
  const { isDuplicateEvent } = await import('./memory');
  const { localDateStr } = await import('./period');
  const eventDate = opts.eventDate ?? localDateStr();

  // Repeats are DATA (cramps two weeks ago and cramps today make a pattern), so
  // everything she reports is saved. The one exception: a period start, which is
  // a single event that is re-sent or re-confirmed ("my last period was Nov 9").
  if (category === 'cycle') {
    const since = new Date(Date.now() - 8 * 24 * 3600 * 1000).toISOString();
    const { data: recent } = await supabaseAdmin
      .from('memory_log').select('summary,event_date,logged_at')
      .eq('user_id', userId).eq('category', 'cycle').gte('logged_at', since)
      .order('logged_at', { ascending: false }).limit(15);
    if (recent && isDuplicateEvent(summary, eventDate, recent)) return false;
  }

  const source = opts.source ?? (category === 'chat' || category === 'insight' ? 'ava' : 'user');
  // Meaning-based search vector, for what SHE reported only. Best-effort: if embedding is slow or
  // fails the entry is still saved, and the backfill adds the vector later.
  let embedding: string | null = null;
  if (source === 'user') {
    const { embedText, embeddingText, toPgVector } = await import('./embeddings');
    const v = await embedText(embeddingText(summary, opts.detail), 'RETRIEVAL_DOCUMENT', { timeoutMs: 2500 });
    if (v) embedding = toPgVector(v);
  }

  const { error } = await supabaseAdmin.from('memory_log').insert({
    user_id: userId,
    category,
    summary,
    logged_at: new Date().toISOString(),
    event_date: eventDate,
    cycle_day: opts.cycleDay ?? null,
    detail: opts.detail ? opts.detail.slice(0, 300) : null,
    source,
    embedding,
  });
  if (error) { console.error('memory_log save failed:', error.message); return false; }
  return true;
}

// ─── Lasting facts (memory_facts) ─────────────────────────────────────────────

export async function getMemoryFacts(userId: string): Promise<import('./memory').Fact[]> {
  const { data } = await supabaseAdmin
    .from('memory_facts').select('id,key,value,source,updated_at')
    .eq('user_id', userId).order('updated_at', { ascending: false }).limit(40);
  return (data ?? []) as import('./memory').Fact[];
}

/** One value per key: saying it again updates it ("I take iron" then "I stopped iron" replace each other). */
export async function upsertMemoryFact(userId: string, key: string, value: string, source: 'user' | 'ava' = 'user'): Promise<void> {
  const { error } = await supabaseAdmin.from('memory_facts')
    .upsert({ user_id: userId, key, value, source, updated_at: new Date().toISOString() }, { onConflict: 'user_id,key' });
  if (error) console.error('memory_facts save failed:', error.message);
}

export async function deleteMemoryFact(userId: string, id: string): Promise<boolean> {
  const { data } = await supabaseAdmin.from('memory_facts').delete().eq('id', id).eq('user_id', userId).select('id');
  return (data?.length ?? 0) > 0;
}

export async function deleteMemoryEvent(userId: string, id: string): Promise<boolean> {
  const { data } = await supabaseAdmin.from('memory_log').delete().eq('id', id).eq('user_id', userId).select('id');
  return (data?.length ?? 0) > 0;
}

/**
 * Older entries (past the 14-day window of normal chat) related to what she is
 * talking about. Premium only: free keeps 14 days of memory, which the normal
 * context already covers.
 *
 * Two matchers, merged:
 *  1. words: her topic words plus synonyms, matched against the tag and her own words;
 *  2. meaning: vector search, used when the word match finds little, so it can find
 *     "period pain" for "cramps", slang, misspellings and other languages.
 */
export async function searchMemoryHistory(userId: string, text: string, plan: 'free' | 'premium'): Promise<MemoryLog[]> {
  if (plan !== 'premium') return [];
  const { recallTerms, recallOrFilter, mergeRecallRows, SEMANTIC_FILL_BELOW } = await import('./memory');
  const newest = new Date(Date.now() - 14 * 86400000).toISOString();
  const oldest = new Date(Date.now() - 150 * 86400000).toISOString();

  let byWords: MemoryLog[] = [];
  const filter = recallOrFilter(recallTerms(text));
  if (filter) {
    const { data, error } = await supabaseAdmin
      .from('memory_log').select('*')
      .eq('user_id', userId).eq('source', 'user')
      .lt('logged_at', newest).gte('logged_at', oldest)
      .or(filter)
      .order('logged_at', { ascending: false }).limit(80); // formatRecall shows the newest 15 after the per-day limit
    if (error) console.error('memory recall failed:', error.message);
    else byWords = (data ?? []) as MemoryLog[];
  }

  let byMeaning: MemoryLog[] = [];
  if (byWords.length < SEMANTIC_FILL_BELOW && text.trim().length >= 8) {
    byMeaning = await semanticSearchMemory(userId, text, oldest, newest);
  }
  return mergeRecallRows(byWords, byMeaning);
}

export async function semanticSearchMemory(userId: string, text: string, after: string, before: string, limit = 40): Promise<MemoryLog[]> {
  try {
    const { embedText, toPgVector, matchMin } = await import('./embeddings');
    const q = await embedText(text, 'RETRIEVAL_QUERY', { timeoutMs: 3000 });
    if (!q) return [];
    const { data, error } = await supabaseAdmin.rpc('match_memory', {
      p_user: userId, p_embedding: toPgVector(q), p_after: after, p_before: before, p_min: matchMin(), p_limit: limit,
    });
    if (error) { console.error('match_memory failed:', error.message); return []; }
    return (data ?? []) as MemoryLog[];
  } catch (e) {
    console.error('semantic memory search failed', e);
    return [];
  }
}

/**
 * Adds the search vector to entries saved before embeddings existed (or when embedding failed).
 * Returns how many were embedded, how many failed and how many remain.
 */
export async function embedMissingMemories(limit = 40, userId?: string): Promise<{ embedded: number; failed: number; remaining: number }> {
  const { embedText, embeddingText, toPgVector } = await import('./embeddings');
  let q = supabaseAdmin.from('memory_log').select('id,summary,detail').eq('source', 'user').is('embedding', null)
    .order('logged_at', { ascending: false }).limit(limit);
  if (userId) q = q.eq('user_id', userId);
  const { data } = await q;
  let embedded = 0, failed = 0;
  for (const row of data ?? []) {
    const v = await embedText(embeddingText(row.summary, row.detail), 'RETRIEVAL_DOCUMENT', { timeoutMs: 5000 });
    if (!v) { failed++; continue; }
    const { error } = await supabaseAdmin.from('memory_log').update({ embedding: toPgVector(v) }).eq('id', row.id);
    if (error) failed++; else embedded++;
  }
  let rem = supabaseAdmin.from('memory_log').select('id', { count: 'exact', head: true }).eq('source', 'user').is('embedding', null);
  if (userId) rem = rem.eq('user_id', userId);
  const { count } = await rem;
  return { embedded, failed, remaining: count ?? 0 };
}

/** What she told Ava, newest first, for /memory (her events only, not Ava's notes). */
export async function getRecentEvents(userId: string, limit = 8): Promise<MemoryLog[]> {
  const { data } = await supabaseAdmin
    .from('memory_log').select('*').eq('user_id', userId).eq('source', 'user')
    .order('logged_at', { ascending: false }).limit(limit);
  return (data ?? []) as MemoryLog[];
}

export async function getMemoryContext(
  userId: string,
  plan: 'free' | 'premium'
): Promise<MemoryLog[]> {
  // Free: 14 days | Premium: 5 months
  const daysBack = plan === 'premium' ? 150 : 14;
  const since = new Date();
  since.setDate(since.getDate() - daysBack);

  const { data, error } = await supabaseAdmin
    .from('memory_log')
    .select('*')
    .eq('user_id', userId)
    .gte('logged_at', since.toISOString())
    .order('logged_at', { ascending: false })
    .limit(2000); // safety ceiling only: the plan's day window is the real limit

  if (error || !data) return [];
  return data as MemoryLog[];
}

// ─── Chat history (short-term conversation context) ──────────────────────────
// Separate from memory_log: this keeps the literal text of the last few
// exchanges so the model can follow a conversation ("yes", "why?", "what about
// the second one?"). Read BEFORE saving the new user message so it isn't
// duplicated in the prompt.

const CHAT_HISTORY_KEEP = 10; // rows retained per user (read side only uses a few)

export async function getRecentChatMessages(userId: string, limit = 4): Promise<ChatTurn[]> {
  const { data, error } = await supabaseAdmin
    .from('chat_history')
    .select('role, content, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return data.reverse().map(r => ({ role: r.role as 'user' | 'model', content: r.content as string }));
}

export async function addChatMessage(userId: string, role: 'user' | 'model', content: string): Promise<void> {
  if (!content || !content.trim()) return;
  const { error } = await supabaseAdmin.from('chat_history').insert({
    user_id: userId,
    role,
    content: content.slice(0, 2000),
  });
  if (error) {
    console.error('addChatMessage error:', error);
    return;
  }

  // Prune: keep only the newest CHAT_HISTORY_KEEP rows for this user.
  const { data: old } = await supabaseAdmin
    .from('chat_history')
    .select('id')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .range(CHAT_HISTORY_KEEP, CHAT_HISTORY_KEEP + 50);
  if (old && old.length > 0) {
    await logged('chat_history write', supabaseAdmin.from('chat_history').delete().in('id', old.map(o => o.id)));
  }
}

// The main intended use of memory: not "here's everything recent, pick
// something" but a targeted lookup triggered by a specific symptom — same
// idea as a person checking their own notes. When someone mentions cramps,
// this checks whether the SAME thing has happened before, how long ago,
// whether it lines up with roughly the same point in a previous cycle, and
// what else was logged that day — a factual basis for Ava to ask "did you
// have sugar today too?" rather than assert a cause.
//
// Only things the USER logged count (see selectPriorMatch) — Ava's own chat
// tags used to be matched here, which produced false "you logged this a month
// ago" claims. The real prior entry (text + date) is returned so the reply can
// quote it instead of inventing a time frame.
export async function findSymptomPattern(
  userId: string,
  summary: string,
  avgCycleLength?: number | null,
  plan: 'free' | 'premium' = 'free'
): Promise<{
  keyword: string;
  daysSinceLast: number;
  sameTimeAsCycle: boolean;
  sameDayCompanion: string | null;
  priorSummary: string;
  priorDate: string;
} | null> {
  const { patternKeywords, selectPriorMatch } = await import('./body-context');
  const keywords = patternKeywords(summary);
  if (keywords.length === 0) return null;

  // Same free (14 day) / premium (150 day) retention window as
  // getMemoryContext — otherwise free users would get premium's lookback.
  const daysBack = plan === 'premium' ? 150 : 14;
  const since = new Date();
  since.setDate(since.getDate() - daysBack);

  const { data: matches } = await supabaseAdmin
    .from('memory_log')
    .select('*')
    .eq('user_id', userId)
    .gte('logged_at', since.toISOString())
    .order('logged_at', { ascending: false })
    .limit(300);

  if (!matches || matches.length === 0) return null;

  const found = selectPriorMatch(matches as MemoryLog[], keywords);
  if (!found) return null;
  const { prior, daysSince } = found;

  const cycleLen = avgCycleLength || 28;
  const sameTimeAsCycle = Math.abs(daysSince - cycleLen) <= 3
    || Math.abs(daysSince - cycleLen * 2) <= 3;

  // What else the user logged the same day as that prior occurrence.
  const priorDate = new Date(prior.logged_at).toDateString();
  const companion = (matches as MemoryLog[]).find(m =>
    m.id !== prior.id &&
    ['symptom', 'mood', 'flow', 'sexual', 'cycle', 'test', 'bbt', 'mucus'].includes(m.category) &&
    new Date(m.logged_at).toDateString() === priorDate &&
    !keywords.some(k => m.summary.toLowerCase().includes(k))
  );

  return {
    keyword: keywords[0],
    daysSinceLast: daysSince,
    sameTimeAsCycle,
    sameDayCompanion: companion?.summary || null,
    priorSummary: prior.summary,
    priorDate: new Date(prior.logged_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
  };
}

export function formatMemoryForAI(logs: MemoryLog[]): string {
  // Compact on purpose: see compactLogs in ./memory (tokens are the budget).
  return compactLogs(logs);
}

// ─── Rate limiting ──────────────────────────────────────────────────────────
// Sliding-window limit backed by Supabase (no Redis configured for this
// project). Protects against a spam loop or malicious actor running up
// Gemini/Paystack costs against the webhook.
const RATE_LIMIT_MAX = 20;
const RATE_LIMIT_WINDOW_MS = 60_000;

export async function checkAndBumpRateLimit(telegramId: number): Promise<boolean> {
  const now = new Date();
  const { data: row } = await supabaseAdmin
    .from('message_rate_limit')
    .select('window_start, count')
    .eq('telegram_id', telegramId)
    .single();

  if (!row || now.getTime() - new Date(row.window_start).getTime() > RATE_LIMIT_WINDOW_MS) {
    await logged('message_rate_limit write', supabaseAdmin.from('message_rate_limit').upsert({
      telegram_id: telegramId,
      window_start: now.toISOString(),
      count: 1,
    }));
    return false;
  }

  if (row.count >= RATE_LIMIT_MAX) return true; // limited

  await logged('message_rate_limit write', supabaseAdmin.from('message_rate_limit')
    .update({ count: row.count + 1 })
    .eq('telegram_id', telegramId));
  return false;
}


/** Has this exact "insight" note been logged in the last `days` days? (cooldowns for nudges) */
export async function hasRecentInsight(userId: string, summary: string, days: number): Promise<boolean> {
  const { suggestedRecently } = await import('./remedy-outcome');
  const since = new Date(Date.now() - days * 86400000).toISOString();
  const { data, error } = await supabaseAdmin.from('memory_log').select('summary,logged_at')
    .eq('user_id', userId).eq('category', 'insight').eq('summary', summary).gte('logged_at', since).limit(1);
  if (error) { console.error('hasRecentInsight failed:', error.message); return false; }
  return suggestedRecently((data ?? []) as any, summary, days);
}

/** How many of her entries older than 14 days match what she just said (word match only: cheap, no AI call). */
export async function countOlderMatches(userId: string, text: string): Promise<number> {
  const { recallTerms, recallOrFilter } = await import('./memory');
  const filter = recallOrFilter(recallTerms(text));
  if (!filter) return 0;
  const before = new Date(Date.now() - 14 * 86400000).toISOString();
  const { count, error } = await supabaseAdmin.from('memory_log').select('id', { count: 'exact', head: true })
    .eq('user_id', userId).eq('source', 'user').lt('logged_at', before).or(filter);
  if (error) { console.error('countOlderMatches failed:', error.message); return 0; }
  return count ?? 0;
}


/** Records that she just wrote to Ava (at most one write per 30 minutes). Drives the "pause if ignored" schedule. */
export async function touchLastSeen(user: { id: string; last_seen_at?: string | null }): Promise<void> {
  const last = user.last_seen_at ? new Date(user.last_seen_at).getTime() : 0;
  if (Date.now() - last < 30 * 60000) return;
  const { error } = await supabaseAdmin.from('users').update({ last_seen_at: new Date().toISOString() }).eq('id', user.id);
  if (error) console.error('touchLastSeen failed:', error.message);
}


/**
 * Deletes everything about a person. Her chat history, memory, facts, cycle data, remedies, referrals and send
 * records go with the user row (foreign keys cascade); payment records stay without any link to her.
 * Throws if anything fails, so nobody is told "deleted" while data remains.
 */
export async function deleteAccount(telegramId: number): Promise<void> {
  await must('delete user', supabaseAdmin.from('users').delete().eq('telegram_id', telegramId));
  await must('delete rate limit row', supabaseAdmin.from('message_rate_limit').delete().eq('telegram_id', telegramId));
  const { data: left } = await supabaseAdmin.from('users').select('id').eq('telegram_id', telegramId).maybeSingle();
  if (left) throw new Error('delete user: row still present');
}
