/* DVB bitmap overlay for webOS 3 / ES5; independent of native video. */
(function(){
'use strict';
var canvas=document.getElementById('dvbSubtitleCanvas'),ctx=canvas&&canvas.getContext('2d'),busy=false,revision=-1,expires=0;
if(!canvas||!ctx){return;}
function hide(){ctx.clearRect(0,0,canvas.width,canvas.height);canvas.style.display='none';expires=0;}
function clear(){hide();revision=-1;}
function size(){var w=window.innerWidth||1280,h=window.innerHeight||720;if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;clear();}}
function decode(s){var b=atob(s),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++){a[i]=b.charCodeAt(i);}return a;}
function render(f){size();ctx.clearRect(0,0,canvas.width,canvas.height);var vw=f.width||720,vh=f.height||576,scale=Math.min(canvas.width/vw,canvas.height/vh),ox=(canvas.width-vw*scale)/2,oy=(canvas.height-vh*scale)/2;
for(var j=0;j<f.regions.length;j++){var r=f.regions[j],pixels=decode(r.pixels),pal={},off=document.createElement('canvas');if(r.w*r.h!==pixels.length||r.w*r.h>524288){continue;}
off.width=r.w;off.height=r.h;var c=off.getContext('2d'),img=c.createImageData(r.w,r.h);for(var z=0;z<r.colors.length;z++){pal[r.colors[z][0]]=r.colors[z];}
for(var i=0;i<pixels.length;i++){var rgba=pal[pixels[i]]||[0,0,0,0,0],n=i*4;img.data[n]=rgba[1];img.data[n+1]=rgba[2];img.data[n+2]=rgba[3];img.data[n+3]=rgba[4];}
c.putImageData(img,0,0);ctx.drawImage(off,ox+r.x*scale,oy+r.y*scale,r.w*scale,r.h*scale);}
canvas.style.display='block';expires=Date.now()+Math.min(30,Math.max(1,f.timeout||5))*1000;}
function poll(){if(!window.veyloBootReady||typeof PalmServiceBridge==='undefined'){clear();return;}
var video=document.getElementById('video'),active=video&&video.getAttribute('src')&&video.readyState>=2&&!video.paused;if(!active){if(revision!==-1){clear();}return;}if(busy){return;}busy=true;
var b=new PalmServiceBridge(),done=false,watch=setTimeout(function(){if(!done){done=true;busy=false;}},1800);
b.onservicecallback=function(raw){if(done){return;}done=true;clearTimeout(watch);busy=false;try{var r=JSON.parse(raw);if(!r.returnValue||!r.active){clear();return;}if(r.frame&&r.frame.revision!==revision){revision=r.frame.revision;render(r.frame);}}catch(e){clear();}};
try{b.call('luna://com.veylo.tv.htsp/probe',JSON.stringify({operation:'subtitleFrame',since:revision}));}catch(e){done=true;clearTimeout(watch);busy=false;}}
window.addEventListener('resize',size);setInterval(function(){poll();if(expires&&Date.now()>expires){hide();}},500);size();
}());
