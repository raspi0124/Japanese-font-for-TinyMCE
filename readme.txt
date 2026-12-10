=== Japanese font for WordPress(Previously: Japanese Font for TinyMCE) ===
Contributors: raspi0124
Tags: fonts, Japanese, TinyMCE, Gutenberg
Requires at least: 5.1
Requires PHP: 5.6
Tested up to: 7.2
Stable tag: 5.00
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Add Japanese fonts to Gutenberg and the Classic Editor, including TinyMCE Advanced (Advanced Editor Tools).

== Description ==
Add Japanese fonts to Gutenberg (block editor) and the Classic Editor, including Advanced Editor Tools (formerly TinyMCE Advanced).

Fonts to be added: Hui (ふい字), Noto Sans Japanese (DemiLight, Thin, Black), Esenapaj, Honoka Maru Gothic, Kokoro Mincho, Aoyagi Kouzan T, and Tanuki Magic. Credits and each font's terms are in licenses/ and assets/fonts.json.

Fonts can be chosen from the standard font menu of blocks, installed through the Font Library (WordPress 6.5 and later), or applied to the whole site from the settings page.

This plugin could not exist without the creators of the fonts. Development takes place on GitHub; please report bugs or request fonts in [GitHub Issues](https://github.com/raspi0124/Japanese-font-for-TinyMCE/issues). The source of the compiled gutenjpfont/dist/blocks.js is in the [v5.00 source](https://github.com/raspi0124/Japanese-font-for-TinyMCE/tree/v5.00) (gutenjpfont/src).

== Installation ==
Same as other plugins. Block editor support is on by default, including sites that never saved the settings. If it was saved as off in an earlier version, 5.00 turns it on once; you can turn it off again on the settings page.

== Frequently Asked Questions ==
Q ;The plugin does not work

A ;Please report it at the GitHub issue page or the forum.

Q ;Which fonts does the site-wide font replace?

A ;Text, headings, links, buttons, and form fields. Fonts set with a class, Global Styles, or Additional CSS, and icon fonts, take priority. On block themes, theme fonts are replaced on WordPress 6.1 and later, and a font the theme sets directly in its CSS may remain. On classic themes, a .entry-content font loaded earlier and, in the editor, a heading font set with a single class are replaced; to keep the front-end one, use a rule such as `body .entry-content` (the content wrapper on the front end).

Q ;Font Library installation fails for a large font

A ;Fonts can be nearly 12 MB. Set upload_max_filesize and post_max_size to at least 16 MB.

Q ;The site-wide font does not change behind a shared cache

A ;Include the query string of whole-font-css.php in the cache key, or exclude that file from caching.

== External service and privacy ==
Font files, and the CSS when CDN mode is on, are loaded from fonts.raspi0124.dev (Cloudflare R2). The service receives ordinary request data such as the visitor's IP address; the plugin sends no post content or settings. Fonts installed through the Font Library are served by your site unless inline styles are blocked. [Privacy policy and terms of use](https://github.com/raspi0124/Japanese-font-for-TinyMCE/blob/dev/docs/font-delivery-privacy.md)

With a Content-Security-Policy, allow https://fonts.raspi0124.dev in font-src, also in style-src when CDN mode is on, and in connect-src to install fonts through the Font Library. If the policy blocks inline styles, installed fonts are also loaded from fonts.raspi0124.dev.

== Changelog ==
Version 5.00: Moved font delivery to fonts.raspi0124.dev, added Japanese fonts to the block editor's font menu and the Font Library, and fixed editor and site-wide font bugs. Block editor support is now on by default. Please clear your page cache after updating.

Version 4.30: Fixed existing vulnerabilities & bugs.

Older versions: [CHANGELOG.md](https://github.com/raspi0124/Japanese-font-for-TinyMCE/blob/dev/CHANGELOG.md)

== Upgrade Notice ==

= 5.00 =
New font delivery host and block editor support on by default (turned on once if it was saved as off). Where supported, the site-wide font also applies to headings, buttons, form fields and more. Please clear your page cache after updating.
