#!/usr/bin/env python3
"""Render a guide/meditation script (audio-src/*.json) to a mono MP3 with Kokoro TTS (local, free).
Usage: python3 scripts/make-voice-audio.py audio-src/guide.json out.mp3 [model_dir]
model_dir holds kokoro.onnx and voices.bin (github.com/thewh1teagle/kokoro-onnx, model-files-v1.0)."""
import json, subprocess, sys, os
import numpy as np
from kokoro_onnx import Kokoro

src, out = sys.argv[1], sys.argv[2]
mdir = sys.argv[3] if len(sys.argv) > 3 else '/tmp/ttsprobe'
cfg = json.load(open(src))
k = Kokoro(os.path.join(mdir, 'kokoro.onnx'), os.path.join(mdir, 'voices.bin'))
sr = 24000
parts = [np.zeros(int(sr * 0.8), dtype=np.float32)]
for text, pause in cfg['lines']:
    samples, rate = k.create(text, voice=cfg['voice'], speed=cfg.get('speed', 0.9), lang='en-us')
    assert rate == sr
    parts.append(samples.astype(np.float32))
    parts.append(np.zeros(int(sr * pause), dtype=np.float32))
audio = np.concatenate(parts)
# soft fade in/out, gentle normalisation so quiet phones can hear it
f = int(sr * 0.6); audio[:f] *= np.linspace(0, 1, f); audio[-f:] *= np.linspace(1, 0, f)
audio = audio / max(1e-6, np.abs(audio).max()) * 0.85
raw = out + '.raw.f32'; audio.tofile(raw)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', raw,
                '-af', 'loudnorm=I=-18:TP=-2:LRA=7', '-ar', '44100', '-b:a', '64k', '-metadata', f"title={cfg['title']}",
                '-metadata', 'artist=Ava', out], check=True)
os.remove(raw)
print(out, round(len(audio) / sr, 1), 's')
