/* 572 · Kül Şövalyesi: açık ve güvenli mahzen bekleyişlerinde çevreyi süzme,
   yükü omuzda bırakıp toplama, az canda yorgun eğilme. Sadece yerel GLB.
   ACCAD / The Ohio State University, Open Motion Project, CC BY 3.0.
   https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
   https://creativecommons.org/licenses/by/3.0/
   Male2_A4_LookAround 36–564, Male2_A2_Sway 20–252 (120 Hz);
   Male1_A1_Stand 142–186 (30 Hz). Original BVH -> guarded spine/neck/head
   rotations at 15 Hz in tools/mocap_nobet572.py; no raw archives at runtime.
   Native lower body, grip, movement and action clips remain in charge. */
const NOBET572=(()=>{
 const clips=/*NOBET572*/{"look":{"n":67,"raw":"AAAAAAAAAAAAAAAAjgBgAAcA+/8CAOL/ZgBpAQUA5P8mANT/OwCsAQMAAAByAXYAPQCuAQMAyP/eBWwBPQCuAQMAMf9TDbgCPQCuAQMADv/IFVAEPQCuAQMAQf9SHhAGPQCuAQMAmv9fJpsHPQCvAQMA1v99LdsIQgDCAQYABwDiMrcJSABGAq8AAAAzN8oJSQA1A3oCJABMOsYJywBlA1sDPQASPVkJRQF5A2gDZgCiP7kJTwERBGgD7QBnQdAJTgH7BGsD9QDKQsMJUwHrBG0D3QDFQ70JuQEGBHED0gBPRKAJ9AGPA3MDzQBiRIEJwwF0A28DnwA9RH0JdwGAA14DbgAcRIAJSAGEAzADYQDsQ3sJQQF+A7oCYwDsQ3MJQgGBA5kCZQCvQ2gJSAF7A9gBeADAQmMJTAGBA+YAYwDtP7MIRAGBAxYAggAlODwHyQBzAwEAOQEyKnsFQwBdAwMACQE6GNACMAD+AgMApgAmBngAJQD6AQAAQgBU9yL+MgCrAfn/AADX64D8eQDFAPv/jP+14iL7pgArAP7/qP+E2bL6qQAZAP//qf+20vn5pwCF//7/if+GzAb5pACV/vz/pv8xx/z3oAC4/f7/ov92wSb3nADV/AEAwf/qu6/2ngC3/NP/EABctwf2twDJ/NH+VQAMtMf1xABq/F3+VgBgsZz1tgBb/Fn+tABTr5H1mwCs/Ff+CwFSrW31lwDd/FX+NAGBq1/1lwDX/FL+fQEPqmD1lgCV/FH+mQEgqX31kgCR+1H+xAG6qHX1kAA2+1H+tgGHqHb1kAA0+1H+1AGwqGL1kAA0+1H+6gHFqE/1kAA0+1H+0AHXqGn1kAA0+1H+ngEOqZr1kAA0+1H+igFqqa71kAA0+1H+jQElqg72kAA1+1L+tgHerLr2kgCp+1X+CAKysq33lQCG/Gr+LwIkvT/5nADH/On+lQE5yV77qAC1/VT//gAX1C/9hQBm/iUBCgEi3i7+MwBX/6QB5wDp5nX+EgAZAKABCwHr7Qr/EQAnAKABDAHH81b/EQAnAKABrAA++T//EQAnAKABEQAZ/Vb/"},"ease":{"n":30,"raw":"AAAAAAAAAAAAAAAAAwABAKb/OgBiABcA//8jADQAnAA7AIn/AgAlAFQA+wAZAAL/CgAlAFUAQQFXAI/+GAAlAFkAYAGVAAf/KQAlAK4AJQFrALf+PQAnAGQB/ACFANP+UwAlAB0CBAG8AFv+ZQAnAJ0DxAAaAT3/fAAnAJsE3AApAbIAgAAeAIAFqwAPATEBiwCe/xYHtgCFAJUBnwDR/oIIbwAsABgCygAg/rEJWgAXAFgCzADc/VALhwBw/xIDbQDC/QkMgwAH/48ERwBI/f8LsQB4/usFFgBx/PcLrwAj/gYHHQBw+wsMUABC/s4H0/99+uwL4v8b/vQHnf8y+r0Kf/8Y/hYIff/u+YgJLf8B/vIHIv8K+iYILf9g/j0HYv4/+kAGTv/A/gkG6P34+gkFUv+o//0Edv3b+6UDTP/AACkDs/wa/dwBi/8sAXIBBfyC/ioAJgAqAU7/ivuy/4H+jwCtAVj9"},"weary":{"n":23,"raw":"AAAAAAAAAAAAAAAATQACAFj/xv8bAAEArAAAAAX/ov8oAOT/IAERAAH/rv/1//3/uwFtAPH+mv8SANP/aQLPACj+M/99/8QAVANBAJj8wf6V/icChASW/wv6RP4E/sUDkgb9/I/3Uf0x/oUEtQh4+V31u/2G/osEEQp89nD0vgG8/VoF1wqq9Yz0WgnW+qwG9gtu9Y/1yxKO9rMI6A1N9fX3HBtC8hgKmhBI9Un70h8E7isK/xL78+j/2iCb7O0I3hQc8jgFFSKV7WAH2hWE7+II9yOJ7dcH5BVE7dYLeibp7bMIoRTj6i8Ofii/7cAJrxKQ6EwPoilp7oAK3RAx58IPhSoF7jkMyA/A5g8PcysP7R8O"}}/*END572*/;
 const names=['spine_01','spine_02','spine_03','neck_01','head'],amount=[.32,.35,.33,.39,.61];
 const d=new THREE.Quaternion(),q=new THREE.Quaternion();
 function bind(K){
  const bones=names.map(n=>K.bones.find(o=>o.n===n));
  if(bones.some(o=>!o?.qa||!o.b))return;
  return K.nobet572={bones,inv:bones.map(o=>o.qa.clone().invert()),v:new Float32Array(6),
   from:-1,last:-1,zone:null,kind:'',w:0,tail:-1};
 }
 function fields(c){
  if(!c.a){
   const raw=atob(c.raw);
   if(raw.length!==c.n*12)return null;
   c.a=Float32Array.from({length:c.n*6},(_,i)=>((raw.charCodeAt(2*i)|(raw.charCodeAt(2*i+1)<<8))<<16>>16)/32767);
  }
  return c.a;
 }
 function clear(p){
  // The normal aggro checks are throttled. A freshly entering threat
  // must win even in the gap between the two checks.
  const x=p.x,z=p.z;
  for(let i=0;i<Z.enemies.length;i++){
   const e=Z.enemies[i];if(e.dead)continue;
   const a=e.x-x,b=e.z-z;if(a*a+b*b<(e.aggro||e.boss?225:64))return false;
  }
  for(let i=0;i<PROJ.length;i++){
   const e=PROJ[i];if(e.own==='p')continue;
   const a=e.x-x,b=e.z-z;if(a*a+b*b<144)return false;
  }
  for(let i=0;i<Z.tele.length;i++){const e=Z.tele[i];if(e.own==='e'&&teleHits(e,x,z,.85))return false;}
  for(let i=0;i<Z.hazards.length;i++){
   const e=Z.hazards[i];if(e.own!=='e')continue;
   const a=e.x-x,b=e.z-z,k=e.r+.85;if(a*a+b*b<k*k)return false;
  }
  return true;
 }
 function safe(r,K,p){
  return p===P&&p.rig===r&&r.kg170===K&&Z?.kind==='dungeon'&&K.s?.visible&&gate180(p,r)&&
   !SET.nf12&&!SET.bat&&!KOR182.reduce.matches&&SET.nobet572!==false&&!PANEL&&!VK72.cur&&!VK72.preview&&
   !p.act&&!p.pend&&!(p.busy>0)&&!(p.hurt>0)&&p.lastHit>3&&!(p.ail?.ign>0)&&
   !(p.mountCast>0)&&!(p.tpCast>0)&&!(p.tpBack>0)&&!(p.hot>0)&&!r.gm&&!r.vA&&!r.kmPickup380&&
   !r.ev215?.left&&!CHG10.on&&!DIN457.st&&!(DIN457.w>0)&&
   !INP.lockE&&!INP.auto0&&!INP.forceAtk&&!INP.hold.some(Boolean)&&!INP.rDown&&!INP.mDown&&
   !r.g15?.near&&!(r.g15?.cb>.2)&&!FLW.near;
 }
 function pose(s,w){
  for(let i=0;i<5;i++){
   const j=i<3?0:3,v=s.v,a=v[j],b=v[j+1],c=v[j+2],angle=Math.sqrt(a*a+b*b+c*c);
   if(angle<1e-7)continue;
   const half=angle*w*amount[i]*.5,k=Math.sin(half)/angle;
   d.set(a*k,b*k,c*k,Math.cos(half));
   const bone=s.bones[i];
   bone.b.quaternion.multiply(q.copy(s.inv[i]).multiply(d).multiply(bone.qa)).normalize();
  }
  s.bones[0].b.updateWorldMatrix(false,true);
 }
 function play(r,K,p){
  let s=K.nobet572;
  const t=T;
  if(!safe(r,K,p)||!Number.isFinite(t)){
   if(s){
    // The original seven-second idle takes precedence. Only borrow
    // the first safe moment AFTER it, never suppress or replace it.
    s.release=r.vA?.n==='v_yuklen'&&s.zone===Z?t:-1;
    s.from=s.tail=-1;s.w=0;s.kind='';
   }
   return;
  }
  const rest=(p.moving||0)<.07&&(r.st12?.lsp||0)<.14&&K.pin>.94&&
   Math.abs(angDiff(p.face,r.yaw.rotation.y))<.12&&Math.hypot(INP.mv.x,INP.mv.z)<.10;
  if(!s){if(!rest)return;s=bind(K);if(!s)return;}
  if(s.zone!==Z||t<s.last||t-s.last>.25){s.from=s.tail=-1;s.zone=Z;s.w=0;}
  s.last=t;
  if(!rest){
   s.from=-1;
   // Only an ordinary first step gets a short exit. No tail on danger,
   // ability, dash, damage, panel, pickup, zone or accessibility changes.
   if(s.w>0&&s.tail<0){s.tail=t;s.initial=s.w;}
   if(s.tail>=0&&t-s.tail<.145&&clear(p)){
    s.w=s.initial*ease180(1-(t-s.tail)/.145);pose(s,s.w);
   }else{s.tail=-1;s.w=0;s.kind='';}
   return;
  }
  if(!clear(p)){s.from=s.tail=-1;s.w=0;s.kind='';return;}
  if(s.from<0){
   s.from=t;s.tail=-1;s.weary=p.hp<.35*ST.maxHp;
   s.ease=s.release>=0&&t>=s.release&&t-s.release<.10;s.release=-1;
  }
  const age=t-s.from;
  const kind=s.weary?'weary':s.ease?'ease':'look';
  const elapsed=age-(s.weary?.8:s.ease?.105:1.28);
  const c=clips[kind],span=(c.n-1)/15,extra=s.weary?.72:0;
  if(elapsed<=0||elapsed>=span+extra){s.w=0;s.kind='';return;}
  const a=fields(c);if(!a)return;
  const f=Math.min(c.n-1,elapsed*15),i=Math.min(c.n-2,Math.floor(f)),u=f-i;
  s.w=ease180(elapsed/.24)*ease180((span+extra-elapsed)/(s.weary?.65:.30));s.kind=kind;
  for(let j=0;j<6;j++){const v=i*6+j;s.v[j]=a[v]+(a[v+6]-a[v])*u;}
  pose(s,s.w);
 }
 return {play};
})();
{const prev572=applyStance180;applyStance180=function(r,K,p=P){
 const out=prev572.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='sovalye'&&p===P&&r===p.rig)NOBET572.play(r,K,p);
 return out;
};}

