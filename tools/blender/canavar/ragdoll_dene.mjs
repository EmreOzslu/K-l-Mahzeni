// Ragdoll sınaması (Rapier, three.js uzayı). node ragdoll_dene.mjs JSON…  · Kurulum: npm i @dimforge/rapier3d-compat (RAPIER_YOL ile yer verilir)
// Üç deney: 1) düşüş 2) göğse darbe (3,2 m/sn; yarısı tüm kemiklere, yarısı vurulan kemiğe) 3) her kesikten tek tek kopma. Ölçü: eklem açılması, son hız, NaN, dışarı fırlama.
import fs from 'fs';import {createRequire} from 'module';
const R=(await import(createRequire((process.env.RAPIER_YOL||process.cwd())+'/x.js').resolve('@dimforge/rapier3d-compat'))).default;await R.init();
const ek=(a,b)=>a.map((x,i)=>x+b[i]),cik=(a,b)=>a.map((x,i)=>x-b[i]),ol=(a,k)=>a.map(x=>x*k),boy=a=>Math.hypot(...a),o=a=>({x:a[0],y:a[1],z:a[2]});
function qy(d){const y=[0,1,0],c=d[1],v=[y[1]*d[2]-y[2]*d[1],y[2]*d[0]-y[0]*d[2],y[0]*d[1]-y[1]*d[0]];if(c<-.9999)return{x:1,y:0,z:0,w:0};const w=1+c,n=Math.hypot(...v,w);return{x:v[0]/n,y:v[1]/n,z:v[2]/n,w:w/n};}
const dondur=(q,v)=>{const u=[q.x,q.y,q.z],c=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],t=ol(c(u,v),2);return ek(ek(v,ol(t,q.w)),c(u,t));};
const ters=q=>({x:-q.x,y:-q.y,z:-q.z,w:q.w});
const AD=120; // 60 karede kare başına 2 alt adım
const atalet=k=>k.atalet;
function kos(D,mod,kes){
 const W=new R.World({x:0,y:-9.81,z:0});W.timestep=1/AD;W.integrationParameters.numSolverIterations=12;
 W.createCollider(R.ColliderDesc.cuboid(20,.5,20).setTranslation(0,-.5,0).setFriction(.9));const B={},J=[];
 for(const k of D.kemik){const d=cik(k.son,k.bas),L=boy(d),q=qy(ol(d,1/L)),m=ol(ek(k.bas,k.son),.5),r=k.kapsul.r;
  const b=W.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(m[0],m[1]+.25,m[2]).setRotation(q).setLinearDamping(D.sonum[0]).setAngularDamping(D.sonum[1]).setCcdEnabled(true));
  W.createCollider(R.ColliderDesc.capsule(Math.max(L/2-r*.35,.005),r*.85).setMassProperties(k.kutle,{x:0,y:0,z:0},{x:k.atalet,y:k.atalet,z:k.atalet},{x:0,y:0,z:0,w:1}).setFriction(.8).setRestitution(.02).setCollisionGroups((2<<16)|1),b);B[k.ad]={b,m,q,k};}
 for(const k of D.kemik){if(!k.ust||kes===k.ad)continue;const a=B[k.ust],c=B[k.ad],pa=dondur(ters(a.q),cik(k.bas,a.m)),pc=dondur(ters(c.q),cik(k.bas,c.m));
  if(k.eklem==='kırılır'){const j=R.JointData.fixed(o(pa),{x:0,y:0,z:0,w:1},o(pc),mul(ters(c.q),a.q));J.push([W.createImpulseJoint(j,a.b,c.b,true),a,c,pa,pc]);}
  else{const j=W.createImpulseJoint(R.JointData.spherical(o(pa),o(pc)),a.b,c.b,true);J.push([j,a,c,pa,pc,mul(ters(a.q),c.q),k]);}}
 let yer='',ac=0,fir=0,asi=0;const V0=p=>{const t=p.b.translation();return[t.x,t.y,t.z];};
 if(mod==='darbe'){const g=B.chest||B.hips||Object.values(B)[0];const top=D.kemik.reduce((a,k)=>a+k.kutle,0);for(const p of Object.values(B))p.b.applyImpulse({x:0,y:p.k.kutle*.3,z:-p.k.kutle*1.6},true);g.b.applyImpulse({x:0,y:top*.3,z:-top*1.6},true);}
 if(kes)B[kes].b.applyImpulse({x:B[kes].k.kutle*1.5,y:B[kes].k.kutle*2,z:0},true);
 for(let i=0;i<AD*4;i++){
  for(const e of J){if(!e[6])continue;const[,a,c,,,q0,k]=e;/* eklem sınırı: dinlenme duruşundan sapma koniyi aşınca geri iten tork */
   const q=mul(ters(q0),mul(ters(a.b.rotation()),c.b.rotation())),s=q.w<0?-1:1,w=Math.min(1,Math.abs(q.w)),t=2*Math.acos(w),n=Math.sqrt(1-w*w)||1,lim=(Array.isArray(k.sinir)?Math.max(...k.sinir.map(Math.abs)):k.sinir+k.burulma)*Math.PI/180;
   if(t>lim){const kc=Math.min(atalet(a.k),atalet(c.k))*Math.min(t-lim,.6)*120,x=dondur(c.b.rotation(),[q.x*s/n,q.y*s/n,q.z*s/n]);const T=ol(x,-kc/AD);c.b.applyTorqueImpulse(o(T),true);a.b.applyTorqueImpulse(o(ol(T,-1)),true);if(t-lim>.6)asi++;}}
  W.step();for(const[,a,c,pa,pc]of J){const x=ek(V0(a),dondur(a.b.rotation(),pa)),y=ek(V0(c),dondur(c.b.rotation(),pc));const m=boy(cik(x,y));if(m>ac){ac=m;yer=c.k.ad;}}
  for(const k in B){const t=V0(B[k]);if(!t.every(Number.isFinite))return{nan:1};fir=Math.max(fir,Math.hypot(t[0],t[2]));if(t[1]<-.3)fir=99;}}
 let hiz=0,M=0;for(const k in B){const v=B[k].b.linvel();hiz+=Math.hypot(v.x,v.y,v.z)*B[k].k.kutle;M+=B[k].k.kutle;}W.free();return{ac,fir,hiz:hiz/M,asi,yer};}
