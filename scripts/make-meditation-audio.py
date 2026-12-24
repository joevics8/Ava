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

parts = [np.zeros(int(sr * 2.5), dtype=np.float32)]  # waves alone first
for text, pause in cfg['lines']:
    s, rate = k.create(text, voice=cfg['voice'], speed=cfg.get('speed', 0.88), lang='en-us')
    assert rate == sr
    parts += [s.astype(np.float32), np.zeros(int(sr * pause), dtype=np.float32)]
voice = np.concatenate(parts + [np.zeros(int(sr * 3.5), dtype=np.float32)])  # waves alone at the end
n = len(voice); t = np.arange(n) / sr

def band(x, lo, hi):
    sos = butter(2, [lo, hi], btype='band', fs=sr, output='sos') if lo else butter(2, hi, btype='low', fs=sr, output='sos')
    return sosfilt(sos, x)

def waves(rng):
    # A few slow sine swells with random periods, squared so crests are rounder and gaps are quiet.
    env = np.zeros(n)
    for period in rng.uniform(7.5, 13.0, 3):
        env += rng.uniform(0.6, 1.0) * np.sin(2 * np.pi * t / period + rng.uniform(0, 6.28))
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
mix = bed * duck[:, None] * cfg.get('wave_level', 0.55) + np.stack([v, v], axis=1)
mix /= max(1.0, np.abs(mix).max() / 0.95)
raw = out + '.raw.f32'; mix.astype(np.float32).tofile(raw)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '2', '-i', raw,
                '-af', 'loudnorm=I=-18:TP=-2:LRA=9', '-ar', '44100', '-b:a', '96k',
                '-metadata', f"title={cfg['title']}", '-metadata', 'artist=Ava', out], check=True)
os.remove(raw)
print(out, round(n / sr, 1), 's')
