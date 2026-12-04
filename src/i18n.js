(function(){
'use strict';
var mode='auto',lang='en',system='',listeners=[];
function normalize(value){return String(value||'').toLowerCase().split(/[-_]/)[0];}
function browserLanguage(){return navigator.language||navigator.userLanguage||'en';}
function translate(key,args){var dict=window.VeyloLocales[lang]||window.VeyloLocales.en;var text=dict[key]||window.VeyloLocales.en[key]||key;return text.replace(/\{(\w+)\}/g,function(all,k){return args&&args[k]!==undefined?String(args[k]):all;});}
function update(){var chosen=mode==='auto'?normalize(system||browserLanguage()):mode;lang=window.VeyloLocales[chosen]?chosen:'en';document.documentElement.lang=lang;var nodes=document.querySelectorAll('[data-i18n]');for(var i=0;i<nodes.length;i++){nodes[i].textContent=translate(nodes[i].getAttribute('data-i18n'));}var labels=document.querySelectorAll('[data-i18n-label]');for(var j=0;j<labels.length;j++){labels[j].setAttribute('aria-label',translate(labels[j].getAttribute('data-i18n-label')));}for(var k=0;k<listeners.length;k++){listeners[k]();}}
function setMode(value){mode=value==='de'||value==='en'?value:'auto';try{localStorage.setItem('veylo.language',mode);}catch(e){}update();}
function detect(){if(window.PalmServiceBridge){try{var bridge=new PalmServiceBridge();window.VeyloLocaleBridge=bridge;bridge.onservicecallback=function(message){try{var result=JSON.parse(message),loc=result.settings&&result.settings.localeInfo&&result.settings.localeInfo.locales;if(loc&&loc.UI){system=loc.UI;if(mode==='auto'){update();}}}catch(e){}};bridge.call('luna://com.webos.settingsservice/getSystemSettings',JSON.stringify({keys:['localeInfo'],subscribe:true}));}catch(e){}}}
function date(value){var d=new Date(value);if(lang==='de'){return ('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+d.getFullYear();}return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function time(value){var d=new Date(value);return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);}
window.VeyloI18n={t:translate,set:setMode,mode:function(){return mode;},language:function(){return lang;},date:date,time:time,onChange:function(fn){listeners.push(fn);}};
try{mode=localStorage.getItem('veylo.language')||'auto';}catch(e){}if(mode!=='de'&&mode!=='en'){mode='auto';}update();detect();
}());
