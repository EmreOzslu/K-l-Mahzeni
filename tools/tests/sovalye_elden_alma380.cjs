const A=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const dir=fs.existsSync('vendor/three-r147/build/three.min.js')?process.cwd():path.join(process.cwd(),'km-library347');
const THREE=require(path.join(dir,'vendor/three-r147/build/three.min.js'));
const stream=fs.readFileSync(path.join(dir,'assets/hero/sovalye.glb'));
const glb=JSON.parse(stream.subarray(20,20+stream.readUInt32LE(12)).toString());
const group=new THREE.Group(),yaw=new THREE.Group(),body=new THREE.Group(),shell=new THREE.Group();
group.add(yaw);yaw.add(body);body.add(shell);
shell.position.set(0,0,0);shell.scale.setScalar(1.17);body.rotation.x=.025;
const all=new Map();
function build(i,p){
 const n=glb.nodes[i],b=new THREE.Bone();b.name=n.name;
 if(n.translation)b.position.fromArray(n.translation);if(n.rotation)b.quaternion.fromArray(n.rotation);if(n.scale)b.scale.fromArray(n.scale);
 p.add(b);all.set(n.name,b);for(const k of n.children||[])build(k,b);
}
for(const i of glb.scenes[0].nodes)build(i,shell);
const ell=new THREE.Group(),shield=new THREE.Group();ell.add(shield);const r={root:group,yaw,kg170:null,elbowL:ell,shield},p={rig:r,x:0,z:0,face:0,cls:'sovalye',lastHit:9,moving:0,eq:{weapon:{il:1,rar:0},armor:{il:1,rar:0}}};
const K=r.kg170={pin:1,s:shell,bones:[...all.values()].map(b=>({b,n:b.name,rest:b.quaternion.clone()})),
 sole:['l','r'].map(t=>({f:all.get('foot_'+t),fl:new THREE.Vector3(0,.124,0)}))};
const z={kind:'dungeon',ground:[],enemies:[]};
const st={now:0};const c=vm.createContext({THREE,atob,VK72:{},pickAll(){},MODE:'play',LOW:false,enabled173:()=>true,SET:{},P:p,Z:z,PANEL:null,PROJ:[],KOR182:{reduce:{matches:false}},INP:{hold:[false,false,false,false,false],mv:{x:0,z:0}},last:0,performance:{now:()=>st.now},angDiff:(x,y)=>Math.atan2(Math.sin(x-y),Math.cos(x-y)),pickup:(o,m)=>{if(!o.full){z.ground.splice(z.ground.indexOf(o),1);p.inventory=(p.inventory||0)+1}return 17;}});
const core=fs.readFileSync(path.join(dir,'src/js/x/180_oyun_hareket.js'),'utf8');
vm.runInContext(core+ '\n'+fs.readFileSync(path.join(dir,'src/js/x/380_sovalye_elden_alma.js'),'utf8')+'\n;globalThis.apply=applyStance180;globalThis.take=pickup;',c);
function neutral(){
 shell.position.set(0,0,0);for(const o of K.bones)o.b.quaternion.copy(o.rest);
 group.updateMatrixWorld(true);
}
const xyz=n=>all.get(n).getWorldPosition(new THREE.Vector3()),q=n=>all.get(n).getWorldQuaternion(new THREE.Quaternion());
function item(change={}){const o={kind:'item',x:.2,z:.65,vy:null,y:0,...change};z.ground.push(o);return o;}
neutral();
let o=item();A.equal(c.take(o,true),17);A.equal(p.inventory,1);A.ok(!z.ground.includes(o));A.ok(r.kmPickup380);
const base=xyz('pelvis'),left=xyz('foot_l'),right=xyz('foot_r'),ql=q('foot_l'),qr=q('foot_r');
let dip=0, drift=0, twist=0, visible=0, pitch=0;
for(let i=0;i<=153;i++){
 neutral();c.apply(r,K,p,st.now+i*1000/120);
 dip=Math.max(dip,base.y-xyz('pelvis').y);
 twist=Math.max(twist,q('foot_l').angleTo(ql),q('foot_r').angleTo(qr));
 drift=Math.max(drift,xyz('foot_l').distanceTo(left),xyz('foot_r').distanceTo(right));
 if(r.kmPickup380)visible++;
}
A.ok(visible>=135,'active sampled frames '+visible);A.ok(dip>.16&&dip<.69,'hip depth '+dip);
A.ok(drift<.020,'feet drift '+drift);A.ok(twist<.091,'feet twist '+twist);
A.equal(r.kmPickup380,null);A.ok(xyz('pelvis').distanceTo(base)<1e-6);
for(const bad of [{x:4},{z:-.5},{vy:1},{full:true},{kind:'cur'}]){
 const k=item(bad);c.take(k,true);A.ok(!r.kmPickup380,JSON.stringify(bad));z.ground.length=0;
}
o=item();c.take(o,false);A.ok(!r.kmPickup380);
for(const [key,v]of [['act','bow'],['moving',2],['lastHit',0],['tpCast',2],['cls','cadi']]){
 const old=p[key];p[key]=v;c.take(item(),true);A.ok(!r.kmPickup380,key);p[key]=old;
}
z.enemies.push({x:3,z:0,dead:false});c.take(item(),true);A.ok(!r.kmPickup380);z.enemies.length=0;
c.take(item(),true);A.ok(r.kmPickup380);p.moving=1;neutral();c.apply(r,K,p,st.now+250);
A.equal(r.kmPickup380,null);A.ok(xyz('pelvis').distanceTo(base)<1e-6);
console.log('380',JSON.stringify({visible,dip,drift,twist}));
