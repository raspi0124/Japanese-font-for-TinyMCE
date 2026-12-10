# フォント配信（fonts.raspi0124.dev）のプライバシーポリシーと利用条件

プラグイン「Japanese Font for WordPress」（WordPress.org のスラッグは `japanese-font-for-tinymce`）は、日本語フォントを `https://fonts.raspi0124.dev/` から配信しています。この文書では、プラグインを使うサイトの管理者に向けて、この配信にどんな情報が届き、どう扱われるかと、配信の利用条件を説明します。対象はプラグインの 5.00 以降です。

## 配信するもの

- 日本語フォントのファイル（`/v1/fonts/` 以下）
- フォントを定義する CSS（`/v1/css/` 以下。CDN モードをオンにしたときだけ使います）

フォントは各作者のライセンスに従って配布しています。書体ごとの出典と利用条件は、プラグインに同梱した `licenses/` と `assets/fonts.json` にあります。

## 配信先に接続する場面

プラグインを使ったサイトでは、次の場面でブラウザーが `fonts.raspi0124.dev` に接続します。

- 閲覧者が、フォントライブラリでインストールしていない日本語フォントを使ったページを開いたとき。ブラウザーはそのページで使う書体のフォントファイルだけを取得します。CDN モードがオンでもオフでも接続します。
- CDN モードがオンのとき。日本語フォントを使うかどうかや、書体をインストールしたかどうかに関係なく、プラグインの CSS をここから取得します。オフのときは CSS をサイト自身から配信します。
- 編集者がエディターで日本語フォントを表示したとき。
- 管理者が設定画面の「配信を確認」で書体を読み込んだときと、WordPress のフォントライブラリで「日本語フォント」の書体をインストールしたとき。

フォントライブラリでサイトにインストールした書体のフォントファイルは、そのサイトから配信します。そのファイルを取得するために `fonts.raspi0124.dev` へ接続することはありません。

## 配信先に届く情報

接続のたびに、ブラウザーが通常の HTTP リクエストで送る情報が配信先に届きます。たとえば、閲覧者の IP アドレス、User-Agent、要求した URL です。Referer と Origin が送られるかどうかは、ブラウザーとサイトの設定によって決まります。

プラグインが投稿の内容、サイトの設定、利用者のアカウント情報を配信先へ送ることはありません。配信の応答は Cookie を設定しません。

## アクセスログ

運営者は独自のアクセスログを取っていません。あるのは、配信のために Cloudflare が標準で記録する情報だけです。Cloudflare での扱いは Cloudflare のプライバシーポリシー（https://www.cloudflare.com/privacypolicy/）に書かれています。

## 配信の仕組み

ファイルは Cloudflare R2 に置き、Cloudflare を経由して配信しています。応答には次のヘッダーを付けています。

- `Cache-Control: public, max-age=31536000, immutable`。ブラウザーのキャッシュに残っている間は、同じファイルを再び取得しません。
- `Access-Control-Allow-Origin: *`。どのサイトからでもフォントを読み込めます。

## 配信を利用できないとき

配信先に接続できないときは、配信先から取得する書体が表示されません。文字はブラウザーの代替フォントで表示されるので、内容は読めます。フォントライブラリでサイトにインストールした書体のフォントファイルは、サイトから配信します。

## 利用条件

- フォント配信は無償で提供しています。
- 配信の内容と、配信を続けることは保証しません。
- 予告なく配信を停止したり、内容を変更したりすることがあります。

## 問い合わせ

問い合わせはメール（tinyjpfont@raspi0124.dev）で受け付けています。不具合の報告は GitHub の Issues（https://github.com/raspi0124/Japanese-font-for-TinyMCE/issues）でも受け付けています。

---

## English summary

The plugin "Japanese Font for WordPress" (WordPress.org slug `japanese-font-for-tinymce`) loads Japanese font files, and CSS when CDN mode is on, from `https://fonts.raspi0124.dev/`. The files are stored in Cloudflare R2 and served through Cloudflare. Visitors' browsers connect to the service when a page uses a Japanese font that is not installed on the site through the WordPress Font Library. With CDN mode on, pages also load the plugin's CSS from the service, whether or not they use a Japanese font and whether or not fonts are installed. If the service is unreachable, fonts fetched from it are replaced by the browser's fallback fonts, and the text remains readable. Editors and administrators connect to it in the editor, in the delivery check on the settings page, and when they install a font from the "日本語フォント" collection. Each request carries the data a browser normally sends, such as the IP address, User-Agent, and the requested URL. The plugin does not send post content, site settings, or account data, and the service sets no cookies. The operator keeps no access logs of its own; the only records are those Cloudflare keeps by default to deliver the files (see Cloudflare's privacy policy: https://www.cloudflare.com/privacypolicy/). The service is free of charge. Its content and continued availability are not guaranteed, and it may be stopped or changed without notice. The fonts are distributed under their authors' licenses; see `licenses/` and `assets/fonts.json` in the plugin. Contact: tinyjpfont@raspi0124.dev. Bug reports are also accepted at https://github.com/raspi0124/Japanese-font-for-TinyMCE/issues.
