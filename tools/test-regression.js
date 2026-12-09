'use strict';
var assert=require('assert'),codec=require('../service/codec'),Mux=require('../service/tsmux'),Decoder=require('../service/dvbsub');
var count=0;
function test(name,fn){fn();count++;console.log('[OK] '+name);}
test('HTSP round trip and fragmented frames',function(){
 var payload={method:'subscribe',seq:42,zero:0,negative:-90000,raw:Buffer.from([0,255]),label:'Grüße'},messages=[],read=codec.reader(function(m){messages.push(m);}),encoded=codec.encode(payload);
 for(var i=0;i<encoded.length;i++){read(encoded.slice(i,i+1));}
 read(Buffer.concat([encoded,encoded]));
 assert.strictEqual(messages.length,3);Object.keys(payload).forEach(function(k){assert.deepStrictEqual(messages[0][k],payload[k]);});
});
test('HTSP malformed lengths rejected',function(){
 assert.throws(function(){codec.reader(function(){})(Buffer.from([0,16,0,1]));},/limit/);
 assert.throws(function(){codec.decode(Buffer.from([3,1,0,0,0,9,65]),false,0);},/length/);
});
test('MPEG-TS waits for keyframe and emits PAT, PMT and media',function(){
 var chunks=[],mux=new Mux([{index:1,type:'MPEG2VIDEO'},{index:2,type:'MPEG2AUDIO',language:'eng'},{index:3,type:'AC3',language:'deu'}],function(b){chunks.push(b);},false,{language:'de'});
 assert.strictEqual(mux.audio.index,3);
 mux.push({stream:1,frametype:'P',dts:0,pts:0,payload:Buffer.alloc(500,1)});assert.strictEqual(chunks.length,0);
 mux.push({stream:1,frametype:'I',dts:3600,pts:3600,payload:Buffer.alloc(500,1)});
 mux.push({stream:3,dts:3600,pts:3600,payload:Buffer.alloc(40,2)});
 var data=Buffer.concat(chunks),pids={},last={};
 assert.strictEqual(data.length%188,0);
 for(var i=0;i<data.length;i+=188){assert.strictEqual(data[i],0x47);var pid=((data[i+1]&31)<<8)|data[i+2],cc=data[i+3]&15;pids[pid]=true;if(last[pid]!==undefined){assert.strictEqual(cc,(last[pid]+1)&15);}last[pid]=cc;}
 [0,4096,256,257].forEach(function(pid){assert(pids[pid]);});
});
function segment(type,page,bytes){return Buffer.concat([Buffer.from([15,type,page>>8,page&255,bytes.length>>8,bytes.length&255]),Buffer.from(bytes)]);}
test('DVB empty display sets retain PTS and bounded queue',function(){
 var d=new Decoder({composition:1,ancillary:2});
 for(var i=0;i<20;i++){d.feed(Buffer.concat([segment(16,1,[5,0]),segment(128,1,[])]),i*90000);}
 assert.strictEqual(d.stats.errors,0);assert.strictEqual(d.frames.length,12);assert.strictEqual(d.frame.pts,19*90000);assert.strictEqual(d.frame.regions.length,0);
});
test('DVB region fill and malformed segment handling',function(){
 var d=new Decoder({composition:1,ancillary:2});
 d.feed(Buffer.concat([segment(16,1,[5,0,1,0,0,0,0,0]),segment(17,1,[1,8,0,2,0,2,12,0,1,0]),segment(128,1,[])]),90000);
 assert.strictEqual(d.stats.errors,0);assert.strictEqual(d.frame.regions.length,1);assert.deepStrictEqual(Buffer.from(d.frame.regions[0].pixels,'base64'),Buffer.from([1,1,1,1]));
 d.feed(Buffer.from([15,17,0,1,0,20,1]),0);assert.strictEqual(d.stats.errors,1);
});

