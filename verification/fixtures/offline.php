<?php
/**
 * Must-use plugin for sites made with OFFLINE=1. The Fonts screen hides every collection tab when the Google Fonts
 * list cannot be fetched, so requests for that list get a one-font answer. Other outside requests stay blocked.
 */
add_filter('pre_http_request', function ($response, $args, $url) {
    if (!preg_match('~^https://s\.w\.org/images/fonts/.+/google-fonts[^/]*\.json$~', $url)) { return $response; }
    $face = array('fontFamily'=>'Sample', 'fontStyle'=>'normal', 'fontWeight'=>'400', 'src'=>'https://fonts.gstatic.com/s/sample.woff2');
    $family = array('font_family_settings'=>array('name'=>'Sample', 'slug'=>'sample', 'fontFamily'=>'Sample', 'fontFace'=>array($face)), 'categories'=>array('serif'));
    return array('headers'=>array(), 'body'=>json_encode(array('font_families'=>array($family))), 'response'=>array('code'=>200, 'message'=>'OK'), 'cookies'=>array(), 'filename'=>null);
}, 10, 3);
