# Japanese Font for WordPress

WordPressのブロックエディタとClassic Editorに日本語フォントを追加します。

安定版は[WordPress.org](https://wordpress.org/plugins/japanese-font-for-tinymce/)で配布しています。配布中の版はWordPress.orgのページで確認してください。このブランチは5.00のソースです。開発版のZIPは[GitHub Releases](https://github.com/raspi0124/Japanese-font-for-TinyMCE/releases)のPre-releaseで公開しています。

ブロックエディタ対応は初期状態で有効で、設定を保存したことがないサイトでは更新後も有効です。以前の版の設定画面で無効にして保存していたサイトでは、5.00への更新時に一度だけ有効にします。そのあと設定画面で無効にした設定は維持します。対応する段落・見出し・ボタンなどを選択し、右側の「タイポグラフィ → フォント」から書体を選べます。従来の独自ブロックと書式ボタンも利用できます。

フォントは `fonts.raspi0124.dev` から配信します（[プライバシーポリシーと利用条件](docs/font-delivery-privacy.md)）。対応するWordPressではFont Libraryの「日本語フォント」から必要な書体だけをインストールし、サイトから配信できます。インストールは任意です。

変更点は [CHANGELOG.md](CHANGELOG.md)、詳しい使い方・配信条件は [readme.txt](readme.txt)、互換性の検証結果は [検証報告](docs/verification-5.00/README.md) を参照してください。

## ビルド

ブロックエディター用のスクリプト `gutenjpfont/dist/blocks.js` は `gutenjpfont/src` からビルドします。配布用のZIPは次の手順で作ります（Node.js 24）。

```sh
cd gutenjpfont && npm ci && npm run build && cd ..
python3 tools/package.py   # .artifacts/japanese-font-wordpress.zip
```

公開するZIPは、検証したZIPのファイル一覧（`tools/release-manifests/<版>.sha256`）と一致するかを `tools/check-package.py` で確かめてから配布します。
