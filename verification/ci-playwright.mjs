// Stands in for @playwright/test in CI (PLAYWRIGHT_MODULE). Pages reach only the test site: the font host is
// answered with a small test font for the file names in assets/fonts.json, and any other host is blocked.
// Contexts ask for reduced motion: the page transitions of WordPress 7.1 and later can stop a headless browser from drawing.
import fs from 'node:fs';import path from 'node:path';
import * as playwright from '@playwright/test';
const here=import.meta.dirname;
const files=new Set(JSON.parse(fs.readFileSync(path.join(here,'../assets/fonts.json'))).map(f=>new URL(f.url).href));
const body={woff2:fs.readFileSync(path.join(here,'fixtures/box.woff2')),ttf:fs.readFileSync(path.join(here,'fixtures/box.ttf'))};
const cors={'access-control-allow-origin':'*'};
async function answer(route){
 const url=new URL(route.request().url());
 if(url.hostname!=='fonts.raspi0124.dev')return route.abort();
 if(files.has(url.origin+url.pathname))return route.fulfill({status:200,contentType:'font/'+url.pathname.split('.').pop(),headers:cors,body:body[url.pathname.split('.').pop()]});
 console.log('Unknown font file requested:',url.href);
 return route.fulfill({status:404,headers:cors,body:'not in assets/fonts.json'});
}
const routed=new WeakSet();
async function isolate(context){
 if(!routed.has(context)){routed.add(context);await context.route(url=>/^https?:$/.test(url.protocol)&&url.hostname!=='localhost',answer);
  // Requests lost on the way to the test site explain otherwise puzzling page errors. ERR_ABORTED is a page being left.
  context.on('requestfailed',r=>{const reason=r.failure()?.errorText;if(new URL(r.url()).hostname==='localhost'&&reason!=='net::ERR_ABORTED')console.log('Request failed:',reason,r.url());});
 }
 return context;
}
function wrap(type){
 return {launch:async options=>{
  const browser=await type.launch(options);const {newContext,newPage}=browser;
  browser.newContext=async options=>isolate(await newContext.call(browser,{reducedMotion:'reduce',...options}));
  browser.newPage=async options=>{const page=await newPage.call(browser,{reducedMotion:'reduce',...options});await isolate(page.context());return page;};
  return browser;
 }};
}
export const chromium=wrap(playwright.chromium),firefox=wrap(playwright.firefox),webkit=wrap(playwright.webkit);
