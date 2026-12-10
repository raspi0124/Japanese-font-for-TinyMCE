# フォント配信（fonts.raspi0124.dev）のプライバシーポリシーと利用条件

この文書はプラグイン「Japanese Font for WordPress」（WordPress.org のスラッグは `japanese-font-for-tinymce`）が使うフォント配信 `https://fonts.raspi0124.dev/` について説明します。プラグインの 5.00 以降が対象です。

## 配信するもの

- 日本語フォントのファイル（`/v1/fonts/` 以下）
- フォントを定義する CSS（`/v1/css/` 以下。CDN モードをオンにしたときだけ使います）

フォントは各作者のライセンスに従って配布しています。書体ごとの出典と利用条件は、プラグインに同梱した `licenses/` と `assets/fonts.json` にあります。

## 接続が発生する場面

プラグインを使ったサイトでは、次の場面でブラウザーが `fonts.raspi0124.dev` に接続します。

- サイトの閲覧者が日本語フォントを使ったページを開いたとき。ブラウザーは、そのページで使う書体のフォントファイルだけを取得します。CDN モードのオン／オフに関係なく接続します。
- CDN モードがオンのとき。プラグインの CSS もここから取得します。オフの場合、CSS はサイト自身から配信します。
- 編集者がエディターで日本語フォントを表示したとき。
- 管理者が設定画面の「配信を確認」で選んだ書体を読み込んだとき。または、WordPress のフォントライブラリで「日本語フォント」の書体をインストールしたとき。

WordPress のフォントライブラリでサイトにインストールした書体は、そのサイトから配信します。その書体のフォントファイルについては、`fonts.raspi0124.dev` への接続は発生しません。

## 送られる情報

接続のたびに、ブラウザーが通常の HTTP リクエストとして送る情報が配信側に届きます。たとえば、閲覧者の IP アドレス、User-Agent、要求した URL です。Referer と Origin を送るかどうかは、ブラウザーとサイトの設定によります。

プラグインは投稿の内容、サイトの設定、利用者のアカウント情報を配信側へ送りません。配信の応答は Cookie を設定しません。

## 配信の仕組み

ファイルは Cloudflare R2 に置き、Cloudflare を経由して配信しています。応答には次のヘッダーを付けています。

- `Cache-Control: public, max-age=31536000, immutable`。ブラウザーのキャッシュに残っている間は、同じファイルを再び取得しません。
- `Access-Control-Allow-Origin: *`。どのサイトからでもフォントを読み込めます。

## 配信を利用できない場合

配信に接続できない場合、日本語フォントは表示されません。文字はブラウザーの代替フォントで表示され、内容は読めます。

## 問い合わせ

不具合の報告や質問は、GitHub の Issues（https://github.com/raspi0124/Japanese-font-for-TinyMCE/issues）で受け付けています。

---

## English summary

The plugin "Japanese Font for WordPress" (WordPress.org slug `japanese-font-for-tinymce`) loads Japanese font files, and CSS when CDN mode is on, from `https://fonts.raspi0124.dev/`. The files are stored in Cloudflare R2 and served through Cloudflare. Visitors' browsers connect to the service when a page uses a Japanese font that is not installed on the site through the WordPress Font Library. Editors and administrators connect to it in the editor, in the delivery check on the settings page, and when they install a font from the "日本語フォント" collection. Each request carries the data a browser normally sends, such as the IP address, User-Agent, and the requested URL. The plugin does not send post content, site settings, or account data, and the service sets no cookies. The fonts are distributed under their authors' licenses; see `licenses/` and `assets/fonts.json` in the plugin. Questions and reports: https://github.com/raspi0124/Japanese-font-for-TinyMCE/issues.
