# Local debug stack
Build editor assets (Node 12 in Docker; host Node 24 cannot build node-sass), then:
    docker run --rm -v "$PWD":/w -w /w/gutenjpfont -e npm_config_registry=https://npm.flatt.tech/ node:12 sh -c 'npm ci && CI=true npm run build'
    ./debug/setup.sh                      # WP 6.9/PHP 8.2 + MariaDB + Classic Editor, admin/admin-local, http://127.0.0.1:8890
    OUT=/path/shots ./debug/run-check.sh block|classic
    docker compose -f debug/docker-compose.yml down      # stop (volumes kept; add -v to wipe)
Override WP_IMAGE / WP_PORT env vars to test other WP/PHP versions (use a fresh `down -v` between versions).
