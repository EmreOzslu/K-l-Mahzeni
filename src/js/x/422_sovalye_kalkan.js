/* 422 · Kalkan Hücumu — örtülü çıkış (Atölye 358, özgün elle yazılmış prova).
   Talim416/p08 dovus358_s_kalkan: 117 örnekten 24 anahtar, 11 yerel eklem.
   Gerçek hücumun .24 s saatini okur; alt gövde, kök ve temas 10/07'de kalır. */
const HUCUM422=(()=>{
 const names=["spine_01","spine_02","spine_03","clavicle_l","upperarm_l","lowerarm_l","clavicle_r","upperarm_r","lowerarm_r","neck_01","head"];
 const frames=[0,2,5,12,15,18,20,23,27,36,40,43,45,50,55,60,72,81,88,91,94,109,113,116];
 const packed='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';
 // Kalkan kolu 170’te grip.L = upperarm_r; dizileri oyuncu gövdesiyle aynı sırada oku.
 const mix=[.78,.78,.84,.68,.36,.32,.68,.54,.44,.84,.84];
 const q=new THREE.Quaternion(),q2=new THREE.Quaternion();
 const inv=new THREE.Matrix4(),l=new THREE.Vector3(),r0=new THREE.Vector3();
 let table;
 function decode(){
  const raw=atob(packed),a=new Int16Array(raw.length/2);
  for(let i=0;i<a.length;i++)a[i]=raw.charCodeAt(2*i)|(raw.charCodeAt(2*i+1)<<8);
  return a;
 }
 // Avuç noktalarını 214'ün bitirdiği yerel önkol uzayında tut.
 // Böylece 214'ün bilek süzgeci hücum bittikten sonra eski akışı aynen izler.
 function anchor(g,v){
  return v.setFromMatrixPosition(g[2].matrixWorld).applyMatrix4(inv.copy(g[3].matrixWorld).invert());
 }
 function bind(g,v){
  const [arm,elbow,hand,bone]=g;
  elbow.position.setFromMatrixPosition(bone.matrixWorld).applyMatrix4(inv.copy(arm.matrixWorld).invert());
  elbow.updateWorldMatrix(false,false);
  hand.position.copy(v).applyMatrix4(bone.matrixWorld).applyMatrix4(inv.copy(elbow.matrixWorld).invert());
  elbow.updateWorldMatrix(false,true);
 }
 function draw(r,K,p){
  const d=p.dashS;
  if(!d||d.back||d.s?.sk!==p.actSk||!(d.t>0&&d.t<.24)||p!==P||
     p.cls!=='sovalye'||p.rig!==r||p.act!==p.actSk.anim||p.actContactStamp07!==p.actStamp||
     MODE!=='play'||Z?.kind!=='dungeon'||LOW||!enabled173()||SET.motion180===false||
     KOR182.reduce.matches||SET.nf12||!CLS17.on||CHG10.on||VK72.cur||VK72.preview||
     p.dead||p.riding||p.jump||p.roll>0||p.hurt>0||p.ail?.frozen>0||p.whirl||p.leap||
     r.roll10||r.gm||r.kg170!==K||!K.s?.visible||r.wm10!=='sword'||p.eq?.weapon?.base!=='Kül Kılıcı'||
     !r.weapon?.visible||r.weapon.parent!==r.handR||r.weaponL10?.visible||
     !r.shield?.visible||r.shield.parent!==r.elbowL||!r.shield.children.length)return;
  const t=1-d.t/.24,w=ease180(t/.25)*(1-ease180((t-.66)/.34));
  if(w<.001)return;
  if(K.hucum422===undefined){
   const bones=names.map(n=>K.bones.find(b=>b.n===n)?.b);
   K.hucum422=bones.every(b=>b?.parent)?bones:null;
  }
  const bones=K.hucum422;if(!bones)return;
  const L=K.grip?.L,R=K.grip?.R;
  if(!L?.[3]?.parent||!R?.[3]?.parent||L[1]!==r.elbowL||R[2]!==r.handR||
     !L[0]||!L[2]||!R[0]||!R[1]||!K.gp0?.length)return;
  anchor(L,l);anchor(R,r0);
  table??=decode();
  const u=t*116,stride=names.length*4;
  let i=0;while(i+2<frames.length&&u>frames[i+1])i++;
  const f=(u-frames[i])/(frames[i+1]-frames[i]);
  for(let j=0;j<bones.length;j++){
   const k=i*stride+4*j;
   q.slerpQuaternions(quat173(q,table,k),quat173(q2,table,k+stride),f);
   bones[j].quaternion.slerp(q,mix[j]*w);
  }
  bones[0].updateWorldMatrix(false,true);
  bind(L,l);bind(R,r0);
 }
 return {draw};
})();
{const prev422=u170;u170=function(r){
 const result=prev422.apply(this,arguments);
 if(r?.kg170?.bones&&r===P?.rig&&P.dashS&&P.actSk===SKILLS.s_kalkan)HUCUM422.draw(r,r.kg170,P);
 return result;
};}
