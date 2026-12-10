=== Japanese font for WordPress(Previously: Japanese Font for TinyMCE) ===
Contributors: raspi0124
Tags: fonts, Japanese, TinyMCE, Gutenberg
Requires at least: 5.1
Requires PHP: 5.6
Tested up to: 7.2
Stable tag: 5.00
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Add Japanese fonts to Gutenberg and the Classic Editor, including TinyMCE Advanced (Advanced Editor Tools).

== Description ==

Adds seven Japanese font families, including three Noto weights. Existing posts, font names, settings, custom blocks, and formatting buttons remain supported.

* TinyMCE font and size menus, with support for Advanced Editor Tools.
* Existing Gutenberg blocks and inline formatting, plus optional conversion to a standard paragraph.
* Standard font-family choices on compatible WordPress versions when block editor support is enabled.
* A Japanese font collection in the Font Library on WordPress 6.5 and later. Install only the fonts you choose.
* Optional site-wide font for text, headings, links, buttons, and form fields, replacing the theme's text fonts. Fonts set with a class by Additional CSS or a plugin, icon fonts, and individually chosen fonts take priority.
* Normal/Lite choices, local/CDN CSS, head/footer loading, and an on-demand delivery check.

Fonts: Hui, Noto Sans Japanese (DemiLight, Thin, Black), Esenapaj, Honoka Maru Gothic, Kokoro Mincho, Aoyagi Kouzan T, and Tanuki Magic. Font-specific terms and source information are included in licenses/ and assets/fonts.json.

This plugin would not exist without the font creators who share their work. Please see the source and license information in licenses/ and assets/fonts.json for credits and each font's terms of use.

