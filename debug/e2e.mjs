// Apply -> publish -> view logged out; Classic also checks #_wpnonce uniqueness and autosave. Env: SITE, OUT, LABEL, PART=classic|block, LEGACY=<post id>
import { chromium } from 'playwright';
import fs from 'node:fs';
const { SITE = 'http://localhost:8890', OUT = '/out', LABEL = 'x', PART = 'classic', LEGACY = '' } = process.env;
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 } });
const p = await ctx.newPage(); p.setDefaultTimeout(30000);
const result = { part: PART, pageErrors: [], http4xx: [] };
const watch = page => {
  page.on('pageerror', e => result.pageErrors.push(new URL(page.url()).pathname + ': ' + e.message.slice(0, 150)));
  page.on('response', r => { if (r.status() >= 400) result.http4xx.push(r.status() + ' ' + r.url()); });
};
watch(p);
const shot = (page, name) => page.screenshot({ path: `${OUT}/${LABEL}-${name}.png` });

async function front(id, name) {
  const c = await browser.newContext({ viewport: { width: 1000, height: 700 } }); const f = await c.newPage(); watch(f);
  const fontResponses = []; f.on('response', r => { if (/\.(woff2?|ttf|otf)(\?|$)/i.test(r.url())) fontResponses.push(r.status() + ' ' + r.url()); });
  await f.goto(`${SITE}/?p=${id}`, { waitUntil: 'load' }); await f.waitForTimeout(6000);
  await f.evaluate(() => document.fonts.ready);
  const cdp = await c.newCDPSession(f); await cdp.send('DOM.enable'); await cdp.send('CSS.enable');
  const n = await f.evaluate(() => {
    const els = [...document.querySelectorAll('.entry-content *, .wp-block-post-content *')]
      .filter(e => [...e.childNodes].some(t => t.nodeType === 3 && /[ぁ-んァ-ン一-龠]/.test(t.textContent)));
    els.forEach((e, i) => e.setAttribute('data-probe', i)); return els.length;
  });
  const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
  const texts = [];
  for (let i = 0; i < n; i++) {
    const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: `[data-probe="${i}"]` });
    const used = (await cdp.send('CSS.getPlatformFontsForNode', { nodeId })).fonts.map(x => `${x.familyName}${x.isCustomFont ? ' [web]' : ' [system]'}`);
    const info = await f.locator(`[data-probe="${i}"]`).evaluate(e => ({ tag: e.tagName.toLowerCase(), cls: e.className, text: e.textContent.slice(0, 24), computed: getComputedStyle(e).fontFamily }));
    texts.push({ ...info, used });
  }
  const sheets = await f.evaluate(() => [...document.querySelectorAll('link[rel=stylesheet]')].map(l => l.href).filter(h => /addfont|font-css|fonts\.raspi/.test(h)));
  await shot(f, name); await c.close();
  return { postId: id, texts, fontResponses, sheets };
}

await p.goto(SITE + '/wp-login.php'); await p.fill('#user_login', 'admin'); await p.fill('#user_pass', 'admin-local'); await p.click('#wp-submit');
await p.waitForURL(/wp-admin/, { waitUntil: 'commit' }); await p.waitForTimeout(1500);
await ctx.storageState({ path: `${OUT}/auth-state.json` });

if (PART === 'classic') {
  await p.goto(SITE + '/wp-admin/post-new.php', { waitUntil: 'domcontentloaded' });
  await p.waitForFunction(() => window.tinymce?.activeEditor?.initialized);
  await p.fill('#title', `${LABEL} classic`);
  await p.evaluate(() => { const ed = tinymce.activeEditor; ed.setContent('<p>ふい字の日本語テキスト</p><p>ノト書体の日本語テキスト</p><p>ほのか丸の日本語テキスト</p>'); });
  const pick = ['ふい字', 'Noto Sans Japanese', 'ほのか丸ゴシック'];
  for (let i = 0; i < pick.length; i++) {
    await p.evaluate(i => { const ed = tinymce.activeEditor; ed.focus(); ed.selection.select(ed.getBody().querySelectorAll('p')[i], true); ed.nodeChanged(); }, i);
    await p.locator('.mce-listbox button').nth(1).click();
    const menu = p.locator('.mce-floatpanel:visible');
    if (i === 0) { result.menu = (await menu.locator('.mce-text').allTextContents()).slice(-10); await menu.locator('.mce-text').last().scrollIntoViewIfNeeded(); await shot(p, 'classic-fontmenu'); }
    // The menu scrolls inside itself; bring the entry into view first (a taller notice moves the editor and the menu).
    const item = menu.locator('.mce-text').getByText(pick[i], { exact: true }); await item.scrollIntoViewIfNeeded(); await item.click();
  }
  result.nonceFields = await p.evaluate(() => document.querySelectorAll('[id=_wpnonce]').length);
  await p.evaluate(() => wp.autosave.server.triggerSave());
  await p.waitForTimeout(6000);
  result.autosave = (await p.locator('#post-status-info').innerText()).replace(/\s+/g, ' ').trim();
  result.autosaveOk = /Draft saved/.test(result.autosave);
  result.editorHtml = await p.evaluate(() => tinymce.activeEditor.getContent());
  await shot(p, 'classic-editor');
  await p.click('#content-html'); await p.waitForTimeout(500);
  result.quicktagButtons = await p.locator('input[id^="qt_content_tinyjpfont"]').evaluateAll(es => es.map(e => e.value));
  await shot(p, 'classic-texttab');
  await p.click('#content-tmce');
  await Promise.all([p.waitForURL(/action=edit/), p.click('#publish')]);
  result.front = await front(await p.inputValue('#post_ID'), 'classic-front');
}

