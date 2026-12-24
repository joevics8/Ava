import { describe, it, expect, vi } from 'vitest';

const listTracks = vi.fn();
const sendTrack = vi.fn();
vi.mock('../audio', () => ({ listTracks: (...a: any[]) => listTracks(...a), sendTrack: (...a: any[]) => sendTrack(...a), pickRandom: (t: any[]) => t[0] ?? null }));

import { handleMeditationCallback, sendGuide, MEDITATION_INTRO } from '../meditations';

describe('meditation guide audio', () => {
  it('sends the guide track when one exists', async () => {
    listTracks.mockResolvedValue([{ id: 'g' }]); sendTrack.mockResolvedValue(true);
    expect(await sendGuide(1)).toBe(true);
    expect(listTracks).toHaveBeenCalledWith('meditation', 'guide');
  });
  it('falls back to the written intro when there is no guide or sending fails', async () => {
    const sent: string[] = [];
    const send = async (_c: number, t: string) => { sent.push(t); };
    listTracks.mockResolvedValue([]);
    await handleMeditationCallback(1, 'med_guide', send);
    listTracks.mockResolvedValue([{ id: 'g' }]); sendTrack.mockResolvedValue(false);
    await handleMeditationCallback(1, 'med_guide', send);
    expect(sent).toEqual([MEDITATION_INTRO, MEDITATION_INTRO]);
  });
});
