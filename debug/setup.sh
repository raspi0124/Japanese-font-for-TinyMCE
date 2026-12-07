#!/usr/bin/env bash
# Provision WordPress + Classic Editor + this plugin. Idempotent.
# Env: WP_IMAGE, WP_PORT, PLUGIN_DIR (absolute path of plugin files), COMPOSE_PROJECT_NAME
set -euo pipefail
cd "$(dirname "$0")"
# Explicit env wins, then the previous run's debug/.env, then the defaults.
for k in WP_IMAGE WP_PORT PLUGIN_DIR COMPOSE_PROJECT_NAME; do
  [ -n "${!k:-}" ] || { v=$(sed -n "s/^$k=//p" .env 2>/dev/null || true); [ -z "$v" ] || export "$k=$v"; }
done
export WP_PORT=${WP_PORT:-8890}
# Persist the choice: otherwise a later `docker compose` call without PLUGIN_DIR silently remounts the default plugin.
for k in WP_IMAGE WP_PORT PLUGIN_DIR COMPOSE_PROJECT_NAME; do [ -z "${!k:-}" ] || echo "$k=${!k}"; done > .env
DC="docker compose -f docker-compose.yml"
$DC up -d db wordpress
echo "waiting for WordPress files..."; until curl -s -o /dev/null "http://localhost:$WP_PORT/"; do sleep 2; done
WP="$DC run --rm cli"
if ! $WP core is-installed 2>/dev/null; then
  $WP core install --url="http://localhost:$WP_PORT" --title=JPFont --admin_user=admin --admin_password=admin-local --admin_email=admin@example.com --skip-email
fi
$WP language core install ja >/dev/null 2>&1 || true
$WP plugin install classic-editor --activate 2>&1 | tail -1 || true
$WP option update classic-editor-replace block   # block editor by default; use ?classic-editor to force Classic
$WP option update classic-editor-allow-users allow
$WP plugin activate japanese-font-for-tinymce
$WP core version; $WP plugin get japanese-font-for-tinymce --field=version
$WP option update tinyjpfont_gutenberg 1
$WP rewrite structure '/%postname%/' >/dev/null
echo "OK: http://localhost:$WP_PORT/wp-admin  (admin / admin-local)"
