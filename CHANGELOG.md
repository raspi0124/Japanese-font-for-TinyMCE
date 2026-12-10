# 変更履歴

## 5.00

4.30からの主な変更です。

- フォント配信先を fonts.raspi0124.dev に変更。Lite・CDN・ヘッダー／フッターの設定に応じてフォントを読み込む処理を修正しました。
- 対応するWordPressで、段落・見出し・ボタンなどの標準フォント選択に日本語フォントを追加しました。フォントライブラリから必要な書体をサイトにインストールすることもできます（任意）。
- ブロックエディターの書式ボタンと独自ブロックの保存処理を修正しました。太字・リンク・改行を保ったまま編集でき、独自ブロックを標準の段落に変換する操作も追加しました。
- Classic Editorのフォント選択とテキスト編集用ボタンを修正しました。他のプラグインが追加したフォント候補や、Advanced Editor Toolsのツールバー配置を引き継ぎます。
- ブロックテーマでのフォント読み込みと、全体フォントの適用を修正しました。全体フォントは段落・見出し・リンク・ボタン・入力欄にも適用され、テーマの本文の書体を置き換えます。追加CSSや他のプラグインがクラスで指定した書体、アイコン用のフォント、個別に選んだ書体はそのままです。ブロックテーマでは、グローバルスタイルや追加CSSで本文に指定した書体もそのままです。クラシックテーマでは、先に読み込まれる`.entry-content`の書体指定と、編集画面で見出しにクラス1つで指定した書体は、全体フォントに置き換わります。
- 管理画面に意図しないフォントが適用される問題を修正し、設定画面にフォントの読み込みを確認する機能を追加しました。
- ブロックエディター対応の初期設定を有効にしました。設定を保存したことがないサイトでは、更新後も有効です。以前の版の設定画面で無効にして保存していたサイトでは、更新時に一度だけ有効にします。使わない場合は設定画面で無効にでき、無効にした設定はその後も維持します。

更新後はページキャッシュを削除してください。

従来の設定画面・独自ブロック・書式ボタンは引き続き利用できます。既存記事を一括で書き換える必要はありません。新しいフォント機能がないWordPressでは従来の操作を利用できます。プラグインを削除しても、設定・投稿・インストール済みフォントは残ります。

## 5.00-dev.9

- 以前の版の設定画面で設定を保存していたサイトで、ブロックエディター対応を一度だけ有効にするようにしました。開発版で無効にしていた場合も、一度だけ有効になります。この設定はフロントのtheme.jsonのフォント一覧も切り替えます。
- 旧独自ブロックを保存し直すと追加CSSクラスなどが消える問題を修正しました。指定していたクラスは表示に反映されるようになります。
- 旧独自ブロックがテーマの指定する書体で表示されることがある問題を修正しました。
- お知らせとreadmeに、Content-Security-Policyを設定しているサイトでの許可先の案内を追加しました。

## 5.00-dev.8

- 更新のお知らせを管理画面全体に表示するよう変更しました。管理者ごとに閉じることができ、閉じた後は再表示しません。
- お知らせと変更履歴の説明を整理しました。

## 5.00-dev.7

- 設定画面のお知らせを更新しました。

## 5.00-dev.6

- 設定画面のお知らせと変更履歴の説明を更新しました。

## 5.00-dev.5

- ブロックエディター対応の初期設定を有効にしました。新規インストール時と、設定をまだ保存していないサイトが対象です。保存済みの設定は変更しません。

## 5.00-dev.4

- フォントライブラリで書体をインストールした後、Classic Editorが起動しない不具合を修正しました。
- 全体フォントがクラシックテーマの記事タイトルや見出しに反映されない問題を修正しました。
- 大きなフォントをインストールする際に必要なアップロード上限を、設定画面に表示しました。

## 5.00-dev.3

- 対応するWordPressの標準フォント選択に日本語フォントを追加しました。
- フォントライブラリに「日本語フォント」を追加しました。選んだ書体をサイトにインストールすると、そのファイルから読み込みます。インストールは任意です。
- サイトのスタイル設定を保存すると、日本語フォントの選択肢が消える問題を修正しました。

## 5.00-dev.2

- フォント配信先を fonts.raspi0124.dev に変更しました。従来の7書体とNoto Sans Japaneseの3種類の太さを利用できます。
- ブロックエディターの書式ボタンと独自ブロックの保存処理を修正しました。
- Classic Editorのフォント選択とテキスト編集用ボタンを修正しました。
- Lite・CDN・ヘッダー／フッター設定の読み込み処理を修正しました。
- ブロックエディター対応を無効にしても、既存記事のフォントを表示するようにしました。

## beta-1〜4.30

5.00より前の変更履歴です（当時のreadme.txtから移しました）。

