import { describe, it, expect } from 'vitest';
import { detectRedFlag, redFlagReply } from '../safety';

describe('detectRedFlag', () => {
  it.each([
    'I am soaking a pad every hour',
    'passing clots bigger than a golf ball',
    'I passed out and my period is so heavy',
    'severe pain in my lower abdomen that wont stop',
    'I have chest pain',
    'I cannot breathe properly',
  ])('urgent: %s', (m) => expect(detectRedFlag(m)?.level).toBe('urgent'));

  it.each([
    "I'm pregnant and I'm bleeding",
    'I am 8 weeks pregnant with sharp one-sided pain',
    "I'm pregnant and my waters broke",
    "I'm 30 weeks pregnant and the baby is moving less",
    "I'm pregnant with a severe headache and blurry vision",
  ])('urgent in pregnancy: %s', (m) => expect(detectRedFlag(m)?.level).toBe('urgent'));

  it('uses the pregnant mode even when she does not say it', () => {
    expect(detectRedFlag('I have some spotting', { pregnant: true })?.level).toBe('urgent');
    expect(detectRedFlag('I have some spotting')).toBeNull();
  });
  it('soon: fever with pelvic pain, fever in pregnancy', () => {
    expect(detectRedFlag('fever and pelvic pain since yesterday')?.level).toBe('soon');
    expect(detectRedFlag('I have a fever', { pregnant: true })?.level).toBe('soon');
  });
  it.each([
    'my cramps are not severe, just annoying',
    'what should I eat on my period',
    'light spotting before my period',
    "I don't have chest pain, just cramps",
    'my period is heavy on day two',
    'no pain no bleeding today',
  ])('no flag: %s', (m) => expect(detectRedFlag(m)).toBeNull());
});

describe('redFlagReply', () => {
  it('names the right emergency number for known countries, and a generic one otherwise', () => {
    const f = { level: 'urgent' as const, reason: 'very heavy bleeding' };
    expect(redFlagReply(f, 'United States')).toContain('911');
    expect(redFlagReply(f, 'Nigeria')).toContain('112');
    expect(redFlagReply(f, 'United Kingdom')).toContain('999');
    expect(redFlagReply(f, 'Mars')).toContain('local emergency number');
  });
});
