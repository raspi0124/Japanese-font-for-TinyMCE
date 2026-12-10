<?php
/** Shared font definitions; intentionally usable by the legacy CSS endpoints. */
function tinyjpfont_fonts() {
    static $fonts = null;
    if ($fonts === null) {
        $fonts = json_decode(file_get_contents(dirname(__DIR__) . '/assets/fonts.json'), true);
        if (!is_array($fonts)) { $fonts = array(); }
    }
    return $fonts;
}
function tinyjpfont_font($value) {
    if (!is_string($value)) { return null; }
    foreach (tinyjpfont_fonts() as $font) {
        if (strcasecmp($value, $font['family']) === 0 || $value === $font['id'] || (isset($font['aliases']) && in_array($value, $font['aliases'], true))) { return $font; }
    }
    return null;
}
function tinyjpfont_font_url($font) {
    $base = defined('TINYJPFONT_ASSET_BASE_URL') ? TINYJPFONT_ASSET_BASE_URL : 'https://fonts.raspi0124.dev/v1';
    return rtrim($base, '/') . '/fonts/' . rawurlencode($font['file']);
}
function tinyjpfont_choices($lite = false) {
    return array_values(array_filter(tinyjpfont_fonts(), function ($font) use ($lite) {
        return !$lite || in_array($font['id'], array('huifont', 'noto'), true);
    }));
}
function tinyjpfont_face_css() {
    $css = '';
    foreach (tinyjpfont_fonts() as $font) {
        $names=array_merge(array($font['family']),isset($font['aliases']) ? $font['aliases'] : array());
        foreach ($names as $family) {
            $css .= '@font-face{font-family:"' . $family . '";font-style:normal;font-weight:' . $font['weight'] . ';font-display:swap;src:url("' . tinyjpfont_font_url($font) . '") format("' . $font['format'] . '");}';
        }
    }
    return $css;
}
/**
 * Site-wide font rules, served as a same-origin stylesheet by whole-font-css.php.
 * Plain type selectors without !important: class, ID, attribute and inline font choices
 * (Additional CSS, child themes, plugins, icon fonts) keep priority, while theme rules
 * written for the bare elements are replaced because this sheet is printed after them.
 */
function tinyjpfont_whole_font_css($font, $editor = false) {
    $family = '"' . $font['family'] . '",sans-serif';
    $root = $editor ? 'html .editor-styles-wrapper' : 'body';
    $prefix = $editor ? 'html .editor-styles-wrapper ' : '';
    $selectors = array();
    foreach (array('p','h1','h2','h3','h4','h5','h6','li','a','button','input','select','textarea','blockquote','figcaption','td','th') as $element) { $selectors[] = $prefix . $element; }
    return $root . '{font-family:' . $family . ';}' . implode(',', $selectors) . '{font-family:inherit;}';
}
