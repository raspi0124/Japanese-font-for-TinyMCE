<?php
if (!defined('ABSPATH')) { exit; }
// Retain dismissal metadata for notices from earlier releases.
function tinyjpfont_notice_dismiss_url($id) { return wp_nonce_url(add_query_arg($id,'true',remove_query_arg($id)), 'tinyjpfont_dismiss_'.$id); }
add_action('admin_init', function () {
    if (!is_user_logged_in()) { return; }
    $ids=array('tinyjpfont-fix430-notice-dismissed'=>'tinyjpfont_fix430_notice_dismissed','tinyjpfont-gutenberg-notice-dismissed'=>'tinyjpfont_gutenberg_notice_dismissed','tinyjpfont-install-notice-dismissed'=>'tinyjpfont_install_notice_dismissed','tinyjpfont-advanced-warning-dismissed'=>'tinyjpfont_advanced_warning_dismissed');
    foreach ($ids as $query=>$meta) { if (isset($_GET[$query]) && check_admin_referer('tinyjpfont_dismiss_'.$query)) { update_user_meta(get_current_user_id(),$meta,'true'); } }
});

/**
 * The notice describes the changes in 5.00: not for sites that ran 5.00 (already shown there) or new installs.
 * Run before the 5.00 marker is written: 5.00 wrote tinyjpfont_gutenberg_migrated on its first load.
 */
function tinyjpfont_record_notice_audience() {
    if (get_option('tinyjpfont_notice_audience', null) !== null) { return; }
    $value = get_option(JapaneseFontTinyMCE::OPT_GUTENBERG_MIGRATED) ? 'seen' : 'show';
    // add_option() overwrites a row another request has just written; INSERT IGNORE keeps the first value.
    global $wpdb;
    $added = $wpdb->query($wpdb->prepare("INSERT IGNORE INTO {$wpdb->options} (option_name, option_value, autoload) VALUES (%s, %s, 'yes')", 'tinyjpfont_notice_audience', $value));
    wp_cache_delete('alloptions', 'options'); wp_cache_delete('notoptions', 'options'); wp_cache_delete('tinyjpfont_notice_audience', 'options');
    // Updates never run this hook, even when they reactivate the plugin. A value from an earlier request is kept.
    if ($added && $value === 'show') { register_activation_hook(__DIR__ . '/japanese-tinymce.php', 'tinyjpfont_notice_new_install'); }
}
/** Activated by a user on a site without settings saved before 5.00 (see enable_block_editor_once). */
function tinyjpfont_notice_new_install() {
    if (get_option('tinyjpfont_check_noto', null) === null) { update_option('tinyjpfont_notice_audience', 'new'); }
}
/** One dismissible announcement per user for the 5.0x release series. */
function tinyjpfont_show_upgrade_notice() {
    return get_option('tinyjpfont_notice_audience') === 'show' && current_user_can('manage_options') && !get_user_meta(get_current_user_id(), 'tinyjpfont_500_notice_dismissed', true);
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
    <p><strong><?php printf(esc_html__('Japanese Font for WordPress %sのお知らせ','japanese-font-for-tinymce'), '5.00'); ?></strong></p>
    <ul class="tinyjpfont-news-list">
    <li><?php esc_html_e('フォント配信先をfonts.raspi0124.devに変更','japanese-font-for-tinymce'); ?></li>
    <li><?php esc_html_e('段落や見出しなどの標準のフォント選択に日本語フォントを追加、フォントライブラリに対応','japanese-font-for-tinymce'); ?></li>
    <li><?php esc_html_e('ブロックエディター対応を初期設定で有効化','japanese-font-for-tinymce'); ?></li>
    <li><?php esc_html_e('全体フォントを見出し・リンク・ボタン・入力欄にも適用','japanese-font-for-tinymce'); ?></li>
    <li><?php esc_html_e('ブロックエディター・Classic Editorの不具合修正等','japanese-font-for-tinymce'); ?></li>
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