function mul(a,b){return{w:a.w*b.w-a.x*b.x-a.y*b.y-a.z*b.z,x:a.w*b.x+a.x*b.w+a.y*b.z-a.z*b.y,y:a.w*b.y-a.x*b.z+a.y*b.w+a.z*b.x,z:a.w*b.z+a.x*b.y-a.y*b.x+a.z*b.w};}
let kotu=0;/* sınır: eklem en çok 5 cm açılır, parça 9 m'den uzağa gitmez, 4 sn sonunda durulur */for(const f of process.argv.slice(2)){const D=JSON.parse(fs.readFileSync(f)),S=[['düşüş',kos(D,'dus')],['darbe',kos(D,'darbe')]];const kk=[...new Set(D.kesik.map(k=>k.kemik))].filter(k=>D.kemik.find(b=>b.ad===k)?.ust);let en={ac:0,fir:0,hiz:0,asi:0},nan=0;for(const k of kk){const r=kos(D,'dus',k);if(r.nan)nan=1;else {if(r.ac>en.ac)en.yer=k+'→'+r.yer;for(const q of['ac','fir','hiz'])en[q]=Math.max(en[q],r[q]);}}S.push([`${kk.length} kopma`,nan?{nan:1}:en]);
 const iyi=S.every(([,r])=>!r.nan&&r.ac<.05&&r.fir<9&&r.hiz<.6);if(!iyi)kotu++;console.log((iyi?'✔ ':'✘ ')+D.ad.padEnd(18)+S.map(([a,r])=>r.nan?a+': NaN':`${a}: açılma ${(r.ac*100).toFixed(1)} cm (${r.yer}) · yayılma ${r.fir.toFixed(1)} m · son hız ${r.hiz.toFixed(2)}`).join(' | '));}
process.exit(kotu?1:0);
