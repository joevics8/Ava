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
