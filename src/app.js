(function () {
'use strict';
function el(id){return document.getElementById(id);}
var video=el('video'), channels=[], activeRequest=null, generation=0, lines=[], full=false;
function log(message){lines.push(new Date().toLocaleTimeString()+' '+message);if(lines.length>100){lines.shift();}el('log').textContent=lines.join('\n');el('log').scrollTop=el('log').scrollHeight;}
function status(message){el('status').textContent=message;log(message);}
function base(){var s=el('server').value.replace(/^\s+|\s+$/g,'').replace(/\/+$/,'');if(!/^https?:\/\/[^\s/?#@]+(?::[0-9]+)?$/i.test(s)){throw new Error('Enter an HTTP(S) server origin including port');}return s;}
function request(path,done,raw){var x=new XMLHttpRequest(), token=generation;try{x.open('GET',base()+path,true);if(el('user').value){x.setRequestHeader('Authorization','Basic '+btoa(unescape(encodeURIComponent(el('user').value+':'+el('password').value))));}x.timeout=12000;x.onload=function(){if(token!==generation){return;}if(x.status<200||x.status>=300){done(new Error('HTTP '+x.status));return;}try{var data=raw?x.responseText:JSON.parse(x.responseText); }catch(e){done(e);return;}done(null,data);};x.onerror=function(){if(token===generation){done(new Error('Network/CORS error'));}};x.ontimeout=function(){if(token===generation){done(new Error('Timeout'));}};activeRequest=x;x.send();}catch(e){done(e);}}
function saveSettings(){try{localStorage.setItem('veylo.server',base());localStorage.setItem('veylo.user',el('user').value);if(el('remember').checked){localStorage.setItem('veylo.password',el('password').value);localStorage.setItem('veylo.remember','1');}else{localStorage.removeItem('veylo.password');localStorage.removeItem('veylo.remember');}}catch(e){log('Settings not saved: '+e.message);}}
function connect(){generation++;if(activeRequest){activeRequest.abort();}stop();channels=[];el('channel').innerHTML='';status('Connecting...');
request('/api/channel/grid?start=0&limit=10000',function(err,data){if(err){status('Connection failed: '+err.message);return;}saveSettings();channels=data.entries||[];channels.sort(function(a,b){return Number(a.number||0)-Number(b.number||0)||String(a.name).localeCompare(String(b.name));});for(var i=0;i<channels.length;i++){var o=document.createElement('option');o.value=channels[i].uuid;o.textContent=(channels[i].number||'')+' '+channels[i].name;el('channel').appendChild(o);}status('Loaded '+channels.length+' channels');request('/api/profile/list',function(e,d){if(e){log('Profile discovery unavailable: '+e.message);return;}var a=d.entries||[];var names=[];for(var j=0;j<a.length;j++){names.push(a[j].val||a[j].name||a[j].key);}log('Profiles: '+names.join(', '));});});}
function stop(){video.pause();video.removeAttribute('src');while(video.firstChild){video.removeChild(video.firstChild);}video.load();status('Stopped; stream closed by client');}
function start(url){stop();var mime=el('mime').value;if(mime){var source=document.createElement('source');source.src=url;source.type=mime;source.addEventListener('error',function(){status('Source error; try automatic MIME');});video.appendChild(source);}else{video.src=url;}video.load();status('Opening native stream');try{var p=video.play();if(p&&p.catch){p.catch(function(){status('Play rejected');});}}catch(e){status('Play failed: '+e.message);}}
function play(){
generation++;if(activeRequest){activeRequest.abort();}stop();
var direct=el('override').value.replace(/^\s+|\s+$/g,'');
if(direct){if(!/^https?:\/\//i.test(direct)){status('Invalid direct URL');return;}start(direct);return;}
var id=el('channel').value, profile=el('profile').value||'pass';
if(!id){status('Select a channel first');return;}
var path='/stream/channel/'+encodeURIComponent(id)+'?profile='+encodeURIComponent(profile);
if(!el('user').value){try{start(base()+path);}catch(e){status(e.message);}return;}
status('Requesting authenticated playlist...');
request('/playlist/ticket/channel/'+encodeURIComponent(id)+'?profile='+encodeURIComponent(profile),function(err,data){
if(err){status('Playlist request failed: '+err.message);return;}
var rows=data.split(/\r?\n/), stream='', origin=base();
for(var i=0;i<rows.length;i++){var line=rows[i].replace(/^\s+|\s+$/g,'');if(/^https?:\/\//i.test(line)||line.charAt(0)==='/'){stream=line;break;}}
if(!stream){status('Playlist contains no stream URL');return;}
if(stream.charAt(0)==='/'){stream=origin+stream;}
if(stream.indexOf(origin+'/stream/')!==0||!/[?&]ticket=[^&]+/.test(stream)){status('Playlist returned unexpected origin, stream path or missing ticket');return;}
log('Streaming ticket received');start(stream);
},true);
}
function toggleFull(){full=!full;document.body.className=full?'full':'';if(full){el('exitfull').focus();}else{el('full').focus();}}
el('exitfull').onclick=function(){if(full){toggleFull();}};
video.addEventListener('click',function(){if(full){toggleFull();}});
el('remember').onchange=function(){if(!this.checked){try{localStorage.removeItem('veylo.password');localStorage.removeItem('veylo.remember');}catch(e){log('Could not clear saved password');}}};
var events=['loadstart','loadedmetadata','canplay','playing','waiting','stalled','pause','ended','error'];for(var i=0;i<events.length;i++){(function(name){video.addEventListener(name,function(){var msg='Video: '+name+' ready='+video.readyState+' network='+video.networkState;if(video.error){msg+=' error='+video.error.code;}if(name==='loadedmetadata'){msg+=' '+video.videoWidth+'x'+video.videoHeight;}log(msg);if(name==='playing'||name==='error'||name==='waiting'){el('status').textContent=msg;}});}(events[i]));}
el('connect').onclick=connect;el('play').onclick=play;el('stop').onclick=function(){generation++;if(activeRequest){activeRequest.abort();}stop();};el('full').onclick=toggleFull;
document.addEventListener('keydown',function(e){var k=e.keyCode;if(full){if(k===461||k===27||k===8||k===13||k===415||k===403){e.preventDefault();e.stopPropagation();toggleFull();}else if(k===413){e.preventDefault();e.stopPropagation();stop();toggleFull();}return;}if(k===461||k===27){stop();return;}if(k===38||k===40){var nodes=document.querySelectorAll('.settings input,.settings select,.settings button'), index=-1;for(var j=0;j<nodes.length;j++){if(nodes[j]===document.activeElement){index=j;break;}}if(document.activeElement.tagName==='SELECT'&&!e.altKey){return;}nodes[(index+(k===40?1:-1)+nodes.length)%nodes.length].focus();e.preventDefault();}if(k===39&&document.activeElement.tagName==='SELECT'){el('profile').focus();e.preventDefault();}},true);
document.addEventListener('visibilitychange',function(){if(document.hidden){generation++;if(activeRequest){activeRequest.abort();}stop();}});window.addEventListener('pagehide',stop);window.onerror=function(message,source,line){log('JS error: '+message+' line '+line);};
try{el('server').value=localStorage.getItem('veylo.server')||'';el('user').value=localStorage.getItem('veylo.user')||'';el('remember').checked=localStorage.getItem('veylo.remember')==='1';if(el('remember').checked){el('password').value=localStorage.getItem('veylo.password')||'';}}catch(e){log('Storage unavailable');}
log(navigator.userAgent);log('MPEG-TS capability: '+video.canPlayType('video/mp2t'));log('HLS capability: '+video.canPlayType('application/vnd.apple.mpegurl'));el('server').focus();if(el('remember').checked&&el('server').value){connect();}
}());