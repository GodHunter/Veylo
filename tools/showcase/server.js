'use strict';
// Developer-only mock TVHeadend. No upstream network or real credentials.
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '../../src');
const port = Number(process.env.VEYLO_SHOWCASE_PORT || 8099);
const names = ['Horizon HD','Northlight','Studio One','Wild Earth','Cinema 8','Arena Sport','Culture HD','Discovery Bay','City News','Family Plus','Retro Vision','Ocean TV'];
const colors = ['#197b91','#4a588e','#a34d62','#367967','#9a6842','#4564ab','#7a538e','#387d8c','#9e4e45','#a77b32','#646a8c','#237d9a'];
const titles = ['Beyond the Horizon','Northern Lights','The Last Lighthouse','Wild Coast','A City at Night','Mountain Challenge','Inside the Orchestra','Deep Blue','Evening Report','The Secret Garden','Crossing Paths','Ocean Stories'];
const german = ['Hinter dem Horizont','Nordlichter','Der letzte Leuchtturm','Wilde Küste','Eine Stadt bei Nacht','Gipfelstürmer','Im Orchester','Tiefblau','Abendjournal','Der geheime Garten','Kreuzende Wege','Geschichten vom Meer'];
const id = n => n.toString(16).padStart(32,'0');
const channels = names.map((name,i)=>({uuid:id(i+1),number:i+1,name,icon:'/demo/logo/'+i+'.svg',tags:[i<6?'main':'more']}));
const anchor = Math.floor(Date.now()/1800000)*1800-600;
function events(lang) {
  const rows=[];
  channels.forEach((c,i)=>{
    for(let j=-1;j<48;j++){
      const n=(i+j+titles.length)%titles.length, start=anchor+j*3600;
      rows.push({eventId:10000+i*100+j+1,channelUuid:c.uuid,channelName:c.name,channelIcon:c.icon,start,stop:start+3600,title:(lang==='de'?german:titles)[n],subtitle:lang==='de'?'Eine Reise voller Entdeckungen':'A journey of discovery',description:lang==='de'?'Entdecken Sie außergewöhnliche Landschaften und faszinierende Geschichten. Eine eigens für die Veylo-Demo erstellte Beispielsendung.':'Explore extraordinary landscapes and compelling stories in this fictional programme created for the Veylo showcase.',genre:[n%4===0?16:n%4===1?35:n%4===2?64:21],image:'/demo/art/'+n+'.svg',hd:true});
    }
  });
  return rows.sort((a,b)=>a.start-b.start);
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));}
function art(n,logo){
  const c=colors[n%colors.length], label=esc(logo?names[n%names.length]:titles[n%titles.length]);
  if(logo)return '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180" viewBox="0 0 320 180"><rect width="320" height="180" rx="18" fill="'+c+'"/><path d="M25 92l36-48 36 48-36 45z" fill="#ffffff" opacity=".8"/><text x="110" y="100" font-family="Arial" font-size="24" font-weight="bold" fill="white">'+label+'</text></svg>';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="#10141c"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g)"/><circle cx="'+(780+n*25)+'" cy="210" r="95" fill="#f3cb93" opacity=".8"/><path d="M0 540L250 190 420 450 650 240 920 520 1110 300 1280 480V720H0Z" fill="#142d3d"/><path d="M0 620L360 410 640 590 900 390 1280 570V720H0Z" fill="#234e59"/><path d="M0 660L420 540 800 660 1280 530V720H0Z" fill="#10232c"/></svg>';
}
function send(res,status,type,body){res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(body);}
function json(res,data){send(res,200,'application/json; charset=utf-8',JSON.stringify(data));}
function grid(res,rows,q){const total=rows.length,start=Math.max(0,Number(q.get('start'))||0),limit=Math.min(10000,Math.max(1,Number(q.get('limit'))||250));json(res,{total,entries:rows.slice(start,start+limit)});}
function handler(req,res){
  const u=new URL(req.url,'http://127.0.0.1'), p=u.pathname,q=u.searchParams;
  if(req.method!=='GET'&&req.method!=='HEAD')return send(res,405,'application/json','{"error":"Read-only showcase"}');
  const lang=(req.headers.cookie||'').includes('showcaseLanguage=de')?'de':'en';
  const all=events(lang), now=Date.now()/1000;
  if(p==='/api/channel/grid')return grid(res,channels,q);
  if(p==='/api/channeltag/list')return grid(res,[{key:'main',val:lang==='de'?'Favoriten':'Featured'},{key:'more',val:lang==='de'?'Weitere Sender':'More channels'}],q);
  if(p==='/api/epg/events/grid'){
    let rows=all.filter(e=>e.stop>now-3600);
    if(q.has('channel'))rows=rows.filter(e=>e.channelUuid===q.get('channel'));
    if(q.get('mode')==='now')rows=rows.filter(e=>e.start<=now&&e.stop>now);
    if(q.has('contentType'))rows=rows.filter(e=>e.genre.some(g=>(g&240)===(Number(q.get('contentType'))&240)));
    if(q.has('title'))rows=rows.filter(e=>e.title.toLowerCase().includes(q.get('title').toLowerCase()));
    return grid(res,rows,q);
  }
  if(p==='/api/dvr/entry/grid_upcoming'||p==='/api/dvr/entry/grid_finished'){
    const finished=p.endsWith('finished');
    const rows=all.filter(e=>finished?e.stop<now:e.start>now+1800).slice(0,12).map((e,i)=>({...e,uuid:id(1000+i+(finished?100:0)),event_id:e.eventId,channel:e.channelUuid,channelname:e.channelName,disp_title:e.title,disp_description:e.description,sched_status:finished?'completed':'scheduled',filesize:finished?2200000000:0,enabled:true}));
    return grid(res,rows,q);
  }
  if(p==='/api/dvr/autorec/grid')return grid(res,[],q);
  if(p==='/comet/poll')return json(res,{messages:[{totaldiskspace:2000000000000,freediskspace:1380000000000}]});
  if(p.startsWith('/api/'))return send(res,404,'application/json','{"error":"Unsupported showcase endpoint"}');
  const m=p.match(/^\/demo\/(logo|art)\/(\d+)\.svg$/);
  if(m)return send(res,200,'image/svg+xml',art(Number(m[2])%names.length,m[1]==='logo'));
  if(p==='/demo/bootstrap.js')return send(res,200,'application/javascript',fs.readFileSync(path.join(__dirname,'bootstrap.js')));
  if(p==='/stream/channel/'+p.split('/').pop()||p.startsWith('/dvrfile/')){
    // The browser-only bootstrap supplies an original animated canvas stream.
    return send(res,204,'text/plain','');
  }
  if(p==='/'||p==='/index.html'){
    const html=fs.readFileSync(path.join(root,'index.html'),'utf8').replace('<head>','<head><script src="/demo/bootstrap.js"></script>');
    return send(res,200,'text/html; charset=utf-8',html);
  }
  if(p==='/icon.png'&&!fs.existsSync(path.join(root,'icon.png')))return send(res,200,'image/svg+xml','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#10141c"/><path d="M19 24L35 57 55 24" fill="none" stroke="#75e0ca" stroke-width="9" stroke-linecap="round"/><path d="M47 57L64 29" stroke="#73a7c4" stroke-width="5" stroke-linecap="round"/></svg>');
  const file=path.resolve(root,'.'+p);
  if(!file.startsWith(root+path.sep)||!['.js','.css','.png','.svg','.woff','.woff2'].includes(path.extname(file)))return send(res,404,'text/plain','Not found');
  const types={'.js':'application/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.woff':'font/woff','.woff2':'font/woff2'};
  fs.readFile(file,(err,data)=>err?send(res,404,'text/plain','Not found'):send(res,200,types[path.extname(file)],data));
}
const server=http.createServer(handler);
server.listen(port,'127.0.0.1',()=>console.log('Veylo Showcase: http://127.0.0.1:'+port+' (synthetic data, read-only)'));
