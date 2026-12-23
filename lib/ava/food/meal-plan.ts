// "Plan my meals today": breakfast, lunch, dinner and a snack for one day, from her own country's list.
// Same idea as the 3-foods-a-day rotation (deterministic, nothing stored): each slot is a rotation over the
// dishes that suit it, scored by the day's nutrient tags (cycle phase, or trimester), with her avoid list,
// foods that did not help her, and (in pregnancy) the pregnancy exclusions applied first.

import { FOOD_LISTS } from './index';
import type { Food } from './types';
import { isMeal } from './meals';
import {
  excluded, planFor, rotate, sourcesFor, tagsFor, trimesterOfWeek, PLAN_DAYS, TRIMESTER_TAGS, PREGNANCY_AVOID, TRIMESTER_REASON,
  type FoodWho,
} from './plan';

export type Slot = 'breakfast' | 'lunch' | 'dinner' | 'snack';
export interface MealDay { breakfast: string; lunch: string; dinner: string; snack: string; reason?: string }

export interface MealOpts extends FoodWho {
  avoid?: string[];
  /** foods she said did not help (names, any case) */
  unhelpful?: string[];
  /** cycle day with her cycle length, or the day of pregnancy */
  cycle?: { day: number; avg: number; duration: number };
  pregnancyDay?: number;
  /** 0 = the plan; 1, 2, 3 = alternatives for a "swap" */
  alt?: number;
}

const HEARTY = /\b(stew|soup|curry|rice|jollof|pilau|biryani|pasta|noodles?|ramen|pho|pie|roast|grilled|steak|casserole|risotto|couscous|tagine|fufu|ugali|sadza|nshima|pounded yam|eba|amala|tuwo|garri|stir[- ]fry|paella|goulash|burger|sandwich|kebab|shawarma|dal|dhal|sauce|beans|lentils?|chili|chilli|salad|bowl|platter|meatballs?|fish|chicken|beef|goat|lamb|pork|turkey)\b/i;

function pools(opts: MealOpts): { breakfast: Food[]; main: Food[]; snack: Food[] } | null {
  const s = sourcesFor(opts);
  if (!s) return null;
  const pregnant = opts.pregnancyDay !== undefined;
  const bad = [...(opts.avoid ?? []), ...(pregnant ? PREGNANCY_AVOID : [])];
  const unhelpful = new Set((opts.unhelpful ?? []).map(x => x.toLowerCase()));
  const ok = (f: Food) => !excluded(f, bad) && !unhelpful.has(f.name.toLowerCase());
  const own = (s.source === 'country' ? s.main : [...s.main, ...s.general]).filter(ok);
  const general = s.general.filter(ok);
  const preg = pregnant ? (FOOD_LISTS['pregnancy'] ?? []).filter(f => !excluded(f, opts.avoid ?? []) && !unhelpful.has(f.name.toLowerCase())) : [];

  const pick = (meal: 'breakfast' | 'main' | 'snack', min: number): Food[] => {
    let list = own.filter(f => isMeal(f.name, meal));
    // Thin in this country's list? Add simple generic ones rather than repeat a handful.
    if (list.length < min) list = [...list, ...general.filter(f => isMeal(f.name, meal) && !list.includes(f))];
    if (pregnant) list = [...list, ...preg.filter(f => isMeal(f.name, meal) && !list.includes(f))];
    return list;
  };
  const main = pick('main', 12);
return { breakfast: pick('breakfast', 8), main, snack: pick('snack', 8) };
}

/** Breakfast, lunch, dinner and a snack for one day, or null when we have no list for her area. */
export function mealsForDay(opts: MealOpts): MealDay | null {
  const p = pools(opts);
  if (!p || p.breakfast.length < 2 || p.main.length < 4 || p.snack.length < 2) return null;
  const pregnant = opts.pregnancyDay !== undefined;
  const alt = Math.max(0, Math.min(3, opts.alt ?? 0));

  let dayTags: string[][]; let d: number; let tagKey: string; let reason: string | undefined;
  if (pregnant) {
    const day = Math.max(1, Math.floor(opts.pregnancyDay!));
    const tri = trimesterOfWeek(Math.floor((day - 1) / 7) + 1);
    dayTags = Array.from({ length: PLAN_DAYS }, () => TRIMESTER_TAGS[tri]);
    d = (day - 1) % PLAN_DAYS; tagKey = `t${tri}`; reason = TRIMESTER_REASON[tri];
  } else {
    const c = opts.cycle ?? { day: 1, avg: 28, duration: 5 };
    const avg = Math.min(36, Math.max(21, Math.round(c.avg || 28)));
    dayTags = tagsFor(avg, c.duration || 5);
    d = (Math.max(1, Math.floor(c.day)) - 1) % PLAN_DAYS; tagKey = `${avg}|${c.duration || 5}`;
  }
  const salt = (slot: string) => (alt ? `${slot}|alt${alt}` : slot);
  const key = (slot: string) => `m|${slot}|${alt}|${tagKey}|${(opts.avoid ?? []).join(',')}|${(opts.unhelpful ?? []).join(',')}|${pregnant ? 'p' : 'c'}|${p.main.length}|${p.breakfast.length}|${p.snack.length}|${opts.country ?? ''}|${opts.region ?? ''}`;
  const slotPlan = (slot: string, list: Food[], n: number) => planFor(`${key(slot)}|${n}`, () => rotate(list, dayTags, n, salt(slot)));

  // Candidates in order of fit; take the first not already used today so no dish appears twice.
  const used = new Set<string>();
  const first = (cands: string[]): string => {
    const c = cands.find(x => !used.has(x)) ?? cands[0];
    used.add(c);
    return c;
  };
  const mains = slotPlan('main', p.main, 4)[d];
  const lunch = first(mains);
  const dinner = first(mains.slice(1));
  const breakfast = first(slotPlan('breakfast', p.breakfast, 3)[d]);
  const snack = first(slotPlan('snack', p.snack, 3)[d]);
  return { breakfast, lunch, dinner, snack, reason };
}
