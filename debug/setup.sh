#!/usr/bin/env bash
# Provision WordPress + Classic Editor + this plugin. Idempotent. Run from repo root.
set -euo pipefail
cd "$(dirname "$0")"
export WP_PORT=${WP_PORT:-8890}
DC="docker compose -f docker-compose.yml"
$DC up -d db wordpress
echo "waiting for WordPress files..."; until curl -s -o /dev/null "http://127.0.0.1:$WP_PORT/"; do sleep 2; done
WP="$DC run --rm cli"
if ! $WP core is-installed 2>/dev/null; then
  $WP core install --url="http://127.0.0.1:$WP_PORT" --title=JPFont --admin_user=admin --admin_password=admin-local --admin_email=admin@example.com --skip-email
fi
$WP language core install ja >/dev/null 2>&1 || true
$WP plugin install classic-editor --activate 2>&1 | tail -1 || true
$WP option update classic-editor-replace block   # block editor by default; use ?classic-editor to force Classic
$WP option update classic-editor-allow-users allow
$WP plugin activate japanese-font-for-tinymce
$WP option update tinyjpfont_gutenberg 1
$WP rewrite structure '/%postname%/' >/dev/null
echo "OK: http://127.0.0.1:$WP_PORT/wp-admin  (admin / admin-local)"
