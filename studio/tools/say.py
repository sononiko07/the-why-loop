import sys, soundfile as sf
from kokoro_onnx import Kokoro
M="/home/claude/dl/kokoro/"
k=Kokoro(M+"kokoro-v1.0.onnx", M+"voices-v1.0.bin")
text, voice, out = sys.argv[1], sys.argv[2], sys.argv[3]
lang = sys.argv[4] if len(sys.argv)>4 else "en-us"
s, sr = k.create(text, voice=voice, speed=1.0, lang=lang)
sf.write(out, s, sr)
print(out, round(len(s)/sr,2), "s")
