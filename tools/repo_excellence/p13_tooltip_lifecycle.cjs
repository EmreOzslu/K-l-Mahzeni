#!/usr/bin/env node
"use strict";
// Production tooltip IIFE in a deterministic DOM/event/timer model; no browser or save.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),crypto=require('node:crypto');
const source=fs.readFileSync(process.argv[2]||path.join(__dirname,'../../src/js/x/1076_ipucu.js'),'utf8');
function fixture(script=source){
 let now=1000,id=0,steps=0,closeCount=0;const jobs=new Map(), listeners=new Map(),cards=[];
 const add=(t,f)=>{if(!listeners.has(t))listeners.set(t,[]);listeners.get(t).push(f)};
 const emit=(t,e={})=>{for(const f of listeners.get(t)||[])f(e)};
 function timer(fn,delay,repeat){jobs.set(++id,{fn,at:now+delay,repeat:repeat?delay:0});return id}
 function advance(ms){const end=now+ms;for(;;){const next=[...jobs].sort((a,b)=>a[1].at-b[1].at||a[0]-b[0])[0];if(!next||next[1].at>end)break;const [i,j]=next;now=j.at;if(j.repeat)j.at+=j.repeat;else jobs.delete(i);assert(++steps<50000);j.fn()}now=end}
 const classes=()=>{const s=new Set();return{add:v=>s.add(v),remove:v=>s.delete(v),contains:v=>s.has(v)}};
 const target=(label,inPanel=true)=>({id:'',title:label,dataset:{},isConnected:true,offsetParent:{},classList:classes(),contains(e){return e===this},removeAttribute(k){if(k==='title')this.title=''},getBoundingClientRect(){return{left:100,top:100,bottom:120,width:35}},closest(s){if(s==='[title],[data-ip1076]')return this.title||this.dataset.ip1076?this:null;if(s==='#panel')return inPanel?this:null;return null}});
 const document={body:{appendChild(c){cards.push(c)}},documentElement:{addEventListener:add},addEventListener:add,querySelector(){return null},createElement(){return{classList:classes(),setAttribute(){},style:{},offsetWidth:100,offsetHeight:40}}};
 const ctx=vm.createContext({document,location:{search:''},SET:{ip1076:700},P:null,performance:{now:()=>now},innerHeight:800,innerWidth:1280,getComputedStyle:()=>({position:'static'}),T16:a=>a,esc:v=>v,addEventListener:add,setTimeout:(f,d)=>timer(f,d,false),setInterval:(f,d)=>timer(f,d,true),clearTimeout:i=>jobs.delete(i),clearInterval:i=>jobs.delete(i),closePanel:()=>{closeCount++},setHTML:()=>'',saveSet(){}});
 vm.runInContext(script+'\nglobalThis.api=IP1076;',ctx);
 const event=(t,e,opts={})=>emit(t,{target:e,pointerType:'touch',buttons:0,clientX:4,clientY:4,preventDefault(){},stopImmediatePropagation(){},...opts});
 return{api:ctx.api,target,advance,event,emit,close:()=>ctx.closePanel(),counts:()=>({timeouts:[...jobs.values()].filter(j=>!j.repeat).length,intervals:[...jobs.values()].filter(j=>j.repeat).length,listeners:[...listeners.values()].reduce((n,l)=>n+l.length,0),cards:cards.length,closeCount}),visible:()=>ctx.api.S.acik,owner:()=>ctx.api.S.el,steps:()=>steps};
}
function hoverCycle(script){const f=fixture(script),base=f.counts().listeners;for(let i=0;i<128;i++){
 const a=f.target('A'+i),b=f.target('B'+i);f.event('pointerover',a,{pointerType:'mouse'});f.advance(i?60:700);assert(f.visible());assert.equal(f.owner(),a);f.event('pointerover',b,{pointerType:'mouse'});f.advance(60);assert(f.visible());assert.equal(f.owner(),b);assert.equal(a.title,'A'+i);assert.equal(f.counts().intervals,1);f.close();assert.equal(f.counts().intervals,0);assert.equal(f.counts().timeouts,0);assert.equal(b.title,'B'+i);assert(!f.visible());f.advance(1)}
 assert.equal(f.counts().listeners,base);assert.equal(f.counts().cards,1);return{cycles:128,...f.counts(),callbacks:f.steps()}}
const normal=hoverCycle(source);
let negative=false;try{hoverCycle(source.replace(/(function kapat\(\)\{[^\n]*?)clearInterval\(S.yen\);/,'$1'))}catch(e){negative=true}assert(negative,'negative control must fail');
function normalTouch(){const f=fixture(),base=f.counts().listeners;let swallowed=0;for(let i=0;i<128;i++){
 const a=f.target('T'+i);f.event('pointerdown',a);f.advance(479);assert(!f.visible());f.advance(1);assert(f.visible());
 f.event('pointerup',a);f.event('click',a,{preventDefault(){swallowed++},stopImmediatePropagation(){}});f.advance(2199);assert(f.visible());f.advance(1);assert(!f.visible());assert.equal(a.title,'T'+i);assert.equal(f.counts().intervals,0);assert.equal(f.counts().timeouts,0);
 const b=f.target('Move');f.event('pointerdown',b);f.event('pointermove',b,{clientX:20});f.advance(480);assert(!f.visible());assert.equal(f.counts().timeouts,0);
 }
 assert.equal(swallowed,128);assert.equal(f.counts().listeners,base);return{cycles:128,swallowed,...f.counts(),callbacks:f.steps()}}
const normalTouchResult=normalTouch();
const touch=fixture(),a=touch.target('First'),b=touch.target('Second');
touch.event('pointerdown',a);touch.advance(480);assert(touch.visible());touch.event('pointerup',a);touch.advance(500);touch.event('pointerdown',b);touch.advance(480);assert(touch.visible());assert.equal(touch.owner(),b);touch.advance(1220);
const staleClose={visible:touch.visible(),secondStillHeld:true,expectedVisible:true,intervals:touch.counts().intervals,secondTitle:b.title};
touch.event('pointerup',b);touch.advance(2200);assert(!touch.visible());assert.equal(b.title,'Second');assert.equal(touch.counts().intervals,0);assert.equal(touch.counts().timeouts,0);staleClose.afterOwnReleaseClean=true;
const pending=fixture(),c=pending.target('Pending');pending.event('pointerdown',c);pending.advance(200);pending.close();c.isConnected=false;pending.advance(280);
const detached={visible:pending.visible(),titleRestored:c.title==='Pending',intervals:pending.counts().intervals,timeouts:pending.counts().timeouts};
const blur=fixture(),d=blur.target('Blur');blur.event('pointerdown',d);blur.advance(200);blur.emit('blur');blur.advance(280);
const blurPending={visible:blur.visible(),intervals:blur.counts().intervals,expectedVisible:false};
const red=staleClose.visible!==staleClose.expectedVisible||blurPending.visible!==blurPending.expectedVisible;
console.log(JSON.stringify({sourceSha256:crypto.createHash('sha256').update(source).digest('hex'),scope:'synthetic DOM/events, deterministic timer',normal,normalTouch:normalTouchResult,negativeControlDetected:negative,touchStaleClose:staleClose,detachedTarget:detached,blurPending,status:red?'REPRODUCED_DIAGNOSTIC_FAILURE':'PASS'},null,2));
if(red)process.exitCode=2;
