"""Episode JSON -> per-scene TTS audio + Remotion props files.
usage: python3 -I tools/build.py episodes/<id>.json [voice] [lang]
"""
import json, math, os, sys
import soundfile as sf
from kokoro_onnx import Kokoro

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = "/home/claude/dl/kokoro/"
FPS = 30
PAD = 12  # frames of silence after each scene

ep_path = sys.argv[1]
voice = sys.argv[2] if len(sys.argv) > 2 else "af_heart"
lang = sys.argv[3] if len(sys.argv) > 3 else "en-us"
ep = json.load(open(ep_path))
k = Kokoro(M + "kokoro-v1.0.onnx", M + "voices-v1.0.bin")

for fmt in ("long", "short"):
    scenes = ep[fmt]
    outdir = os.path.join(ROOT, "public", "audio", ep["id"], fmt)
    os.makedirs(outdir, exist_ok=True)
    out = []
    for i, s in enumerate(scenes):
        rel = f"audio/{ep['id']}/{fmt}/{i:02d}.wav"
        full = os.path.join(ROOT, "public", rel)
        cache = full + ".txt"
        if os.path.exists(full) and os.path.exists(cache) and open(cache).read() == voice + "|" + s["narration"]:
            info = sf.info(full); af = math.ceil(info.frames / info.samplerate * FPS)
        else:
            samples, sr = k.create(s["narration"], voice=voice, speed=1.0, lang=lang)
            sf.write(full, samples, sr); open(cache, "w").write(voice + "|" + s["narration"])
            af = math.ceil(len(samples) / sr * FPS)
        extra = 30 if s["type"] == "outro" else PAD
        out.append({**s, "audio": rel, "audioFrames": af, "frames": af + extra})
    total = sum(x["frames"] for x in out) / FPS
    mrel = f"music/{ep['id']}-{fmt}.wav"
    import subprocess
    subprocess.run(["python3", "-I", os.path.join(ROOT, "tools", "music.py"), str(total), os.path.join(ROOT, "public", mrel), str(abs(hash(ep["id"])) % 1000)], check=True)
    props = {"vertical": fmt == "short", "captions": fmt == "short", "series": ep["series"], "music": mrel, "scenes": out}
    os.makedirs(os.path.join(ROOT, "props"), exist_ok=True)
    p = os.path.join(ROOT, "props", f"{ep['id']}-{fmt}.json")
    json.dump(props, open(p, "w"))
    secs = sum(s["frames"] for s in out) / FPS
    print(f"{ep['id']} {fmt}: {len(out)} scenes, {secs:.1f}s -> {p}")

json.dump(ep["thumb"], open(os.path.join(ROOT, "props", f"{ep['id']}-thumb.json"), "w"))
