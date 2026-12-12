"""Procedural ambient music bed (royalty-free, generated).
usage: python3 -I tools/music.py <seconds> <out.wav> [seed]
"""
import sys
import numpy as np
import soundfile as sf

SR = 44100
secs = float(sys.argv[1]); out = sys.argv[2]; seed = int(sys.argv[3]) if len(sys.argv) > 3 else 0
rng = np.random.default_rng(seed)
bpm = 96
beat = 60 / bpm
bar = beat * 4
n = int(SR * (secs + 2))
t = np.arange(n) / SR
mix = np.zeros(n)

def hz(m):
    return 440 * 2 ** ((m - 69) / 12)

# Am7, Fmaj7, Cmaj7, G6  (MIDI)
prog = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 59, 64], [55, 59, 62, 64]]
roots = [45, 41, 48, 43]
chord_len = bar * 2
nch = int(np.ceil(secs / chord_len)) + 1

for c in range(nch):
    notes = prog[c % 4]
    s0 = int(c * chord_len * SR)
    s1 = min(n, int((c + 1) * chord_len * SR) + int(0.8 * SR))
    if s0 >= n:
        break
    tt = np.arange(s1 - s0) / SR
    env = np.minimum(1, tt / 1.2) * np.minimum(1, np.maximum(0, (chord_len + 0.8 - tt) / 0.8))
    pad = np.zeros_like(tt)
    for m in notes:
        for det in (-0.12, 0, 0.12):
            pad += np.sin(2 * np.pi * hz(m + det) * tt) * 0.06
    pad += np.sin(2 * np.pi * hz(roots[c % 4]) * tt) * 0.10  # bass
    mix[s0:s1] += pad * env
    # arpeggio plucks on 8th notes
    step = beat / 2
    for k in range(int(chord_len / step)):
        m = notes[(k * 3 + (k // 4)) % 4] + 12
        p0 = s0 + int(k * step * SR)
        L = int(0.6 * SR)
        if p0 + L > n:
            break
        pt = np.arange(L) / SR
        tri = 2 / np.pi * np.arcsin(np.sin(2 * np.pi * hz(m) * pt))
        mix[p0:p0 + L] += tri * np.exp(-pt * 7) * (0.05 + 0.02 * rng.random())

# soft low-pass (one-pole) and fades
from scipy.signal import lfilter
a = 0.12
y = lfilter([a], [1, -(1 - a)], mix)
y = y[: int(SR * secs)]
fade = int(SR * 2)
y[:fade] *= np.linspace(0, 1, fade)
y[-fade:] *= np.linspace(1, 0, fade)
y = y / (np.max(np.abs(y)) + 1e-9) * 0.89
sf.write(out, np.stack([y, y], axis=1), SR)
print(out, round(secs, 1), "s")
