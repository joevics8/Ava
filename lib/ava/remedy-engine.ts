import { supabaseAdmin } from '@/lib/supabase';
import { PREMIUM_PRICE_PER_MONTH } from './pricing';
import { logged, must } from '@/lib/supabase-util';
import { classifyOutcome, orderByHistory, workedBefore, describeRemedyHistory, type TriedRemedy } from './remedy-outcome';
import type { AvaUser } from '@/types';

export interface Remedy {
  id: string;
  name: string;
  condition: string;
  condition_label: string;
  description: string;
  instructions: string;
  timing: string;
  tracking_note: string;
  evidence: string;
  caution?: string;
  premium: boolean;
}

type SendFn = (chatId: number, text: string, markdown?: boolean) => Promise<void>;
type SendWithKeyboardFn = (chatId: number, text: string, keyboard: any[][], markdown?: boolean) => Promise<void>;

// ─── Cache ────────────────────────────────────────────────────────────────────

let remedyCache: Remedy[] = [];
let cacheExpiry = 0;

export async function getAllRemedies(): Promise<Remedy[]> {
  if (Date.now() < cacheExpiry && remedyCache.length > 0) return remedyCache;
  const { data } = await supabaseAdmin
    .from('remedies')
    .select('*')
    .eq('active', true)
    .order('condition');
  if (data) {
    remedyCache = data as Remedy[];
    cacheExpiry = Date.now() + 10 * 60 * 1000;
  }
  return remedyCache;
}

// ─── Step 1: Show condition list ──────────────────────────────────────────────

export async function showConditionMenu(
  chatId: number,
  user: AvaUser,
  sendWithKeyboard: SendWithKeyboardFn
): Promise<void> {
  const all = await getAllRemedies();
  const isPremium = user.plan === 'premium';

  // Get unique conditions the user has access to
  const available = all.filter(r => isPremium || !r.premium);
  const conditionMap = new Map<string, string>();
  available.forEach(r => conditionMap.set(r.condition, r.condition_label));

  const conditions = Array.from(conditionMap.entries());

  // Build keyboard — 2 per row
  const keyboard: any[][] = [];
  for (let i = 0; i < conditions.length; i += 2) {
    const row = [
      { text: conditions[i][1], callback_data: 'rem_cond_' + conditions[i][0] },
    ];
    if (conditions[i + 1]) {
      row.push({ text: conditions[i + 1][1], callback_data: 'rem_cond_' + conditions[i + 1][0] });
    }
    keyboard.push(row);
  }

  await sendWithKeyboard(
    chatId,
    '🌿 *Natural Remedy Guide*\n\nWhat would you like help with? Choose a condition:',
    keyboard,
    true
  );
}

// ─── Step 2: Show remedy list for a condition ─────────────────────────────────

export async function showRemedyList(
  chatId: number,
  user: AvaUser,
  condition: string,
  sendWithKeyboard: SendWithKeyboardFn
): Promise<void> {
  const all = await getAllRemedies();
  const isPremium = user.plan === 'premium';
  const remedies = all.filter(r => r.condition === condition);

  if (!remedies.length) {
    await sendWithKeyboard(chatId, 'No remedies found for this condition yet 🌸', [], false);
    return;
  }

  const conditionLabel = remedies[0].condition_label;
  const lockedCount = remedies.filter(r => r.premium && !isPremium).length;

  // Build keyboard — one remedy per row, locked ones show a lock icon too.
  // No per-item description preview in the message text anymore — it was
  // always truncated mid-sentence ("...The effe...") since it's just a
  // slice(0, 80), which reads as broken, and it's redundant with the
  // button labels right below it anyway. Tapping a button shows the full
  // description via showRemedyDetail.
  // What worked for HER comes first with a tick; what did not help goes last.
  const { data: triedRows } = await supabaseAdmin.from('user_remedies').select('remedy_id,outcome').eq('user_id', user.id).not('outcome', 'is', null);
  const tried = (triedRows ?? []) as TriedRemedy[];
  const ordered = orderByHistory(remedies, tried);
  const anyWorked = ordered.some(r => workedBefore(tried, r.id));
  const keyboard = ordered.map(r => ([
    { text: (workedBefore(tried, r.id) ? '✅ ' : '') + (r.premium && !isPremium ? '🔒 ' : '') + r.name, callback_data: 'rem_view_' + r.id },
  ]));

  keyboard.push([{ text: '← Back to conditions', callback_data: 'rem_menu' }]);

  const upsell = lockedCount > 0
    ? `\n\n✨ ${lockedCount} more remedy${lockedCount > 1 ? 'ies' : ''} for this condition ${lockedCount > 1 ? 'are' : 'is'} available with *Ava Premium* (${PREMIUM_PRICE_PER_MONTH}) — send /premium to unlock all 160+ remedies across 50 conditions.`
    : '';

  await sendWithKeyboard(
    chatId,
    '🌿 *Remedies for ' + conditionLabel + '*\n\nTap one to see the full steps:' + (anyWorked ? '\n✅ = worked for you before' : '') + upsell,
    keyboard,
    true
  );
}

