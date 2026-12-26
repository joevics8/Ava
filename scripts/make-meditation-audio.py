#!/usr/bin/env python3
"""Voice (Kokoro TTS) over generated sea waves -> stereo MP3.
Usage: python3 scripts/make-meditation-audio.py audio-src/meditation-stress.json out.mp3 [model_dir] [seed]
Waves are synthesised here (filtered noise with slow, uneven swells), so there is nothing to license."""
import json, subprocess, sys, os
import numpy as np
from scipy.signal import butter, sosfilt
from kokoro_onnx import Kokoro

src, out = sys.argv[1], sys.argv[2]
mdir = sys.argv[3] if len(sys.argv) > 3 else '/tmp/ttsprobe'
seed = int(sys.argv[4]) if len(sys.argv) > 4 else 7
cfg = json.load(open(src))
sr = 24000
k = Kokoro(os.path.join(mdir, 'kokoro.onnx'), os.path.join(mdir, 'voices.bin'))

P = 10.0                                   # main swell period (seconds), also the breathing cycle
TROUGH, CREST = 0.75 * P, 0.25 * P          # sin(2*pi*t/P) is -1 at 0.75P, +1 at 0.25P (mod P)
def next_at(t, phase):                      # next time >= t that sits at the given phase of the swell
    m = np.ceil((t - phase) / P); return max(t, phase + m * P)

sr_n = lambda sec: int(round(sec * sr))
chunks = []; cursor = 2.5; up_at = None
chunks.append((0.0, np.zeros(sr_n(2.5), dtype=np.float32)))
for ln in cfg['lines']:
    if ln.get('sync'):
        cursor = next_at(cursor, TROUGH if ln['sync'] == 'trough' else CREST)
    if ln.get('waves_up'): up_at = cursor
    s, rate = k.create(ln['t'], voice=cfg['voice'], speed=cfg.get('speed', 0.88), lang='en-us')
    assert rate == sr
    chunks.append((cursor, s.astype(np.float32)))
    cursor += len(s) / sr + ln.get('after', 1.0)
total = cursor + 3.5
n = sr_n(total); voice = np.zeros(n, dtype=np.float32)
for at, snd in chunks:
    i = sr_n(at); voice[i:i + len(snd)] += snd[:n - i]
t = np.arange(n) / sr

def band(x, lo, hi):
    sos = butter(2, [lo, hi], btype='band', fs=sr, output='sos') if lo else butter(2, hi, btype='low', fs=sr, output='sos')
    return sosfilt(sos, x)

def waves(rng):
    # A few slow sine swells with random periods, squared so crests are rounder and gaps are quiet.
    env = np.sin(2 * np.pi * t / P)             # the swell the breathing follows
    for period, amp in ((17.0, 0.22), (6.3, 0.15)):
        env += amp * np.sin(2 * np.pi * t / period + rng.uniform(0, 6.28))
    env = (env - env.min()) / (env.max() - env.min())
    swell = 0.18 + 0.82 * env ** 2
    foam = np.roll(swell, int(sr * 0.9)) ** 2          # foam trails the crest
    low = band(rng.standard_normal(n), 0, 350) * swell * 2.2
    wash = band(rng.standard_normal(n), 250, 1800) * swell * 1.0
    hiss = band(rng.standard_normal(n), 2500, 7000) * foam * 0.35
    return low + wash + hiss

rng = np.random.default_rng(seed)
L, R = waves(rng), waves(rng)
for ch in (L, R):
    ch /= np.abs(ch).max()
bed = np.stack([L, R], axis=1) * 0.5
f = int(sr * 4); bed[:f] *= np.linspace(0, 1, f)[:, None]; bed[-f:] *= np.linspace(1, 0, f)[:, None]
v = voice / max(1e-6, np.abs(voice).max()) * 0.9
# Waves duck a little under speech so every word stays clear.
sos = butter(1, 2.0, btype='low', fs=sr, output='sos')
duck = 1 - 0.45 * np.clip(sosfilt(sos, (np.abs(v) > 0.02).astype(float)), 0, 1)
lvl = np.full(n, 0.4)                       # waves start quiet, come up when she says "listen to the waves"
if up_at is not None:
    lvl = np.interp(t, [0, up_at, up_at + 6], [0.4, 0.4, 1.0])
mix = bed * duck[:, None] * lvl[:, None] * cfg.get('wave_level', 0.6) + np.stack([v, v], axis=1)
mix /= max(1.0, np.abs(mix).max() / 0.95)
raw = out + '.raw.f32'; mix.astype(np.float32).tofile(raw)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '2', '-i', raw,
                '-af', 'loudnorm=I=-18:TP=-2:LRA=9', '-ar', '44100', '-b:a', '96k',
                '-metadata', f"title={cfg['title']}", '-metadata', 'artist=Ava', out], check=True)
os.remove(raw)
print(out, round(n / sr, 1), 's')
