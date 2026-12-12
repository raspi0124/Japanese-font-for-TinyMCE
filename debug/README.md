# Local debug stack
WordPress 7.1.5 (PHP 8.3) + MariaDB + Classic Editor on loopback, plugin bind-mounted. Login: admin / admin-local.
`setup.sh` saves WP_IMAGE / WP_PORT / PLUGIN_DIR / COMPOSE_PROJECT_NAME / UPLOADS_INI to `debug/.env` and reuses them
(`rm debug/.env` resets). It also creates one post named `legacy` (4.30-era custom blocks and inline format).

## 1. Build editor assets (repo root, Node 24)

    (cd gutenjpfont && npm ci --registry=https://npm.flatt.tech/ && npm run build)

## 2. Run from the release-like ZIP

    python3 tools/package.py
    d=$(mktemp -d) && chmod 755 "$d" && unzip -q .artifacts/japanese-font-wordpress.zip -d "$d"
    docker compose -f debug/docker-compose.yml down -v            # wipes the debug site: start from a clean one
    PLUGIN_DIR="$d/japanese-font-for-tinymce" ./debug/setup.sh    # http://localhost:8890
    OUT=$PWD/debug/shots ./debug/run-check.sh classic             # exit 1 = Classic autosave failed
    OUT=$PWD/debug/shots ./debug/run-check.sh block
    docker compose -f debug/docker-compose.yml down               # stop; volumes kept

`run-check.sh` writes `<LABEL>-<part>.json` and screenshots to `$OUT`: registered blocks/formats, fonts actually used
(Chromium platform fonts), 4xx responses, page errors; Classic also reports `#_wpnonce` count and the autosave result.

## Reproducing "update from 4.30"
Fresh `setup.sh` leaves `tinyjpfont_*` unset, except the one-time marker `tinyjpfont_gutenberg_migrated`, which the plugin
writes on first load. Unset `tinyjpfont_gutenberg` means enabled. Block editor support is switched on once only where an earlier
version (3.x or 4.x) saved its settings page with the box cleared; 3.5-4.30 wrote `tinyjpfont_check_noto` on every save and 5.00 does not.
To simulate that (the next load turns block editor support on again):

    docker compose -f debug/docker-compose.yml run --rm cli option delete tinyjpfont_gutenberg_migrated
    docker compose -f debug/docker-compose.yml run --rm cli option update tinyjpfont_gutenberg 0
    docker compose -f debug/docker-compose.yml run --rm cli option update tinyjpfont_check_noto 0

WP-CLI loads the plugin, so read the state before the next load with `--skip-plugins`.
To simulate a saved footer setting: `... cli option update tinyjpfont_head 1`.
`legacy` is recreated by `setup.sh` if missing; recreate by hand with
`docker compose -f debug/docker-compose.yml run --rm -T cli post create - --post_title=legacy --post_name=legacy --post_status=publish --post_author=1 < debug/legacy-content.html`.

## Upload limits
By default `debug/uploads.ini` (32M / 40M) is mounted so large Font Library files install. Real sites often have 2M / 8M,
where large fonts are rejected (stated in `verification/README.md`; not tested here). To test with the image defaults:

    UPLOADS_INI=./php-default.ini ./debug/setup.sh

## Other checks
- The 5.0x update notice (shown to fresh installs and to sites that did not run 5.00; hidden for 5.00 sites via option `tinyjpfont_notice_audience`) is shown until dismissed (user meta `tinyjpfont_500_notice_dismissed`), so the Classic autosave check runs with the notice visible.
  Dismiss it with `... cli user meta update 1 tinyjpfont_500_notice_dismissed 1` to see the flow without it.