```text
Version beta-1 ;First release
Version beta-2 ;Add light and bold font for Noto Sans Japanese.
Version beta-3 ;Add light weight font for ふい字.(1.5MB to 400KB.)
Version beta-4 ;fixed some bug (it did not fix bug. its just made new bug.....why?)
Version beta-5 ;Fixed bug
Version beta-6 ;Fixed very important bug! Please update to this version as soon as possible please!
Version beta-7 ;Fixed bug temporary(temporary repair)
Version beta-8 ;Added エセナパJ (EsenapaJ) font
Version beta-9 ;Reverted Change
Version beta-10 ;I finally made it! I added エセナパJ (EsenapaJ) font! Enjoy!
Version 0.1 ;Finally, I made it! I updated this plugin to stable verdsion! With multi site support and compatible with WordPress version 4.7,4.8 and 4.9! Enjoy!
Version 0.2;Fixed bug temporary(temporary repair again..)
Version 0.3;FIxed bug and added logo for this plugin!
Version 0.4;Fixed an important bug!
Version 0.5;... fixing bug again.. this is temporally repair. it's goin to work, but we still need to fix them..
Version 0.6; \Bug fixed
Version 0.7; I think all bug is fixed now. in next time, I will add font!
Version 0.8;Fixed Bug... I didn't add font..
Version 0.9;Fixed Bug
Version 1.0; Added 源ノ角ゴシック font and copyright of each font. it's version 1.x now! holey!
Version 1.1:Forgot to put link and licence! sorry..I now fixed it..
Version 1.2:I hope I fix bug now!
Version 1.3:is the bug fixed now...? I hope so...
Version 1.4:Fixed bug now! I hope there is no more bug!
Version 1.5: edited 説明書
Version 1.6:Fixed 説明書
Version 1.7;.I hate you, bug!Don't come to me anymore! please.. go somewhere else
Version1.8 Edited 説明書
Version 1.9 Added font! almost ready for version2.0! but Im too sleeeeeeeeeeepy..letme sleep.... If there is any bug,I will fix them morning....Goodnight and enjoy!
Version 2.0;Bug check complete. and added woff2 font for Huifont. that's it. done. and I might stop making update for while...prety sadly. if there is any important bug, just post a comment to <a href="https://raspi-diary.com/wordpress%e3%81%ae%e3%82%a8%e3%83%87%e3%82%a3%e3%82%bf%e3%81%ab%e6%97%a5%e6%9c%ac%e8%aa%9e%e3%83%95%e3%82%a9%e3%83%b3%e3%83%88%e3%82%92%e8%bf%bd%e5%8a%a0%e3%81%99%e3%82%8b%e3%83%97%e3%83%a9%e3%82%b0/" target="_blank">here</a> and I will fix (if I can...) them as fast as possible... If there is no responce from me for 1-2week, that's mean I can't responce.....but enjoy and I hope see you again soon!(really)
Version 2.05;Fixed important bug!
Version 2.1; say bye to 源ノ角ゴシック.. 源ノ角ゴシック has gone now.. The sentence using 源ノ角ゴシック will be replace by Noto Sans Japanese.
Version 2.15: edit 説明書
Version 2.16 edit 説明書
Version 2.17: edit 説明書
Version 2.18: edit 説明書
Version 2.20: Added CDN option(Alpha) you can now make your website bit more faster.To use CDN option, Please click here
Version 2.30: Added lite option. you can now make your website faster by loading only two font.
Version 2.40: Added Licence and copyright for fonts
Version 2.50:You can now use font even from TinyMCE's text editor.
Version 2.60: yay! You can use font selector without installing TinyMCE Advanced plugin!
Version 3.0: yay! no more TinyMCE Advanced plugin! you can now select font without TinyMCE Advanced plugin!(alpha)
Version 3.01: bug fixed.
Version 3.5-beta1: added 3 font and beta option page.
Version 3.5-beta2: Bug fixed for option page
Version 3.5-beta3: from now on, the font load mode is not only apply to front-end editor, but also applys to css.
Version 3.6: Deleted some option from option page. Now ready for gutenberg classic editor. I will be continue working on addinf japanese font to gutenberg!
Version 3.7: Fixed design for option page, and added option to select either load css in header or footer.
Version 3.8: Support for Gutenberg now available! (beta) and setdting page has been changed a bit.
Version 3.85: Fixed important bug caused by version 3.8, missing function availability check.
Version 4.00: Official support for gutenberg. Thanks to @ahmadawais, the author of create-guten-block tool.
Version 4.05: Rewrited plugin's name, icon.
Version 4.10: Changed all CDN url from rawgit to jsdelivr since rawgit is now closing service
Version 4.15: Fixed bug reported by "一斗缶", closing h3 tag and link tag on setting page.
Version 4.16: Fixed bug caused by optimization done at version 4.15
Version 4.17: Fixed looping noticing bug.
Version 4.18: Re-added font size change function for non TinyMCE Addvanced users..(Thought noone uses it, but there was.)
Version 4.19: Fixed bug: Gutenberg option cannnot be edited
Version 4.20: Implemented default font function
Version 4.21: Made notice permanantly-dissmissable
Version 4.22: Fixed Bug: Failing to correctly display the fonts on Gutenberg (Thanks to @tomoko_misaki for reporting this bug), and fixed font-loading source for Gutenberg to jsDelivr, from RawGit.
Version 4.23: Fixed Security Vulnerability: Fixed vulnerability that may occur at old browsers (Thanks to @stmkza for reporting this), and New Feature: Betaly changed source of some fonts (Huifont and TanukiMagic) to Google Cloud Storage.
Version 4.24: Reverted Source of Font(s) to Previous One as cost to maintain CDN servers was becoming unaffordable.
Version 4.25: Made Gutenberg option default & Upgraded required version to >5.0 & Updated Tested version & Added warning when Advanced Editor Tools plugin is installed.
Version 4.26: Reverted previous change of making Gutenbeg Option default as it caused fatal damage to certain websites.
Version 4.27: Improved url generation method for dismissing notices & Fixed: Advanced warning not being dissmissable.
Version 4.28: Fixed Bug: Notices not being dissmissable when wordpress is installed in subdirectory. (Thanks to @tw_toto for reporting this bug)
Version 4.29: Executed a major overhaul (Part 1 of 2) to improve the developer experience. ToDo: Execute overhaul for Block Editor Part.
Version 4.30: Fixed existing vulnerabilities & bugs.
```
