'use strict';
var Service=require('webos-service'),probe=require('./probe'),sync=require('./sync'),service=new Service('com.veylo.tv.htsp'),busy=false,activeSync=null,activeWarm=null,warm=require('./warm'),playback=require('./playback'),activePlayback=null;
var captureExport={returnValue:true,state:'idle',finished:true};
service.register('probe',function(message){
    var payload=message.payload||{},operation=payload.operation||'probe',replied=false;
    function reply(result){if(replied){return;}replied=true;result.serviceVersion=require('./package.json').version;result.operation=operation;message.respond(result);}
    if(operation==='captureSend'){if(!captureExport.finished){reply({returnValue:false,errorText:'Export already running'});return;}captureExport={returnValue:true,state:'sending',finished:false};reply({returnValue:true,state:'accepted'});setTimeout(function(){try{playback.captureSend(payload,function(r){captureExport=r;captureExport.finished=true;});}catch(e){captureExport={returnValue:false,finished:true,errorText:'Export exception: '+String(e.message||e)};}},0);return;}
    if(operation==='captureSendStatus'){var status={};Object.keys(captureExport).forEach(function(k){status[k]=captureExport[k];});if(!status.finished){status.stage=playback.captureSendStage();}reply(status);return;}
    if(operation==='captureArm'){reply(playback.captureArm());return;}
    if(operation==='captureStatus'){reply(playback.captureStatus());return;}
    if(operation==='captureRead'){reply(playback.captureRead(payload));return;}
    if(operation==='captureClear'){reply(playback.captureClear());return;}
    if(operation==='playbackWarmStart'){playback.warmStart(payload,reply);return;}
    if(operation==='playbackWarmStop'){playback.warmStop();reply({returnValue:true});return;}
    if(operation==='playbackStop'){if(activePlayback&&(!payload.session||activePlayback.session===payload.session)){activePlayback.stop();activePlayback=null;}reply({returnValue:true});return;}
    if(operation==='playbackDisconnect'){if(activePlayback&&(!payload.session||activePlayback.session===payload.session)){activePlayback.stop();activePlayback=null;playback.disconnect();}else if(!activePlayback){playback.disconnect();}reply({returnValue:true});return;}
    if(operation==='playbackStatus'){reply(activePlayback?activePlayback.stop.status():{returnValue:false,errorText:'No active playback'});return;}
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