// ─── Step 3: Show full remedy detail ──────────────────────────────────────────

export async function showRemedyDetail(
  chatId: number,
  user: AvaUser,
  remedyId: string,
  sendWithKeyboard: SendWithKeyboardFn
): Promise<void> {
  const all = await getAllRemedies();
  const remedy = all.find(r => r.id === remedyId);
  if (!remedy) return;

  const isPremium = user.plan === 'premium';
  if (remedy.premium && !isPremium) {
    await sendWithKeyboard(
      chatId,
      `🔒 *${remedy.name}*\n\n${remedy.description}\n\nThis remedy is part of *Ava Premium* — ${PREMIUM_PRICE_PER_MONTH} unlocks all 160+ remedies across 50 conditions, plus 5 months of memory, morning digest, ovulation strip reading, and monthly cycle PDFs.`,
      [
        [{ text: '✨ Upgrade to Premium', callback_data: 'rem_upgrade' }],
        [{ text: '← Back to ' + remedy.condition_label, callback_data: 'rem_cond_' + remedy.condition }],
      ],
      true
    );
    return;
  }

  const text =
    '🌿 *' + remedy.name + '*\n\n' +
    remedy.description + '\n\n' +
    '📋 *How to use:*\n' + remedy.instructions + '\n\n' +
    '⏰ *When:* ' + remedy.timing + '\n\n' +
    '👀 *What to track:* ' + remedy.tracking_note + '\n\n' +
    '🔬 *Why it works:* ' + remedy.evidence +
    (remedy.caution ? '\n\n⚠️ *Caution:* ' + remedy.caution : '');

  // Check if already tracking
  const { data: existing } = await supabaseAdmin
    .from('user_remedies')
    .select('id')
    .eq('user_id', user.id)
    .eq('remedy_id', remedyId)
    .eq('active', true)
    .single();

  const keyboard = [
    existing
      ? [{ text: '✅ Already tracking this', callback_data: 'rem_already_' + remedyId }]
      : [{ text: '🌿 Try this remedy', callback_data: 'rem_start_' + remedyId }],
    [{ text: '← Back to ' + remedy.condition_label, callback_data: 'rem_cond_' + remedy.condition }],
  ];

  await sendWithKeyboard(chatId, text, keyboard, true);
}

// ─── Step 4: Start tracking ───────────────────────────────────────────────────

export async function startTracking(
  chatId: number,
  user: AvaUser,
  remedyId: string,
  send: SendFn
): Promise<void> {
  const all = await getAllRemedies();
  const remedy = all.find(r => r.id === remedyId);
  if (!remedy) return;

  const followUpAt = new Date();
  followUpAt.setDate(followUpAt.getDate() + 7);

  await must('save remedy', supabaseAdmin.from('user_remedies').insert({
    user_id: user.id,
    remedy_id: remedy.id,
    remedy_name: remedy.name,
    condition: remedy.condition,
    follow_up_at: followUpAt.toISOString(),
    active: true,
  }));

  await send(chatId,
    'Saved 🌿 I\'ll check in with you in 7 days to see how *' + remedy.name + '* is going.\n\nJust tell me anytime if you notice anything.',
    true
  );
}

// ─── Handle all remedy callback queries ───────────────────────────────────────

export async function handleRemedyCallback(
  chatId: number,
  user: AvaUser,
  callbackData: string,
  sendWithKeyboard: SendWithKeyboardFn,
  send: SendFn
): Promise<boolean> {
  if (callbackData === 'rem_menu') {
    await showConditionMenu(chatId, user, sendWithKeyboard);
    return true;
  }

  if (callbackData.startsWith('rem_cond_')) {
    const condition = callbackData.replace('rem_cond_', '');
    await showRemedyList(chatId, user, condition, sendWithKeyboard);
    return true;
  }

  if (callbackData.startsWith('rem_view_')) {
    const remedyId = callbackData.replace('rem_view_', '');
    await showRemedyDetail(chatId, user, remedyId, sendWithKeyboard);
    return true;
  }

  if (callbackData.startsWith('rem_start_')) {
    const remedyId = callbackData.replace('rem_start_', '');
    await startTracking(chatId, user, remedyId, send);
    return true;
  }

  if (callbackData.startsWith('rem_already_')) {
    await send(chatId, 'You\'re already tracking this one 🌿 Keep going — I\'ll check in with you soon.');
    return true;
  }

  if (callbackData === 'rem_upgrade') {
    if (user.plan === 'premium') {
      await send(chatId, 'You\'re already on Ava Premium ✨ — head back to /remedies to see everything unlocked.');
      return true;
    }
    const { createPaymentLink } = await import('@/lib/ava/paystack');
    const link = await createPaymentLink(user.telegram_id, user.name || 'friend');
    if (link) {
      await send(chatId,
        `✨ *Ava Premium — ${PREMIUM_PRICE_PER_MONTH}*\n\n• All 160+ remedies across 50 conditions\n• 5 months of memory\n• Morning digest at 8am\n• Ovulation strip reading\n• Monthly cycle PDF\n\n[Tap here to upgrade](${link.url}) 🌸`,
        true
      );
    } else {
      await send(chatId, `Something went wrong generating your payment link — please try again in a moment 🌸`);
    }
    return true;
  }

  return false;
}

