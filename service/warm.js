'use strict';
var http=require('http'),https=require('https'),url=require('url');
module.exports=function(options,notify){
var origin=String(options.origin||''),id=String(options.id||''),user=String(options.username||''),password=String(options.password||''),request=null,response=null,closed=false,ready=false,timer=null,expiry=null;
var parsed=url.parse(origin);function finish(reason){if(closed){return;}closed=true;clearTimeout(timer);clearTimeout(expiry);if(response){response.destroy();}if(request){request.abort();}notify({returnValue:false,closed:true,errorText:reason||'Released'});}
if(!/^https?:\/\/[^\s/@]+$/i.test(origin)||!parsed.hostname||!(/^[a-f0-9]{32}$/i.test(id))||parsed.auth){finish('Invalid warm target');return function(){};}
var client=parsed.protocol==='https:'?https:http;
try{request=client.get({hostname:parsed.hostname,port:parsed.port||undefined,path:'/stream/channel/'+id+'?profile=pass&weight=10',headers:{Authorization:'Basic '+new Buffer(user+':'+password,'utf8').toString('base64'),'User-Agent':'Veylo-Prewarm'},agent:false},function(res){if(closed){res.destroy();return;}response=res;if(res.statusCode!==200){finish('HTTP '+res.statusCode);return;}res.on('data',function(chunk){if(!closed&&!ready&&chunk.length){ready=true;clearTimeout(timer);notify({returnValue:true,ready:true});}});res.on('end',function(){finish('Stream ended');});res.on('error',function(){finish('Stream error');});});request.on('error',function(){finish('Warm request failed');});timer=setTimeout(function(){finish('Warm timeout');},8000);expiry=setTimeout(function(){finish('Warm lease expired');},20000);}catch(e){finish('Warm request failed');}
return function(){finish();};
};
