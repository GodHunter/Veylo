'use strict';
// Served only by the showcase server. Never included in src or the IPK.
(function(){
  const q=new URLSearchParams(location.search),lang=q.get('lang')==='de'?'de':'en',theme=q.get('theme')==='light'?'light':'dark';
  document.cookie='showcaseLanguage='+lang+'; path=/; SameSite=Strict';
  localStorage.setItem('veylo.server',location.origin);
  localStorage.setItem('veylo.user','');
  localStorage.removeItem('veylo.password');
  localStorage.setItem('veylo.remember','1');
  localStorage.setItem('veylo.language',lang);
  localStorage.setItem('veylo.theme',theme);
  localStorage.setItem('veylo.htspPlayback','0');
  localStorage.setItem('veylo.tmdb',JSON.stringify({enabled:false,key:'',language:'auto'}));
  localStorage.setItem('veylo.fastSwitch','0');
  const canvas=document.createElement('canvas');canvas.width=1920;canvas.height=1080;
  const ctx=canvas.getContext('2d');let frame=0;
  function paint(){
    const w=canvas.width,h=canvas.height,t=frame++/30;
    const g=ctx.createLinearGradient(0,0,0,h);g.addColorStop(0,'#274c69');g.addColorStop(.55,'#e1ac88');g.addColorStop(1,'#214c58');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    ctx.fillStyle='#ffdfab';ctx.beginPath();ctx.arc(1360,245,115,0,Math.PI*2);ctx.fill();
    function mountain(points,color){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,h);points.forEach(p=>ctx.lineTo(p[0],p[1]));ctx.lineTo(w,h);ctx.closePath();ctx.fill();}
    mountain([[0,700],[350,240],[620,650],[980,310],[1310,680],[1630,290],[1920,600]],'#304e60');
    mountain([[0,810],[420,440],[750,820],[1140,480],[1520,770],[1920,510]],'#173b4a');
    ctx.fillStyle='#13343f';ctx.fillRect(0,820,w,260);
    for(let i=0;i<20;i++){ctx.strokeStyle='rgba(183,218,214,.12)';ctx.lineWidth=2;ctx.beginPath();const y=830+i*12;ctx.moveTo(0,y);for(let x=0;x<=w;x+=40)ctx.lineTo(x,y+3*Math.sin(x/90+t+i));ctx.stroke();}
    ctx.fillStyle='rgba(255,255,255,.82)';ctx.font='600 25px Arial';ctx.textAlign='right';ctx.fillText('HORIZON  •  HD',w-65,65);
    ctx.font='18px Arial';ctx.fillText('VEYLO SHOWCASE · SYNTHETIC VIDEO',w-65,95);
    requestAnimationFrame(paint);
  }
  paint();
  // Preserve actual HTMLVideoElement playback/events. Substitute only mock stream URLs.
  const source=Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype,'src');
  const load=HTMLMediaElement.prototype.load;
  let stream=null;
  function isDemo(s){try{const u=new URL(s,location.href);return u.origin===location.origin&&/^\/(stream\/channel|dvrfile)\//.test(u.pathname);}catch(e){return false;}}
  function attach(video){if(!stream)stream=canvas.captureStream(25);video.muted=true;video.srcObject=stream;}
  if(source&&source.set)Object.defineProperty(HTMLMediaElement.prototype,'src',{configurable:true,enumerable:source.enumerable,get:source.get,set:function(s){if(this instanceof HTMLVideoElement&&isDemo(s)){attach(this);}else{this.srcObject=null;source.set.call(this,s);}}});
  HTMLMediaElement.prototype.load=function(){if(this instanceof HTMLVideoElement){const child=this.querySelector('source');if(child&&isDemo(child.src)){attach(this);return;}if(this.srcObject)return;}return load.call(this);};
  const remove=Element.prototype.removeAttribute;
  Element.prototype.removeAttribute=function(name){if(this instanceof HTMLVideoElement&&String(name).toLowerCase()==='src')this.srcObject=null;return remove.call(this,name);};
}());
