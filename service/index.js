'use strict';
var Service=require('webos-service'),probe=require('./probe'),sync=require('./sync'),service=new Service('com.veylo.tv.htsp'),busy=false,activeSync=null,activeWarm=null,warm=require('./warm'),playback=require('./playback'),activePlayback=null;
service.register('probe',function(message){
    var payload=message.payload||{},operation=payload.operation||'probe',replied=false;
    function reply(result){if(replied){return;}replied=true;result.serviceVersion=require('./package.json').version;result.operation=operation;message.respond(result);}
    if(operation==='shutdownPlayback'){var errors=[];function cleanup(fn){try{fn();}catch(e){errors.push(String(e));}}var p=activePlayback,w=activeWarm,s=activeSync;activePlayback=null;activeWarm=null;activeSync=null;cleanup(function(){if(p){p.stop();}});cleanup(function(){playback.disconnect();});cleanup(function(){playback.warmStop();});cleanup(function(){if(w&&w.stop){w.stop();}});cleanup(function(){if(s&&s.stop){s.stop();}});reply({returnValue:!errors.length,errorText:errors.join('; ')});return;}
    if(operation==='updateStart'){try{reply(require('./updater').start(String(payload.version||''),service));}catch(e){reply({returnValue:false,errorText:'Updater start: '+String(e)});}return;}
    if(operation==='updateStatus'){try{reply(require('./updater').status());}catch(e){reply({returnValue:false,errorText:'Updater status: '+String(e)});}return;}
    if(operation==='timeshiftStatus'||operation==='timeshiftSpeed'||operation==='timeshiftSkip'){if(!activePlayback||payload.session!==activePlayback.session){reply({returnValue:false,errorText:'Playback session changed'});return;}reply(operation==='timeshiftStatus'?playback.timeshiftStatus():operation==='timeshiftSkip'?playback.timeshiftSkip(payload):playback.timeshiftSpeed(payload));return;}
    if(operation==='playbackWarmStart'){playback.warmStart(payload,reply);return;}
    if(operation==='playbackWarmStop'){playback.warmStop();reply({returnValue:true});return;}
    if(operation==='playbackStop'){if(activePlayback&&(!payload.session||activePlayback.session===payload.session)){activePlayback.stop();activePlayback=null;}reply({returnValue:true});return;}
    if(operation==='playbackDisconnect'){if(activePlayback&&(!payload.session||activePlayback.session===payload.session)){activePlayback.stop();activePlayback=null;playback.disconnect();}else if(!activePlayback){playback.disconnect();}reply({returnValue:true});return;}
    if(operation==='subtitleFrame'){if(!activePlayback||payload.session&&payload.session!==activePlayback.session){reply({returnValue:true,active:false});return;}reply(activePlayback.stop.subtitleFrame(payload.since));return;}if(operation==='playbackStatus'){reply(activePlayback?activePlayback.stop.status():{returnValue:false,errorText:'No active playback'});return;}
    if(operation==='playbackStart'){if(activePlayback){activePlayback.stop();activePlayback=null;}if(activeWarm&&activeWarm.stop){activeWarm.stop();activeWarm=null;}try{var handle=playback(payload,reply);activePlayback={session:payload.session,stop:handle};}catch(e){reply({returnValue:false,errorText:'Playback initialization failed'});}return;}
    if(operation==='warmStop'){if(activeWarm&&activeWarm.stop){activeWarm.stop();}activeWarm=null;reply({returnValue:true});return;}
    if(operation==='warmStart'){if(activeWarm&&activeWarm.stop){activeWarm.stop();}var w={stop:null};activeWarm=w;try{w.stop=warm(payload,function(r){if(r.closed&&activeWarm===w){activeWarm=null;}reply(r);});}catch(e){activeWarm=null;reply({returnValue:false,errorText:'Warm failed'});}return;}
    if(operation==='probe'){
        if(busy){reply({returnValue:false,errorText:'Probe already running'});return;}
        busy=true;try{probe(payload,function(result){busy=false;reply(result);});}catch(e){busy=false;reply({returnValue:false,errorText:'HTSP service error'});}return;
    }
    if(operation==='syncStart'){
        if(activeSync){reply({returnValue:false,errorText:'Synchronization already running'});return;}
        var state={stop:null,latest:null};activeSync=state;
        try{state.stop=sync(payload,function(result){state.latest=result;if(result.closed){if(activeSync===state){activeSync=null;}reply({returnValue:false,stage:result.stage,errorText:result.errorText||'Synchronization stopped'});}else{reply(result);}});}catch(e){activeSync=null;reply({returnValue:false,errorText:'Synchronization failed'});}return;
    }
    if(operation==='syncStatus'){var current=activeSync?(activeSync.latest||{returnValue:true,stage:'Synchronizing',initial:false}):{returnValue:false,errorText:'No active synchronization'};var copy={};Object.keys(current).forEach(function(k){copy[k]=current[k];});reply(copy);return;}
    if(operation==='syncRead'||operation==='syncEpg'||operation==='syncBatch'){var handle=activeSync&&activeSync.stop;if(!handle||!handle.read){reply({returnValue:false,errorText:'No active synchronization'});return;}reply(operation==='syncRead'?handle.read():operation==='syncBatch'?handle.batch(payload.ids):handle.epg(payload.channelId));return;}
    if(operation==='syncStop'){if(activeSync&&activeSync.stop){activeSync.stop();}activeSync=null;reply({returnValue:true});return;}
    reply({returnValue:false,errorText:'Unsupported HTSP operation'});
});