Development takes place on GitHub. Please report bugs or request additional fonts in [GitHub Issues](https://github.com/raspi0124/Japanese-font-for-TinyMCE/issues).

The editor script gutenjpfont/dist/blocks.js is compiled. Its source code for this version is in gutenjpfont/src in the [v5.00 source](https://github.com/raspi0124/Japanese-font-for-TinyMCE/tree/v5.00). To build the plugin ZIP, run `npm ci` and `npm run build` in gutenjpfont, then `python3 tools/package.py` in the repository root.

== Installation ==

1. Upload the plugin ZIP through Plugins > Add New and activate it.
2. Open the existing Japanese Font for WordPress settings menu.
3. Block editor support is enabled by default, also after updating on sites that never saved the settings. If it was saved as disabled on the settings page of an earlier version, updating to 5.00 turns it on once. If you disable it on the settings page afterwards, it stays disabled.
4. In Advanced Editor Tools, add Font Family and Font Sizes to your toolbar if they are not already present.

On supported blocks, reveal Font/Font family through the Typography options menu if it is hidden. The Font Library collection is available through WordPress font management; its location depends on the WordPress version and theme. Installing fonts is optional.

== Frequently Asked Questions ==

= Will this rewrite existing posts or move existing controls? =
No. Existing blocks and settings remain available. Conversion to a standard paragraph is an explicit editor action.

= What does Lite mode change? =
The basic font choices are Hui and Noto Sans Japanese. Font definitions for existing content remain available. Browsers download font files when they are used.

= What does the CDN setting change? =
It selects the CSS source. Enabled uses fonts.raspi0124.dev; disabled uses the plugin's local CSS. Uninstalled font files are delivered from fonts.raspi0124.dev in both modes. Explicitly installed Font Library files are served locally.

= Why does Font Library installation fail for a large font? =
The complete Japanese fonts can be nearly 12 MB per file. Set both PHP upload_max_filesize and post_max_size to at least 16 MB, and allow WordPress to write to its fonts directory. The settings page explains when the upload limit is too low. R2 delivery does not require uploading a font to your WordPress server.

= How do I turn block editor support off again? =
Open the Japanese Font for WordPress settings, clear "ブロックエディタへの対応を有効化する", and save. Later updates keep this choice. With WP-CLI, run `wp option update tinyjpfont_gutenberg 0`.

= Which elements does the site-wide font change? =
It sets the font of the page body. Paragraphs, headings, list items, links, buttons, form fields, quotes, captions, and table cells inherit it. Fonts set on them with a class, ID, or inline style keep priority, including Additional CSS, other plugins, and icon fonts such as Font Awesome.

Block themes: it replaces the theme's text fonts. Fonts saved in Styles (Global Styles) or set in Additional CSS, including on body, take priority.

Classic themes only: it also replaces fonts the theme sets by element name and sets .entry-content. A .entry-content font loaded before the plugin's CSS and, in the editor, a heading font set with a single class are replaced. To keep them, use a more specific rule such as `body .entry-content`.

= What happens if delivery is unavailable? =
Text uses fallback fonts and remains readable. Use the settings page's explicit delivery check to load and inspect one selected font.

= How large is the font download? =
Font files range from about 1 MB to 12 MB: Noto Sans Japanese is about 10 to 12 MB depending on the weight, and Huifont is about 1 MB. Visitors download it on pages that use it, which is every page when it is the site-wide font. In the Classic Editor, the person editing downloads it while Noto Sans Japanese is the default editor font (the initial setting). After the first download, the browser reuses the file while it remains in the browser cache.

= Can I go back to 4.30? =
Settings and posts remain, but fonts chosen with the standard font selector are not displayed in 4.30. Japanese font blocks saved again with 5.00 may be shown as invalid in the 4.30 editor. Block editor support stays enabled if 5.00 turned it on.

= What is retained when the plugin is deleted? =
Settings, posts, and fonts installed through WordPress remain. Reactivation can reuse the settings.

== External service and privacy ==

Font files and optionally CSS are requested from fonts.raspi0124.dev, operated for this plugin using Cloudflare R2. As with any remote asset request, the delivery service receives ordinary request data such as the visitor's IP address. This plugin does not send post content or settings to the service. Fonts explicitly installed through Font Library are delivered by your own site.

[Privacy policy and terms of use for the font delivery](https://github.com/raspi0124/Japanese-font-for-TinyMCE/blob/dev/docs/font-delivery-privacy.md)

If your site sets a Content-Security-Policy, allow https://fonts.raspi0124.dev in font-src (also in style-src when CDN mode is on, and in connect-src in the admin to install fonts through Font Library). The site-wide font and the legacy block styles are stylesheet files served by your site, so they need no inline styles. WordPress declares fonts installed through Font Library with inline styles, so a policy that blocks inline styles also blocks those declarations.

== Changelog ==

= 5.00 =

4.30からの主な変更です。

* フォント配信先を fonts.raspi0124.dev に変更。Lite・CDN・ヘッダー／フッターの設定に応じてフォントを読み込む処理を修正しました。
* 対応するWordPressで、段落・見出し・ボタンなどの標準フォント選択に日本語フォントを追加しました。フォントライブラリから必要な書体をサイトにインストールすることもできます（任意）。
* ブロックエディターの書式ボタンと独自ブロックの保存処理を修正しました。太字・リンク・改行を保ったまま編集でき、独自ブロックを標準の段落に変換する操作も追加しました。
* Classic Editorのフォント選択とテキスト編集用ボタンを修正しました。他のプラグインが追加したフォント候補や、Advanced Editor Toolsのツールバー配置を引き継ぎます。
* ブロックテーマでのフォント読み込みと、全体フォントの適用を修正しました。全体フォントは段落・見出し・リンク・ボタン・入力欄にも適用され、テーマの本文の書体を置き換えます。優先される書体と、クラシックテーマで置き換わる指定はFAQにあります。
* 管理画面に意図しないフォントが適用される問題を修正し、設定画面にフォントの読み込みを確認する機能を追加しました。
* ブロックエディター対応の初期設定を有効にしました。設定を保存したことがないサイトでは、更新後も有効です。以前の版の設定画面で無効にして保存していたサイトでは、更新時に一度だけ有効にします。

更新後はページキャッシュを削除してください。

従来の設定画面・独自ブロック・書式ボタンは引き続き利用できます。新しいフォント機能がないWordPressでは従来の操作を利用できます。

4.30以前の変更履歴と、開発版（5.00-dev.2〜5.00-dev.9）ごとの変更は、GitHubの[CHANGELOG.md](https://github.com/raspi0124/Japanese-font-for-TinyMCE/blob/dev/CHANGELOG.md)にあります。

== Upgrade Notice ==

= 5.00 =
フォントの配信先を変更しました。ブロックエディター対応は初期設定で有効です。以前の版で無効にして保存していた場合も、一度だけ有効になります（設定画面で無効にできます）。全体フォントは段落・見出し・ボタンなどにも適用されます。更新後はページキャッシュを削除してください。
