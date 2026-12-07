#!/usr/bin/env bash
# usage: debug/run-check.sh block|classic   (screenshots -> $OUT)
set -euo pipefail; cd "$(dirname "$0")"; PART=${1:-block}; OUT=${OUT:-$PWD/shots}; mkdir -p "$OUT"
docker compose run --rm cli option update classic-editor-replace $([ $PART = classic ] && echo classic || echo block) >/dev/null
docker run --rm --network host -e PART=$PART -v "$PWD":/w -v "$OUT":/out mcr.microsoft.com/playwright:v1.61.1-noble sh -c 'cd /tmp && npm i --no-audit --no-fund --registry=https://npm.flatt.tech/ playwright@1.61.1 >/dev/null 2>&1; cp /w/check-editors.mjs . && node check-editors.mjs'
