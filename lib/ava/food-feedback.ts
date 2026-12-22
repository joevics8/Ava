// ─── "Did this help?" → foods that worked for her ───────────────────────────
//
// After a /foods suggestion, two buttons ask whether it helped. We save the foods from our own
// lists that the suggestion named (food_profile.last_suggested), and on a tap move them into
// food_profile.worked or food_profile.unhelpful. Both lists are short, newest first, and feed the
// FOOD CONTEXT block so later suggestions lean toward what worked and away from what did not.

import { updateUser } from './db';
import { getCountryFoods } from './food-data';
import type { AvaUser, FoodProfile } from '@/types';

export const MAX_REMEMBERED = 12;

const baseName = (n: string) => n.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();

/** Foods from her own list that a suggestion mentions (whole-word, at least 4 letters). */
export function foodsMentioned(text: string, country?: string | null, region?: string | null): string[] {
  const t = text.toLowerCase();
  const out: string[] = [];
  for (const f of getCountryFoods(country, region)) {
    const b = baseName(f.name);
    if (b.length < 4 || out.includes(f.name)) continue;
    const w = b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`\\b${w}(?:s|es)?\\b`).test(t)) out.push(f.name);
  }
  return out.slice(0, 6);
}

/** Newest first, no repeats (case-insensitive), capped. */
export function remember(list: string[] | undefined, add: string[], max = MAX_REMEMBERED): string[] {
  const seen = new Set<string>();
  return [...add, ...(list ?? [])].filter(x => { const k = x.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, max);
}

/** Apply a tap: helped moves the last suggested foods into `worked` (and out of `unhelpful`), and the reverse. */
export function applyFeedback(profile: FoodProfile, helped: boolean): { profile: FoodProfile; foods: string[] } {
  const foods = profile.last_suggested ?? [];
  if (!foods.length) return { profile, foods };
  const lower = new Set(foods.map(f => f.toLowerCase()));
  const drop = (l: string[] | undefined) => (l ?? []).filter(x => !lower.has(x.toLowerCase()));
  const next: FoodProfile = helped
    ? { ...profile, worked: remember(profile.worked, foods), unhelpful: drop(profile.unhelpful) }
    : { ...profile, unhelpful: remember(profile.unhelpful, foods), worked: drop(profile.worked) };
  delete next.last_suggested;
  return { profile: next, foods };
}

export async function saveLastSuggested(user: AvaUser, foods: string[]): Promise<void> {
  const current = ((user as any).food_profile ?? {}) as FoodProfile;
  const next: FoodProfile = { ...current };
  if (foods.length) next.last_suggested = foods; else delete next.last_suggested;
  await updateUser(user.telegram_id, { food_profile: next } as any);
  (user as any).food_profile = next;
}

export async function recordFeedback(user: AvaUser, helped: boolean): Promise<string> {
  const current = ((user as any).food_profile ?? {}) as FoodProfile;
  const { profile, foods } = applyFeedback(current, helped);
  if (!foods.length) return helped ? `Glad it helped 🌸` : `Thanks for telling me — I'll try different ideas next time 🌸`;
  await updateUser(user.telegram_id, { food_profile: profile } as any);
  (user as any).food_profile = profile;
  const list = foods.slice(0, 3).map(f => f.replace(/\s*\(.*?\)\s*/g, ' ').trim()).join(', ');
  return helped
    ? `Glad it helped 🌸 I'll remember that ${list} worked for you, and lean on it next time.`
    : `Thanks for telling me. I'll go easier on ${list} next time 🌸`;
}

// ─── Weekly check-in: "which of these helped?" ──────────────────────────────

/** Short stable id for a food in a button (callback data is limited to 64 bytes). */
export const foodSlug = (name: string): string => baseName(name).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 28);

/** The foods Ava put in her digests over the last 7 days (distinct, newest first), recomputed from her own data. */
export async function weekFoods(user: AvaUser, cycle: any, now: Date = new Date()): Promise<string[]> {
  const { foodsForCycleDay, foodsForPregnancyDay } = await import('./food/plan');
  const { avoidFromProfile } = await import('./food-data');
  const { getCycleStatus } = await import('./cycle');
  const { latestPeriodStart } = await import('./period');
  const u: any = user;
  const base = { country: u.country, region: u.food_region, avoid: avoidFromProfile(u.food_profile) };
  const out: string[] = [];
  for (let i = 1; i <= 7; i++) {
    const when = new Date(now.getTime() - i * 86_400_000);
    let picks: string[] | undefined;
    if (u.mode === 'pregnant') {
      if (!u.pregnancy_start_date) return [];
      picks = foodsForPregnancyDay(Math.floor((when.getTime() - new Date(u.pregnancy_start_date).getTime()) / 86_400_000) + 1, base);
    } else {
      const last = latestPeriodStart(cycle);
      if (!last) return [];
      const avg = Number(cycle?.avg_cycle_length) || 28;
      const st = getCycleStatus(last, avg, cycle?.period_duration || 5, when);
      if (st.stale) return [];
      picks = foodsForCycleDay(st.day, { ...base, avg, duration: cycle?.period_duration || 5 })?.names;
    }
    for (const n of picks ?? []) if (!out.includes(n)) out.push(n);
  }
  return out;
}

const shortName = (n: string) => n.replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 22);

/** The check-in message text and buttons, or null when there are too few foods to ask about. */
export function checkinMessage(names: string[], name?: string | null): { text: string; keyboard: { text: string; callback_data: string }[][] } | null {
  const pick = names.filter(n => foodSlug(n).length >= 3).slice(0, 5);
  if (pick.length < 3) return null;
  return {
    text: `Hi${name ? ' ' + name : ''} 🌸 Quick one: these are some foods I suggested this week. Tap 👍 on any that helped you or you enjoyed, or 👎 on any that didn't suit you. I'll remember, and suggest more of what works.`,
    keyboard: pick.map(n => [
      { text: `👍 ${shortName(n)}`, callback_data: `food_wk_y_${foodSlug(n)}` },
      { text: '👎', callback_data: `food_wk_n_${foodSlug(n)}` },
    ]),
  };
}

/** Handle a tap on a check-in button. */
export async function recordCheckinTap(user: AvaUser, helped: boolean, slug: string): Promise<string> {
  const u: any = user;
  const all = getCountryFoods(u.country, u.food_region);
  const hit = all.find(f => foodSlug(f.name) === slug);
  if (!hit) return `Thanks 🌸`;
  const current = (u.food_profile ?? {}) as FoodProfile;
  const lower = hit.name.toLowerCase();
  const drop = (l: string[] | undefined) => (l ?? []).filter(x => x.toLowerCase() !== lower);
  const next: FoodProfile = helped
    ? { ...current, worked: remember(current.worked, [hit.name]), unhelpful: drop(current.unhelpful) }
    : { ...current, unhelpful: remember(current.unhelpful, [hit.name]), worked: drop(current.worked) };
  await updateUser(user.telegram_id, { food_profile: next } as any);
  u.food_profile = next;
  const nm = shortName(hit.name);
  return helped ? `Noted, ${nm} works for you 🌸` : `Noted, I'll go easier on ${nm} 🌸`;
}
