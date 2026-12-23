'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../../src/js/x/932_konfor.js'),'utf8');
const a=source.indexOf(' const paint=render;'),b=source.indexOf(' function el(parent,tag',a);assert(a>=0&&b>a);
const candidate=source.slice(a,b),legacy=candidate.replace(/\/\/ The ordinary offline menus[\s\S]*?XK==='hub26'\);/,"return MODE==='play'&&!NET.on&&(PANEL==='inv'||PANEL==='skills'||PANEL==='set')&&panelOpen();");assert.notEqual(candidate,legacy);
function scenario(code,panel,{online=false,town=true,xk='',visible=true}={}){
 let frames=0,maps=0,ui=0,now=0,open=visible;const TOWN={},Z=town?TOWN:{};const c=vm.createContext({MODE:'play',PANEL:panel,XK:xk,NET:{on:online},Z,TOWN,flags:new Set(),dialog:null,document:{hidden:false},performance:{now:()=>now},panelOpen:()=>open,render:()=>frames++,drawMap:()=>maps++,oldMap:()=>maps++,addEventListener(){}});
 vm.runInContext(code,c);for(let i=0;i<60;i++){now=i*1000/60;c.render();if(i%12===0)c.drawMap();ui++;}
 const count={frames,maps,ui};c.PANEL=null;c.render();c.drawMap();assert.equal(frames,count.frames+1);assert.equal(maps,count.maps+1);return count;
}
for(const p of ['inv','skills','set'])assert.deepEqual(scenario(legacy,p),scenario(candidate,p));
for(const [p,opts]of [['pas',{}],['net',{}],['npc',{}],['x',{xk:'hub26'}]]){const x=scenario(legacy,p,opts),y=scenario(candidate,p,opts);assert.equal(x.frames,60);assert.equal(x.maps,5);assert(y.frames<=20&&y.frames>=16);assert.equal(y.maps,1);assert.equal(y.ui,60);console.log(p,x.frames,'→',y.frames,'background draws; UI callbacks unchanged');}
for(const [p,opts]of [['pas',{online:true}],['npc',{town:false}],['x',{xk:'studio'}],['inv',{visible:false}],[null,{}]])assert.deepEqual(scenario(legacy,p,opts),scenario(candidate,p,opts));
console.log('offline ordinary panel-only background budget; online, feature panels, closed panels, dungeon NPC and immediate reopen unchanged');
