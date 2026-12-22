// 422: real-clip gates in isolation. Native gameplay A/B lives in game_sovalye_kalkan422.py.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),THREE=require('../../vendor/three-r147/build/three.min.js');
const src=fs.readFileSync(path.join(__dirname,'../../src/js/x/422_sovalye_kalkan.js'),'utf8');
const names=JSON.parse(src.match(/const names=(\[.+?\]);/)[1]);
const sk=Object.freeze({key:'s_kalkan',anim:'swing'}),ctl={};
function probe(f,change=()=>{}){
 const root=new THREE.Group(),bones=[...names,'pelvis','thigh_l','thigh_r','foot_l','foot_r'].map(n=>({n,b:new THREE.Bone()}));
 root.add(...bones.map(x=>x.b));
 const K={s:root,bones},r={kg170:K,wm10:'sword',handR:{},elbowL:{}};
 r.weapon={visible:true,parent:r.handR};r.shield={visible:true,parent:r.elbowL,children:[{}]};
 const build=(i)=>{const arm=new THREE.Group(),el=new THREE.Group(),hand=new THREE.Group();
  arm.add(el);el.add(hand);return [arm,el,hand,bones[i].b];};
 K.grip={L:build(8),R:build(5)};K.gp0=[[K.grip.L[1],new THREE.Vector3()]];
 r.shield.parent=r.elbowL=K.grip.L[1];r.weapon.parent=r.handR=K.grip.R[2];
 const dash={s:{sk},t:.24*(1-f),hit:new Set(),dx:0,dz:1};
 const p={cls:'sovalye',rig:r,actSk:sk,act:sk.anim,dashS:dash,actStamp:42,actContactStamp07:42,eq:{weapon:{base:'Kül Kılıcı'}}};
 let count=0;
 const c=vm.createContext({THREE,atob,P:p,SKILLS:{s_kalkan:sk},MODE:'play',LOW:false,enabled173:()=>true,
  SET:{},KOR182:{reduce:{matches:false}},CLS17:{on:true},VK72:{},CHG10:{},Z:{kind:'dungeon'},
  u170:()=>{count++;return ctl},ease180:x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},
  quat173:(q,t,i)=>q.set(t[i],t[i+1],t[i+2],t[i+3]).normalize()});
 change(c,p,r,K,dash);
 vm.runInContext(src,c);
 Object.freeze(p);Object.freeze(dash);Object.freeze(r);
 const snap=()=>bones.map(({b})=>b.quaternion.toArray());
 const before=snap();assert.equal(c.u170(r),ctl);assert.equal(count,1);
 const after=snap();assert.deepEqual(before.slice(names.length),after.slice(names.length));
 assert.equal(dash.hit.size,0);
 for(const q of after)assert.ok(q.every(Number.isFinite)&&Math.abs(Math.hypot(...q)-1)<1e-6);
 return after.map((q,i)=>q.some((x,j)=>x!==before[i][j])).filter(Boolean).length;
}
for(const f of [.17,.39,.76])assert.equal(probe(f),11);
for(const f of [-.1,0,1,1.1,NaN])assert.equal(probe(f),0);
const vetoes=[
 c=>c.LOW=true,c=>c.KOR182.reduce.matches=true,c=>c.SET.nf12=true,c=>c.SET.motion180=false,
 c=>c.enabled173=()=>false,c=>c.CLS17.on=false,c=>c.VK72.preview=true,c=>c.CHG10.on=true,
 c=>c.Z.kind='town',c=>c.MODE='menu',c=>c.P.cls='avci',c=>c.P.act='rollstrike',
 c=>c.P.actSk={},c=>c.P.dead=true,c=>c.P.dashS=null,c=>c.P.roll=.3,c=>c.P.hurt=.2,
 c=>c.P.ail={frozen:1},c=>c.P.actStamp++,c=>c.P.eq.weapon.base='Yedinci Kor',
 (c,p,r)=>r.shield.visible=false,(c,p,r)=>r.shield.parent={},(c,p,r)=>r.weapon.visible=false,
 (c,p,r)=>r.weaponL10={visible:true},(c,p,r,K)=>K.s.visible=false,(c,p,r,K)=>K.bones[3].n='other',
 (c,p,r,K,d)=>d.back=true,(c,p,r,K,d)=>d.s.sk={},c=>c.P.whirl={},c=>c.P.leap={},(c,p,r,K)=>K.gp0=null,(c,p,r,K)=>K.grip.R=null];
for(const v of vetoes)assert.equal(probe(.39,v),0,String(v));
console.log('422 · 3 phases, 11 tracks, 5 time guards and '+vetoes.length+' exclusions OK');
