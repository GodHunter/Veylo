'use strict';
/* Usage: node tools/receive-capture.js <PC-LAN-IPv4> <TV-LAN-IPv4> */
var http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto'),net=require('net'),os=require('os');
var host=process.argv[2],tv=process.argv[3],port=8765,limit=8388608;
function privateIP(ip){if(!ip||net.isIP(ip)!==4){return false;}var p=ip.split('.').map(Number);return p[0]===10||(p[0]===172&&p[1]>=16&&p[1]<=31)||(p[0]===192&&p[1]===168);}
if(!privateIP(host)||!privateIP(tv)){console.error('Usage: node tools/receive-capture.js <PC-LAN-IPv4> <TV-LAN-IPv4>');console.error('Local IPv4 addresses:',Object.keys(os.networkInterfaces()).reduce(function(all,k){return all.concat(os.networkInterfaces()[k].filter(function(i){return privateIP(i.address);}).map(function(i){return i.address;}));},[]).join(', '));process.exit(1);}
var code=('000000'+(crypto.randomBytes(4).readUInt32BE(0)%1000000)).slice(-6),busy=false,complete=false,server,timer;
function close(){clearTimeout(timer);server.close();}
server=http.createServer(function(req,res){
var remote=(req.socket.remoteAddress||'').replace(/^::ffff:/,'');
console.log('HTTP request from '+remote+' · '+req.method+' · '+String(req.headers['content-length']||0)+' bytes');
function deny(status){res.writeHead(status,{'Connection':'close'});res.end();}
if(remote!==tv||req.method!=='POST'||req.url!=='/capture/'+code){deny(403);return;}
if(busy||complete){deny(409);return;}
var len=Number(req.headers['content-length']);if(!Number.isInteger(len)||len<188||len>limit||len%188||req.headers['content-type']!=='video/mp2t'){deny(400);return;}
busy=true;var chunks=[],bytes=0,ended=false,requestTimer=setTimeout(function(){req.destroy();},15000);
function cleanup(){if(ended){return;}ended=true;busy=false;clearTimeout(requestTimer);}
req.on('data',function(b){bytes+=b.length;if(bytes>len||bytes>limit){cleanup();req.destroy();return;}chunks.push(b);});
req.on('aborted',cleanup);req.on('error',cleanup);req.on('close',function(){if(!req.complete){cleanup();}});
req.on('end',function(){if(ended){return;}cleanup();if(bytes!==len){deny(400);return;}var data=Buffer.concat(chunks,bytes);for(var i=0;i<data.length;i+=188){if(data[i]!==0x47){deny(422);return;}}var filename=path.resolve('veylo-htsp-'+new Date().toISOString().replace(/[:.]/g,'-')+'.ts');try{fs.writeFileSync(filename,data,{flag:'wx'});}catch(e){console.error('Write failed:',e.message);deny(500);return;}complete=true;res.writeHead(201,{'Connection':'close'});res.end('Saved');console.log('Saved '+bytes+' bytes: '+filename);close();});
});
server.on('connection',function(socket){console.log('TCP connection from '+socket.remoteAddress);});
server.on('error',function(e){console.error(e.message);process.exitCode=1;clearTimeout(timer);});
server.listen(port,host,function(){console.log('Veylo capture receiver');console.log('PC IPv4: '+host+' | TV IPv4: '+tv+' | port: '+port);console.log('Receiver code: '+code);console.log('One capture only; expires in 5 minutes.');timer=setTimeout(function(){console.log('Receiver expired');close();},300000);});
