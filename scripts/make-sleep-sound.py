#!/usr/bin/env python3
"""Synthesise seamless-loop sleep soundscapes (no samples, nothing to license).
Usage: python3 scripts/make-sleep-sound.py <name|all> [outdir] [seconds]
Each file is rendered a little longer, then its tail is crossfaded onto its head, so the last sample flows
straight into the first: put it on repeat and there is no seam to hear."""
import sys, os, subprocess
import numpy as np
from scipy.signal import butter, sosfilt

SR = 32000
XF = 15.0                                   # crossfade seconds (the loop seam)
name = sys.argv[1]; outdir = sys.argv[2] if len(sys.argv) > 2 else '.'; L = float(sys.argv[3]) if len(sys.argv) > 3 else 180.0
N = int((L + XF) * SR); t = np.arange(N) / SR

def band(x, lo, hi):
    sos = butter(2, [lo, hi], btype='band', fs=SR, output='sos') if lo and hi else (butter(2, hi, btype='low', fs=SR, output='sos') if hi else butter(2, lo, btype='high', fs=SR, output='sos'))
    return sosfilt(sos, x)

def slow(rng, hz, lo=0.0, hi=1.0):          # smooth random control signal in [lo, hi]
    x = band(rng.standard_normal(N), None, hz) if False else sosfilt(butter(2, hz, btype='low', fs=SR, output='sos'), rng.standard_normal(N))
    x = (x - x.min()) / (x.max() - x.min()); return lo + (hi - lo) * x

def pink(rng):
    X = np.fft.rfft(rng.standard_normal(N)); f = np.fft.rfftfreq(N, 1 / SR); f[0] = f[1]
    x = np.fft.irfft(X / np.sqrt(f), N); return x / np.abs(x).max()

def brown(rng):
    X = np.fft.rfft(rng.standard_normal(N)); f = np.fft.rfftfreq(N, 1 / SR); f[0] = f[1]
    x = np.fft.irfft(X / f, N); return x / np.abs(x).max()

def impulses(rng, rate, decay, lo, hi, amp_spread=1.0):
    """Random drops/crackles: Poisson impulses, each a short exponentially decaying burst of band noise."""
    x = np.zeros(N); k = rng.poisson(rate * N / SR)
    pos = rng.integers(0, N - 1, k); x[pos] = rng.exponential(1.0, k) ** amp_spread * rng.choice([-1, 1], k)
    h = np.exp(-np.arange(int(decay * SR)) / (decay * SR / 4)); y = np.convolve(x, h)[:N]
    return band(y, lo, hi)

def stereo(fn, seed):
    return np.stack([fn(np.random.default_rng(seed)), fn(np.random.default_rng(seed + 101))], axis=1)

def ocean(rng):
    P = 13.0                                 # slow swell
    ph = (t / P + slow(rng, 0.02, 0, 1) * 0.6) % 1.0
    env = np.where(ph < 0.4, 0.5 - 0.5 * np.cos(np.pi * ph / 0.4), np.where(ph < 0.85, 0.5 + 0.5 * np.cos(np.pi * (ph - 0.4) / 0.45), 0.0))
    amp = 0.7 + 0.3 * slow(rng, 0.05); sw = (0.10 + 0.90 * env ** 1.3) * amp
    foam = np.roll(sw, int(SR * 1.0)) ** 2
    return band(rng.standard_normal(N), None, 300) * sw * 2.0 + band(rng.standard_normal(N), 250, 1800) * sw + band(rng.standard_normal(N), 2500, 7000) * foam * 0.3

def rain(rng): return band(rng.standard_normal(N), 1500, 10000) * 0.7 + impulses(rng, 700, 0.004, 1800, 9000) * 0.5 + band(rng.standard_normal(N), 300, 900) * 0.08
def roof(rng): return band(rng.standard_normal(N), 1200, 8000) * 0.45 + impulses(rng, 90, 0.02, 500, 3200, 1.3) * 1.4 + impulses(rng, 25, 0.05, 120, 500, 1.3) * 1.2 + band(rng.standard_normal(N), 100, 400) * 0.1
def forest(rng):
    g = slow(rng, 0.12, 0.25, 1.0) ** 1.5
    return band(rng.standard_normal(N), 120, 1100) * g * 1.5 + band(rng.standard_normal(N), 1500, 5000) * np.roll(g, int(SR * 0.5)) ** 2 * 0.35
