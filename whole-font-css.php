<?php
header('Content-Type: text/css; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: public, max-age=86400');
require_once __DIR__ . '/includes/fonts.php';
$font = tinyjpfont_font(isset($_GET['fn']) ? $_GET['fn'] : '');
if ($font) { echo tinyjpfont_whole_font_css($font, isset($_GET['scope']) && $_GET['scope'] === 'editor', isset($_GET['theme']) && $_GET['theme'] === 'block'); }
