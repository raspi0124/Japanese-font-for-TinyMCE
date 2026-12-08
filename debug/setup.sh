#!/usr/bin/env bash
# Provision WordPress + Classic Editor + the plugin + one legacy-block post. Idempotent.
# Env (saved to debug/.env and reused; explicit env wins): WP_IMAGE WP_PORT PLUGIN_DIR COMPOSE_PROJECT_NAME UPLOADS_INI
# GUTENBERG=1 sets the block-editor option (needed for 4.30; 5.00 enables it when unset, and once on update).
set -euo pipefail
cd "$(dirname "$0")"
KEYS="WP_IMAGE WP_PORT PLUGIN_DIR COMPOSE_PROJECT_NAME UPLOADS_INI"
for k in $KEYS; do
  [ -n "${!k:-}" ] || { v=$(sed -n "s/^$k=//p" .env 2>/dev/null || true); [ -z "$v" ] || export "$k=$v"; }
done
export WP_PORT=${WP_PORT:-8890}
# Persist the choice so later `docker compose` calls do not silently remount another plugin directory.
for k in $KEYS; do [ -z "${!k:-}" ] || echo "$k=${!k}"; done > .env
DC="docker compose -f docker-compose.yml"
WP="$DC run --rm -T cli"
$DC up -d db wordpress
echo "waiting for WordPress (max 120s)..."
for _ in $(seq 60); do curl -sf -o /dev/null "http://localhost:$WP_PORT/wp-login.php" && break; sleep 2; done
curl -sf -o /dev/null "http://localhost:$WP_PORT/wp-login.php" || { echo "WordPress did not come up" >&2; exit 1; }
$WP core is-installed 2>/dev/null || $WP core install --url="http://localhost:$WP_PORT" --title=JPFont --admin_user=admin --admin_password=admin-local --admin_email=admin@example.com --skip-email
$WP plugin is-installed classic-editor || $WP plugin install classic-editor
$WP plugin activate classic-editor japanese-font-for-tinymce
$WP option update classic-editor-replace block
$WP option update classic-editor-allow-users allow
$WP rewrite structure '/%postname%/' >/dev/null
[ -z "${GUTENBERG:-}" ] || $WP option update tinyjpfont_gutenberg "$GUTENBERG"
if [ -z "$($WP post list --name=legacy --post_status=any --field=ID)" ]; then
  $WP post create - --post_title=legacy --post_name=legacy --post_status=publish --post_author=1 < legacy-content.html
fi
echo "WordPress $($WP core version), plugin $($WP plugin get japanese-font-for-tinymce --field=version)"
echo "OK: http://localhost:$WP_PORT/wp-admin  (admin / admin-local)"
