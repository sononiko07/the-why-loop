#!/bin/bash
# usage: tools/produce.sh e02-mars-sunset e03-ocean-salty ...
cd /home/claude/twl-video
for id in "$@"; do
  echo "== $id $(date +%H:%M:%S)"
  python3 -I tools/build.py episodes/$id.json af_heart || { echo "FAIL tts $id"; continue; }
  npx remotion render Long renders/$id-long.mp4 --props=./props/$id-long.json --concurrency=2 --license-key=free-license --log=error || echo "FAIL long $id"
  npx remotion render Short renders/$id-short.mp4 --props=./props/$id-short.json --concurrency=2 --license-key=free-license --log=error || echo "FAIL short $id"
  npx remotion still Thumb renders/$id-thumb.jpg --props=./props/$id-thumb.json --image-format=jpeg --license-key=free-license --log=error || echo "FAIL thumb $id"
done
echo "ALL DONE $(date +%H:%M:%S)"
