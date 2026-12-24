#!/usr/bin/env bash
# Check one plugin ZIP on one WordPress version, then remove the containers and the database.
# usage: SITE=wp51|wp72 verification/ci.sh .artifacts/japanese-font-wordpress.zip
# SUITES="browser transform" limits the run. browser must stay first: it creates the login used by the others.
# Needs Docker, Node.js, Python 3, `npm ci` in verification/ and Playwright's Chromium.
# Exit code: 0 all passed, 1 a check failed, 2 the test site could not be prepared.
set -uo pipefail
cd "$(dirname "$0")/.."
SITE=${SITE:?wp51 or wp72}; ZIP=${1:?path to the plugin ZIP}
case "$SITE" in
  wp51) default="browser author-security block-defaults settings-classic transform theme-defaults global-editor" ;;
  # performance reads the post made by modern-browser; settings-classic needs the font installed by font-library.
  wp72) default="browser author-security block-defaults modern-browser performance font-library settings-classic transform theme-defaults global-editor global-notice" ;;
  *) echo "SITE must be wp51 or wp72" >&2; exit 2 ;;
esac
export SITE SITES=$SITE OFFLINE=1 COMPOSE_PROJECT_NAME=${COMPOSE_PROJECT_NAME:-tinyjpfont-ci-$SITE}
export PLAYWRIGHT_MODULE="$PWD/verification/ci-playwright.mjs"
results=.verification/results; log=.verification/$SITE/wordpress/wp-content/debug.log
dc() { docker compose -f .verification/compose.json "$@"; }
die() { echo "::error::$SITE: $1"; exit 2; }
# Only for steps that download something. Checks are never repeated. The command must not read stdin: a second try would find it empty.
retry() { local i; for i in 1 2 3; do "$@" && return; echo "attempt $i failed: $*" >&2; sleep $((i * 10)); done; return 1; }
finish() {
  [ -f .verification/compose.json ] || return
  dc logs --no-color > "$results/$SITE-containers.log" 2>&1
  [ ! -f "$log" ] || cp "$log" "$results/$SITE-debug.log"
  dc down -v --timeout 5 > /dev/null 2>&1
}

rm -rf "$results"; mkdir -p "$results"
node -e 'import(process.env.PLAYWRIGHT_MODULE).then(p=>p.chromium.launch({args:["--no-sandbox"]})).then(b=>b.close())' || die "Chromium could not start"
python3 verification/setup.py || die "could not download WordPress or the plugins"
trap finish EXIT
: > "$log"
if [ "$SITE" = wp51 ] && ! docker image inspect tinyjpfont-php56 > /dev/null 2>&1; then
  retry docker build -q -t tinyjpfont-php56 -f verification/php56.Dockerfile verification/fixtures || die "could not build the PHP 5.6 image"
fi
retry dc up -d --wait "db-$SITE" || die "the database did not start"
retry python3 verification/install-package.py "$ZIP" || die "could not install the ZIP"
dc exec -T "$SITE" php /tmp/bootstrap.php || die "could not install WordPress"
echo

failed=()
for suite in ${SUITES:-$default}; do
  start=$SECONDS
  if timeout 300 node "verification/$suite.mjs" > "$results/$suite.log" 2>&1; then state=PASS; else state=FAIL; failed+=("$suite"); fi
  echo "$state $suite ($((SECONDS - start))s)"
  if [ "$state" = FAIL ]; then echo "::error::$SITE: $suite failed"; tail -n 40 "$results/$suite.log"; fi
done
# Warnings and errors raised in the plugin's own files.
messages='PHP .*/plugins/japanese-font-for-tinymce/'
grep -qaE "$messages" "$log"; found=$?
if [ $found -eq 0 ]; then
  # sed reads to the end, so no command in the pipe is cut off.
  grep -aE "$messages" "$log" | sort | uniq -c | sed -n '1,20p'
  echo "::error::$SITE: PHP messages from the plugin in debug.log"; failed+=(debug.log)
elif [ $found -ne 1 ]; then
  echo "::error::$SITE: debug.log could not be read"; failed+=(debug.log)
fi
[ ${#failed[@]} -eq 0 ] || { echo "$SITE FAILED: ${failed[*]}"; exit 1; }
echo "$SITE: all checks passed in ${SECONDS}s"
