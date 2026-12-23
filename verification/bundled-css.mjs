// The plugin's CSS comes from the site in every screen, also on sites that saved the removed CDN setting.
// Usage: BASE=http://localhost:8890 WP='docker compose -f debug/docker-compose.yml run --rm -T cli' node verification/bundled-css.mjs
// Set PLAYWRIGHT_MODULE to the path of @playwright/test when it is not installed here. Restores the options it changes.
import assert from 'node:assert/strict';import {execSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'@playwright/test');
const base=process.env.BASE||'http://localhost:8890',wp=process.env.WP||'docker compose -f debug/docker-compose.yml run --rm -T cli';
const cli=args=>execSync(wp+' '+args,{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim();
const opts=['tinyjpfont_check_cdn','tinyjpfont_select','tinyjpfont_head','classic-editor-replace','classic-editor-allow-users'];
// A missing option reads as null; any WP-CLI failure stops the run before anything is changed.
const saved=Object.fromEntries(opts.map(k=>[k,JSON.parse(cli("eval 'echo json_encode(get_option(\""+k+"\",null));'"))]));
const b=await chromium.launch({args:['--no-sandbox']});const results=[];
async function login(ctx){const p=await ctx.newPage();await p.goto(base+'/wp-login.php');await p.fill('#user_login','admin');await p.fill('#user_pass','admin-local');await Promise.all([p.waitForURL(/wp-admin/),p.click('#wp-submit')]);await p.close()}
function watch(page){const seen=[];seen.fonts=[];page.on('request',r=>seen.push({url:r.url(),type:r.resourceType()}));page.on('response',r=>{if(r.url().startsWith('https://fonts.raspi0124.dev/')&&/\/fonts\//.test(r.url()))seen.fonts.push({url:r.url(),status:r.status()})});return seen}
// Font files still come from the font service and must load: every request answers 200, and pages that use a font request at least one.
function assertFonts(name,seen,required){assert.deepEqual(seen.fonts.filter(x=>x.status!==200),[],name+': font request not 200');if(required)assert.ok(seen.fonts.length>0,name+': no font file requested');return seen.fonts.length}
const isCss=x=>x.type==='stylesheet'||/\.css(\?|$)/.test(x.url);
function assertBundled(name,seen,lite){
 const own=seen.filter(x=>/\/addfont(_lite)?\.css/.test(x.url));
 assert.ok(own.length>0,name+': plugin stylesheet not requested');
 for(const x of own){assert.ok(x.url.startsWith(base+'/wp-content/plugins/japanese-font-for-tinymce/addfont'+(lite?'_lite':'')+'.css'),name+': '+x.url);}
 assert.deepEqual(seen.filter(x=>isCss(x)&&x.url.includes('fonts.raspi0124.dev')).map(x=>x.url),[],name+': stylesheet from the font service');
}
try{
 const ctx=await b.newContext({viewport:{width:1440,height:1000}});await login(ctx);
 for(const lite of ['0','1'])for(const head of ['0','1']){
  // A site updated from a version that saved the CDN setting as on.
  cli('option update tinyjpfont_check_cdn 1');cli('option update tinyjpfont_select '+lite);cli('option update tinyjpfont_head '+head);cli('option update classic-editor-allow-users disallow');cli('option update classic-editor-replace classic');
  const tag='lite='+lite+' head='+head;
  let p=await ctx.newPage();let seen=watch(p);await p.goto(base+'/legacy/',{waitUntil:'networkidle'});
  assertBundled('front '+tag,seen,lite==='1');const loaded=await p.evaluate(async()=>{const a=await document.fonts.load('24px "Huifont"','日本語'),b=await document.fonts.load('24px "Noto Sans Japanese"','日本語');return a.length>0&&b.length>0&&[...a,...b].every(f=>f.status==='loaded')});assert.ok(loaded,'front '+tag+': fonts not loaded');const frontFonts=assertFonts('front '+tag,seen,true);
  const fonts=seen.filter(x=>x.url.includes('fonts.raspi0124.dev')).map(x=>x.url);results.push({tag,page:'front',stylesheet:(await p.locator('#tinyjpfont-styles-css').getAttribute('href')),fontRequests:fonts.length,fontFilesOk:frontFonts});
  await p.close();
  const id=cli('post list --name=legacy --post_status=any --field=ID');
  p=await ctx.newPage();seen=watch(p);await p.goto(base+'/wp-admin/post.php?post='+id+'&action=edit');await p.locator('#content-tmce').click();await p.waitForFunction(()=>window.tinymce?.get('content')?.initialized);await p.waitForTimeout(3000);
  const css=await p.evaluate(()=>String(tinymce.get('content').settings.content_css));
  assert.ok(css.includes(base+'/wp-content/plugins/japanese-font-for-tinymce/addfont'+(lite==='1'?'_lite':'')+'.css'),'content_css '+css);assert.ok(!css.includes('fonts.raspi0124.dev'),'content_css '+css);
  assertBundled('classic editor '+tag,seen,lite==='1');const ef=await p.frameLocator('#content_ifr').locator('body').evaluate(async()=>{await document.fonts.ready;return [...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)});assert.ok(ef.length>0,'classic editor '+tag+': no font loaded in the editor');results.push({tag,page:'classic editor',content_css:css,fontFiles:assertFonts('classic editor '+tag,seen,true),loadedFamilies:ef});await p.close();
  cli('option update classic-editor-replace block');
  p=await ctx.newPage();seen=watch(p);await p.goto(base+'/wp-admin/post.php?post='+id+'&action=edit');await p.waitForFunction(()=>window.wp?.data?.select('core/editor')?.getCurrentPostId());await p.waitForTimeout(3000);
  assertBundled('block editor '+tag,seen,lite==='1');results.push({tag,page:'block editor',fontFiles:assertFonts('block editor '+tag,seen,false)});await p.close();
  p=await ctx.newPage();seen=watch(p);await p.goto(base+'/wp-admin/site-editor.php?canvas=edit');await p.waitForSelector('iframe[name="editor-canvas"]',{timeout:60000});await p.waitForTimeout(3000);await p.waitForTimeout(1500);
  assertBundled('site editor '+tag,seen,lite==='1');results.push({tag,page:'site editor',fontFiles:assertFonts('site editor '+tag,seen,false)});await p.close();
 }
 console.log(JSON.stringify(results,null,1));console.log('PASS');
}finally{
 // Restore each option on its own and always close the browser; an error from the checks above stays the reported one.
 const failed=[];
 for(const [k,v] of Object.entries(saved)){try{if(v===null)cli('option delete '+k);else cli('option update '+k+" '"+v+"'")}catch(e){failed.push(k)}}
 await b.close().catch(()=>{});
 if(failed.length){console.error('Could not restore options: '+failed.join(', '));process.exitCode=1}
}
