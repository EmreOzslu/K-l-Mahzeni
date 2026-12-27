// 997/1148 · klipler.js + motor.js → assets/hareket/*.bin ve oyun modülündeki dizin. İki sınıf: şövalye ve cadı (--cadi).
// node tools/sovalye_vurus/pisir.cjs          (yazar)
// node tools/sovalye_vurus/pisir.cjs --kontrol (üretilen dosya kaynakla aynı mı)
const fs=require('fs'),vm=require('vm'),path=require('path'),crypto=require('crypto');
const CADI=process.argv.includes('--cadi'),NO=CADI?'1148':'997';
const R=path.join(__dirname,'../..'),BIN=`assets/hareket/${CADI?'cadi1148':'vurus997'}.bin`,JS=CADI?'src/js/x/1148_cadi_buyu.js':'src/js/x/997_sovalye_vurus.js';
const ctx={console,Math};ctx.window=ctx;ctx.self=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
for(const f of['vendor/three-r147/build/three.min.js','tools/sovalye_vurus/motor.js',CADI?'tools/cadi_buyu/klipler.js':'tools/sovalye_vurus/klipler.js'])vm.runInContext(fs.readFileSync(path.join(R,f),'utf8'),ctx,{filename:f});
const T=ctx.THREE;
function iskelet(){
 const b=fs.readFileSync(path.join(R,`assets/hero/${CADI?'cadi':'sovalye'}.glb`)),L=b.readUInt32LE(12),d=JSON.parse(b.slice(20,20+L)),J=new Set(d.skins[0].joints);
 const o=d.nodes.map((n,i)=>{const x=J.has(i)?new T.Bone():new T.Object3D();x.name=n.name||'';if(n.translation)x.position.fromArray(n.translation);if(n.rotation)x.quaternion.fromArray(n.rotation);if(n.scale)x.scale.fromArray(n.scale);return x;});
 d.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>o[i].add(o[c])));const g=new T.Group();d.scenes[0].nodes.forEach(i=>g.add(o[i]));return g;
}
const M=ctx.MOTOR(T,iskelet());
const KEM=['pelvis','spine_01','spine_02','spine_03','neck_01','head','clavicle_l','upperarm_l','lowerarm_l','hand_l','clavicle_r','upperarm_r','lowerarm_r','hand_r','thigh_l','calf_l','foot_l','ball_l','thigh_r','calf_r','foot_r','ball_r'];
const HZ=120,ilk=new Map();
function carp(k){ // vuruş anları → tek "temas" (hasarın bineceği an)
 return k.vur[k.ad==='s_cap110'?k.vur.length-1:0][0];
}
function ornek(k){
 const f=M.klip(k),N=Math.round(k.sn*HZ),K=[];
 // Kökün ileri gidişini oyun yapar: klibin net yolu temasa kadar geri alınır, klip oyuncunun durduğu yerde biter
 const z=k.k.filter(e=>e[1].p),z0=z[0][1].p[2],yol=z[z.length-1][1].p[2]-z0,son=k.vur[k.vur.length-1][0];
 for(let i=0;i<=N;i++){
  const t=i/HZ,s=f(t),c=M.coz(s),u=Math.max(0,Math.min(1,(t-son+.3)/.3)),geri=yol*u*u*(3-2*u);
  const q=KEM.map(n=>c.q[n].clone().normalize()),rel=(sm,el)=>{const W=new T.Matrix4().compose(c.pos[el],c.wd[el],new T.Vector3(1,1,1)).invert().multiply(sm),p=new T.Vector3(),r=new T.Quaternion(),x=new T.Vector3();W.decompose(p,r,x);return[p,r.normalize()];};
  const p=c.p.clone().add(new T.Vector3(0,0,-geri).applyQuaternion(M.R.Root.q.clone().invert()));
  K.push({i,q,p,a:rel(c.sm,s.kure?'hand_r':'hand_l'),b:c.sm2?rel(c.sm2,'hand_r'):null});
 }
 return K;
}
const aci=(a,b)=>2*Math.acos(Math.min(1,Math.abs(a.dot(b))))*57.2958;
function seyrelt(K){ // hatası 1,3 derece / 4 mm altında kalan ara kareler atılır
 const tut=[0];let a=0;const qq=new T.Quaternion(),pp=new T.Vector3();
 const olur=(a,b)=>{for(let i=a+1;i<b;i++){const u=(i-a)/(b-a),A=K[a],B=K[b],C=K[i];
   for(let j=0;j<KEM.length;j++)if(aci(qq.slerpQuaternions(A.q[j],B.q[j],u),C.q[j])>1.3)return false;
   if(pp.lerpVectors(A.p,B.p,u).distanceTo(C.p)>.004)return false;
   for(const e of['a','b'])if(C[e]&&(aci(qq.slerpQuaternions(A[e][1],B[e][1],u),C[e][1])>1.6||pp.lerpVectors(A[e][0],B[e][0],u).distanceTo(C[e][0])>.004))return false;}return true;};
 while(a<K.length-1){let b=a+1;while(b+1<K.length&&b-a<18&&olur(a,b+1))b++;tut.push(b);a=b;}
 return tut.map(i=>K[i]);
}
/* 1212: Ayak hedefi yerel açıdan daha hassastır. CPU/R147 doğrulamasıyla seçilen
   8 ek anahtar; kaynak klip ve eski seyrek satır özeti değişirse yeniden ölçüm gerekir. */
