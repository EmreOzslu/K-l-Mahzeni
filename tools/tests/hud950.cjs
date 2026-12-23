#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),load=n=>fs.readFileSync(path.join(root,'src/js/x',n),'utf8');
const classes=new Set(['hud-mob']),listeners={};let toggles=0,combat=false,saves=0,oldMap=0,arcs=[];
const document={hidden:false,body:{classList:{contains:k=>classes.has(k),toggle(k,on){toggles++;on?classes.add(k):classes.delete(k);}}},addEventListener(k,f){listeners[k]=f;}};
const g={save(){},restore(){},beginPath(){arcs.push(['begin']);},arc(...a){arcs.push(['arc',...a]);},clip(){},moveTo(...a){arcs.push(['move',...a]);},lineTo(...a){arcs.push(['line',...a]);},stroke(){arcs.push(['stroke',this.strokeStyle,this.lineWidth]);}};
const box={Math,location:{search:''},document,SET:{},MODE:'play',P:{x:0,z:0,face:0},Z:{kind:'dungeon',inter:[]},PANEL:null,BOON_OPEN:false,XTICK:[],TOWN:{},DVS770:{acik:true,dovuste:()=>combat},addEventListener(k,f){listeners[k]=f;},drawMap(){oldMap++;return 42;},mmc:g,cam:{zoom:1},saveSet(){saves++;},T16:(a,b)=>a,nearestInter(){return this.base;},walkLine:()=>true};
vm.createContext(box);vm.runInContext(load('950_mobil_savas_hudu.js')+'\n'+load('951_savas_renk_dili.js')+'\n'+load('952_akilli_etkilesim.js')+'\nglobalThis.qa={HUD950,RENK951,SEC952};',box);
const {HUD950,RENK951,SEC952}=box.qa;
const tick=(n,dt=.1)=>{for(let i=0;i<n;i++)HUD950.tick(dt);};
let n=0;function ok(name,f){f();n++;console.log('PASS',name);}
ok('walking alone never engages combat emphasis',()=>{box.P.moving=3;tick(12);assert.equal(HUD950.S.on,false);});
ok('authoritative danger engages, no repeated class writes',()=>{combat=true;tick(2);assert(classes.has('savas950'));const t=toggles;tick(12);assert.equal(toggles,t);});
ok('hysteresis avoids flicker and restores outside battle',()=>{combat=false;tick(3);assert(HUD950.S.on);tick(12);assert(!HUD950.S.on);});
ok('panel, death, rotation, desktop, town and setting immediately clear',()=>{combat=true;
 for(const [before,after]of[[()=>{box.PANEL='inv'},()=>{box.PANEL=null}],[()=>{box.P.dead=true},()=>{box.P.dead=false}],[()=>{classes.add('km-landscape-blocked')},()=>{classes.delete('km-landscape-blocked')}],[()=>{classes.delete('hud-mob')},()=>{classes.add('hud-mob')}],[()=>{box.Z={kind:'town'}},()=>{box.Z={kind:'dungeon'}}],[()=>{box.SET.cbt67=false},()=>{box.SET.cbt67=true}]]){
  tick(2);assert(HUD950.S.on);before();HUD950.tick(.016);assert(!HUD950.S.on);after();
 }combat=false;});
ok('hidden tab clears focus, no player mutation',()=>{combat=true;tick(2);const p=JSON.stringify(box.P);document.hidden=true;listeners.visibilitychange();assert(!HUD950.S.on);document.hidden=false;assert.equal(JSON.stringify(box.P),p);combat=false;});
ok('default color language leaves native map exactly unchanged',()=>{assert.equal(box.drawMap(),42);assert.equal(oldMap,1);assert.equal(arcs.length,0);assert(!RENK951.on());});
ok('optional map marks only native range and nonelite hostiles, preserves canvas',()=>{box.SET.renk951=true;box.Z={kind:'dungeon',enemies:[{x:1,z:2,rar:0},{x:19,z:0,rar:0},{x:1,z:1,rar:2},{x:2,z:2,dead:true},{x:2,z:2,ally:true}],allies:[{x:3,z:2},{x:8,z:1,dead:true}]};
 assert.equal(box.drawMap(),42);assert.equal(oldMap,2);const moves=arcs.filter(a=>a[0]==='move');assert.equal(moves.length,3);assert(arcs.some(a=>a[0]==='arc'&&a[3]===89));assert.equal(arcs.filter(a=>a[0]==='stroke').length,2);RENK951.tick(.3);assert(classes.has('renk951'));
 box.SET.renk951=false;RENK951.tick(.3);assert(!classes.has('renk951'));assert.equal(saves,0);});
const it=(x,z,kind='chest',more={})=>({x,z,kind,r:2,label:'Test',act(){},...more}),p={x:0,z:0,face:0};
const clear=()=>true,behind=it(0,-1),ahead=it(0,1.2);
function choose(native,list,walk=clear){return SEC952.choose(native,{inter:list},p,walk);}
ok('faced safe destination wins a genuinely ambiguous tie',()=>{assert.equal(choose(behind,[behind,ahead]),ahead);});
ok('native target remains if not an actual near tie or unclear path',()=>{assert.equal(choose(behind,[behind,ahead],()=>false),behind);assert.equal(choose(behind,[behind,it(0,1.65)]),behind);});
ok('exact facing or native priority does not change',()=>{assert.equal(choose(ahead,[behind,ahead]),ahead);for(const k of ['portal','wp','device','tier','cchest','breach','stash','shrine','selvi','npc3']){const a=it(0,-1,k);assert.equal(choose(a,[a,ahead]),a)}});
ok('locked, hidden, used, unsafe and out-of-reach alternatives never steal action',()=>{for(const t of [{hidden:true},{used:true},{locked:true},{risk:true},{r:.5},{pactAltar13:true},{kind:'portal'},{kind:'stash'},{kind:'shrine'},{kind:'npc3',label:'Büyük Mahzen · in'},{g:{visible:false}}]){const a=it(0,1.2,'chest',t);assert.equal(choose(behind,[behind,a]),behind);}});
ok('ordinary dialogue remains eligible but NPC-marked gateways/activities do not',()=>{const a=it(0,1.2,'npc3',{label:'Tyra · konuş'}),b=it(0,1.2,'npc3',{label:'Kül Yarığı · aç'});assert.equal(choose(behind,[behind,a]),a);assert.equal(choose(behind,[behind,b]),behind);});
ok('selection performs only one route check and never executes an action',()=>{let checks=0,acts=0;const a=it(0,1.2,'chest',{act(){acts++}}),b=it(.1,1.22);assert.equal(choose(behind,[behind,a,b],()=>{checks++;return true}),a);assert.equal(checks,1);assert.equal(acts,0);});
console.log(n+' source assertions passed');
