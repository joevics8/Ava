import { describe, it, expect } from 'vitest';
import { foodsMentioned, remember, applyFeedback } from '../food-feedback';
import { buildFoodContext, profileLines } from '../food-context';

describe('foodsMentioned', () => {
  it('finds foods from her own list named in a suggestion', () => {
    const got = foodsMentioned('Try some ugali with sukuma wiki and a little githeri today', 'Kenya');
    expect(got.some(f => f.startsWith('ugali'))).toBe(true);
    expect(got.some(f => f.startsWith('githeri'))).toBe(true);
  });
  it('returns nothing when no listed food appears', () => {
    expect(foodsMentioned('Drink water and rest well.', 'Kenya')).toEqual([]);
  });
});

describe('remember', () => {
  it('puts the newest first, drops repeats and caps the list', () => {
    expect(remember(['a', 'b'], ['B', 'c'])).toEqual(['B', 'c', 'a']);
    expect(remember(Array.from({ length: 12 }, (_, i) => 'x' + i), ['new']).length).toBe(12);
  });
});

describe('applyFeedback', () => {
  it('helped: moves the last suggested foods into worked and out of unhelpful', () => {
    const { profile, foods } = applyFeedback({ last_suggested: ['ugali'], unhelpful: ['ugali', 'pilau'] }, true);
    expect(foods).toEqual(['ugali']);
    expect(profile.worked).toEqual(['ugali']);
    expect(profile.unhelpful).toEqual(['pilau']);
    expect(profile.last_suggested).toBeUndefined();
  });
  it('not helpful: the reverse', () => {
    const { profile } = applyFeedback({ last_suggested: ['pilau'], worked: ['pilau', 'githeri'] }, false);
    expect(profile.unhelpful).toEqual(['pilau']);
    expect(profile.worked).toEqual(['githeri']);
  });
  it('changes nothing when there is nothing waiting', () => {
    const p = { worked: ['ugali'] };
    expect(applyFeedback(p, true).profile).toBe(p);
  });
});

describe('profileLines and context', () => {
  it('shows worked foods and hides the pending list', () => {
    const lines = profileLines({ worked: ['ugali'], last_suggested: ['pilau'], diet: 'vegetarian' });
    expect(lines).toContain('Foods that helped her before: ugali');
    expect(lines.join('|')).not.toContain('pilau');
  });
  it('puts a worked food ahead of equally good ones in her list', () => {
    const u: any = { id: 'u', name: 'A', country: 'Kenya', food_profile: { worked: ['mutura (Kenyan sausage)'] } };
    const ctx = buildFoodContext(u, 'what should I eat for iron?');
    expect(ctx).toContain('mutura');
    expect(ctx).toContain('Foods that helped her before: mutura');
  });
});

import { foodSlug, checkinMessage } from '../food-feedback';
describe('weekly check-in', () => {
  it('makes short stable ids for buttons', () => {
    expect(foodSlug('ugali (maize meal)')).toBe('ugali');
    expect(foodSlug('sukuma wiki')).toBe('sukuma-wiki');
    expect(foodSlug('x'.repeat(80)).length).toBeLessThanOrEqual(28);
  });
  it('builds up to 5 rows with callback data under 64 bytes, or nothing when there are too few foods', () => {
    const m = checkinMessage(['ugali', 'sukuma wiki', 'githeri', 'mandazi', 'chapati', 'pilau', 'matoke'], 'Ada')!;
    expect(m.keyboard.length).toBe(5);
    for (const row of m.keyboard) for (const b of row) expect(Buffer.byteLength(b.callback_data)).toBeLessThan(64);
    expect(m.text).toContain('Ada');
    expect(checkinMessage(['ugali', 'githeri'])).toBeNull();
  });
});