def fan(rng):
    hum = sum(a * np.sin(2 * np.pi * f * t + rng.uniform(0, 6.3)) for f, a in ((100, 1.0), (200, 0.5), (300, 0.22)))
    flutter = 1 + 0.04 * np.sin(2 * np.pi * 0.35 * t + rng.uniform(0, 6.3))
    return hum * flutter * 0.25 + band(rng.standard_normal(N), 80, 2500) * 0.55
def thunder(rng):
    x = rain(rng) * 0.9
    for at in np.arange(25, L - 20, rng.uniform(40, 60)):   # soft, distant rumbles, away from the loop seam
        d = t - at; e = np.where(d < 0, 0, (1 - np.exp(-d / 1.5)) * np.exp(-d / 6.0))
        x += band(rng.standard_normal(N), 25, 140) * e * rng.uniform(1.4, 2.4)
    return x
def fire(rng):
    base = band(brown(rng), 40, 900) * 0.6 * slow(rng, 0.2, 0.7, 1.0)
    return base + impulses(rng, 14, 0.012, 600, 6000, 1.6) * 1.3 + impulses(rng, 90, 0.003, 2000, 9000) * 0.35
def crickets(rng):
    x = np.zeros(N)
    for _ in range(9):
        f0 = rng.uniform(4300, 5600); period = rng.uniform(0.55, 0.9); start = rng.uniform(0, period)
        ph = ((t + start) % period); chirp = (ph < 0.32).astype(float)
        pulses = (np.sin(2 * np.pi * rng.uniform(28, 38) * t) > 0).astype(float)
        env = sosfilt(butter(2, 90, btype='low', fs=SR, output='sos'), chirp * pulses)
        x += np.sin(2 * np.pi * f0 * t + 3 * np.sin(2 * np.pi * 20 * t)) * env * rng.uniform(0.3, 0.7) * slow(rng, 0.05, 0.5, 1.0)
    return x * 0.25 + band(rng.standard_normal(N), 150, 1200) * 0.05

SOUNDS = {
  'slow-ocean': lambda s: stereo(ocean, s), 'night-rain': lambda s: stereo(rain, s), 'rain-on-the-roof': lambda s: stereo(roof, s),
  'forest-breeze': lambda s: stereo(forest, s), 'brown-noise': lambda s: stereo(lambda r: brown(r), s), 'pink-noise': lambda s: stereo(pink, s),
  'fan-hum': lambda s: stereo(fan, s), 'distant-thunderstorm': lambda s: stereo(thunder, s), 'crackling-fire': lambda s: stereo(fire, s),
  'night-crickets': lambda s: stereo(crickets, s),
}

GAIN = {'crackling-fire': 3.0}                  # crackles dominate the RMS, so the fire's warm bed needs a lift
def render(key, seed=11):
    x = SOUNDS[key](seed)
    n = int(L * SR); xf = int(XF * SR)
    y = x[:n].copy(); w = np.linspace(0, np.pi / 2, xf)[:, None]
    y[:xf] = y[:xf] * np.sin(w) + x[n:n + xf] * np.cos(w)     # equal-power: head fades in as the tail fades out
    y -= y.mean(axis=0)
    y *= GAIN.get(key, 1.0) * 0.04 / np.sqrt((y ** 2).mean())                    # same average loudness for every sound (about -28 dBFS)
    y = np.tanh(y * 6) / 6 * 1.02                           # soft limiter: sharp crackles and pops stay gentle
    raw = os.path.join(outdir, key + '.f32'); y.astype(np.float32).tofile(raw)
    out = os.path.join(outdir, key + '.mp3')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', raw,
                    '-ar', '44100', '-b:a', '96k', '-metadata', 'title=' + key.replace('-', ' ').title(), '-metadata', 'artist=Ava', out], check=True)
    os.remove(raw)
    # seam check: how big is the jump from the last sample back to the first, next to the typical step?
    jump = np.abs(y[0] - y[-1]).max(); step = np.abs(np.diff(y, axis=0)).mean()
    print(f'{key}: {L:.0f}s seam jump/avg step = {jump / max(step, 1e-9):.1f}')

os.makedirs(outdir, exist_ok=True)
for k in (SOUNDS if name == 'all' else [name]): render(k)
