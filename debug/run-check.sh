#!/usr/bin/env bash
# usage: debug/run-check.sh block|classic    Env: OUT (screenshots/JSON), LABEL. Reads debug/.env written by setup.sh.
# Exit code 1 if the Classic autosave check fails.
set -euo pipefail; cd "$(dirname "$0")"
PART=${1:?block|classic}; OUT=${OUT:-$PWD/shots}; mkdir -p "$OUT"
WP_PORT=${WP_PORT:-$(sed -n 's/^WP_PORT=//p' .env 2>/dev/null || true)}; WP_PORT=${WP_PORT:-8890}
WP="docker compose run --rm -T cli"
$WP option update classic-editor-replace "$([ "$PART" = classic ] && echo classic || echo block)"
LEGACY=$($WP post list --name=legacy --post_status=any --field=ID)
docker run --rm --network host --user "$(id -u):$(id -g)" -e HOME=/tmp -e PART="$PART" -e LABEL="${LABEL:-local}" -e LEGACY="$LEGACY" -e SITE="http://localhost:$WP_PORT" \
  -v "$PWD":/w:ro -v "$OUT":/out mcr.microsoft.com/playwright:v1.61.1-noble sh -c \
  'cd /tmp && npm i --no-audit --no-fund --loglevel=error --registry=https://npm.flatt.tech/ playwright@1.61.1 && cp /w/e2e.mjs . && node e2e.mjs'
