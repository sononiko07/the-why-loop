#!/bin/bash
cd /home/claude/twl-video
for id in "$@"; do
  echo "== $id $(date +%H:%M:%S)"
  if [ "$id" != "e01-sky-blue" ]; then
    npx remotion render Long renders/$id-long-v2.mp4 --props=./props/$id-long.json --concurrency=2 --license-key=free-license --log=error || echo "FAIL long $id"
    npx remotion render Short renders/$id-short-v2.mp4 --props=./props/$id-short.json --concurrency=2 --license-key=free-license --log=error || echo "FAIL short $id"
  fi
  npx remotion still Thumb renders/$id-thumb-v2.jpg --props=./props/$id-thumb.json --image-format=jpeg --jpeg-quality=90 --license-key=free-license --log=error || echo "FAIL thumb $id"
done
echo "ALL DONE $(date +%H:%M:%S)"
