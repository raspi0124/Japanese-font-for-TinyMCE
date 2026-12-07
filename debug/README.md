# Local debug stack
WordPress + MariaDB + Classic Editor on loopback, with the plugin bind-mounted. admin / admin-local.

## 1. Build editor assets (run from the repo root)
4.30 line (`dev`): cgb-scripts needs Node 12.

    docker run --rm --user "$(id -u):$(id -g)" -e HOME=/tmp -v "$PWD":/w -w /w/gutenjpfont -e npm_config_registry=https://npm.flatt.tech/ node:12 sh -c 'npm ci && CI=true npm run build'

5.00 line: host Node 24.

    (cd gutenjpfont && npm ci --registry=https://npm.flatt.tech/ && npm run build)

## 2. Start, check, stop

    WP_IMAGE=wordpress:7.1.5-php8.3-apache COMPOSE_PROJECT_NAME=tinyjpfont-debug71 ./debug/setup.sh   # http://localhost:8890
    OUT=$PWD/debug/shots ./debug/run-check.sh classic    # apply font -> publish -> view logged out (JSON + screenshots)
    OUT=$PWD/debug/shots ./debug/run-check.sh block
    docker compose -f debug/docker-compose.yml down      # volumes kept; add -v to wipe

## Release-like ZIP (5.00 line)

    python3 tools/package.py
    d=$(mktemp -d) && chmod 755 "$d" && unzip -q .artifacts/japanese-font-wordpress.zip -d "$d"
    PLUGIN_DIR="$d/japanese-font-for-tinymce" ./debug/setup.sh

`setup.sh` saves WP_IMAGE / WP_PORT / PLUGIN_DIR / COMPOSE_PROJECT_NAME to `debug/.env` and reuses them,
so later `docker compose` calls do not silently remount another plugin directory. `rm debug/.env` resets.
Use a different COMPOSE_PROJECT_NAME (or `down -v`) when changing WordPress versions: the core lives in a volume.

`run-check.sh` does not exercise Classic Editor autosave; check the "Draft saved" indicator by hand.
