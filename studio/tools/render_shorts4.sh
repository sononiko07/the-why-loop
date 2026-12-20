#!/bin/bash
cd /home/claude/twl-video
for id in "$@"; do
  echo "== $id $(date +%H:%M:%S)"
  python3 -I tools/build_short.py shorts/$id.json af_heart 1.25 1 || { echo "FAIL tts $id"; continue; }
  npx remotion render ShortV4 renders/v4-$id.mp4 --props=./props/short-$id.json --concurrency=2 --license-key=free-license --log=error || echo "FAIL render $id"
done
echo "ALL DONE $(date +%H:%M:%S)"
