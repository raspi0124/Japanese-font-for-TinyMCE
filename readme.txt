=== Japanese font for WordPress (Previously: Japanese Font for TinyMCE) ===
Contributors: raspi0124
Tags: fonts, Japanese, TinyMCE, Gutenberg
Requires at least: 5.1
Requires PHP: 5.6
Tested up to: 7.1
Version: 5.00-dev.7
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Japanese fonts for the block editor, Classic Editor, and your public website.

== Description ==

Adds seven Japanese font families, including three Noto weights. Existing posts, font names, settings, custom blocks, and formatting buttons remain supported.

* TinyMCE font and size menus, with support for Advanced Editor Tools.
* Existing Gutenberg blocks and inline formatting, plus optional conversion to a standard paragraph.
* Standard font-family choices on compatible WordPress versions when block editor support is enabled.
* A Japanese font collection in the Font Library on WordPress 6.5 and later. Install only the fonts you choose.
* Optional site-wide font, with individual font choices taking priority.
* Normal/Lite choices, local/CDN CSS, head/footer loading, and an on-demand delivery check.

Fonts: Hui, Noto Sans Japanese (DemiLight, Thin, Black), Esenapaj, Honoka Maru Gothic, Kokoro Mincho, Aoyagi Kouzan T, and Tanuki Magic. Font-specific terms and source information are included in licenses/ and assets/fonts.json.

== Installation ==

1. Upload the plugin ZIP through Plugins > Add New and activate it.
2. Open the existing Japanese Font for WordPress settings menu.
3. Block editor support is enabled when no preference has been saved. A previously saved disabled preference remains disabled; you can change it on the settings page.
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

= What happens if delivery is unavailable? =
Text uses fallback fonts and remains readable. Use the settings page's explicit delivery check to load and inspect one selected font.

= What is retained when the plugin is deleted? =
Settings, posts, and fonts installed through WordPress remain. Reactivation can reuse the settings.

== External service and privacy ==

Font files and optionally CSS are requested from https://fonts.raspi0124.dev/, operated for this plugin using Cloudflare R2. As with any remote asset request, the delivery service receives ordinary request data such as the visitor's IP address. This plugin does not send post content or settings to the service. Fonts explicitly installed through Font Library are delivered by your own site.

== Changelog ==

= 4.30から5.00（開発版）への主な変更 =

* フォント配信先を fonts.raspi0124.dev に変更。Lite・CDN・ヘッダー／フッターの設定に応じてフォントを読み込む処理を修正しました。
* 対応するWordPressで、段落・見出し・ボタンなどの標準フォント選択に日本語フォントを追加しました。フォントライブラリから必要な書体をサイトにインストールすることもできます（任意）。
* ブロックエディターの書式ボタンと独自ブロックの保存処理を修正しました。太字・リンク・改行を保ったまま編集でき、独自ブロックを標準の段落に変換する操作も追加しました。
* Classic Editorのフォント選択とテキスト編集用ボタンを修正しました。他のプラグインが追加したフォント候補や、Advanced Editor Toolsのツールバー配置を引き継ぎます。
* ブロックテーマでのフォント読み込みと、全体フォントの適用を修正しました。個別に指定した書体を優先します。
* 管理画面に意図しないフォントが適用される問題を修正し、設定画面にフォントの読み込みを確認する機能を追加しました。
* ブロックエディター対応の初期設定を有効にしました。この設定をまだ保存していないサイトが対象で、保存済みの有効・無効設定は変更しません。

従来の設定画面・独自ブロック・書式ボタンは引き続き利用できます。既存記事を一括で書き換える必要はありません。新しいフォント機能がないWordPressでは従来の操作を利用できます。プラグインを削除しても、設定・投稿・インストール済みフォントは残ります。

= 未公開 =

* 更新のお知らせを管理画面全体に表示するよう変更しました。管理者ごとに閉じることができ、閉じた後は再表示しません。
* お知らせと変更履歴の説明を整理しました。

= 5.00-dev.7 =

* 設定画面のお知らせを更新しました。

= 5.00-dev.6 =

* 設定画面のお知らせと変更履歴の説明を更新しました。

= 5.00-dev.5 =

* ブロックエディター対応の初期設定を有効にしました。新規インストール時と、設定をまだ保存していないサイトが対象です。保存済みの設定は変更しません。

= 5.00-dev.4 =

* フォントライブラリで書体をインストールした後、Classic Editorが起動しない不具合を修正しました。
* 全体フォントがクラシックテーマの記事タイトルや見出しに反映されない問題を修正しました。
* 大きなフォントをインストールする際に必要なアップロード上限を、設定画面に表示しました。

= 5.00-dev.3 =

* 対応するWordPressの標準フォント選択に日本語フォントを追加しました。
* フォントライブラリに「日本語フォント」を追加しました。選んだ書体をサイトにインストールすると、そのファイルから読み込みます。インストールは任意です。
* サイトのスタイル設定を保存すると、日本語フォントの選択肢が消える問題を修正しました。

= 5.00-dev.2 =

* フォント配信先を fonts.raspi0124.dev に変更しました。従来の7書体とNoto Sans Japaneseの3種類の太さを利用できます。
* ブロックエディターの書式ボタンと独自ブロックの保存処理を修正しました。
* Classic Editorのフォント選択とテキスト編集用ボタンを修正しました。
* Lite・CDN・ヘッダー／フッター設定の読み込み処理を修正しました。
* ブロックエディター対応を無効にしても、既存記事のフォントを表示するようにしました。

== Development ==

Report issues at https://github.com/raspi0124/Japanese-font-for-TinyMCE/issues.
Development releases are prereleases; they do not replace a WordPress.org stable release.
