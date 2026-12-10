<?php
if (!defined('ABSPATH')) { exit; }
// Retain dismissal metadata for notices from earlier releases.
function tinyjpfont_notice_dismiss_url($id) { return wp_nonce_url(add_query_arg($id,'true',remove_query_arg($id)), 'tinyjpfont_dismiss_'.$id); }
add_action('admin_init', function () {
    if (!is_user_logged_in()) { return; }
    $ids=array('tinyjpfont-fix430-notice-dismissed'=>'tinyjpfont_fix430_notice_dismissed','tinyjpfont-gutenberg-notice-dismissed'=>'tinyjpfont_gutenberg_notice_dismissed','tinyjpfont-install-notice-dismissed'=>'tinyjpfont_install_notice_dismissed','tinyjpfont-advanced-warning-dismissed'=>'tinyjpfont_advanced_warning_dismissed');
    foreach ($ids as $query=>$meta) { if (isset($_GET[$query]) && check_admin_referer('tinyjpfont_dismiss_'.$query)) { update_user_meta(get_current_user_id(),$meta,'true'); } }
});

/** One dismissible announcement per user for the 5.00 release series. */
function tinyjpfont_show_upgrade_notice() {
    return current_user_can('manage_options') && !get_user_meta(get_current_user_id(), 'tinyjpfont_500_notice_dismissed', true);
}
add_action('admin_post_tinyjpfont_dismiss_upgrade', function () {
    if (!current_user_can('manage_options')) { wp_die(esc_html__('You are not allowed to change these settings.', 'japanese-font-for-tinymce'), '', array('response' => 403)); }
    check_admin_referer('tinyjpfont_dismiss_upgrade', 'tinyjpfont_nonce');
    update_user_meta(get_current_user_id(), 'tinyjpfont_500_notice_dismissed', '1');
    wp_safe_redirect(wp_get_referer() ? wp_get_referer() : admin_url());
    exit;
});
add_action('admin_enqueue_scripts', function () {
    if (tinyjpfont_show_upgrade_notice()) {
        wp_enqueue_style('tinyjpfont-notice', plugins_url('assets/notice.css', __FILE__), array(), JapaneseFontTinyMCE::VERSION);
    }
});
add_action('admin_notices', 'tinyjpfont_settings_news');
function tinyjpfont_settings_news() {
    if (!tinyjpfont_show_upgrade_notice()) { return; }
    ?>
    <div class="notice notice-info tinyjpfont-news">
    <p><strong><?php printf(esc_html__('Japanese Font for WordPress %sのお知らせ','japanese-font-for-tinymce'), esc_html(JapaneseFontTinyMCE::VERSION)); ?></strong></p>
    <ul class="tinyjpfont-news-list">
    <li><?php esc_html_e('フォント配信先を変更し、日本語フォントを読み込めない問題に対応しました。Content-Security-Policyを設定している場合は、font-srcでfonts.raspi0124.devを許可してください。CDNモードがオンのときは、style-srcでも許可してください。','japanese-font-for-tinymce'); ?></li>
    <li><?php esc_html_e('対応するWordPressでは段落や見出しの標準のフォント選択から日本語フォントを選べます。フォントライブラリからサイトに保存することもできます。','japanese-font-for-tinymce'); ?></li>
    <li><?php esc_html_e('ブロックエディターやClassic Editorで、書式の変更・保存時に起きる不具合を修正しました。従来の設定画面・独自ブロック・書式ボタンは引き続き使えます。','japanese-font-for-tinymce'); ?></li>
    <li><?php esc_html_e('保存済みの設定は引き継ぎます。ただし以前の版の設定画面でブロックエディター対応を無効にして保存していたサイトでは、一度だけ有効にしました。設定を保存したことがないサイトでは、初期設定のとおり有効です（使わない場合は設定画面で無効にできます）。','japanese-font-for-tinymce'); ?></li>
    <li><?php esc_html_e('全体フォントは段落・見出し・リンク・ボタン・入力欄にも適用され、テーマの本文の書体を置き換えます。追加CSSや他のプラグインがクラスで指定した書体、アイコン用のフォント、個別に選んだ書体はそのままです。ブロックテーマでは、グローバルスタイルや追加CSSで本文に指定した書体もそのままです。クラシックテーマでは、先に読み込まれる.entry-contentの書体指定と、編集画面で見出しにクラス1つで指定した書体は、全体フォントに置き換わります。全体フォントを設定している場合は、表示を確認してください。','japanese-font-for-tinymce'); ?></li>
    <li><?php esc_html_e('更新後はページキャッシュを削除してください。','japanese-font-for-tinymce'); ?></li>
    </ul>
    <p><a href="<?php echo esc_url(admin_url('admin.php?page=tinyjpfont')); ?>"><?php esc_html_e('フォントの設定','japanese-font-for-tinymce'); ?></a> · <a href="<?php echo esc_url(plugins_url('readme.txt', __FILE__)); ?>"><?php esc_html_e('変更履歴','japanese-font-for-tinymce'); ?></a></p>
    <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
    <input type="hidden" name="action" value="tinyjpfont_dismiss_upgrade">
    <?php wp_nonce_field('tinyjpfont_dismiss_upgrade', 'tinyjpfont_nonce'); ?>
    <p><button type="submit" class="button-link"><?php esc_html_e('このお知らせを閉じる','japanese-font-for-tinymce'); ?></button></p>
    </form>
    </div>
    <?php
}
