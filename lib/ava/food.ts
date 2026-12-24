// ─── /foods — nutrition & meal assistant ───────────────────────────────────
//
// Two things live here:
// 1. The /foods menu — food-request options plus a separate "update my food
//    preferences" action — and the AI suggestion generator behind it.
// 2. The "Tell Ava about my diet" flow — eight short questions, one at a time,
//    stored in users.food_profile (jsonb) and used to personalise every
//    future food suggestion (here and in general conversation — see
//    handleConversation in ai.ts).

import { updateUser, getCycleData, addMemoryLog, getMemoryContext } from './db';
import { latestPeriodStart } from './period';
import { getCurrentPhase } from './cycle';
import { getDayData } from './cycle-lookup';
import { getCountryFoods, avoidFromProfile } from './food-data';
import { mealsForDay } from './food/meal-plan';
import { foodsForCycleDay, foodsForPregnancyDay, joinFoods, sourcesFor, isExcluded, trimesterOfWeek, TRIMESTER_REASON } from './food/plan';
import { currentCycleInfo, profileLines } from './food-context';
import { REGIONS, isRegionId, regionLabel, resolveCountry, regionFor } from './countries';
import { callGemini, FLASH } from './ai';
import { foodsMentioned, saveLastSuggested, recordFeedback } from './food-feedback';
import type { AvaUser, MemoryLog, FoodProfile } from '@/types';

type SendFn = (chatId: number, text: string, markdown?: boolean) => Promise<void>;
type SendWithKeyboardFn = (chatId: number, text: string, keyboard: any[][], markdown?: boolean) => Promise<void>;

// ─── Region picker ──────────────────────────────────────────────────────────
// Country is free text from onboarding. When it isn't one we can place, she picks a region once
// and gets common foods from it (plus general foods). Callback data: food_region_<id> | food_region_skip.

export function regionKeyboard(): any[][] {
  const rows: any[][] = [];
  for (let i = 0; i < REGIONS.length; i += 2) {
    rows.push(REGIONS.slice(i, i + 2).map(r => ({ text: r.label, callback_data: 'food_region_' + r.id })));
  }
  rows.push([{ text: 'Skip for now', callback_data: 'food_region_skip' }]);
  return rows;
}

/** Asks for a region when `country` can't be placed. Returns true when the question was sent. */
export async function offerRegionIfNeeded(chatId: number, country: string, sendKb: SendWithKeyboardFn): Promise<boolean> {
  if (resolveCountry(country)) return false;
  await sendKb(
    chatId,
    `I don't have a food list for *${country.replace(/[*_`\[]/g, '')}* yet 🍽️\n\nPick the closest region and I'll suggest common foods from there:`,
    regionKeyboard(),
    true
  );
  return true;
}

// ─── Menu ───────────────────────────────────────────────────────────────────

interface FoodOption {
  key: string;
  label: string;
}

const FOOD_OPTIONS: FoodOption[] = [
  { key: 'cycleday', label: '🌸 Eat for my cycle day' },
  { key: 'today', label: '🍽️ What to eat today' },
  { key: 'meals', label: '🍳 Plan my meals' },
  { key: 'week', label: '📅 Next 7 days' },
  { key: 'energy', label: '⚡ Energy & workouts' },
  { key: 'symptoms', label: '🩺 For my symptoms' },
  { key: 'weight_gain', label: '⚖️ Healthy weight gain' },
];

// Not a food request — updates her saved diet profile, so it's kept out of
// the list above and shown as its own action underneath.
const UPDATE_PREFS_OPTION: FoodOption = { key: 'learn', label: '📝 My food preferences' };

