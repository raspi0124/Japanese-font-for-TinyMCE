# Local debug stack
WordPress 7.1.5 (PHP 8.3) + MariaDB + Classic Editor on loopback, plugin bind-mounted. Login: admin / admin-local.
`setup.sh` saves WP_IMAGE / WP_PORT / PLUGIN_DIR / COMPOSE_PROJECT_NAME / UPLOADS_INI to `debug/.env` and reuses them
(`rm debug/.env` resets). It also creates one post named `legacy` (4.30-era custom blocks and inline format).

## 1. Build editor assets (repo root)
4.30 line (`dev`): cgb-scripts needs Node 12.

    docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/w -w /w/gutenjpfont -e npm_config_registry=https://npm.flatt.tech/ node:12 sh -c 'npm ci && CI=true npm run build'

5.00 line: host Node 24.

    (cd gutenjpfont && npm ci --registry=https://npm.flatt.tech/ && npm run build)

## 2. Run
4.30 (this checkout is the plugin; 4.30 loads its block-editor code only when the option is on):

    GUTENBERG=1 ./debug/setup.sh                                  # http://localhost:8890
    OUT=$PWD/debug/shots ./debug/run-check.sh classic             # exit 1 = Classic autosave failed
    OUT=$PWD/debug/shots ./debug/run-check.sh block
    docker compose -f debug/docker-compose.yml down               # stop; volumes kept. `down -v` wipes the site.

5.00, from the release-like ZIP (needs the 5.00 tree; see report 6.5 for getting `debug/` onto it):

    python3 tools/package.py
    d=$(mktemp -d) && chmod 755 "$d" && unzip -q .artifacts/japanese-font-wordpress.zip -d "$d"
    docker compose -f debug/docker-compose.yml down -v            # the site lives in a volume: start 5.00 from a clean one
    PLUGIN_DIR="$d/japanese-font-for-tinymce" ./debug/setup.sh

`run-check.sh` writes `<LABEL>-<part>.json` and screenshots to `$OUT`: registered blocks/formats, fonts actually used
(Chromium platform fonts), 4xx responses, page errors; Classic also reports `#_wpnonce` count and the autosave result.

## Reproducing "update from 4.30" (unsaved options)
Fresh `setup.sh` leaves `tinyjpfont_*` unset unless `GUTENBERG` is given. To get back to "never saved":

    docker compose -f debug/docker-compose.yml run --rm cli option delete tinyjpfont_gutenberg tinyjpfont_head tinyjpfont_check_cdn tinyjpfont_select

To simulate a saved footer setting: `... cli option update tinyjpfont_head 1`.
`legacy` is recreated by `setup.sh` if missing; recreate by hand with
`docker compose -f debug/docker-compose.yml run --rm -T cli post create - --post_title=legacy --post_name=legacy --post_status=publish --post_author=1 < debug/legacy-content.html`.

## Upload limits
By default `debug/uploads.ini` (32M / 40M) is mounted so large Font Library files install. Real sites often have 2M / 8M,
where large fonts are rejected (stated in 5.00's `verification/README.md`; not tested here). To test with the image defaults:

    UPLOADS_INI=./php-default.ini ./debug/setup.sh

## Other checks
- The 5.00 update notice is shown until dismissed (user meta `tinyjpfont_500_notice_dismissed`); with it showing, the Classic autosave check fails on 52f849a. Dismiss it with
  `... cli user meta update 1 tinyjpfont_500_notice_dismissed 1` to see the rest of the flow.
- 5.00's `verification/modern-browser.mjs` and `font-library.mjs` can run against this site; see report 6.4.