const TEMAS_ANAHTARLARI={
 "997": {
  "blades_5": {
   "clip": "0cb5bbc07131569b1b8b0bae3953e6f700184ef2e0c9e3eb6d36445e6910fc8c",
   "rows": "1853fb1467ecd8bbf99083577d428834bf2f4f2c1451792ee22a8cfb16776c29",
   "ticks": [
    96
   ]
  }
 },
 "1148": {
  "wand_2": {
   "clip": "a358895b24ce1301166caf379a76094fba2c7b5ff655b8eaad588227d81e19cd",
   "rows": "48ec8fe8a9bfa8a4e6b42ad381862bf16ec547ccdd8126ff51a0b42379c70afd",
   "ticks": [
    118
   ]
  },
  "twand_2": {
   "clip": "e456075ed5e2dcf04ce70a5a3ff8951a8a9139986f2dd44f18da73051964be09",
   "rows": "4b3bdf25b6393c2a223fb7d03618b94d9c5e4f0c10d1410e439e43c4a884ddba",
   "ticks": [
    130,
    143
   ]
  },
  "c_buzmizrak": {
   "clip": "e1252db98dfe76f3f0d2123aca8e9de3002aeb0a3043cbc49d270aa44ec509cc",
   "rows": "992cf68d574789c8a199a57a6204a271c64a19730e983891f73f46c6db6fda43",
   "ticks": [
    128,
    151,
    152,
    153
   ]
  }
 }
}[NO]||{};
function satirVerisi(e,c){const r=[e.i];const Q=q=>r.push(...[q.x,q.y,q.z,q.w].map(v=>Math.round(v*32767))),P=p=>r.push(...[p.x,p.y,p.z].map(v=>Math.round(v*8000)));e.q.forEach(Q);P(e.p);Q(e.a[1]);P(e.a[0]);if(c){Q(e.b[1]);P(e.b[0]);}return r;}
const out=[],IDX=[];
for(const k of ctx.KLIP){
 const D=ornek(k),eski=seyrelt(D),c=k.sabit&&k.sabit.cift?1:0,iki=(k.sabit&&k.sabit.t2===0)?(k.sabit.kure?2:0):1;/* 2: silah öbür avucun üstünde süzülür */
 let K=eski;const ek=TEMAS_ANAHTARLARI[k.ad];
 if(ek){
  const v=eski.flatMap(e=>satirVerisi(e,c)),b=Buffer.alloc(v.length*2);v.forEach((x,i)=>b.writeInt16LE(x,i*2));
  const sha=x=>crypto.createHash('sha256').update(x).digest('hex');
  if(sha(JSON.stringify(k))!==ek.clip||sha(b)!==ek.rows)throw Error('temas anahtarı kaynak değişti; yeniden ölç: '+k.ad);
  const t=new Set(eski.map(e=>e.i));for(const i of ek.ticks){if(!D[i]||D[i].i!==i||t.has(i))throw Error('temas anahtarı geçersiz: '+k.ad+' '+i);t.add(i);}
  K=[...t].sort((a,b)=>a-b).map(i=>D[i]);
 }
 IDX.push([k.ad,+k.sn.toFixed(3),carp(k),K.length,out.length,c,iki,...(k.gizle||[])]);
 for(const e of K)out.push(...satirVerisi(e,c));
}
const buf=Buffer.alloc(out.length*2);out.forEach((v,i)=>{if(v>32767||v<-32768||!Number.isFinite(v))throw Error('taşma '+v);buf.writeInt16LE(v,i*2);});
const v=crypto.createHash('sha256').update(buf).digest('hex').slice(0,10);
const satir=`const VURUS${NO}_BIN=`+JSON.stringify({url:BIN,v,bytes:buf.length})+`;\nconst VURUS${NO}_IDX=`+JSON.stringify(IDX)+';\n';
const src=fs.readFileSync(path.join(R,JS),'utf8'),yeni=src.replace(new RegExp(`// <${NO}-dizin>\\n[\\s\\S]*?// </${NO}-dizin>`),()=>`// <${NO}-dizin>\n${satir}// </${NO}-dizin>`);
if(process.argv.includes('--kontrol')){
 const ayni=yeni===src&&fs.existsSync(path.join(R,BIN))&&fs.readFileSync(path.join(R,BIN)).equals(buf);
 console.log(ayni?NO+' veri kaynakla aynı ✔':`${NO} veri eski: node tools/sovalye_vurus/pisir.cjs${CADI?' --cadi':''}`);process.exit(ayni?0:1);
}
fs.writeFileSync(path.join(R,BIN),buf);fs.writeFileSync(path.join(R,JS),yeni);
console.log(IDX.length+' klip · '+IDX.reduce((a,r)=>a+r[3],0)+' anahtar · '+(buf.length/1024|0)+' KB');
