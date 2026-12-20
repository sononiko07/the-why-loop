"""Short v3 JSON -> per-line TTS (faster voice) + props.
usage: python3 -I tools/build_short.py shorts/<id>.json [voice] [speed]
"""
import json, math, os, subprocess, sys
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = "/home/claude/dl/kokoro/"
FPS = 30
src = sys.argv[1]
voice = sys.argv[2] if len(sys.argv) > 2 else "af_heart"
speed = float(sys.argv[3]) if len(sys.argv) > 3 else 1.15
PAD = int(sys.argv[4]) if len(sys.argv) > 4 else 3
sh = json.load(open(src))
k = None
outdir = os.path.join(ROOT, "public", "audio", "shorts", sh["id"])
os.makedirs(outdir, exist_ok=True)
lines = []
for i, l in enumerate(sh["lines"]):
    rel = f"audio/shorts/{sh['id']}/{i:02d}.wav"
    full = os.path.join(ROOT, "public", rel)
    key = f"{voice}|{speed}|{l['text']}"
    if os.path.exists(full) and os.path.exists(full + ".txt") and open(full + ".txt").read() == key:
        info = sf.info(full); af = math.ceil(info.frames / info.samplerate * FPS)
    else:
        if k is None:
            k = Kokoro(M + "kokoro-v1.0.onnx", M + "voices-v1.0.bin")
        s, sr = k.create(l["text"], voice=voice, speed=speed, lang="en-us")
        sf.write(full, s, sr); open(full + ".txt", "w").write(key)
        af = math.ceil(len(s) / sr * FPS)
    lines.append({**l, "audio": rel, "audioFrames": af, "frames": af + PAD})
total = sum(x["frames"] for x in lines) / FPS
mrel = f"music/short-{sh['id']}.wav"
subprocess.run(["python3", "-I", os.path.join(ROOT, "tools", "music.py"), str(total), os.path.join(ROOT, "public", mrel), str(len(sh["id"]))], check=True, capture_output=True)
props = {"title": sh["title"], "music": mrel, "lines": lines}
os.makedirs(os.path.join(ROOT, "props"), exist_ok=True)
json.dump(props, open(os.path.join(ROOT, "props", f"short-{sh['id']}.json"), "w"))
print(f"{sh['id']}: {len(lines)} lines, {total:.1f}s")
