<?php
if (!defined('ABSPATH')) { exit; }
/** Stylesheet URL for the site-wide font, or '' when none is selected. */
function tinyjpfont_whole_css_url($scope = '') {
    $font=tinyjpfont_font(get_option('tinyjpfont_whole_font','noselect'));
    if (!$font) { return ''; }
    $args=array('fn'=>$font['id']);
    if ($scope!=='') { $args['scope']=$scope; }
    if (function_exists('wp_is_block_theme') && wp_is_block_theme()) { $args['theme']='block'; }
    return add_query_arg($args, plugins_url('whole-font-css.php', dirname(__DIR__) . '/japanese-tinymce.php'));
}
function tinyjpfont_whole_assets() {
    $url=tinyjpfont_whole_css_url();
    if ($url==='') { return; }
    // Priority 100 prints this after theme styles, so it replaces their bare element rules.
    wp_enqueue_style('tinyjpfont-whole-font',$url,array(),JapaneseFontTinyMCE::VERSION);
}
add_action('wp_enqueue_scripts','tinyjpfont_whole_assets',100);
add_filter('wp_kses_allowed_html',function($allowed,$context){
    if($context==='post') { $allowed['tinyjpfontnoto']=array('class'=>true); }
    return $allowed;
},10,2);
