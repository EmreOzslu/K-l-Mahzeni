const fs=require('node:fs'), path=require('node:path'), vm=require('node:vm'), assert=require('node:assert/strict');
const base=process.argv[2]||'.';
const read=p=>fs.readFileSync(path.join(base,p),'utf8');
const part=(s,start,end)=>{const i=s.indexOf(start),j=s.indexOf(end,i+start.length);assert.ok(i>=0&&j>i);return s.slice(i,j);};
let n=0;
{
 const h=[],log=[];
 const c=vm.createContext({P:{dead:false},Z:{},MODE:'play',document:{createElement(){return {style:{setProperty(){}},classList:{add(){}},remove(){}};},body:{appendChild(){}}},setTimeout:(fn,t)=>h.push([fn,t]),sfx(){},flashFx(){},ringFx(){},console:{error(){log.push('error');}}});
 vm.runInContext(part(read('src/js/veri/59_music.js'),'let PWARP=','{const _pa=portalAct'),c);
 let ok=0;const go=()=>ok++, fire=()=>{for(const[f,t] of h.splice(0))f();};
 c.pwarp(go);c.pwarp(go);fire();assert.equal(ok,1);n++;
 c.pwarp(go);c.Z={};fire();assert.equal(ok,1);n++;
 c.pwarp(go);c.P={dead:false};fire();assert.equal(ok,1);n++;
 c.pwarp(go);c.P.dead=true;fire();assert.equal(ok,1);c.P.dead=false;n++;
 c.pwarp(go);c.MODE='title';fire();assert.equal(ok,1);c.MODE='play';n++;
 c.pwarp(()=>{throw Error('bad callback');});fire();assert.equal(log.length,1);c.pwarp(go);fire();assert.equal(ok,2);n++;
 const prior=c.document.body.appendChild;
 c.document.body.appendChild=()=>{throw Error('visual unavailable');};c.pwarp(go);
 assert.equal(ok,3);c.document.body.appendChild=prior;c.pwarp(go);fire();assert.equal(ok,4);n++;
}
{
 const a=[],m=[],c=vm.createContext({DZ:{grid:new Uint8Array(81),W:9,H:9,start:{x:1.5,z:1.5}},P:{ret:{x:4.5,z:4.5}},switchZone(z,p){a.push(p);},sfx(){},T16:x=>x,msg:x=>m.push(x),cellAt:(z,x,y)=>x>=0&&y>=0&&x<z.W&&y<z.H?z.grid[y*z.W+x]:1});
 vm.runInContext(part(read('src/js/cekirdek/10_main.js'),'function backPoint10','function townPortal'),c);
 c.returnToDungeon();assert.equal(a[0],c.P.ret);n++;
 c.DZ.grid[40]=1;c.returnToDungeon();assert.equal(a.at(-1),c.DZ.start);n++;
 c.P.ret={x:4.87,z:3.5};c.DZ.grid[32]=1;c.returnToDungeon();assert.equal(a.at(-1),c.DZ.start);n++;
 c.P.ret.x=Infinity;c.returnToDungeon();assert.equal(a.at(-1),c.DZ.start);n++;
 c.DZ.grid[10]=1;c.returnToDungeon();assert.equal(a.length,4);assert.equal(m.length,1);n++;
}
{
 const ev={};const c=vm.createContext({INP:{mDown:true,rDown:true,forceAtk:true,keys:{Space:true},hold:[true]},addEventListener:(k,f)=>ev[k]=f});
 vm.runInContext(part(read('src/js/arayuz/79_input.js'),'function reconcileMouse9','addEventListener(\'blur\''),c);
 ev.pointermove({isTrusted:true,pointerType:'mouse',buttons:3});assert.ok(c.INP.mDown&&c.INP.rDown);n++;
 ev.pointermove({isTrusted:false,pointerType:'mouse',buttons:0});assert.ok(c.INP.mDown&&c.INP.rDown);n++;
 ev.pointermove({isTrusted:true,pointerType:'touch',buttons:0});assert.ok(c.INP.mDown&&c.INP.rDown);n++;
 ev.pointermove({isTrusted:true,pointerType:'mouse',buttons:1});assert.ok(c.INP.mDown&&!c.INP.rDown);n++;
 ev.pointercancel({isTrusted:true,pointerType:'mouse',button:-1,type:'pointercancel'});
 assert.ok(!c.INP.mDown&&!c.INP.rDown&&!c.INP.forceAtk&&c.INP.keys.Space&&c.INP.hold[0]);n++;
}
{
 const n0=(opts={})=>Object.assign({hidden:false,classList:{contains:()=>false},getClientRects:()=>[1],style:{}},opts);
 const b=n0(),button=n0(),d=n0({querySelectorAll:()=>[button]});
 let t;const c=vm.createContext({BOON_OPEN:true,MODE:'play',document:{hidden:false,querySelectorAll:()=>[]},getComputedStyle:e=>e.style,$:k=>k==='#boonO'?b:d,setInterval:f=>{t=f;}});
 vm.runInContext(part(read('src/js/paket/99e_fix10.js'),'function boonChoiceVisible10','/* menü ve kale müziği'),c);
 t();assert.equal(c.BOON_OPEN,true);n++;
 b.hidden=true;t();assert.equal(c.BOON_OPEN,true);n++;
 d.hidden=true;t();assert.equal(c.BOON_OPEN,false);n++;
 d.hidden=false;button.style.visibility='hidden';c.BOON_OPEN=true;t();assert.equal(c.BOON_OPEN,false);n++;
 c.BOON_OPEN=true;c.document.hidden=true;t();assert.equal(c.BOON_OPEN,true);n++;
}
{
 const c=vm.createContext({P:{x:1.5,z:1.5,keys:0},Z:{inter:[],lights:[],group:{add(){}},alvl:3,exitIt:{hidden:true,g:{}},floor:3},
  chestMesh:()=>({scale:{setScalar(){}},position:{set(){}}}),blocked:(x,y)=>x>3.9&&x<4.1&&y>3.9&&y<4.1,
  sealRoute57:()=>true,ringFx(){},flashFx(){},sfx(){},lidOpen(){},sparks(){},rumble(){},lordStopsDescent46:()=>false,
  banner(){},chance:()=>false,R:(a,b)=>(a+b)/2,dropGold(){},save(){},after(){},ON:{emit(){}}});
 vm.runInContext(part(read('src/js/oynanis/08_events.js'),'function addGuardChest','function addVault'),c);
 c.addGuardChest(c.Z,2,2);assert.deepEqual([c.Z.inter[0].x,c.Z.inter[0].z],[2,2]);n++;
 c.addGuardChest(c.Z,4,4);assert.ok(!c.blocked(c.Z.inter[1].x,c.Z.inter[1].z));n++;
 c.openGuardChest({});assert.equal(c.P.keys,0);n++;
 const chest=c.Z.inter[1];c.openGuardChest(chest);c.openGuardChest(chest);assert.equal(c.P.keys,1);assert.equal(c.Z.exitIt.hidden,false);n++;
}
console.log('Emergency brake:',n,'checks passed.');
