# フォント配信（fonts.raspi0124.dev）プライバシーポリシーおよび利用条件

本ポリシーは、WordPress プラグイン「Japanese Font for WordPress」（WordPress.org のスラッグは `japanese-font-for-tinymce`）のバージョン 5.00 以降が利用するフォント配信について、配信先に送信される情報の取扱いと、配信の利用条件を定めるものです。

## 第1条（定義）

本ポリシーにおいて、次の各号に掲げる用語の意味は、当該各号に定めるとおりとします。

1. 「本サービス」とは、`https://fonts.raspi0124.dev/` から日本語フォントのファイルおよびフォントを定義する CSS を配信するサービスをいいます。
2. 「運営者」とは、本サービスを運営する者をいいます。
3. 「本プラグイン」とは、WordPress プラグイン「Japanese Font for WordPress」をいいます。
4. 「利用サイト」とは、本プラグインを導入した WordPress のサイトをいいます。
5. 「閲覧者等」とは、利用サイトの閲覧者、編集者および管理者をいいます。

## 第2条（配信するもの）

1. 本サービスは次のものを配信します。
   1. 日本語フォントのファイル（`/v1/fonts/` 以下）
   2. フォントを定義する CSS（`/v1/css/` 以下。本プラグインの CDN モードがオンの場合に限り使用されます。）
2. フォントは各作者のライセンスに従って配布しています。書体ごとの出典および利用条件は、本プラグインに同梱した `licenses/` および `assets/fonts.json` に記載しています。

## 第3条（本サービスへの接続が生じる場合）

1. 閲覧者等のブラウザーは、次の各号に掲げる場合に本サービスに接続します。
   1. 閲覧者が、WordPress のフォントライブラリでインストールしていない日本語フォントを使用したページを開いた場合。この場合、ブラウザーは当該ページで使用する書体のファイルのみを取得します。
   2. 本プラグインの CDN モードがオンの場合。この場合、日本語フォントの使用の有無および書体のインストールの有無にかかわらず、本プラグインの CSS を取得します。CDN モードがオフの場合、CSS は利用サイトから配信されます。
   3. 編集者がエディターで日本語フォントを表示した場合、管理者が設定画面の「配信を確認」を使用した場合、およびフォントライブラリで「日本語フォント」の書体をインストールした場合。
2. フォントライブラリでインストールした書体のファイルは、利用サイトから配信されます。ただし、利用サイトが Content-Security-Policy によりインラインの CSS を拒否している場合は、インストールした書体のファイルも本サービスから取得されます。

## 第4条（本サービスに送信される情報）

1. 本サービスへの接続の際には、ブラウザーが通常の HTTP リクエストで送信する情報（閲覧者等の IP アドレス、User-Agent、要求された URL 等）が本サービスに送信されます。Referer および Origin が送信されるかどうかは、ブラウザーおよび利用サイトの設定によります。
2. 本プラグインは、投稿の内容、利用サイトの設定およびアカウント情報を本サービスに送信しません。

## 第5条（アクセスログ）

運営者は、本サービスについて独自のアクセスログを取得していません。本サービスに関する記録は、次条の Cloudflare が配信のために標準で記録する情報に限られます。

## 第6条（外部事業者の利用）

1. 本サービスのファイルは Cloudflare R2 に保管し、Cloudflare を経由して配信しています。
2. Cloudflare による情報の取扱いは、[Cloudflare のプライバシーポリシー](https://www.cloudflare.com/privacypolicy/)の定めるところによります。

## 第7条（Cookie）

本サービスの応答は Cookie を設定しません。

## 第8条（配信の仕様）

本サービスの応答には、次のヘッダーを付しています。

1. `Cache-Control: public, max-age=31536000, immutable`（ブラウザーのキャッシュに保存されている間は再取得されません。）
2. `Access-Control-Allow-Origin: *`（いずれのサイトからも読み込むことができます。）

## 第9条（本サービスを利用できない場合）

本サービスを利用できない場合、本サービスから取得する書体は表示されず、文字はブラウザーの代替フォントで表示されます。この場合も、利用サイトの内容は閲覧できます。

## 第10条（利用条件および免責）

1. 本サービスは無償で提供します。
2. 運営者は本サービスの内容および継続を保証しません。
3. 運営者は予告なく本サービスを停止し、または変更することがあります。

## 第11条（本ポリシーの変更）

運営者は本ポリシーを変更することがあります。変更した場合は、この文書を更新します。

## 第12条（お問い合わせ）

本ポリシーおよび本サービスに関するお問い合わせは、電子メール（tinyjpfont@raspi0124.dev）で受け付けます。不具合の報告は [GitHub の Issues](https://github.com/raspi0124/Japanese-font-for-TinyMCE/issues) でも受け付けます。

制定日：2026年12月10日

---

## English summary

This summary follows the structure of the Japanese text above.

1. **Definitions.** "the Service" is the delivery of Japanese font files and the CSS that defines them from `https://fonts.raspi0124.dev/`. "the Operator" is the person who operates the Service. "the Plugin" is the WordPress plugin "Japanese Font for WordPress" (slug `japanese-font-for-tinymce`), version 5.00 and later.
2. **What is delivered.** Font files (`/v1/fonts/`) and CSS (`/v1/css/`, used only when the Plugin's CDN mode is on). Fonts are distributed under each author's license; see `licenses/` and `assets/fonts.json` in the Plugin.
3. **When browsers connect.** (1) When a page uses a Japanese font not installed through the WordPress Font Library; only the files for the fonts on that page are fetched. (2) When CDN mode is on, for the Plugin's CSS, whether or not a Japanese font is used or installed; with CDN mode off, the CSS is served by the site. (3) When editors display Japanese fonts in the editor, when administrators use the settings page's delivery check, and when fonts are installed through the Font Library. Fonts installed through the Font Library are served by the site; if the site's Content-Security-Policy blocks inline styles, they are also fetched from the Service.
4. **Information sent.** What a browser normally sends with an HTTP request, such as the IP address, User-Agent, and requested URL. Whether Referer and Origin are sent depends on the browser and the site. The Plugin sends no post content, site settings, or account data.
5. **Access logs.** The Operator keeps no access logs of its own; the only records are those Cloudflare keeps by default for delivery.
6. **Third-party providers.** Files are stored on Cloudflare R2 and delivered through Cloudflare, under the [Cloudflare privacy policy](https://www.cloudflare.com/privacypolicy/).
7. **Cookies.** Responses from the Service set no cookies.
8. **Delivery headers.** `Cache-Control: public, max-age=31536000, immutable` and `Access-Control-Allow-Origin: *`.
9. **If the Service is unavailable.** Fonts fetched from it fall back to the browser's fonts, and the site's content remains readable.
10. **Terms and disclaimer.** The Service is free. The Operator does not guarantee its content or availability, and may stop or change it without notice.
11. **Changes to this policy.** The Operator may change this policy and will update this document when it does.
12. **Contact.** tinyjpfont@raspi0124.dev, or bug reports at [GitHub Issues](https://github.com/raspi0124/Japanese-font-for-TinyMCE/issues).

Established: December 10, 2026
