import fs from 'node:fs';import assert from 'node:assert/strict';import {execFileSync} from 'node:child_process';
const {chromium}=await import(process.env.PLAYWRIGHT_MODULE||'@playwright/test');
const site=JSON.parse(fs.readFileSync('.verification/matrix.json')).find(s=>s.name===(process.env.SITE||'wp71'));
const php=code=>execFileSync('docker',['compose','-f','.verification/compose.json','exec','-T',site.name,'php','-r','$_SERVER["HTTP_HOST"]="localhost:'+site.port+'";require "/var/www/html/wp-load.php";'+code],{encoding:'utf8'});
const base='http://localhost:'+site.port;const b=await chromium.launch({args:['--no-sandbox']});
const login=async name=>{const p=await b.newPage({viewport:{width:1440,height:1000}});await p.goto(base+'/wp-login.php');await p.locator('#user_login').fill(name);await p.locator('#user_pass').fill(fs.readFileSync('.verification/password','utf8').trim());await Promise.all([p.waitForURL('**/wp-admin/**'),p.locator('#wp-submit').click()]);return p;};
const saved=php('$u=get_user_by("login","audit-admin");echo json_encode(get_user_meta($u->ID,"tinyjpfont_500_notice_dismissed",true));');
const classicWasActive=php('echo (int)in_array("classic-editor/classic-editor.php",(array)get_option("active_plugins"),true);')==='1';
try{
php('$u=get_user_by("login","audit-admin");delete_user_meta($u->ID,"tinyjpfont_500_notice_dismissed");');const p=await login('audit-admin');
for(const url of ['/wp-admin/','/wp-admin/edit.php','/wp-admin/admin.php?page=tinyjpfont']){await p.goto(base+url);assert.equal(await p.locator('.tinyjpfont-news').count(),1);}
await p.screenshot({path:'.verification/results/global-notice-settings.png'});await p.goto(base+'/wp-admin/');await p.screenshot({path:'.verification/results/global-notice-dashboard.png'});
php('require_once ABSPATH."wp-admin/includes/plugin.php";activate_plugin("classic-editor/classic-editor.php");');await p.goto(base+'/wp-admin/post-new.php');await p.locator('#content-tmce').click();await p.waitForFunction(()=>window.tinymce?.activeEditor?.initialized);assert.equal(await p.locator('.tinyjpfont-news').count(),1);assert.equal(await p.locator('[id=_wpnonce]').count(),1);
await p.fill('#title','Notice autosave check');await p.evaluate(()=>wp.autosave.server.triggerSave());await p.waitForFunction(()=>/Draft saved/.test(document.querySelector('#post-status-info').innerText),null,{timeout:15000});
const bad=await p.request.post(base+'/wp-admin/admin-post.php',{form:{action:'tinyjpfont_dismiss_upgrade',tinyjpfont_nonce:'invalid'}});assert.equal(bad.status(),403);await p.reload();assert.equal(await p.locator('.tinyjpfont-news').count(),1);
await p.goto(base+'/wp-admin/');await Promise.all([p.waitForURL(base+'/wp-admin/'),p.getByRole('button',{name:'このお知らせを閉じる'}).click()]);await p.reload();assert.equal(await p.locator('.tinyjpfont-news').count(),0);await p.goto(base+'/wp-admin/admin.php?page=tinyjpfont');assert.equal(await p.locator('.tinyjpfont-news').count(),0);
const a=await login('audit-author');assert.equal(await a.locator('.tinyjpfont-news').count(),0);const forbidden=await a.request.post(base+'/wp-admin/admin-post.php',{form:{action:'tinyjpfont_dismiss_upgrade'}});assert.equal(forbidden.status(),403);
console.log('PASS: dashboard/posts/settings, no duplicate, single #_wpnonce and Classic autosave with notice, persistent dismissal, invalid nonce, author permissions');
}finally{if(!classicWasActive){php('require_once ABSPATH."wp-admin/includes/plugin.php";deactivate_plugins("classic-editor/classic-editor.php");');}php('$u=get_user_by("login","audit-admin");$v=json_decode('+JSON.stringify(saved)+',true);if($v===""){delete_user_meta($u->ID,"tinyjpfont_500_notice_dismissed");}else{update_user_meta($u->ID,"tinyjpfont_500_notice_dismissed",$v);}');await b.close();}
