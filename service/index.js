'use strict';
var Service=require('webos-service'),probe=require('./probe'),service=new Service('com.veylo.tv.htsp'),busy=false;
service.register('probe',function(message){if(busy){message.respond({returnValue:false,errorText:'Probe already running'});return;}busy=true;try{probe(message.payload||{},function(result){busy=false;message.respond(result);});}catch(e){busy=false;message.respond({returnValue:false,errorText:'HTSP service error'});}});