if (PART === 'block') {
  const open = async url => {
    await p.goto(SITE + url, { waitUntil: 'domcontentloaded' });
    await p.waitForFunction(() => window.wp?.data?.select('core/editor')?.getCurrentPostId());
    await p.evaluate(() => { wp.data.dispatch('core/preferences').set('core/edit-post', 'welcomeGuide', false); wp.data.dispatch('core/preferences').set('core', 'enableChoosePatternModal', false); });
    await p.waitForTimeout(3000);
  };
  const canvas = () => p.frames().find(f => f.url().startsWith('blob:')) || p.mainFrame();
  await open('/wp-admin/post-new.php');
  result.registration = await p.evaluate(() => ({
    blocks: wp.blocks.getBlockTypes().filter(b => b.name.startsWith('tinyjpfont')).map(b => b.name),
    formats: wp.data.select('core/rich-text').getFormatTypes().filter(b => b.name.startsWith('tinyjpfont')).map(b => b.name),
    presets: JSON.stringify(wp.data.select('core/block-editor').getSettings().__experimentalFeatures?.typography?.fontFamilies || {}).match(/tinyjpfont-[a-z-]+/g) || [],
  }));
  result.collection = await p.evaluate(() => wp.apiFetch({ path: '/wp/v2/font-collections/tinyjpfont' }).then(c => c.font_families.map(f => f.font_family_settings.name), e => 'ERR ' + e.code));
  await shot(p, 'block-editor');
  if (result.registration.blocks.length) {
    await p.evaluate(() => {
      wp.data.dispatch('core/editor').editPost({ title: 'e2e block' });
      wp.data.dispatch('core/block-editor').resetBlocks([
        wp.blocks.createBlock('core/paragraph', { content: '書式ボタンの日本語テキスト' }),
        wp.blocks.createBlock('tinyjpfont/noto', { textString: 'ノト独自ブロックの日本語' }),
        wp.blocks.createBlock('tinyjpfont/huiji', { textString: 'ふい字独自ブロックの日本語' }),
      ]);
    });
    await p.waitForTimeout(2000);
    const para = canvas().locator('[data-type="core/paragraph"]').first();
    await para.click(); await para.press('ControlOrMeta+a');
    await p.getByRole('toolbar', { name: 'Block tools' }).getByRole('button', { name: 'More', exact: true }).click();
    await shot(p, 'block-formatmenu');
    await p.getByRole('menuitem', { name: 'ふい字' }).or(p.getByRole('menuitemcheckbox', { name: 'ふい字' })).first().click();
    await p.waitForTimeout(1500);
    await shot(p, 'block-applied');
    await p.evaluate(async () => { wp.data.dispatch('core/editor').editPost({ status: 'publish' }); await wp.data.dispatch('core/editor').savePost(); });
    result.saved = await p.evaluate(() => wp.data.select('core/editor').getEditedPostContent());
    result.front = await front(await p.evaluate(() => wp.data.select('core/editor').getCurrentPostId()), 'block-front');
  }
  if (LEGACY) {
    await open(`/wp-admin/post.php?post=${LEGACY}&action=edit`);
    result.legacy = await p.evaluate(() => wp.data.select('core/block-editor').getBlocks().map(b => `${b.name}:${b.isValid}`));
    await shot(p, 'block-legacy');
    result.legacyFront = await front(LEGACY, 'legacy-front');
  }
}
result.pageErrors = [...new Set(result.pageErrors)]; result.http4xx = [...new Set(result.http4xx)];
fs.writeFileSync(`${OUT}/${LABEL}-${PART}.json`, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result, null, 1));
await browser.close();
if (result.autosaveOk === false) { console.error('FAIL: Classic autosave did not succeed (' + result.autosave + '; #_wpnonce x' + result.nonceFields + ')'); process.exit(1); }
