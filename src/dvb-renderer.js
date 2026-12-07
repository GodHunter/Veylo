/* DVB bitmap overlay for webOS 3 / ES5; independent of native video. */
(function(){
'use strict';
var canvas=document.getElementById('dvbSubtitleCanvas'),ctx=canvas&&canvas.getContext('2d'),busy=false,revision=-1,expires=0,lastBitmap=null,lastSession='',shownAt=0,shownPts=null,pendingClear=0;
var diag=window.veyloDvbDiag={polls:0,replies:0,frames:0,regions:0,opaque:0,visibleFrames:0,emptyFrames:0,peakOpaque:0,bitmap:'—',holdMs:0,ptsDelta:0,state:'idle',error:'',testUntil:0};
if(!canvas||!ctx){diag.error='Canvas unavailable';return;}
function hide(){ctx.clearRect(0,0,canvas.width,canvas.height);canvas.style.display='none';expires=0;pendingClear=0;shownAt=0;shownPts=null;}
function clear(){hide();revision=-1;}
function size(){var w=window.innerWidth||1280,h=window.innerHeight||720;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;clear();}}
function decode(s){var b=atob(s),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++){a[i]=b.charCodeAt(i);}return a;}
function render(f,preview){diag.frames++;if(!preview&&!f.regions.length){diag.emptyFrames++;if(shownAt){var delta=typeof f.pts==='number'&&typeof shownPts==='number'?(f.pts-shownPts)/90:0;diag.ptsDelta=Math.round(delta);var hold=delta>0?Math.max(800,Math.min(8000,delta)):1800;pendingClear=Math.min(expires||Infinity,shownAt+hold);diag.holdMs=Math.max(0,pendingClear-Date.now());if(pendingClear<=Date.now()){hide();}}return;}pendingClear=0;diag.regions=f.regions.length;diag.opaque=0;size();ctx.clearRect(0,0,canvas.width,canvas.height);var vw=f.width||720,vh=f.height||576,scale=Math.min(canvas.width/vw,canvas.height/vh),ox=(canvas.width-vw*scale)/2,oy=(canvas.height-vh*scale)/2;
for(var j=0;j<f.regions.length;j++){var r=f.regions[j],pixels=decode(r.pixels),pal={},off=document.createElement('canvas');if(r.w*r.h!==pixels.length||r.w*r.h>524288){continue;}
off.width=r.w;off.height=r.h;var c=off.getContext('2d'),img=c.createImageData(r.w,r.h);for(var z=0;z<r.colors.length;z++){pal[r.colors[z][0]]=r.colors[z];}
for(var i=0;i<pixels.length;i++){var rgba=pal[pixels[i]]||[0,0,0,0,0],n=i*4;img.data[n]=rgba[1];img.data[n+1]=rgba[2];img.data[n+2]=rgba[3];img.data[n+3]=rgba[4];if(rgba[4]){diag.opaque++;}}
c.putImageData(img,0,0);ctx.drawImage(off,ox+r.x*scale,oy+r.y*scale,r.w*scale,r.h*scale);}
if(diag.opaque){if(!preview){shownAt=Date.now();shownPts=f.pts;lastBitmap=f;diag.bitmap=f.regions.map(function(r){return r.x+','+r.y+' '+r.w+'x'+r.h;}).join(' / ');}diag.visibleFrames++;diag.peakOpaque=Math.max(diag.peakOpaque,diag.opaque);}else{diag.emptyFrames++;}canvas.style.display='block';diag.state='drawn';expires=Date.now()+Math.min(30,Math.max(1,f.timeout||5))*1000;}
function poll(){if(!window.veyloBootReady||typeof PalmServiceBridge==='undefined'){clear();return;}
if(diag.testUntil>Date.now()){return;}var video=document.getElementById('video'),session=window.veyloDvbSession?window.veyloDvbSession():'',active=session&&video&&(video.currentSrc||video.getAttribute('src')||video.querySelector('source'));if(session!==lastSession){lastSession=session;lastBitmap=null;diag.bitmap='—';clear();}if(!active){diag.state='no HTSP source';if(revision!==-1){clear();}return;}if(busy){return;}busy=true;diag.polls++;diag.state='request';
var b;try{b=new PalmServiceBridge();}catch(e){diag.error=String(e);busy=false;return;}var done=false,watch=setTimeout(function(){if(!done){done=true;busy=false;diag.error='Service timeout';}},1800);
b.onservicecallback=function(raw){if(done){return;}done=true;clearTimeout(watch);busy=false;try{diag.replies++;var r=JSON.parse(raw);if(diag.testUntil>Date.now()){return;}if(!window.veyloDvbSession||window.veyloDvbSession()!==session){clear();return;}if(!r.returnValue||r.operation!=='subtitleFrame'||!r.active){diag.state='no snapshot';diag.error=r.errorText||(!r.returnValue?'Service rejected request':'');clear();return;}diag.state='snapshot available';diag.error='';if(r.frame&&r.frame.revision!==revision){revision=r.frame.revision;render(r.frame);}}catch(e){diag.error=String(e);clear();}};
try{b.call('luna://com.veylo.tv.htsp/probe',JSON.stringify({operation:'subtitleFrame',session:session,since:revision}));}catch(e){done=true;clearTimeout(watch);busy=false;diag.error=String(e);}}
window.veyloDvbBitmapTest=function(){if(!lastBitmap){return false;}diag.testUntil=Date.now()+10000;render(lastBitmap,true);expires=diag.testUntil;return true;};
window.veyloDvbTest=function(){size();hide();diag.testUntil=Date.now()+8000;ctx.fillStyle='rgba(0,0,0,0.85)';ctx.fillRect(canvas.width*0.2,canvas.height*0.72,canvas.width*0.6,canvas.height*0.12);ctx.fillStyle='#fff';ctx.font=Math.round(canvas.height*0.045)+'px Arial';ctx.textAlign='center';ctx.fillText('VEYLO DVB CANVAS TEST',canvas.width/2,canvas.height*0.79);canvas.style.display='block';expires=diag.testUntil;revision=-1;};
window.addEventListener('resize',size);setInterval(function(){poll();if((pendingClear&&Date.now()>=pendingClear)||(expires&&Date.now()>expires)){hide();}},150);size();
}());
