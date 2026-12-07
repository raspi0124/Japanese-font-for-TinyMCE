// PART=classic needs: wp option update classic-editor-replace classic (block => back). Run inside playwright image with host network. Env: SITE (default http://127.0.0.1:8890), OUT (screenshot dir)
import { chromium } from 'playwright';
const SITE = process.env.SITE || 'http://127.0.0.1:8890', OUT = process.env.OUT || '/out';
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1400, height: 900 } })).newPage();
const reqs = []; p.on('response', r => { if (/font|\.css|woff|ttf/i.test(r.url()) && !r.url().includes('wp-admin')) reqs.push(r.status() + ' ' + r.url()); });
await p.goto(SITE + '/wp-login.php'); await p.fill('#user_login', 'admin'); await p.fill('#user_pass', 'admin-local'); await p.click('#wp-submit');
await p.waitForURL(/wp-admin/,{waitUntil:'commit'});
const PART = process.env.PART || 'classic';
const errs=[]; p.on('pageerror', e => errs.push(e.message.slice(0,120)));
if (PART==='classic') {
await p.goto(SITE + '/wp-admin/post-new.php',{waitUntil:'domcontentloaded'}); await p.waitForSelector('.mce-toolbar', { timeout: 30000 });
const fontLabels = await p.evaluate(() => (window.tinymce.activeEditor.settings.font_formats || '').split(';').slice(-12));
console.log('CLASSIC font_formats tail:', JSON.stringify(fontLabels));
console.log('CLASSIC listbox count (block-format, font, size):', await p.evaluate(() => document.querySelectorAll('.mce-listbox').length));
await p.screenshot({ path: OUT + '/classic-editor.png' });
await p.locator('.mce-listbox button').nth(1).click(); await p.waitForTimeout(500);
console.log('CLASSIC dropdown items:', JSON.stringify(await p.$$eval('.mce-menu-item .mce-text', e => e.map(x => x.textContent).slice(-9))));
await p.screenshot({ path: OUT + '/classic-fontmenu.png' });
}
if (PART==='block') {
await p.goto(SITE + '/wp-admin/post-new.php',{waitUntil:'domcontentloaded'}); await p.waitForSelector('.editor-visual-editor, .block-editor-block-list__layout', { timeout: 40000 });
await p.waitForTimeout(2500);
const dismiss = p.locator('button[aria-label="Close"]'); if (await dismiss.count()) await dismiss.first().click().catch(() => {});
console.log('GUTENBERG registered tinyjpfont blocks:', JSON.stringify(await p.evaluate(() => wp.blocks.getBlockTypes().filter(b => b.name.startsWith('tinyjpfont')).map(b => b.name))));
console.log('GUTENBERG formats:', JSON.stringify(await p.evaluate(() => wp.data.select('core/rich-text').getFormatTypes().filter(f => f.name.startsWith('tinyjpfont')).map(f => f.name))));
await p.screenshot({ path: OUT + '/gutenberg-editor.png' });
const ins = p.locator('button[aria-label="Block Inserter"], button[aria-label="Toggle block inserter"]').first(); await ins.click().catch(()=>{});
await p.fill('input[type=search]', 'Noto').catch(()=>{}); await p.waitForTimeout(800);
console.log('GUTENBERG inserter hits:', JSON.stringify(await p.$$eval('.block-editor-block-types-list__item-title', e => e.map(x => x.textContent))));
await p.screenshot({ path: OUT + '/gutenberg-inserter.png' });
}
console.log('PAGE ERRORS:', JSON.stringify([...new Set(errs)]));
console.log('FONT/CSS requests:\n' + [...new Set(reqs)].filter(x => /tinyjp|addfont|gstatic|jsdelivr|statically|raspi/i.test(x)).join('\n'));
await b.close();
