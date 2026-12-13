/* 371 · Kül Hamlesi · mevcut "dovus_s_hamle_toparlan" 355 provası.
   Göğüs iki kez kapanmasın: son yaklaşım ve toparlanışta yalnız bir
   gövde yayı. Kök, taban, tutuş, uçuş saati ve hasar eski sahiplerinde. */
const KUL371={
 // 355'in gerçek Şövalye GLB'sinde ölçülen pelvis→baş açısı (derece);
 // faz .24… .84, adım .04. Tepe (.44) gerçek iniş anına hizalı.
 pitch:[30.76,34.2,38.15,42.03,44.44,45.27,43.99,40.92,37.3,34.46,31.19,26.13,21.67,17.38,14.71,12.01],
 q:new THREE.Quaternion(),rot:new THREE.Quaternion(),pos:new THREE.Vector3(),scale:new THREE.Vector3(),axis:new THREE.Vector3(),
 apply(r,K,p){
  const l=p.leap;
  if(!p.act||p.act==='rollstrike'||MODE!=='play'||Z?.kind!=='dungeon'||r!==p.rig||K!==r.kg170||
    !K.s?.visible||!CLS17.on||!enabled173()||SET.nf12||SET.motion180===false||KOR182.reduce.matches||
    p.hurt||p.roll||p.dead||p.riding||p.jump||p.whirl||p.dashS||p.ail?.frozen||r.roll10||r.gm||CHG10.on||
    r.wm10!=='sword'||r.vA&&r.vA.n!=='v_sicrama'||!(p.actDur>0&&p.actT>=0))return;
  let m=K.kul371;
  if(l){
   if(l.s?.sk!==p.actSk||p.actDur<l.dur+.125||!(l.dur>0&&l.t>=0))return;
   if(!m){
    const get=n=>K.bones.find(b=>b.n===n)?.b;
    const hip=get('pelvis'),joint=get('spine_01'),head=get('head');
    if(!hip||!joint?.parent||!head)return;
    m=K.kul371={hip,joint,head};
   }
   m.serial=p.actStamp;m.zone=Z;m.dur=l.dur;
  }else if(!m||m.serial!==p.actStamp||m.zone!==Z)return;
  const t=l?l.t-l.dur:p.actT-m.dur;
  if(!(t>-.16&&t<.125)||!l&&t<0)return;
  const w=ease180((t+.16)/.07)*(1-ease180((t-.061)/.064));
  const x=clamp(5+t*(t<0?31.25:75),0,14.99),i=Math.floor(x),a=this.pitch;
  const target=(a[i]+(a[i+1]-a[i])*(x-i))*Math.PI/180;
  // Turn the existing pose towards an absolute angle, never add the source
  // swing a second time. Account for the pivot above the pelvis.
  const hp=m.hip.matrixWorld.elements,b=m.joint.matrixWorld.elements,h=m.head.matrixWorld.elements;
  const sn=Math.sin(p.face),cs=Math.cos(p.face);
  const fore=sn*(h[12]-b[12])+cs*(h[14]-b[14]),rise=h[13]-b[13];
  const span=Math.hypot(fore,rise);
  if(!(span>.1&&rise>.01))return;
  const offset=(b[13]-hp[13])*Math.sin(target)-
   (sn*(b[12]-hp[12])+cs*(b[14]-hp[14]))*Math.cos(target);
  const d=target-Math.atan2(fore,rise)+Math.asin(clamp(offset/span,-.8,.8));
  const angle=clamp(d,-.23,.54)*w;
  if(!(Math.abs(angle)>.0001))return;
  m.joint.parent.matrixWorld.decompose(this.pos,this.q,this.scale);
  this.axis.set(cs,0,-sn).applyQuaternion(this.q.invert());
  m.joint.quaternion.premultiply(this.rot.setFromAxisAngle(this.axis,angle));
  m.joint.updateWorldMatrix(false,true);
 }
};
{const stance371=applyStance180;applyStance180=function(r,K,p=P){
 const result=stance371.apply(this,arguments);
 if(p?.cls==='sovalye'&&p.actSk===SKILLS.s_hamle&&K?.bones&&r)KUL371.apply(r,K,p);
 return result;
};}
