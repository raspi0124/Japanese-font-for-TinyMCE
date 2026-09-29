import fs from 'node:fs';import assert from 'node:assert/strict';import {execFileSync} from 'node:child_process';
const {chromium}=await import('/home/codex/WS/raspi0124.dev/node_modules/@playwright/test/index.mjs');
const php=code=>execFileSync('docker',['compose','-p','tinyjpfont-matrix','-f','.verification/compose.json','exec','-T','wp71','php','-r','$_SERVER["HTTP_HOST"]="100.96.0.22:8895";require "/var/www/html/wp-load.php";'+code],{encoding:'utf8'});
const base='http://100.96.0.22:8895';const b=await chromium.launch({args:['--no-sandbox']});
const login=async name=>{const p=await b.newPage({viewport:{width:1440,height:1000}});await p.goto(base+'/wp-login.php');await p.locator('#user_login').fill(name);await p.locator('#user_pass').fill(fs.readFileSync('.verification/password','utf8').trim());await Promise.all([p.waitForURL('**/wp-admin/**'),p.locator('#wp-submit').click()]);return p;};
const saved=php('$u=get_user_by("login","audit-admin");echo json_encode(get_user_meta($u->ID,"tinyjpfont_500_notice_dismissed",true));');
try{
php('$u=get_user_by("login","audit-admin");delete_user_meta($u->ID,"tinyjpfont_500_notice_dismissed");');const p=await login('audit-admin');
for(const url of ['/wp-admin/','/wp-admin/edit.php','/wp-admin/admin.php?page=tinyjpfont']){await p.goto(base+url);assert.equal(await p.locator('.tinyjpfont-news').count(),1);}
await p.screenshot({path:'.verification/results/global-notice-settings.png'});await p.goto(base+'/wp-admin/');await p.screenshot({path:'.verification/results/global-notice-dashboard.png'});
const bad=await p.request.post(base+'/wp-admin/admin-post.php',{form:{action:'tinyjpfont_dismiss_upgrade',_wpnonce:'invalid'}});assert.equal(bad.status(),403);await p.reload();assert.equal(await p.locator('.tinyjpfont-news').count(),1);
await Promise.all([p.waitForURL(base+'/wp-admin/'),p.getByRole('button',{name:'このお知らせを閉じる'}).click()]);await p.reload();assert.equal(await p.locator('.tinyjpfont-news').count(),0);await p.goto(base+'/wp-admin/admin.php?page=tinyjpfont');assert.equal(await p.locator('.tinyjpfont-news').count(),0);
const a=await login('audit-author');assert.equal(await a.locator('.tinyjpfont-news').count(),0);const forbidden=await a.request.post(base+'/wp-admin/admin-post.php',{form:{action:'tinyjpfont_dismiss_upgrade'}});assert.equal(forbidden.status(),403);
console.log('PASS: dashboard/posts/settings, no duplicate, persistent dismissal, invalid nonce, author permissions');
}finally{php('$u=get_user_by("login","audit-admin");$v=json_decode('+JSON.stringify(saved)+',true);if($v===""){delete_user_meta($u->ID,"tinyjpfont_500_notice_dismissed");}else{update_user_meta($u->ID,"tinyjpfont_500_notice_dismissed",$v);}');await b.close();}
