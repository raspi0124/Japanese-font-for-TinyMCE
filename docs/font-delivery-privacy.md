# フォント配信（fonts.raspi0124.dev）プライバシーポリシーおよび利用条件

本ポリシーは、WordPress プラグイン「Japanese Font for WordPress」（スラッグ `japanese-font-for-tinymce`。以下「本プラグイン」という。）のバージョン 5.00 以降が利用するフォント配信（`https://fonts.raspi0124.dev/`。以下「本サービス」という。）について定める。

## 第1条（対象）

本サービスのファイルは Cloudflare R2 に保管し、Cloudflare を経由して配信している。Cloudflare による情報の取扱いは、[Cloudflare のプライバシーポリシー](https://www.cloudflare.com/privacypolicy/)の定めるところによる。

## 第2条（接続が生じる場合と送信される情報）

1. 閲覧者のブラウザーは、WordPress のフォントライブラリでインストールしていない日本語フォントを使用したページを開いた場合に、本サービスから書体のファイルを取得する。本プラグインの CDN モードがオンの場合は、日本語フォントの使用の有無にかかわらず、本プラグインの CSS も取得する。編集者がエディターで日本語フォントを表示した場合、管理者が設定画面の「配信を確認」を使用した場合、およびフォントライブラリで書体をインストールした場合も、本サービスに接続する。
2. 本プラグインを導入したサイトが Content-Security-Policy によりインラインの CSS を拒否している場合は、インストールした書体のファイルも本サービスから取得される。
3. 接続の際には、ブラウザーが通常の HTTP リクエストで送信する情報（IP アドレス、User-Agent、要求された URL 等）が本サービスに送信される。本プラグインは、投稿の内容、サイトの設定およびアカウント情報を送信しない。
4. 本サービスの応答は Cookie を設定しない。本サービスの運営者（以下「運営者」という。）は、独自のアクセスログを取得していない。

## 第3条（利用条件）

本サービスは無償で提供する。運営者は本サービスの内容および継続を保証せず、予告なく本サービスを停止し、または変更することがある。

## 第4条（お問い合わせ）

電子メール（tinyjpfont@raspi0124.dev）または [GitHub の Issues](https://github.com/raspi0124/Japanese-font-for-TinyMCE/issues) で受け付ける。

制定日：2026年12月10日

---

## English summary

1. **Scope.** This policy covers font delivery from `https://fonts.raspi0124.dev/` used by the WordPress plugin "Japanese Font for WordPress" (slug `japanese-font-for-tinymce`), version 5.00 and later. Files are stored on Cloudflare R2 and delivered through Cloudflare, under the [Cloudflare privacy policy](https://www.cloudflare.com/privacypolicy/).
2. **Connections and information sent.** Browsers fetch font files when a page uses a Japanese font not installed through the WordPress Font Library, and, when CDN mode is on, the plugin's CSS whether or not a Japanese font is used. Editors and administrators also connect in the editor, in the settings page's delivery check, and when installing fonts. If the site's Content-Security-Policy blocks inline styles, installed fonts are also fetched from the service. Requests carry what a browser normally sends, such as the IP address, User-Agent, and URL. The plugin sends no post content, site settings, or account data. The service sets no cookies, and the operator keeps no access logs of its own.
3. **Terms.** The service is free, without any guarantee of content or availability, and may be stopped or changed without notice.
4. **Contact.** tinyjpfont@raspi0124.dev, or [GitHub Issues](https://github.com/raspi0124/Japanese-font-for-TinyMCE/issues).

Established: December 10, 2026
