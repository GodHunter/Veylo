'use strict';
const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
(async()=>{
 const origin='http://127.0.0.1:'+(process.env.VEYLO_SHOWCASE_PORT||8099);
 const width=Number(process.env.VEYLO_SHOWCASE_WIDTH||1920),height=width===3840?2160:1080;
 const browser=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});
 try{
 for(const lang of ['en','de'])for(const theme of ['dark','light']){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1});
  try{
   await context.route('**/*',route=>{const url=route.request().url();return url.startsWith(origin+'/')||url.startsWith('data:')||url.startsWith('blob:')?route.continue():route.abort();});
   const page=await context.newPage();
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   const dir=path.resolve(__dirname,'../../dist/showcase',lang,theme,width+'x'+height);fs.mkdirSync(dir,{recursive:true});
   const open=async()=>{await page.goto(origin+'/?lang='+lang+'&theme='+theme);await page.waitForFunction(()=>window.veyloBootReady&&!window.veyloBootFailed);await page.waitForFunction(()=>document.querySelectorAll('#channel option').length>0);await page.waitForFunction(()=>document.querySelector('#video').readyState>=2);await page.waitForTimeout(800);};
   const snap=async(name)=>{if(errors.length)throw Error(errors.join('; '));await page.waitForTimeout(900);await page.screenshot({path:path.join(dir,name+'.png')});console.log(lang,theme,name);};
   const menu=async()=>{await page.keyboard.press('Escape');await page.locator('#channelMenu.open').waitFor({state:'visible'});};
   await open();await page.waitForTimeout(6000);await snap('live');
   await page.locator('#video').click({position:{x:width/2,y:height/2}});await page.locator('#fullNotice.visible').waitFor();await snap('osd');
   await open();await menu();await snap('channels');
   await page.locator('#guideButton').click();await page.locator('#guidePanel.open').waitFor();await page.waitForFunction(()=>document.querySelector('#guideList').children.length>0);await snap('epg');
   await open();await menu();await page.locator('#discoverButton').click();await page.locator('#discoverPanel.open').waitFor();await page.waitForFunction(()=>document.querySelector('#discoverGrid').children.length>0);await snap('discover');
   await open();await menu();await page.locator('#dvrButton').click();await page.locator('#dvrPanel.open').waitFor();await page.waitForFunction(()=>document.querySelector('#dvrList').children.length>0);await snap('recordings');
   await open();await menu();await page.locator('#settingsButton').click();await page.locator('#settingsPanel.open').waitFor();await snap('settings');
  }finally{await context.close();}
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