// ─── Auto-suggest from symptom (shows list, not first remedy) ─────────────────

export async function suggestRemediesForCondition(
  chatId: number,
  user: AvaUser,
  condition: string,
  sendWithKeyboard: SendWithKeyboardFn,
  send: SendFn
): Promise<void> {
  const { data: existing } = await supabaseAdmin
    .from('user_remedies')
    .select('id')
    .eq('user_id', user.id)
    .eq('condition', condition)
    .eq('active', true);

  if (existing?.length) {
    await send(chatId, 'You\'re already tracking a remedy for this 🌿 Say *my remedies* to see how it\'s going.', true);
    return;
  }

  await send(chatId, 'By the way — I have some natural remedies that might help with this 🌿');
  await showRemedyList(chatId, user, condition, sendWithKeyboard);
}

// ─── Detect remedy intent from text ──────────────────────────────────────────

export async function detectRemedyIntent(message: string): Promise<{ action: 'update' | null; remedyId: string | null }> {
  const lower = message.toLowerCase();
  const all = await getAllRemedies();

  const helpedPhrases = ['is helping', 'it worked', 'it helped', 'feeling better', 'works for me', 'helped'];
  for (const phrase of helpedPhrases) {
    if (lower.includes(phrase)) {
      const remedy = all.find(r => lower.includes(r.name.toLowerCase()));
      if (remedy) return { action: 'update', remedyId: remedy.id };
    }
  }
  return { action: null, remedyId: null };
}

// ─── Update outcome ───────────────────────────────────────────────────────────

export async function updateRemedyOutcome(
  chatId: number,
  user: AvaUser,
  remedyId: string,
  message: string,
  send: SendFn
): Promise<void> {
  const read = classifyOutcome(message);
  const outcome: string = read && read !== 'not_started' ? read : 'helped';

  await must('save remedy outcome', supabaseAdmin
    .from('user_remedies')
    .update({ outcome, notes: message.slice(0, 200), active: outcome !== 'helped' })
    .eq('user_id', user.id)
    .eq('remedy_id', remedyId));

  const replies: Record<string, string> = {
    helped: 'That\'s wonderful — I\'ve noted that it worked for you 🌿',
    partially: 'Good to know it\'s helping a little. Keep going — some remedies need a full cycle or two 🌿',
    didnt_help: 'Thanks for letting me know. Every body is different. Send /remedies to try a different option 🌸',
  };

  await send(chatId, replies[outcome] || 'Got it — noted 🌿');
}

// ─── Active remedies ──────────────────────────────────────────────────────────

export async function getActiveRemedies(userId: string): Promise<any[]> {
  const { data } = await supabaseAdmin
    .from('user_remedies')
    .select('*')
    .eq('user_id', userId)
    .eq('active', true)
    .order('started_at', { ascending: false });
  return data || [];
}


// ─── Reading her reply to the weekly check-in ───────────────────────────────

/** The remedy Ava most recently checked in about (last 4 days) that has no outcome yet. */
async function awaitingFollowUp(userId: string): Promise<any | null> {
  const since = new Date(Date.now() - 4 * 86400000).toISOString();
  const { data } = await supabaseAdmin.from('user_remedies').select('*')
    .eq('user_id', userId).is('outcome', null).eq('active', true).gte('follow_up_sent_at', since)
    .order('follow_up_sent_at', { ascending: false }).limit(1);
  return data?.[0] ?? null;
}

/** True if her message answered a check-in (and it has been recorded and acknowledged). */
export async function applyFollowUpReply(chatId: number, user: AvaUser, text: string, send: SendFn): Promise<boolean> {
  const read = classifyOutcome(text);
  if (!read) return false;
  const item = await awaitingFollowUp(user.id);
  if (!item) return false;
  if (read === 'not_started') {
    const next = new Date(); next.setDate(next.getDate() + 3);
    await logged('user_remedies write', supabaseAdmin.from('user_remedies').update({ follow_up_at: next.toISOString(), follow_up_sent_at: null }).eq('id', item.id));
    await send(chatId, `No rush 🌿 I'll check in again in a few days about ${item.remedy_name}.`);
    return true;
  }
  await updateRemedyOutcome(chatId, user, item.remedy_id, text, send);
  return true;
}

/** What she has tried and how it went, for the AI's context. */
export async function describeRemedyHistoryFor(userId: string): Promise<string> {
  const { data } = await supabaseAdmin.from('user_remedies').select('remedy_name,condition,outcome')
    .eq('user_id', userId).not('outcome', 'is', null).order('started_at', { ascending: false }).limit(6);
  return describeRemedyHistory((data ?? []) as any);
}
