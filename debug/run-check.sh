#!/usr/bin/env bash
# usage: debug/run-check.sh block|classic   Env: OUT, LABEL, LEGACY, WP_PORT, COMPOSE_PROJECT_NAME, WP_IMAGE, PLUGIN_DIR
set -euo pipefail; cd "$(dirname "$0")"; PART=${1:-block}; OUT=${OUT:-$PWD/shots}; mkdir -p "$OUT"; WP_PORT=${WP_PORT:-$(sed -n "s/^WP_PORT=//p" .env 2>/dev/null || true)}; WP_PORT=${WP_PORT:-8890}
docker compose run --rm cli option update classic-editor-replace "$([ "$PART" = classic ] && echo classic || echo block)" >/dev/null 2>&1
docker run --rm --network host --user "$(id -u):$(id -g)" -e HOME=/tmp -e PART="$PART" -e LABEL="${LABEL:-local}" -e LEGACY="${LEGACY:-}" -e SITE="http://localhost:$WP_PORT" \
  -v "$PWD":/w:ro -v "$OUT":/out mcr.microsoft.com/playwright:v1.61.1-noble sh -c \
  'cd /tmp && npm i --no-audit --no-fund --registry=https://npm.flatt.tech/ playwright@1.61.1 >/dev/null 2>&1 && cp /w/e2e.mjs . && node e2e.mjs'