test('Updater legacy HTTPS signature and lock recovery',function(){
 var https=require('https'),original=https.get,updater=require('../service/updater'),calls=0;
 try{
  https.get=function(options,callback){
   calls++;assert.strictEqual(arguments.length,2);assert.strictEqual(typeof callback,'function');
   assert.strictEqual(options.rejectUnauthorized,true);assert(Array.isArray(options.ca)&&options.ca.length>=50);
   assert.strictEqual(options.hostname,'api.github.com');assert.strictEqual(options.port,443);
   assert.strictEqual(options.path,'/repos/GodHunter/Veylo/releases/latest');
   assert.strictEqual(options.headers['User-Agent'],'Veylo-Updater');
   throw new TypeError('simulated legacy request failure');
  };
  assert.strictEqual(updater.start('999.0.0',{}).returnValue,true);
  assert.strictEqual(updater.status().update.stage,'error');
  assert(/simulated legacy request failure/.test(updater.status().update.errorText));
  assert.strictEqual(updater.start('999.0.0',{}).returnValue,true);
  assert.strictEqual(calls,2);
  assert.strictEqual(updater.status().update.stage,'error');
 }finally{https.get=original;}
});
test('Updater rejects installation without a verified pending package',function(){
 var updater=require('../service/updater');
 assert.strictEqual(updater.commit('999.0.0').returnValue,false);
 assert.strictEqual(typeof updater.relaunch,'undefined');
});
test('Server origin and authenticated artwork URL boundaries',function(){
 var source=require('fs').readFileSync(require('path').join(__dirname,'../src/app.js'),'utf8'),vm=require('vm'),context={};
 ['validServerOrigin','trustedArtworkUrl'].forEach(function(name){var line=source.split('\n').filter(function(s){return s.indexOf('function '+name+'(')===0;})[0];assert(line);vm.runInNewContext(line,context);});
 var origin='http://tvheadend.home.arpa:9981';
 assert(context.validServerOrigin(origin));assert(context.validServerOrigin('http://[::1]:9981'));
 ['http://host:0','http://host:65536','http://host@evil','http://host\\@evil','http://host/path','http://host?x','http://host:abc'].forEach(function(s){assert(!context.validServerOrigin(s),s);});
 assert(context.trustedArtworkUrl(origin,origin+'/imagecache/1'));
 [origin+'.evil/imagecache/1',origin+'@evil/imagecache/1',origin+'/\\evil',origin+'/a\nb','https://image.tmdb.org/t/p/w342/a.jpg','//evil/imagecache/1'].forEach(function(s){assert(!context.trustedArtworkUrl(origin,s),s);});
});
test('Updater invalid target and probe invalid port rejected',function(){
 var updater=require('../service/updater'),probe=require('../service/probe'),called=0;
 assert.strictEqual(updater.start('0.0.0',{}).returnValue,false);
 assert.strictEqual(updater.start('latest',{}).returnValue,false);
 probe({host:'localhost',port:'NaN'},function(r){called++;assert.strictEqual(r.returnValue,false);assert.strictEqual(r.errorText,'Invalid HTSP connection settings');});
 assert.strictEqual(called,1);
});
test('Remote transport and named key mapping preserves navigation codes',function(){
 var source=require('fs').readFileSync(require('path').join(__dirname,'../src/app.js'),'utf8'),vm=require('vm'),context={};
 var line=source.split('\n').filter(function(s){return s.indexOf('function remoteAction(')===0;})[0];assert(line);vm.runInNewContext(line,context);
 [[1056,'list'],[415,'play'],[19,'pause'],[413,'stop'],[412,'rewind'],[417,'forward'],[416,'record'],[458,'guide'],[457,'info']].forEach(function(row){assert.strictEqual(context.remoteAction(row[0],''),row[1]);});
 [13,37,38,39,40,461,403,404,405,406,427,428,48].forEach(function(k){assert.strictEqual(context.remoteAction(k,''),'');});
 [['MediaPlayPause','toggle'],['ChannelList','list'],['RecordedTV','dvr'],['LiveTV','live']].forEach(function(row){assert.strictEqual(context.remoteAction(0,row[0]),row[1]);});
});
test('Remote pointer transitions and duplicate LIST events',function(){
 var source=require('fs').readFileSync(require('path').join(__dirname,'../src/app.js'),'utf8'),vm=require('vm'),context={};
 ['remoteAction','remoteListDuplicate'].forEach(function(name){var line=source.split('\n').filter(function(s){return s.indexOf('function '+name+'(')===0;})[0];assert(line);vm.runInNewContext(line,context);});
 assert.strictEqual(context.remoteAction(1056,'List'),'list');
 assert.strictEqual(context.remoteAction(1057,'Info'),'');
 assert.strictEqual(context.remoteAction(40,'List'),'');
 assert.strictEqual(context.remoteAction(1537,'Unidentified'),'');
 assert.strictEqual(context.remoteAction(1537,'List'),'');
 assert(!context.remoteListDuplicate(0,100,false));
 assert(context.remoteListDuplicate(1000,1100,false));
 assert(context.remoteListDuplicate(1000,2000,true));
 assert(!context.remoteListDuplicate(1000,1400,false));
});
test('All static onclick targets exist before app initialization',function(){
 var fs=require('fs'),path=require('path'),html=fs.readFileSync(path.join(__dirname,'../src/index.html'),'utf8'),app=fs.readFileSync(path.join(__dirname,'../src/app.js'),'utf8'),boot=html.indexOf('<script src="app.js"'),match,re=/el\('([^']+)'\)\.onclick\s*=/g;
 assert(boot>=0);
 while((match=re.exec(app))){assert(html.slice(0,boot).indexOf('id="'+match[1]+'"')>=0,'Missing or late DOM binding: '+match[1]);}
 ['settingsChoicePanel','settingsChoiceList','seriesDeletePanel'].forEach(function(id){assert(html.slice(0,boot).indexOf('id="'+id+'"')>=0,id);});
});
test('Recording date picker clamps month and year boundaries',function(){
 var source=require('fs').readFileSync(require('path').join(__dirname,'../src/app.js'),'utf8'),vm=require('vm'),ctx={Date:Date};
 var line=source.split('\n').filter(function(s){return s.indexOf('function timerShiftDate(')===0;})[0];assert(line);vm.runInNewContext(line,ctx);
 var d=ctx.timerShiftDate(new Date(2026,0,31,20,15),1,1);assert.strictEqual(d.getMonth(),1);assert.strictEqual(d.getDate(),28);
 d=ctx.timerShiftDate(new Date(2024,1,29,20,15),0,1);assert.strictEqual(d.getDate(),28);
 d=ctx.timerShiftDate(new Date(2026,11,31,23,59),4,1);assert.strictEqual(d.getFullYear(),2027);assert.strictEqual(d.getHours(),0);
});
test('Global DVB subtitle visibility and language fallback',function(){
 var source=require('fs').readFileSync(require('path').join(__dirname,'../src/app.js'),'utf8'),vm=require('vm'),ctx={};
 var line=source.split('\n').filter(function(s){return s.indexOf('function subtitleAllowed(')===0;})[0];assert(line);vm.runInNewContext(line,ctx);
 var tracks=[{index:2,language:'de'},{index:3,language:'en'}];
 assert(!ctx.subtitleAllowed(false,'de',true,tracks,2,false));
 assert(ctx.subtitleAllowed(true,'de',false,tracks,2,false));
 assert(!ctx.subtitleAllowed(true,'de',false,tracks,3,false));
 assert(ctx.subtitleAllowed(true,'de',true,tracks,3,false));
 assert(ctx.subtitleAllowed(true,'de',false,tracks,3,true));
 assert(ctx.subtitleAllowed(true,'auto',false,tracks,3,false));
});
console.log(count+' regression tests passed');
