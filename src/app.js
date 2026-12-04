(function () {
'use strict';
function el(id){return document.getElementById(id);}
var video=el('video'), channels=[], activeRequest=null, generation=0, lines=[], full=false, currentId='', noticeTimer=null, epg=[], epgRequest=null, logoQueue=[], logoBusy=0, logoEpoch=0;
function log(message){lines.push(new Date().toLocaleTimeString()+' '+message);if(lines.length>100){lines.shift();}el('log').textContent=lines.join('\n');el('log').scrollTop=el('log').scrollHeight;}
function status(message){el('status').textContent=message;log(message);}
function base(){var s=el('server').value.replace(/^\s+|\s+$/g,'').replace(/\/+$/,'');if(!/^https?:\/\/[^\s/?#@]+(?::[0-9]+)?$/i.test(s)){throw new Error('Enter an HTTP(S) server origin including port');}return s;}
function request(path,done,raw){var x=new XMLHttpRequest(), token=generation;try{x.open('GET',base()+path,true);if(el('user').value){x.setRequestHeader('Authorization','Basic '+btoa(unescape(encodeURIComponent(el('user').value+':'+el('password').value))));}x.timeout=12000;x.onload=function(){if(token!==generation){return;}if(x.status<200||x.status>=300){done(new Error('HTTP '+x.status));return;}try{var data=raw?x.responseText:JSON.parse(x.responseText); }catch(e){done(e);return;}done(null,data);};x.onerror=function(){if(token===generation){done(new Error('Network/CORS error'));}};x.ontimeout=function(){if(token===generation){done(new Error('Timeout'));}};activeRequest=x;x.send();}catch(e){done(e);}}
function saveSettings(){try{localStorage.setItem('veylo.server',base());localStorage.setItem('veylo.user',el('user').value);if(el('remember').checked){localStorage.setItem('veylo.password',el('password').value);localStorage.setItem('veylo.remember','1');}else{localStorage.removeItem('veylo.password');localStorage.removeItem('veylo.remember');}}catch(e){log('Settings not saved: '+e.message);}}
function connect(){generation++;if(activeRequest){activeRequest.abort();}stop();channels=[];currentId='';epg=[];if(epgRequest){epgRequest.abort();}el('nowTitle').textContent='Choose a channel';renderEpg();el('channel').innerHTML='';renderChannels();status('Connecting...');
request('/api/channel/grid?start=0&limit=10000',function(err,data){if(err){status('Connection failed: '+err.message);return;}saveSettings();channels=data.entries||[];channels.sort(function(a,b){return Number(a.number||0)-Number(b.number||0)||String(a.name).localeCompare(String(b.name));});for(var i=0;i<channels.length;i++){var o=document.createElement('option');o.value=channels[i].uuid;o.textContent=(channels[i].number||'')+' '+channels[i].name;el('channel').appendChild(o);}renderChannels();status('Loaded '+channels.length+' channels');if(el('settingsPanel').className==='modal open'){closeSettings();}request('/api/profile/list',function(e,d){if(e){log('Profile discovery unavailable: '+e.message);return;}var a=d.entries||[];var names=[];for(var j=0;j<a.length;j++){names.push(a[j].val||a[j].name||a[j].key);}log('Profiles: '+names.join(', '));});});}
function stop(){video.pause();video.removeAttribute('src');while(video.firstChild){video.removeChild(video.firstChild);}video.load();status('Stopped; stream closed by client');}
function start(url){stop();var mime=el('mime').value;if(mime){var source=document.createElement('source');source.src=url;source.type=mime;source.addEventListener('error',function(){status('Source error; try automatic MIME');});video.appendChild(source);}else{video.src=url;}video.load();status('Opening native stream');try{var p=video.play();if(p&&p.catch){p.catch(function(){status('Play rejected');});}}catch(e){status('Play failed: '+e.message);}}
function play(){
generation++;if(activeRequest){activeRequest.abort();}stop();
var direct=el('override').value.replace(/^\s+|\s+$/g,'');
if(direct){if(!/^https?:\/\//i.test(direct)){status('Invalid direct URL');return;}start(direct);return;}
var id=el('channel').value, profile=el('profile').value||'pass';
if(!id){status('Select a channel first');return;}
currentId=id;epg=[];updateSelection();renderEpg();fetchEpg();showNotice();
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
function selectedIndex(){return el('channel').selectedIndex;}
function logoUrl(c){var s=c.icon_public_url||c.icon||c.channelIcon||'';if(typeof s!=='string'){return '';}if(/^imagecache\//.test(s)){s='/'+s;}if(s.charAt(0)==='/'&&s.charAt(1)!=='/'){return base()+s;}if(/^https?:\/\//i.test(s)){return s;}return '';}
function pumpLogos(){while(logoBusy<3&&logoQueue.length){loadLogo(logoQueue.shift());}}
function loadLogo(job){logoBusy++;var x=new XMLHttpRequest(),done=false;function finish(){if(done){return;}done=true;logoBusy--;pumpLogos();}try{x.open('GET',job.url,true);if(job.url.indexOf(base()+'/')===0&&el('user').value){x.setRequestHeader('Authorization','Basic '+btoa(unescape(encodeURIComponent(el('user').value+':'+el('password').value))));}x.responseType='blob';x.timeout=10000;x.onload=function(){if(job.epoch===logoEpoch&&x.status>=200&&x.status<300&&x.response&&/^image\//i.test(x.response.type)){var u=URL.createObjectURL(x.response);job.img.onload=function(){URL.revokeObjectURL(u);job.img.style.visibility='visible';};job.img.onerror=function(){URL.revokeObjectURL(u);};job.img.src=u;}finish();};x.onerror=finish;x.ontimeout=finish;x.onabort=finish;x.send();}catch(e){finish();}}
function putLogo(c,img){try{var u=logoUrl(c);if(!u){return;}if(u.indexOf(base()+'/')===0){logoQueue.push({url:u,img:img,epoch:logoEpoch});pumpLogos();}else{img.onload=function(){img.style.visibility='visible';};img.src=u;}}catch(e){}}
function renderChannels(){logoEpoch++;logoQueue=[];var list=el('channelList');list.innerHTML='';el('count').textContent=channels.length?channels.length+' channels available':'Connect to TVHeadend';for(var i=0;i<channels.length;i++){(function(index){var c=channels[index],b=document.createElement('button'),n=document.createElement('span');b.className='channelRow';b.id='row'+index;n.className='num';n.textContent=c.number||'';b.appendChild(n);var img=document.createElement('img');img.className='logo';img.alt='';img.style.visibility='hidden';b.appendChild(img);putLogo(c,img);b.appendChild(document.createTextNode(c.name||'Channel'));b.onfocus=function(){el('channel').selectedIndex=index;};b.onclick=function(){el('channel').selectedIndex=index;play();};list.appendChild(b);}(i));}updateSelection();}
function updateSelection(){for(var i=0;i<channels.length;i++){var row=el('row'+i);if(row){row.className='channelRow'+(channels[i].uuid===currentId?' active':'');}if(channels[i].uuid===currentId){el('nowTitle').textContent=channels[i].name;}}}
function timeLabel(t){var d=new Date(Number(t)*1000);return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);}
function renderEpg(){var now=Math.floor(Date.now()/1000),cur=null,next=null;for(var i=0;i<epg.length;i++){var e=epg[i];if(Number(e.start)<=now&&Number(e.stop)>now){cur=e;}else if(Number(e.start)>now&&!next){next=e;}}
var title=cur?cur.title:'No current programme information', timing=cur?timeLabel(cur.start)+' – '+timeLabel(cur.stop):'', upcoming=next?timeLabel(next.start)+'  '+next.title:'No upcoming programme information', p=cur?Math.max(0,Math.min(100,(now-cur.start)*100/(cur.stop-cur.start))):0;
el('epgTitle').textContent=title;el('epgTime').textContent=timing;el('epgNext').textContent=upcoming;el('epgProgress').style.width=p+'%';el('osdTitle').textContent=title;el('osdTime').textContent=timing;el('osdNext').textContent=upcoming;el('osdProgress').style.width=p+'%';el('osdChannel').textContent=el('nowTitle').textContent;
var list=el('epgList');list.innerHTML='';for(var k=0;k<Math.min(epg.length,12);k++){var row=document.createElement('div');row.textContent=timeLabel(epg[k].start)+' – '+timeLabel(epg[k].stop)+'   '+epg[k].title;list.appendChild(row);}}
function fetchEpg(){if(!currentId){return;}if(epgRequest){epgRequest.abort();}var id=currentId,x=new XMLHttpRequest();epgRequest=x;try{x.open('GET',base()+'/api/epg/events/grid?channel='+encodeURIComponent(id)+'&limit=20&sort=start&dir=ASC',true);if(el('user').value){x.setRequestHeader('Authorization','Basic '+btoa(unescape(encodeURIComponent(el('user').value+':'+el('password').value))));}x.timeout=10000;x.onload=function(){if(id!==currentId||epgRequest!==x){return;}if(x.status!==200){log('EPG HTTP '+x.status);return;}try{epg=JSON.parse(x.responseText).entries||[];epg.sort(function(a,b){return Number(a.start)-Number(b.start);});renderEpg();}catch(e){log('EPG parse error');}};x.onerror=function(){log('EPG network error');};x.send();}catch(e){log('EPG unavailable');}}
function showNotice(){if(!full){return;}renderEpg();var box=el('fullNotice');box.className='fullNotice visible';clearTimeout(noticeTimer);noticeTimer=setTimeout(function(){box.className='fullNotice';},5500);}
setInterval(function(){if(currentId&&!document.hidden){renderEpg();}},15000);
setInterval(function(){if(currentId&&!document.hidden){fetchEpg();}},120000);
function switchChannel(delta){if(!channels.length){return;}var i=selectedIndex();for(var j=0;j<channels.length;j++){if(channels[j].uuid===currentId){i=j;break;}}i=(i+delta+channels.length)%channels.length;el('channel').selectedIndex=i;play();if(!full&&el('row'+i)){el('row'+i).focus();}}
function openSettings(){if(full){toggleFull();}el('settingsPanel').className='modal open';el('settingsPanel').setAttribute('aria-hidden','false');el('server').focus();}
function closeSettings(){el('settingsPanel').className='modal';el('settingsPanel').setAttribute('aria-hidden','true');if(channels.length){el('row'+Math.max(0,selectedIndex())).focus();}else{el('settingsButton').focus();}}
el('settingsButton').onclick=openSettings;el('closeSettings').onclick=closeSettings;

function toggleFull(){full=!full;document.body.className=full?'full':'';if(full){el('exitfull').focus();showNotice();}else{el('fullNotice').className='fullNotice';el('full').focus();}}
function clock(){var d=new Date();el('clock').textContent=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);}clock();setInterval(clock,30000);
el('exitfull').onclick=function(){if(full){toggleFull();}};
video.addEventListener('click',function(){if(full){toggleFull();}});
el('remember').onchange=function(){if(!this.checked){try{localStorage.removeItem('veylo.password');localStorage.removeItem('veylo.remember');}catch(e){log('Could not clear saved password');}}};
var events=['loadstart','loadedmetadata','canplay','playing','waiting','stalled','pause','ended','error'];for(var i=0;i<events.length;i++){(function(name){video.addEventListener(name,function(){var msg='Video: '+name+' ready='+video.readyState+' network='+video.networkState;if(video.error){msg+=' error='+video.error.code;}if(name==='loadedmetadata'){msg+=' '+video.videoWidth+'x'+video.videoHeight;}log(msg);if(name==='playing'||name==='error'||name==='waiting'){el('status').textContent=msg;}});}(events[i]));}
el('connect').onclick=connect;el('play').onclick=play;el('stop').onclick=function(){generation++;if(activeRequest){activeRequest.abort();}stop();};el('full').onclick=toggleFull;
document.addEventListener('keydown',function(e){
var k=e.keyCode, target=document.activeElement, modal=el('settingsPanel').className==='modal open';
function consume(){e.preventDefault();e.stopPropagation();}
if(full){if(k===461||k===27||k===8||k===13||k===403){consume();toggleFull();}else if(k===413){consume();el('stop').onclick();toggleFull();}else if(k===33||k===427||k===38){consume();switchChannel(1);}else if(k===34||k===428||k===40){consume();switchChannel(-1);}else if(k===457||k===37||k===39){consume();showNotice();}return;}
if(modal){if(k===461||k===27){consume();closeSettings();return;}if(k===38||k===40){if(target.tagName==='SELECT'){return;}var fields=el('settingsPanel').querySelectorAll('input,select,button'),idx=-1;for(var j=0;j<fields.length;j++){if(fields[j]===target){idx=j;break;}}consume();fields[(idx+(k===40?1:-1)+fields.length)%fields.length].focus();}else if(k===39&&target.tagName==='SELECT'){consume();el('override').focus();}return;}
if(k===33||k===427){consume();switchChannel(1);return;}if(k===34||k===428){consume();switchChannel(-1);return;}
if(k===461||k===27){el('stop').onclick();return;}
var controls=[el('play'),el('full'),el('stop')],isRow=target.id&&/^row[0-9]+$/.test(target.id),i=selectedIndex();
if(isRow){if(k===38||k===40){consume();var n=i+(k===40?1:-1);if(n>=channels.length){el('settingsButton').focus();}else if(n>=0){el('row'+n).focus();}}else if(k===39){consume();controls[0].focus();}return;}
if(target===el('settingsButton')){if(k===38&&channels.length){consume();el('row'+(channels.length-1)).focus();}else if(k===39){consume();controls[0].focus();}return;}
for(var q=0;q<controls.length;q++){if(target===controls[q]){if(k===37&&q===0){consume();if(channels.length){el('row'+Math.max(0,i)).focus();}else{el('settingsButton').focus();}}else if(k===37||k===39){consume();controls[Math.max(0,Math.min(2,q+(k===39?1:-1)))].focus();}return;}}
},true);
document.addEventListener('visibilitychange',function(){if(document.hidden){generation++;if(activeRequest){activeRequest.abort();}stop();}});window.addEventListener('pagehide',stop);window.onerror=function(message,source,line){log('JS error: '+message+' line '+line);};
try{el('server').value=localStorage.getItem('veylo.server')||'';el('user').value=localStorage.getItem('veylo.user')||'';el('remember').checked=localStorage.getItem('veylo.remember')==='1';if(el('remember').checked){el('password').value=localStorage.getItem('veylo.password')||'';}}catch(e){log('Storage unavailable');}
log(navigator.userAgent);log('MPEG-TS capability: '+video.canPlayType('video/mp2t'));log('HLS capability: '+video.canPlayType('application/vnd.apple.mpegurl'));openSettings();if(el('remember').checked&&el('server').value){connect();}
}());