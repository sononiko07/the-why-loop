#!/bin/bash
cd /home/claude/twl-video
for id in "$@"; do
  echo "== $id $(date +%H:%M:%S)"
  python3 -I tools/build_short.py shorts/$id.json || { echo "FAIL tts $id"; continue; }
  npx remotion render ShortV3 renders/short-$id.mp4 --props=./props/short-$id.json --concurrency=2 --license-key=free-license --log=error || echo "FAIL render $id"
done
echo "ALL DONE $(date +%H:%M:%S)"
