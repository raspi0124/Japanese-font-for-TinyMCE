# Japanese Font for WordPress
Adds Japanese fonts to Gutenberg (block editor) and the Classic Editor.
To install the stable release, download it from [WordPress.org](https://wordpress.org/plugins/japanese-font-for-tinymce/). Development builds are published as pre-releases on [GitHub Releases](https://github.com/raspi0124/Japanese-font-for-TinyMCE/releases).

Fonts are delivered from fonts.raspi0124.dev ([privacy policy and terms of use](docs/font-delivery-privacy.md)). Changes are in [CHANGELOG.md](CHANGELOG.md).

Build: run `npm ci && npm run build` in gutenjpfont, then `python3 tools/package.py` (Node.js 24). The release job checks the ZIP against `tools/release-manifests/<version>.sha256` with `tools/check-package.py`.

## 日本語
日本語フォントをWordPressのブロックエディタとClassic Editorに追加します。
プラグインディレクトリはこちら→[WordPress.org](https://wordpress.org/plugins/japanese-font-for-tinymce/)
