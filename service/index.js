'use strict';
var Service=require('webos-service'),probe=require('./probe'),service=new Service('com.veylo.tv.htsp'),busy=false;
service.register('probe',function(message){if(busy){message.respond({returnValue:false,errorText:'Probe already running'});return;}busy=true;try{probe(message.payload||{},function(result){busy=false;result.serviceVersion=require('./package.json').version;message.respond(result);});}catch(e){busy=false;message.respond({returnValue:false,errorText:'HTSP service error'});}});

var sync=require('./sync'),activeSync=null;
service.register('syncStart',function(message){if(activeSync){message.respond({returnValue:false,errorText:'Synchronization already running'});return;}var state={stop:null};activeSync=state;var replied=false;function reply(result){if(!replied){replied=true;message.respond(result);}}try{state.stop=sync(message.payload||{},function(result){state.latest=result;if(result.closed){if(activeSync===state){activeSync=null;}reply({returnValue:false,errorText:result.errorText||'Synchronization stopped'});}else{reply(result);}});}catch(e){activeSync=null;reply({returnValue:false,errorText:'Synchronization failed'});}});
service.register('syncStatus',function(message){message.respond(activeSync?(activeSync.latest||{returnValue:true,stage:'Synchronizing',initial:false}):{returnValue:false,errorText:'No active synchronization'});});
service.register('syncStop',function(message){if(activeSync&&activeSync.stop){activeSync.stop();}activeSync=null;message.respond({returnValue:true});});
