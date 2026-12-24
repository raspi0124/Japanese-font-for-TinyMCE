# Compatibility verification

All containers are test-only and bind HTTP ports to 127.0.0.1. Each WordPress installation has a separate MariaDB volume. `setup.py` pins WordPress core, PHP images, Classic Editor, and Advanced Editor Tools; generated files and credentials stay in ignored `.verification/`.

```sh
docker build -t tinyjpfont-php56 -f verification/php56.Dockerfile .
python3 verification/setup.py
docker compose -f .verification/compose.json up -d
# Execute /tmp/bootstrap.php with PHP in each wp51/wp62/wp65/wp69/wp71/wp72 service.
npm ci --prefix gutenjpfont
npm run build --prefix gutenjpfont
python3 tools/package.py
python3 verification/install-package.py .artifacts/japanese-font-wordpress.zip
npm ci --prefix verification
node verification/browser.mjs
node verification/author-security.mjs
node verification/font-library.mjs
node verification/settings-classic.mjs
python3 verification/delivery.py
```

After updating these scripts in an existing checkout, run `python3 verification/setup.py` again: downloads that are already present are skipped and `.verification/compose.json` is rewritten with the project name (`tinyjpfont-matrix`). To isolate a second checkout, set `COMPOSE_PROJECT_NAME` for every command. Ports 8891-8895 and 8897 are shared, so two matrices cannot run at the same time.

Run the settings/Classic matrix separately from editor tests because it changes site options. On WordPress 6.5 and later it needs the honokamaru font in the site's Font Library, so run `font-library.mjs` first. Browser tests create their own legacy-format posts. They enable JavaScript and perform real toolbar interactions before saving/reloading; Chromium's platform-font API identifies the fonts actually used for glyphs.

`font-rendering.mjs` checks Chromium, Firefox and WebKit. The verified browser image is `mcr.microsoft.com/playwright:v1.61.1-noble@sha256:5b8f294aff9041b7191c34a4bab3ac270157a28774d4b0660e9743297b697e48`. Run it with the test workspace and Node modules mounted and host networking so it can access the loopback sites. The host must provide the browser libraries when running outside that image.

Keep screenshots and JSON results under `.verification/results`. Open screenshots to inspect them before recording a pass. Copy only reviewed, credential-free evidence to `docs/verification-5.00/`. Public prereleases must contain the exact tested ZIP; the development CI produces a candidate artifact but never replaces a tested release asset.

The Font Library UI uploads complete font files. `uploads.ini` fixes the test server limits at 32M (upload) / 40M (POST); defaults of 2M / 8M were separately confirmed to reject the large files. These limits are for isolated test containers only.

Additional browser suites:

- `modern-browser.mjs`: actual standard-font controls on paragraph, heading and button blocks; set `BROWSER=firefox` or `BROWSER=webkit` and `SITE=wp71` for the additional engines.
- `font-library.mjs`: explicit collection installation and local-only font requests on a fresh public-page context.
- `bundled-css.mjs`: a site that saved the removed CDN setting as on still gets the plugin's CSS from the site on the public page, Classic editor (including `content_css`), block editor and site editor, and that the font files from fonts.raspi0124.dev answer 200 and load. Runs against one WordPress through WP-CLI (`BASE`, `WP`; see the file header), for example the `debug/` stack.
- `transform.mjs`: user-selected legacy-block conversion with rich markup retained.
- `theme-defaults.mjs`: classic/block theme switching, Lite with existing fonts, global/individual priority, and missing-option defaults. Run separately because it temporarily changes options and themes, restoring them in `finally`.

The WebKit font CORS probe records acceptance of a deliberately mismatched allow-origin header. It does not claim CORS rejection on that engine; see upstream WebKit issue 86817. Real delivery headers are independently validated by `delivery.py`.

## Continuous integration

`.github/workflows/verification.yml` runs on pull requests and on pushes to `dev`. It builds the ZIP once, checks that `addfont*.css` matches `assets/fonts.json`, and runs `verification/ci.sh` with that ZIP on two sites. To run the same checks locally (the containers and the database are removed at the end):

```sh
SITE=wp72 verification/ci.sh .artifacts/japanese-font-wordpress.zip                             # or SITE=wp51
SITE=wp72 SUITES="browser transform" verification/ci.sh .artifacts/japanese-font-wordpress.zip  # some checks; keep browser first
```

| Site | Why |
| --- | --- |
| `wp51` (5.1.29, PHP 5.6) | The `Requires at least` / `Requires PHP` versions in `readme.txt`. |
| `wp72` (7.2, PHP 8.3) | The `Tested up to` version. |

Versions between them stay manual. Versions and images are pinned, so a new WordPress release does not turn an unrelated pull request red. When `Tested up to` changes, add a row to `setup.py` and update `ci.sh` and the workflow.

| Runs in CI | Manual |
| --- | --- |
| `browser`, `author-security`, `block-defaults`, `settings-classic`, `transform`, `theme-defaults`, `global-editor` | `delivery.py`, `font-rendering`, `noto-comparison`: test the real font files, the real host or other browser engines |
| `modern-browser`, `performance`, `font-library`, `global-notice` (`wp72` only) | `settings-news`: its text changes with each release |
| PHP messages from the plugin in `debug.log` | `bundled-css`: needs the `debug/` stack; `settings-classic` covers the stylesheet URL |
| | `upgrade-snapshot.php`: compares a site before and after an update by hand |

Run one site at a time on one machine: when Docker starts or stops other containers, Chromium drops requests that are starting (`ERR_NETWORK_CHANGED`). Failed requests to the test site are printed in the check's log.

Nothing in the checks depends on an outside host. `ci-playwright.mjs` answers requests to `fonts.raspi0124.dev` with a small test font (`fixtures/`), returns 404 for file names that are not in `assets/fonts.json`, and blocks every other host; WordPress itself runs with `WP_HTTP_BLOCK_EXTERNAL`. The Fonts screen hides every collection tab when the Google Fonts list cannot be fetched, so the must-use plugin `fixtures/offline.php` answers that one request. CI therefore does not show that the real host works or how the real fonts look: run `delivery.py` and `font-rendering.mjs` before a release and after changing font files. `fixtures/make-font.py` rebuilds the test font; run it when a test page uses a new Japanese character. Downloads during preparation (WordPress, plugins, images) are retried; checks are not.
