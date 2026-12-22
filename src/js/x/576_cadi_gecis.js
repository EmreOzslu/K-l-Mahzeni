/* 576 · Fırtına Cadısı, harekette yük değişimi. Üç omur, boyun ve baş.
   ACCAD Open Motion Project / The Ohio State University · CC BY 3.0
   https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
   https://creativecommons.org/licenses/by/3.0/
   Female1_B01_StandToWalk 26–68, Female1_C02_RunToStand 22–64,
   Female1_C11_RunTurnLeft90 16–54, Female1_C14_RunTurnRight90 70–106,
   Female1_C17_RunTurnAround 48–110. BVH 30 Hz → 15 Hz, oyun zamanına uyarlı.
   tools/mocap_cadi576.py gövde yönünden oyuncunun zaten döndüğü açıyı çıkarır.
   432'nin mevcut adımı, ayakları ve silah tutuşu korunur. SET.gecis576=false. */
;(function(){
 const data=/* begin 576 */["wf8fAM//XwAqAOP/vv87AL3/hQBXALb/t/+mAMH/4ACWAGX/yv9ZAeX/TAHUAPb+MgDQASQAQAENAYD+PAFAAm0AkAAqAUH+gwJhA6oA4/8PAT3+rAMyBboAU//jAEX+xgTlBuEAnP7ZAA7+5QUfCDsB1/0NAXv9kQYFCWkBiP1jAQP9gwajCVQBu/2gAev8IQYMCt4AEf7dART9swUYCvX/ZP5VAnv9gwSjCeD+JP/XAhH++wL8CBL+7f87A6v+fAIVCL79AgD5Awv/6QJuBl/9rv/zBIn/YQO3Ayr9ov+6BVoAcgOxABH93f/cBY4BcQMV/vj81P9dBesChwNW/Cb9pv/UBNQD","FPQK9b/8BAJGDcwBEPVQ9n793QALDLoAKvgb+Ur/iv5cCWP+3fpg/bsAVf3aBYv95PqNAvUAuf38Akv+XfnaBc0AGv6qASL/rPenBiYAkP5fAdr/z/clBmf+bv0yAdAADPlCBfD7HvxOAQ0CB/qqAxf6zft0AsgC1fpPAnX5gPvDA7YCUPuhAZj5dPttBDACjPvCAP35m/uKBMQBxPuQ/6n6zftEBE8BKfzG/qv7Hvz3A6IAIv2r/tX8x/vUA77/pf7F/s39wfqhA+3+IQDQ/mP+7Pk9A2z+XAHv/u3+fvmUAh3+TQIr/5//QPnpAe39sAJ//wwAMPmGAeP9tQLM/zsAP/lJAdH9","wf7ICEL7Q/8p/IcCKf/dBaP5lv4V/+YCAgC4AYf4bP5pA4QC3/8q/Gb5Sv+oB9wAd/7+91H6twAuCZ//+P2Q9vX5tgCeCFL/4v7G9+v4Pv9DCMf+NAEy+6P4E/1KCJn9WgQPAHf5oPphBwj9rQbmBHP50fixBF79zweMBxr4l/dtAYD+ZQhkB7D1X/ZMAI8A4gj7BLnzivWxAVQCNworAdvyffQgA/QD+gu+/PLzjfMwBLYEhAsJ+aP2CvS0BmsEigl890L6GfWyCXID5gcl+G390/XMClECugY4+hf/W/bOCaEAVgZ6/Jz/ifY1CD3/","lAC6+wf/i/wZDOUBF//t+zL/Q/3pC40CO/7W/Lv/O/1ACisDwP6l/h0BJfzZB8MC6v7IAb8BjvuGBLsCvf7lBt4AF/tyAKADDABkClkAN/mM/kgEtwLRCFMAWPZz/+oFEwUTBHsAmPWZAPYH6QUqAL4BV/cjAZYH7AU//ogE2fghArsEPAa2/f0HOfkiAwACVQd9/tcKTfgsAw0AzQksAYULRfYuAv794gtNBdIIC/WX/6v9CAtfCJkEx/We+/H/uwgNCe0Ae/cD+W0C/wZ7BxL/Vfls+UUD7AVtBf392foc+68D","xQGi/nr4pP2bABACAAJe/Xz5c/2vATgAIQLR/Tr6GP6IAA3/NQI8AAv6Hv84/CX/wwIoA+v4JACl9hEB/wNgBNL2jACb88UD5QWXAkT1k/+d9XgFjQiO/wP29Pxg+TwGxQur/XD5TvmJ+9kEZA5p/Yb9h/ZP/TYCwg8g/pwAWPVZ/73/axCP/+gC2fTpAA/97BAvAVAFoPRyAXH6hBHoAqoHnPQbATj4WxIPBKUJ3PT+AAr3ERPQBKsKFvV7Af32XBNNBZgK7/RhAvn2TxNdBbAJhPRjAxj3ERMlBc0Hx/NmBFL3ihJ+BAIF9vKuBf/3dBEsA1gCgPI3B/T59Q8jAdQAffKZCJ38QA5i/rkAAvPNCar+eQws+84B7/ORC9D+ygrf+PsCyfTZDSb9SwnL+I4DuPVRD1f7PwjW+k4DTvb0DpT6ggd4/mgCkvbuC9L6zwbPA7sBuvZ0BND7HgZfCNoAYvb6+5L9qQV4CNT/6vV5+Jb/ggWcBTL/1vU5+TIB"]/* end 576 */;
 const names=['spine_01','spine_02','spine_03','neck_01','head'];
 const weights=[.23,.36,.41,.43,.57],duration=[.42,.39,.44,.44,.58];
 let clips;
 function bind(K){
  const bones=names.map(n=>K.bones.find(b=>b.n===n));
  if(bones.some(b=>!b?.qa||!b.b))return;
  if(!clips)clips=data.map(code=>{
   const raw=atob(code);
   return Int16Array.from({length:raw.length/2},(_,i)=>raw.charCodeAt(i*2)|(raw.charCodeAt(i*2+1)<<8));
  });
  return K.gecis576={bones,inv:bones.map(b=>b.qa.clone().invert()),q:new THREE.Quaternion(),
   from:new Float32Array(6),out:new Float32Array(6),time:-1};
 }
 function reset(s,p){
  s.time=T;s.zone=Z;s.x=p.x;s.z=p.z;
  s.id=-1;s.run=s.rest=0;s.go=false;s.course=s.entry=0;s.lock=-1;s.at=-1;
  s.out.fill(0);
 }
 function begin(s,id,sign=1){
  s.from.set(s.out);s.id=id;s.at=T;s.sign=sign;
 }
 function step(s,r,p){
  const dt=T-s.time,dx=p.x-s.x,dz=p.z-s.z;
  if(s.time<0||s.zone!==Z||dt<0||dt>.16||dx*dx+dz*dz>.81){reset(s,p);return;}
  if(!dt)return;
  s.x=p.x;s.z=p.z;s.time=T;
  const speed=p.moving||0,move=speed>.55&&dx*dx+dz*dz>1e-8;
  if(move){
   const angle=Math.atan2(dx,dz);
   if(!s.go){
    if(s.rest>.16||s.id===1)begin(s,0);
    s.course=angle;s.lock=-1;
   }else if(speed>=2.6&&s.run>=.12&&Math.abs(angDiff(p.face,angle))<.55){
    // Gerçek hareket doğrultusunu izle. Tek kare 180° ve iki adımda
    // hızla çevrilen çubuk aynı geri dönüşe ulaşır; kilit yalnız görseldir.
    const delta=angDiff(angle,s.course),rev=angDiff(angle,s.entry);
    const follow=(s.id===2||s.id===3)&&T-s.at<.15&&Math.abs(rev)>2.45;
    if(follow||(T>=s.lock&&Math.abs(delta)>1.14)){
     s.entry=follow?s.entry:s.course;
     if(follow||Math.abs(delta)>2.45){
      const yaw=angDiff(p.face,r.yaw.rotation.y);
      begin(s,4,(Math.abs(yaw)>.05?yaw:angDiff(angle,s.entry))<0?-1:1);
     }else begin(s,delta>0?2:3);
     s.lock=T+.20;s.course=angle;
    }else s.course+=delta*(1-Math.exp(-4.6*dt));
   }else s.course=angle;
   s.rest=0;s.run=speed>=2.6?s.run+dt:0;
  }else{
   if(s.go&&s.run>=.16&&Math.hypot(INP.mv.x,INP.mv.z)<.15)begin(s,1);
   else if(s.go&&s.id!==-1)begin(s,5);
   s.rest+=dt;s.run=0;
  }
  s.go=move;
  if(s.id<0)return;
  const t=T-s.at,d=duration[s.id]||.115;
  if(t>=d){s.id=-1;s.out.fill(0);return;}
  if(s.id===5){
   const w=1-ease180(t/d);
   for(let k=0;k<6;k++)s.out[k]=s.from[k]*w;
   return;
  }
  const track=clips[s.id],n=track.length/6,f=t/d*(n-1),i=Math.min(n-2,Math.floor(f));
  const a=ease180(t/.105),gain=a*ease180((d-t)/.13)/16384;
  for(let k=0;k<6;k++){
   const j=i*6+k;
   // Only the turnaround can reverse handedness. Left and right corners
   // have independent captures rather than a mirrored pair.
   const v=track[j]+(track[j+6]-track[j])*(f-i);
   s.out[k]=s.from[k]*(1-a)+v*gain*(k%3?s.sign:1);
  }
 }
 function draw(s){
  for(let i=0;i<5;i++){
   const j=i<3?0:3,x=s.out[j],y=s.out[j+1],z=s.out[j+2];
   const a=Math.hypot(x,y,z);if(a<1e-7)continue;
   const half=a*weights[i]*.5,k=Math.sin(half)/a,e=s.bones[i];
   s.q.set(x*k,y*k,z*k,Math.cos(half)).premultiply(s.inv[i]).multiply(e.qa);
   e.b.quaternion.multiply(s.q).normalize();
  }
  s.bones[0].b.updateWorldMatrix(false,true);
 }
 const original=applyStance180;
 applyStance180=function(r,K,p=P){
  const result=original.apply(this,arguments);
  if(p!==P||p?.cls!=='cadi'||r!==p.rig||!K?.bones)return result;
  let s=K.gecis576;
  if(!gate180(p,r)||!WALK432.gate(r,K,p)||SET.gecis576===false||SET.nf12||KOR182.reduce.matches||
     PANEL||p.pend||r.vA||p.hurt>0||p.tpCast>0||p.tpBack>0||INP.forceAtk||INP.hold.some(Boolean)||
     K.bakis566?.bend>=0){
   if(s&&s.time>=0){reset(s,p);s.time=-1;}
   return result;
  }
  if(!s)s=bind(K);
  if(s){
   step(s,r,p);
   if(s.id>=0)draw(s);
  }
  return result;
 };
})();
