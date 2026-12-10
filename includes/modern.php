<?php
if (!defined('ABSPATH')) { exit; }
function tinyjpfont_presets($data) {
    $whole=tinyjpfont_font(get_option('tinyjpfont_whole_font','noselect'));
    if ((string)get_option('tinyjpfont_gutenberg','1') !== '1') {
        // The site-wide font is a front-end setting: replace the theme's own fonts even without block editor support.
        return $whole ? $data->update_with(array('version'=>2,'styles'=>tinyjpfont_whole_theme_styles($data->get_data(),'"'.$whole['family'].'", sans-serif'))) : $data;
    }
    $theme=$data->get_data();
    if (!isset($theme['settings']['typography']['fontFamilies'])) { $theme['settings']['typography']['fontFamilies']=array(); }
    $families=$theme['settings']['typography']['fontFamilies'];
    if (isset($families['theme'])) { $families=$families['theme']; }
    $existing=array();foreach($families as $family){if(isset($family['slug'])){$existing[]=$family['slug'];}}
    foreach(tinyjpfont_choices((string)get_option('tinyjpfont_select','0')==='1') as $font) {
        $slug='tinyjpfont-'.$font['id'];if(in_array($slug,$existing,true)){continue;}
        $families[]=array('name'=>$font['label'],'slug'=>$slug,'fontFamily'=>'"'.$font['family'].'", sans-serif');
    }
    $theme=array('version'=>2,'settings'=>array('typography'=>array('fontFamilies'=>$families)));
    if($whole){$theme['styles']=tinyjpfont_whole_theme_styles($data->get_data(),'"'.$whole['family'].'", sans-serif');}
    return $data->update_with($theme);
}
add_filter('wp_theme_json_data_theme','tinyjpfont_presets');

/**
 * The site-wide font replaces the theme's own text fonts (theme origin only). Fonts chosen in
 * Global Styles (user origin), block settings, or CSS classes keep priority. Elements and blocks
 * the theme leaves unset inherit from the root, so only the theme's explicit choices are replaced.
 */
function tinyjpfont_whole_theme_styles($raw, $family) {
    $styles=array('typography'=>array('fontFamily'=>$family));
    foreach (array('heading','h1','h2','h3','h4','h5','h6','button','link','caption','cite') as $element) {
        if (isset($raw['styles']['elements'][$element]['typography']['fontFamily'])) { $styles['elements'][$element]['typography']['fontFamily']=$family; }
    }
    foreach (array('core/paragraph','core/heading','core/list','core/quote','core/pullquote','core/button','core/navigation','core/site-title','core/site-tagline','core/post-title') as $block) {
        if (isset($raw['styles']['blocks'][$block]['typography']['fontFamily'])) { $styles['blocks'][$block]['typography']['fontFamily']=$family; }
    }
    return $styles;
}

function tinyjpfont_editor_whole_font() {
    if (!is_admin()) { return; }
    $url=tinyjpfont_whole_css_url('editor');
    if ($url==='') { return; }
    wp_enqueue_style('tinyjpfont-editor-whole',$url,array(),JapaneseFontTinyMCE::VERSION);
}
add_action('enqueue_block_assets','tinyjpfont_editor_whole_font',100);

/** Saved Global Styles may replace the theme's entire font list. Retain new choices. */
function tinyjpfont_user_presets($data) {
    if ((string)get_option('tinyjpfont_gutenberg','1') !== '1') { return $data; }
    $raw=$data->get_data();
    if (empty($raw['settings']['typography']['fontFamilies'])) { return $data; }
    $origins=$raw['settings']['typography']['fontFamilies'];
    $custom=isset($origins['custom']) ? $origins['custom'] : array();
    $existing=array();
    foreach ($origins as $families) {
        foreach ((array)$families as $family) {
            if (is_array($family) && isset($family['slug'])) { $existing[]=$family['slug']; }
        }
    }
    foreach (tinyjpfont_choices((string)get_option('tinyjpfont_select','0')==='1') as $font) {
        $slug='tinyjpfont-'.$font['id'];
        if (!in_array($slug,$existing,true)) {
            $custom[]=array('name'=>$font['label'],'slug'=>$slug,'fontFamily'=>'"'.$font['family'].'", sans-serif');
        }
    }
    return $data->update_with(array('version'=>2,'settings'=>array('typography'=>array('fontFamilies'=>$custom))));
}
add_filter('wp_theme_json_data_user','tinyjpfont_user_presets');
