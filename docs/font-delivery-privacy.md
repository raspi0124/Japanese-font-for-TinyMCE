# フォント配信（fonts.raspi0124.dev）のプライバシーポリシーと利用条件

プラグイン「Japanese Font for WordPress」（WordPress.org のスラッグは `japanese-font-for-tinymce`）の 5.00 以降は、日本語フォントを `https://fonts.raspi0124.dev/` から配信しています。この文書は、プラグインを使うサイトの管理者に向けて、配信に届く情報とその扱い、配信の利用条件を説明します。

## 配信するもの

- 日本語フォントのファイル（`/v1/fonts/` 以下）
- フォントを定義する CSS（`/v1/css/` 以下。CDN モードがオンのときだけ使います）

フォントは各作者のライセンスに従って配布しています。書体ごとの出典と利用条件は、プラグインに同梱した `licenses/` と `assets/fonts.json` にあります。

## 配信先に接続する場面

- 閲覧者が、フォントライブラリでインストールしていない日本語フォントを使ったページを開いたとき。ブラウザーはそのページで使う書体のファイルだけを取得します。
- CDN モードがオンのとき。日本語フォントを使うかどうかや、書体をインストールしたかどうかに関係なく、プラグインの CSS を取得します。オフのときは CSS をサイト自身が配信します。
- 編集者がエディターで日本語フォントを表示したとき、管理者が設定画面の「配信を確認」を使ったときと、フォントライブラリで「日本語フォント」の書体をインストールしたとき。

フォントライブラリでインストールした書体のファイルは、サイト自身が配信します。ただし、Content-Security-Policy でインラインの CSS を拒否している場合は、インストールした書体のファイルも配信先から取得します。

## 配信先に届く情報

ブラウザーが通常の HTTP リクエストで送る情報（閲覧者の IP アドレス、User-Agent、要求した URL など）が届きます。Referer と Origin が送られるかどうかは、ブラウザーとサイトの設定で決まります。プラグインが投稿の内容、サイトの設定、アカウント情報を送ることはありません。配信の応答は Cookie を設定しません。

## アクセスログと配信の仕組み

運営者は独自のアクセスログを取っていません。ファイルは Cloudflare R2 に置き、Cloudflare を経由して配信しており、Cloudflare が配信のために標準で記録する情報だけがあります。扱いは [Cloudflare のプライバシーポリシー](https://www.cloudflare.com/privacypolicy/)のとおりです。

応答には `Cache-Control: public, max-age=31536000, immutable`（ブラウザーのキャッシュにある間は再取得しない）と `Access-Control-Allow-Origin: *`（どのサイトからでも読み込める）を付けています。

## 配信を利用できないとき

配信先から取得する書体は表示されず、文字はブラウザーの代替フォントで表示されます。内容は読めます。

## 利用条件

フォント配信は無償で提供しています。配信の内容と継続は保証せず、予告なく停止や変更をすることがあります。

## 問い合わせ

メール（tinyjpfont@raspi0124.dev）で受け付けています。不具合の報告は [GitHub の Issues](https://github.com/raspi0124/Japanese-font-for-TinyMCE/issues) でも受け付けています。

---

## English summary

The plugin "Japanese Font for WordPress" (slug `japanese-font-for-tinymce`) loads Japanese font files from `https://fonts.raspi0124.dev/` (Cloudflare R2, served through Cloudflare) when a page uses a font not installed through the WordPress Font Library, or any Japanese font it uses if a Content-Security-Policy blocks inline styles. With CDN mode on, pages also load the plugin's CSS from the service, whether or not they use a Japanese font and whether or not fonts are installed. Editors and administrators also connect in the editor, in the settings page's delivery check, and when installing fonts. Requests carry what a browser normally sends, such as the IP address, User-Agent, and URL. The plugin sends no post content, settings, or account data, and the service sets no cookies. The operator keeps no access logs of its own; only Cloudflare's default records exist ([Cloudflare privacy policy](https://www.cloudflare.com/privacypolicy/)). If the service is unreachable, fonts fetched from it fall back to the browser's fonts and the text remains readable. The service is free, without any guarantee of content or availability, and may be stopped or changed without notice. Font licenses: `licenses/` and `assets/fonts.json`. Contact: tinyjpfont@raspi0124.dev, or [GitHub Issues](https://github.com/raspi0124/Japanese-font-for-TinyMCE/issues).
