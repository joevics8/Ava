import { describe, it, expect } from 'vitest';
import { mealsOf, isMeal } from '../food/meals';
import { mealsForDay } from '../food/meal-plan';
import { COUNTRIES } from '../countries';
import { FOOD_LISTS } from '../food/index';
import { PREGNANCY_AVOID, isExcluded } from '../food/plan';
import { buildMealPlan } from '../food';

describe('mealsOf', () => {
  it('sorts dishes into the right slots', () => {
    expect(mealsOf('pap (ogi)')).toContain('breakfast');
    expect(mealsOf('moi moi')).toContain('breakfast');
    expect(mealsOf('egusi soup')).toEqual(['main']);
    expect(mealsOf('jollof rice')).toEqual(['main']);
    expect(mealsOf('banana')).toContain('snack');
    expect(mealsOf('coconut water')).toEqual(['drink']);
    expect(mealsOf('garden egg')).not.toContain('breakfast');
    expect(mealsOf('ginger')).toEqual(['ingredient']);
    expect(mealsOf('rice and beans')).toContain('main');
    expect(isMeal('oats', 'breakfast')).toBe(true);
  });
});

const slugOf = (n: string) => COUNTRIES.find(c => c.name === n)?.foodSlug;

describe('mealsForDay', () => {
  const countries = COUNTRIES.filter(c => c.foodSlug && FOOD_LISTS[c.foodSlug]);
  it('gives four different meals for every country with a list, on every cycle day', () => {
    expect(countries.length).toBeGreaterThanOrEqual(100);
    for (const c of countries) {
      for (let day = 1; day <= 31; day += 6) {
        const m = mealsForDay({ country: c.name, cycle: { day, avg: 29, duration: 5 } });
        expect(m, `${c.name} day ${day}`).not.toBeNull();
        expect(new Set([m!.breakfast, m!.lunch, m!.dinner, m!.snack]).size, `${c.name} day ${day}`).toBe(4);
        expect(m!.lunch).not.toBe(m!.dinner);
        expect(mealsOf(m!.breakfast)).toContain('breakfast');
        expect(mealsOf(m!.snack)).toContain('snack');
        expect(mealsOf(m!.lunch)).toContain('main');
      }
    }
  });
  it('is stable for a given day and varies across days', () => {
    const a = mealsForDay({ country: 'Nigeria', cycle: { day: 5, avg: 28, duration: 5 } });
    expect(mealsForDay({ country: 'Nigeria', cycle: { day: 5, avg: 28, duration: 5 } })).toEqual(a);
    const week = new Set(Array.from({ length: 7 }, (_, i) => mealsForDay({ country: 'Nigeria', cycle: { day: 1 + i, avg: 28, duration: 5 } })!.dinner));
    expect(week.size).toBeGreaterThanOrEqual(5);
  });
  it('leaves out what she avoids and what did not help her', () => {
    for (let day = 1; day <= 31; day++) {
      const m = mealsForDay({ country: 'Nigeria', avoid: ['egg', 'fish'], unhelpful: ['jollof rice'], cycle: { day, avg: 28, duration: 5 } })!;
      expect(Object.values(m).filter(v => typeof v === 'string').join('|').toLowerCase()).not.toMatch(/\begg|fish|jollof rice/);
    }
  });
  it('a swap gives a different dish', () => {
    const base = mealsForDay({ country: 'Kenya', cycle: { day: 10, avg: 28, duration: 5 } })!;
    const alts = [1, 2, 3].map(alt => mealsForDay({ country: 'Kenya', alt, cycle: { day: 10, avg: 28, duration: 5 } })!.lunch);
    expect(alts.some(a => a !== base.lunch)).toBe(true);
  });
  it('pregnancy: never an excluded food, in many countries, across the whole pregnancy', () => {
    for (const country of ['Nigeria', 'Canada', 'Italy', 'Sweden', 'Hong Kong', 'Peru', 'Ethiopia', 'Trinidad and Tobago', 'Spain', 'Liberia']) {
      for (let day = 1; day <= 280; day += 2) {
        const m = mealsForDay({ country, pregnancyDay: day })!;
        for (const v of [m.breakfast, m.lunch, m.dinner, m.snack]) expect(isExcluded(v, PREGNANCY_AVOID), `${country} ${day} ${v}`).toBe(false);
      }
    }
  });
});

describe('buildMealPlan', () => {
  const user = (over: any = {}): any => ({ id: 'u', telegram_id: 1, name: 'Ada', country: 'Nigeria', mode: 'cycle', ...over });
  it('asks for a region when it has no list', async () => {
    expect((await buildMealPlan(user({ country: 'Atlantis' }))).needsRegion).toBe(true);
  });
  it('plans a pregnant user\'s day from her pregnancy date, with swap buttons', async () => {
    const out = await buildMealPlan(user({ mode: 'pregnant', pregnancy_start_date: '2026-09-01' }));
    expect(out.text).toContain('Breakfast');
    expect(out.text).toContain('pasteurised');
    expect(out.keyboard?.flat().map(b => b.callback_data)).toContain('food_swap_lunch_1');
  });
  it('swapping returns one slot and offers another until the limit', async () => {
    const out = await buildMealPlan(user({ mode: 'pregnant', pregnancy_start_date: '2026-09-01' }), { slot: 'snack', alt: 1 });
    expect(out.text).toMatch(/Snack|best fit/);
    expect((await buildMealPlan(user({ mode: 'pregnant', pregnancy_start_date: '2026-09-01' }), { slot: 'snack', alt: 3 })).keyboard).toBeUndefined();
  });
});
