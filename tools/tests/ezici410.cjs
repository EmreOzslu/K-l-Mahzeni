// 410 · Prova zamanı, parça bütünlüğü ve eski yolun güvenli kalması.
// Son GLB/avuç, kamera ve gerçek tetik: game_ezici410.py.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const read=f=>fs.readFileSync(path.resolve(__dirname,'../..',f),'utf8');
const c=vm.createContext({window:{},THREE,applyStance180:()=>173,atob});
vm.runInContext(read('editor/dovus-prova355.js'),c);
const ref=c.window.KMBattleStudies355.get('dovus_s_ezici_buyuk','sovalye');
assert.equal(ref.clip,'heavy');
const js=read('src/js/x/410_sovalye_ezici.js');
vm.runInContext(js.replace('return {step};','return {step,samples,joints,reach,track};'),c);
const api=vm.runInContext('EZICI410',c);
assert.equal(api.joints.length,12);
for(const [curve,n]of [[api.samples,12],[api.reach,4]]){
 assert.equal(curve[0][0],0);assert.equal(curve.at(-1)[0],100);
 let prev=-1;
 for(const row of curve){
  assert(row[0]>prev);prev=row[0];
  assert.equal(row.length,n*4+1);
  for(let k=1;k<row.length;k+=4)assert(Math.abs(Math.hypot(...row.slice(k,k+4))/32767-1)<.00004);
 }
}
for(const [phase]of ref.beats.slice(0,4))assert(api.samples.some(row=>row[0]===Math.round(phase*100)));
assert.equal(api.track.find(r=>r[0]===47)[0],Math.round(ref.beats[2][0]*100));
const skill={},W=new THREE.Group(),hand=new THREE.Group(),shoulder=new THREE.Group(),elbow=new THREE.Group();
shoulder.add(elbow);new THREE.Group().add(shoulder);hand.add(W);
const K={s:new THREE.Group()},Z={kind:'dungeon'},r={kg170:K,weapon:W,handR:hand,armR:shoulder,elbowR:elbow,wm10:'sword',m215:{showStamp:5,view:{act:'scene353_ezici_darbe'}}};
const P={cls:'sovalye',rig:r,act:'k_s_ezici',actSk:skill,actStamp:5,actContactStamp07:5,actContact07:.39,actDur:.62,actT:.40,eq:{weapon:{base:'Kül Kılıcı'}}};
let count=0;
Object.defineProperty(K,'bones',{get(){return {find:()=>{count++;return null;}}}});
Object.assign(c,{P,Z,SKILLS:{s_ezici:skill},gate180:()=>true,SET:{},CHG10:{},KOR182:{reduce:{matches:false}},CLS17:{on:true},VK72:{},ease180:v=>Math.max(0,Math.min(1,v))});
const test=()=>assert.equal(c.applyStance180(r,K,P),173);
for(const [target,key,x]of [
 [P,'cls','avci'],[P,'actSk',{}],[P,'act',null],[P,'actStamp',6],[P,'actContactStamp07',6],[P,'actContact07',.51],[P,'moving',2.6],[P,'hurt',1],
 [P.eq.weapon,'base','Yedinci Kor'],[r,'wm10','great'],[r,'book2',{visible:true}],[r,'shield',{visible:true}],[r,'gm',true],[r,'weaponL10',{visible:true}],
 [r,'handR',{}],[r,'vA',{n:'other'}],[r.m215,'showStamp',3],[r.m215.view,'act','other'],[W,'visible',false],[Z,'kind','town'],[c.CLS17,'on',false],
 [c.KOR182.reduce,'matches',true],[c.SET,'nf12',true],[c.VK72,'preview',true],[c.CHG10,'on',true],[c,'gate180',()=>false]
]){
 const save=target[key];target[key]=x;test();assert.equal(count,0,key);target[key]=save;
}
test();assert(count>0);assert.equal(K.ezici410,null);
console.log('410 · 355 heavy, süre, 12 GLB eklemi, çift kol ve eski yola dönüş geçti.');
