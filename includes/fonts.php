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
 * No !important, so fonts set with a class, ID, attribute or inline style keep priority
 * (Additional CSS, child themes, plugins, icon fonts, individual choices).
 * Classic themes: the sheet is printed after the theme's styles and before Additional CSS,
 * so it replaces the theme's bare element rules and its .entry-content font, and loses to
 * Additional CSS. Block themes: theme.json carries the theme's text fonts (includes/modern.php)
 * and Additional CSS is printed before this sheet, so the element rules have zero specificity.
 * Editor: the element rules are (0,0,1) on classic themes and 0 on block themes, below any class;
 * theme editor styles written for elements (prefixed with .editor-styles-wrapper) win there.
 */
function tinyjpfont_whole_font_css($font, $editor = false, $block = false) {
    $family = '"' . $font['family'] . '",sans-serif';
    $elements = array('p','h1','h2','h3','h4','h5','h6','li','a','button','input','select','textarea','blockquote','figcaption','td','th');
    if ($block) {
        // Block themes: every rule has zero specificity. The theme's own fonts are replaced in theme.json
        // (theme origin), so fonts saved in Global Styles and Additional CSS keep priority. These rules
        // apply when nothing else sets a font, for example when a CSP blocks the inline global styles.
        $root = $editor ? '.editor-styles-wrapper' : 'body';
        $prefix = $editor ? ':where(.editor-styles-wrapper) ' : '';
        return ':where(' . $root . '){font-family:' . $family . ';}' . $prefix . ':where(' . implode(',', $elements) . '){font-family:inherit;}';
    }
    if ($editor) {
        $css = 'html .editor-styles-wrapper{font-family:' . $family . ';}';
        // Classic theme editor styles become .editor-styles-wrapper hN (0,1,1); only headings go above that,
        // so they match the front end. A single-class font on a heading loses here, in the editor only.
        // Headings are a separate rule: a browser without :where() drops the whole list it appears in.
        $headings = array();
        $others = array();
        foreach ($elements as $element) {
            if ($element[0] === 'h') { $headings[] = 'html .editor-styles-wrapper ' . $element; }
            // Other elements stay below a single class, so editor-side class fonts (plugins, icon fonts) win.
            else { $others[] = ':where(.editor-styles-wrapper) ' . $element; }
        }
        return $css . implode(',', $headings) . '{font-family:inherit;}' . implode(',', $others) . '{font-family:inherit;}';
    }
    return 'body{font-family:' . $family . ';}.entry-content{font-family:' . $family . ';}' . implode(',', $elements) . '{font-family:inherit;}';
}