/** What the suggestions are tailored to, shown at the top of the menu. */
export function menuHeader(user?: AvaUser | null): string {
  const base = '🍽️ *Food help*\nWhat do you need today?';
  if (!user) return base;
  const country = ((user as any).country as string | undefined)?.trim();
  const pick = (user as any).food_region as string | undefined;
  const src = sourcesFor({ country, region: pick });
  const clean = (v: string) => v.replace(/[*_`\[]/g, '');
  const c = resolveCountry(country);
  const where = src?.source === 'country'
    ? `*${clean(c?.name ?? country ?? '')}* foods`
    : src?.source === 'region'
      ? `*${regionLabel(regionFor(country, pick)!)}* foods (closest to ${clean(country || 'your region')})`
      : null;
  const prefs = profileLines((user as any).food_profile).filter(l => /^(Way of eating|Avoids|Allergies)/.test(l));
  const lines = [
    where ? `🌍 ${where}` : `🌍 I don't know your region yet — tap "Choose my region" below`,
    prefs.length ? `📝 ${clean(prefs.map(l => l.toLowerCase()).join(' · '))}` : `📝 Add your food preferences for better ideas`,
  ];
  return `${base}\n${lines.join('\n')}`;
}

function menuRows(): { text: string; callback_data: string }[][] {
  const btn = (o: FoodOption) => ({ text: o.label, callback_data: 'food_' + o.key });
  const [first, ...rest] = FOOD_OPTIONS;
  const rows = [[btn(first)]];
  for (let i = 0; i < rest.length; i += 2) rows.push(rest.slice(i, i + 2).map(btn));
  return rows;
}

export async function showFoodMenu(chatId: number, sendKb: SendWithKeyboardFn, user?: AvaUser | null): Promise<void> {
  const noPlace = user && !sourcesFor({ country: (user as any).country, region: (user as any).food_region });
  const keyboard = [
    ...menuRows(),
    ...(noPlace ? [[{ text: '🌍 Choose my region', callback_data: 'food_regionpick' }]] : []),
    [{ text: UPDATE_PREFS_OPTION.label, callback_data: 'food_' + UPDATE_PREFS_OPTION.key }],
  ];
  await sendKb(chatId, menuHeader(user), keyboard, true);
}

// ─── Next 7 days (no AI: the same rotation as the morning message) ─────────

const SLOT_LABEL = { breakfast: '🌅 Breakfast', lunch: '☀️ Lunch', dinner: '🌙 Dinner', snack: '🍎 Snack' } as const;
const clean = (n: string) => n.replace(/[*_`\[]/g, '');

/** Breakfast, lunch, dinner and a snack for today (or one swapped slot), with a swap button per meal. */
export async function buildMealPlan(
  user: AvaUser, swap?: { slot: 'breakfast' | 'lunch' | 'dinner' | 'snack'; alt: number },
): Promise<{ text: string; needsRegion?: boolean; keyboard?: { text: string; callback_data: string }[][] }> {
  const u: any = user;
  const country = u.country as string | undefined;
  const region = u.food_region as string | undefined;
  if (!sourcesFor({ country, region })) return { text: `I don't have a food list for your area yet 🍽️ Pick the closest region and I'll plan your meals:`, needsRegion: true };

  const base: any = { country, region, avoid: avoidFromProfile(u.food_profile), unhelpful: (u.food_profile?.unhelpful as string[] | undefined) ?? [] };
  let header = '';
  if (u.mode === 'pregnant') {
    const start = u.pregnancy_start_date as string | undefined;
    if (!start) return { text: `I need your last period date to plan your meals. Send /settings to add it 🌸` };
    base.pregnancyDay = Math.floor((Date.now() - new Date(start).getTime()) / 86_400_000) + 1;
  } else {
    const cycle = await currentCycleInfo(user);
    if (!cycle) return { text: `I need your period dates to plan your meals. Just tell me when your last period started 🌸` };
    base.cycle = { day: cycle.day, avg: cycle.avg, duration: cycle.duration };
    header = `_Cycle day ${cycle.day}_\n`;
  }

  const plan = mealsForDay(base);
  if (!plan) return { text: `I don't have enough dishes for your area to plan full meals yet 🍽️ Try "What should I eat today?" for ideas.` };

  if (swap) {
    const alt = mealsForDay({ ...base, alt: swap.alt })!;
    const now = (alt as any)[swap.slot] as string;
    const was = (plan as any)[swap.slot] as string;
    const text = now === was ? `That's the best fit for today, so I'd keep ${clean(now)} 🌸` : `${SLOT_LABEL[swap.slot]} instead: *${clean(now)}*`;
    return { text, keyboard: swap.alt < 3 ? [[{ text: `🔄 Another ${swap.slot}`, callback_data: `food_swap_${swap.slot}_${swap.alt + 1}` }]] : undefined };
  }

  const pregnant = u.mode === 'pregnant';
  const lines = (['breakfast', 'lunch', 'dinner', 'snack'] as const).map(s => `${SLOT_LABEL[s]}: *${clean(plan[s])}*`).join('\n');
  const why = plan.reason ? `\n\n_Chosen for ${plan.reason}._` : '';
  const foot = pregnant ? `\n\nWell cooked and pasteurised only. Ask your midwife or doctor about anything specific to you 🌸` : (base.avoid.length ? `\n\nLeaving out foods you avoid or are allergic to ✅` : '');
  return {
    text: `🍽️ *Your meals for today*\n${header}\n${lines}${why}${foot}`,
    keyboard: [
      [{ text: '🔄 Swap breakfast', callback_data: 'food_swap_breakfast_1' }, { text: '🔄 Swap lunch', callback_data: 'food_swap_lunch_1' }],
      [{ text: '🔄 Swap dinner', callback_data: 'food_swap_dinner_1' }, { text: '🔄 Swap snack', callback_data: 'food_swap_snack_1' }],
    ],
  };
}

const TAG_WHY: Record<string, string> = {
  iron: 'iron to rebuild what you lose', energy: 'steady energy', protein: 'protein for repair', magnesium: 'magnesium to ease cramps and mood',
  mood: 'foods that lift mood', hydration: 'hydration', fiber: 'fibre for digestion', comfort: 'gentle comfort foods', carbs: 'slow carbs for fuel',
  strength: 'strength and recovery', digestion: 'easy digestion',
};

/** Foods for today's cycle day (or trimester), built from the same rotation as the morning message. No AI. */
export async function buildCycleDayFoods(user: AvaUser): Promise<{ text: string; needsRegion?: boolean }> {
  const u: any = user;
  const country = u.country as string | undefined;
  const region = u.food_region as string | undefined;
  if (!sourcesFor({ country, region })) return { text: `I don't have a food list for your area yet 🍽️ Pick the closest region and I'll match foods to your cycle:`, needsRegion: true };
  if (u.mode === 'pregnant') {
    const start = u.pregnancy_start_date as string | undefined;
    if (!start) return { text: `I need your last period date to match foods to your pregnancy. Send /settings to add it 🌸` };
    const day0 = Math.floor((Date.now() - new Date(start).getTime()) / 86_400_000) + 1;
    const week = Math.floor((day0 - 1) / 7) + 1;
    const tri = trimesterOfWeek(week);
    const picks = foodsForPregnancyDay(day0, { country, region, avoid: avoidFromProfile(u.food_profile) });
    return { text: `🌸 *Week ${week} · trimester ${tri}*\n\nEat today:\n${picks.map(n => `• ${clean(n)}`).join('\n')}\n\n_Why: ${TRIMESTER_REASON[tri]}._\n\nWell cooked and pasteurised only. Ask your midwife or doctor about anything specific to you 🌸` };
  }
  const cycle = await currentCycleInfo(user);
  if (!cycle) return { text: `I need your period dates to match foods to your cycle. Just tell me when your last period started 🌸` };
  const avoid = avoidFromProfile(u.food_profile);
  const pick = foodsForCycleDay(cycle.day, { country, region, avg: cycle.avg, duration: cycle.duration, avoid });
  if (!pick?.names.length) return { text: `I couldn't find foods for today yet, try "What to eat today" 🍽️` };
  const tags = getDayData(cycle.day, cycle.avg, cycle.duration).nutrientTags.slice(0, 3).map(t => TAG_WHY[t]).filter(Boolean);
  const tomorrow = foodsForCycleDay((cycle.day % cycle.avg) + 1, { country, region, avg: cycle.avg, duration: cycle.duration, avoid });
  const why = tags.length ? `\n\n_Your body this week: ${tags.join(', ')}._` : '';
  const next = tomorrow?.names.length ? `\n\nTomorrow: ${tomorrow.names.map(clean).join(' · ')}` : '';
  const skipped = avoid.length ? `\n\nLeaving out foods you avoid or are allergic to ✅` : '';
  return { text: `🌸 *Day ${cycle.day} · ${cycle.phase ?? 'your cycle'}*\n\nEat today:\n${pick.names.map(n => `• ${clean(n)}`).join('\n')}${why}${next}${skipped}` };
}

export async function buildWeekPlan(user: AvaUser): Promise<{ text: string; needsRegion?: boolean }> {
  if ((user as any).mode === 'pregnant') {
    const start = (user as any).pregnancy_start_date as string | undefined;
    if (!start) return { text: `I need your last period date to plan your week. Send /settings to add it 🌸` };
    const avoidP = avoidFromProfile((user as any).food_profile);
    const tzP = (user as any).timezone || 'Africa/Lagos';
    const day0 = Math.floor((Date.now() - new Date(start).getTime()) / 86_400_000) + 1;
    const rowsP: string[] = [];
    for (let i = 0; i < 7; i++) {
      const picks = foodsForPregnancyDay(day0 + i, { country: (user as any).country, region: (user as any).food_region, avoid: avoidP });
      let when = i === 0 ? 'Today' : '';
      if (!when) {
        try { when = new Date(Date.now() + i * 86_400_000).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: tzP }); }
        catch { when = `Day +${i}`; }
      }
      rowsP.push(`*${when}*\n${picks.map(n => n.replace(/[*_`\[]/g, '')).join(' · ')}`);
    }
    return { text: `📅 *Your next 7 days*\n_Pregnancy-friendly foods, well cooked and pasteurised, with some from your own country_\n\n${rowsP.join('\n\n')}\n\nLimits to keep in mind: oily fish (salmon, sardines, trout, mackerel) no more than 2 portions a week, caffeine under 200 mg a day and herbal teas no more than 4 cups a day. Ask your midwife or doctor about anything specific to you 🌸` };
  }
  const country = (user as any).country as string | undefined;
  const region = (user as any).food_region as string | undefined;
  if (!sourcesFor({ country, region })) return { text: `I don't have a food list for your area yet 🍽️ Pick the closest region and I'll plan your week:`, needsRegion: true };
  const cycle = await currentCycleInfo(user);
  if (!cycle) return { text: `I need your period dates to plan your week. Just tell me when your last period started 🌸` };

  const avoid = avoidFromProfile((user as any).food_profile);
  const tz = (user as any).timezone || 'Africa/Lagos';
  const rows: string[] = [];
  for (let i = 0; i < 7; i++) {
    const day = ((cycle.day - 1 + i) % cycle.avg) + 1; // wraps when the next period starts
    const pick = foodsForCycleDay(day, { country, region, avg: cycle.avg, duration: cycle.duration, avoid });
    if (!pick) continue;
    let when = i === 0 ? 'Today' : '';
    if (!when) {
      try { when = new Date(Date.now() + i * 86_400_000).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: tz }); }
      catch { when = `Day +${i}`; }
    }
    rows.push(`*${when}* · day ${day}\n${pick.names.map(n => n.replace(/[*_`\[]/g, '')).join(' · ')}`);
  }
  const c = resolveCountry(country);
  const where = c?.foodSlug ? `${c.name} foods` : `${regionLabel(regionFor(country, region)!)} foods`;
  const skipped = avoid.length ? '\n\nLeaving out foods you avoid or are allergic to ✅' : '';
  return { text: `📅 *Your next 7 days*\n_${where}, matched to where you are in your cycle_\n\n${rows.join('\n\n')}${skipped}` };
}

// ─── AI suggestion generation ──────────────────────────────────────────────

// Menu trimmed from 8 buttons to 6 for length — 'fitness' and 'ideas' are
// no longer their own menu buttons, but the instructions stay defined here
// since they're still reachable: 'energy' now folds in fitness/recovery
// (see its broadened instruction below), 'today' folds in generic meal
// ideas, and 'ideas' itself is still used internally by
// maybeSuggestFood's food_cravings trigger.
const OPTION_INSTRUCTIONS: Record<string, string> = {
  today: 'Suggest a simple breakfast, main meal and snack idea for today.',
  energy: 'Suggest foods that give steady energy and help recovery after exercise.',
  symptoms: 'Suggest foods that may help with the symptom(s) noted below. If none are noted, ask what she is feeling today in one short line, then still give general practical food advice.',
  weight_gain: 'Suggest healthy, sustainable ways to gain weight through food choices.',
  weight_loss: 'Suggest healthy, sustainable food choices that support gradual weight loss.',
  sleep: 'Suggest foods that may support better sleep.',
  fitness: 'Suggest foods good for exercise, fitness and muscle recovery.',
  ideas: 'Just suggest 2-3 simple, practical meal ideas she could make.',
};

function formatProfile(profile: FoodProfile): string {
  const entries = Object.entries(profile).filter(([, v]) => v);
  if (!entries.length) return 'none shared yet';
  return entries.map(([k, v]) => `${k.replace('_', ' ')}: ${v}`).join('; ');
}

export async function generateFoodSuggestion(
  user: AvaUser,
  optionKey: string,
  memoryLogs: MemoryLog[]
): Promise<string> {
  const country = (user as any).country as string | undefined;
  const foodProfile = ((user as any).food_profile || {}) as FoodProfile;
  const region = (user as any).food_region as string | undefined;
  const avoid = avoidFromProfile(foodProfile);
  const localFoods = getCountryFoods(country, region)
    .map(f => f.name)
    .filter(n => !isExcluded(n, avoid))
    .join(', ');
  const todaysFoods = '';
  const phaseContext = '';

  let symptomContext = '';
  if (optionKey === 'symptoms') {
    const recentSymptoms = memoryLogs.filter(l => ['symptom', 'mood'].includes(l.category)).slice(0, 3).map(l => l.summary);
    symptomContext = recentSymptoms.length
      ? `Her recently logged symptoms: ${recentSymptoms.join(', ')}.`
      : 'No recent symptoms logged.';
  }

  const instruction = OPTION_INSTRUCTIONS[optionKey] || OPTION_INSTRUCTIONS.ideas;

  const prompt = `You are Ava, a warm AI wellness companion for a period and cycle tracking app. ${instruction}

About her:
- Name: ${user.name}
- Country: ${country || 'not stated — use generally common, accessible foods'}
- Diet profile: ${formatProfile(foodProfile)}
${localFoods ? `- Common local foods you can draw from: ${localFoods}` : ''}
${todaysFoods ? `- Today's picks for her country and cycle day (build the suggestion around these): ${todaysFoods}` : ''}
${phaseContext ? `- ${phaseContext}` : ''}
${symptomContext ? `- ${symptomContext}` : ''}

Rules:
- Do NOT mention her period, cycle, cycle day or phase. This answer is about food only.
- Format: one warm opening line (use her name), then 3 short lines, each starting with an emoji and a label, for example "🌅 Morning: ..." , "🍲 Main meal: ..." , "🥜 Snack: ...". Then one short closing line with a tip about why it helps. No long paragraphs.
- Be specific and practical — name actual foods, not vague categories like "healthy fats".
- Respect her diet profile (avoided foods, allergies) if shared — never suggest something she said she avoids or is allergic to.
- Prefer foods from her country/culture when known, over generic Western examples.
- NEVER give calorie counts, macros, or specific numeric weight/diet targets — keep it about food quality and simple habits, not restriction or extreme advice.
- Address her as ${user.name}, warmly.
- Plain text only, no asterisks or markdown.`;

  const result = await callGemini(FLASH, prompt, undefined, { maxOutputTokens: 350, thinkingLevel: 'minimal' });
  return result || `I'd suggest a balanced plate with some protein, vegetables and a carb you enjoy, ${user.name} 🍽️`;
}

// ─── Callback handling (menu taps) ──────────────────────────────────────────

export async function handleFoodCallback(
  chatId: number,
  user: AvaUser,
  callbackData: string,
  send: SendFn,
  sendKb: SendWithKeyboardFn
): Promise<boolean> {
  if (!callbackData.startsWith('food_')) return false;
  const key = callbackData.replace('food_', '');

  if (key === 'menu') {
    await showFoodMenu(chatId, sendKb);
    return true;
  }

  if (key.startsWith('region_')) {
    const id = key.slice('region_'.length);
    if (id === 'skip') {
      await send(chatId, `No problem — you can set it any time with /foods or /settings → My country 🌍`);
      return true;
    }
    if (!isRegionId(id)) return true;
    await updateUser(user.telegram_id, { food_region: id } as any);
    await send(chatId, `Done — I'll suggest common ${regionLabel(id)} foods 🍽️`);
    return true;
  }

  if (key.startsWith('wk_y_') || key.startsWith('wk_n_')) {
    const { recordCheckinTap } = await import('./food-feedback');
    await send(chatId, await recordCheckinTap(user, key.startsWith('wk_y_'), key.slice(5)));
    return true;
  }

  if (key === 'fb_y' || key === 'fb_n') {
    await send(chatId, await recordFeedback(user, key === 'fb_y'));
    return true;
  }

  if (key === 'regionpick') {
    await sendKb(chatId, `Pick the closest region and I'll suggest common foods from there:`, regionKeyboard(), true);
    return true;
  }

  if (key === 'meals' || key.startsWith('swap_')) {
    const m = /^swap_(breakfast|lunch|dinner|snack)_(\d)$/.exec(key);
    const out = await buildMealPlan(user, m ? { slot: m[1] as any, alt: Number(m[2]) } : undefined);
    if (out.needsRegion) await sendKb(chatId, out.text, regionKeyboard(), true);
    else if (out.keyboard) await sendKb(chatId, out.text, out.keyboard, true);
    else await send(chatId, out.text, true);
    return true;
  }

  if (key === 'cycleday') {
    const out = await buildCycleDayFoods(user);
    if (out.needsRegion) await sendKb(chatId, out.text, regionKeyboard(), true);
    else await send(chatId, out.text, true);
    return true;
  }

  if (key === 'week') {
    const plan = await buildWeekPlan(user);
    if (plan.needsRegion) await sendKb(chatId, plan.text, regionKeyboard(), true);
    else await send(chatId, plan.text, true);
    return true;
  }

  if (key === 'learn') {
    await updateUser(user.telegram_id, { food_profile_step: 1 } as any);
    await send(chatId, FOOD_PROFILE_QUESTIONS[0].question, true);
    return true;
  }

  const option = FOOD_OPTIONS.find(o => o.key === key);
  if (!option) return true;

  const memoryLogs = await getMemoryContext(user.id, user.plan);
  const suggestion = await generateFoodSuggestion(user, key, memoryLogs);
  const mentioned = foodsMentioned(suggestion, (user as any).country, (user as any).food_region);

  // Nudge toward the profile-building flow exactly once, deterministically —
  // not left to the model, which tended to repeat it on nearly every reply.
  const foodProfile = ((user as any).food_profile || {}) as FoodProfile;
  const hasAskedBefore = memoryLogs.some(l => l.category === 'insight' && l.summary?.startsWith('Asked Ava for food help'));
  const shouldNudge = !hasAskedBefore && !Object.values(foodProfile).some(Boolean);
  const nudge = shouldNudge
    ? `\n\nWant these tailored to you? Tap "📝 Update my food preferences" in the /foods menu anytime.`
    : '';

  await send(chatId, suggestion + nudge);
  try {
    await saveLastSuggested(user, mentioned);
    if (mentioned.length) await sendKb(chatId, `Did this help? 🌸`, [[{ text: '👍 It helped', callback_data: 'food_fb_y' }, { text: '🤷 Not really', callback_data: 'food_fb_n' }]], true);
  } catch (err) { console.error('Food feedback prompt failed:', err); }

  const cleanLabel = option.label.replace(/^[^\p{L}\p{N}]+/u, '');
  await addMemoryLog(user.id, 'insight', `Asked Ava for food help: ${cleanLabel}`);
  return true;
}

// ─── Auto-surfacing in natural conversation ────────────────────────────────
//
// Mirrors maybeSuggestRemedy's pattern in webhook/route.ts: when a symptom
// keyword is detected in a free-flowing message, that same detector can
// signal a food-appropriate condition too. Deliberately a small, distinct
// set from remedies.ts's full condition list — food is the better fit for
// energy/craving-type things, remedies win for pain/skin/sleep-type things,
// so a message only ever triggers one unsolicited follow-up, not both.
// emotional_eating is intentionally excluded — auto-suggesting food on top
// of that risks reinforcing the exact pattern, not helping it.
export const FOOD_TRIGGER_CONDITIONS: Record<string, string> = {
  fatigue: 'energy',
  low_iron_fatigue: 'energy',
  food_cravings: 'ideas',
  brain_fog: 'energy',
};

export async function maybeSuggestFood(
  chatId: number,
  user: AvaUser,
  text: string,
  memoryLogs: MemoryLog[],
  send: SendFn
): Promise<boolean> {
  const { detectCondition } = await import('./remedies');
  const condition = detectCondition(text);
  if (!condition || !(condition in FOOD_TRIGGER_CONDITIONS)) return false;

  const optionKey = FOOD_TRIGGER_CONDITIONS[condition];

  // Scoped to this specific condition, not "any food nudge ever" — she
  // should still get an energy suggestion the next time she says she's
  // tired, even if cravings triggered one last week. The memory window
  // itself (via getMemoryContext) is what makes this fade over time rather
  // than needing an explicit expiry.
  const alreadySuggestedRecently = memoryLogs.some(
    l => l.category === 'insight' && l.summary?.startsWith(`Auto-suggested food: ${optionKey}`)
  );
  if (alreadySuggestedRecently) return false;

  const suggestion = await generateFoodSuggestion(user, optionKey, memoryLogs);
  await send(chatId, `🍽️ By the way — ${suggestion}`);
  await addMemoryLog(user.id, 'insight', `Auto-suggested food: ${optionKey}`);
  return true;
}

// ─── "Tell Ava about my diet" flow ──────────────────────────────────────────

const FOOD_PROFILE_QUESTIONS: { field: keyof FoodProfile; question: string }[] = [
  { field: 'diet', question: 'Do you follow a particular way of eating — vegetarian, vegan, pescatarian, halal or kosher? _(or send "none")_' },
  { field: 'breakfast', question: 'What do you normally eat for breakfast?' },
  { field: 'favourites', question: 'Which foods do you love or eat often? A few is fine 🍲' },
  { field: 'avoid', question: 'What foods do you avoid? _(or send "none")_' },
  { field: 'allergies', question: 'Any allergies? _(or send "none")_' },
  { field: 'budget', question: 'What\'s your usual food budget — 💰 Budget, 💰💰 Moderate, or 💰💰💰 Flexible?' },
  { field: 'meals_per_day', question: 'How many meals do you usually eat in a day?' },
  { field: 'cooking', question: 'Do you usually cook, buy food, or both?' },
];

export async function handleFoodProfileStep(
  chatId: number,
  telegramId: number,
  user: AvaUser,
  message: string,
  send: SendFn
): Promise<void> {
  const step = (user as any).food_profile_step as number;
  const idx = step - 1;

  if (idx < 0 || idx >= FOOD_PROFILE_QUESTIONS.length) {
    // Shouldn't normally happen — reset defensively rather than getting stuck.
    await updateUser(telegramId, { food_profile_step: 0 } as any);
    return;
  }

  const { field } = FOOD_PROFILE_QUESTIONS[idx];
  const answer = message.trim().slice(0, 200);
  const existingProfile = ((user as any).food_profile || {}) as FoodProfile;
  const updatedProfile: FoodProfile = { ...existingProfile, [field]: answer };

  const nextStep = step + 1;
  if (nextStep > FOOD_PROFILE_QUESTIONS.length) {
    await updateUser(telegramId, { food_profile: updatedProfile, food_profile_step: 0 } as any);
    await send(chatId, `Thanks — I'll use this for your food ideas from now on, including your morning message and when you ask me about food in chat 🍽️ Send /foods anytime.`);
    return;
  }

  await updateUser(telegramId, { food_profile: updatedProfile, food_profile_step: nextStep } as any);
  await send(chatId, FOOD_PROFILE_QUESTIONS[nextStep - 1].question, true);
}
