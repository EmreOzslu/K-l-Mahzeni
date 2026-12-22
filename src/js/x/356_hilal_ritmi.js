/* 356 · Hilal Kesiği / Hilal Bıçakları. dovus_y_kesik_cift provasında
   .43'teki ilk vurguyu ve .81'deki karşı dönüşü üçüncü isabete uyarla.
   İkinci dirsek ters yönde çözülür; aynı açı canlı modelde iki eli çakıştırır.
   306/315'in baş, göğüs ve ilk iki ritmi; 170/214'ün avuçları korunur. */
{
 const old356=applyBody180;
 // Atölyedeki beden eksenlerini, 170'in kaydettiği bağ pozuna çevir.
 // Kollar GLB adlarıyla seçilir; silah yuvalarının sağ/solu terstir.
 const accents=[
  ['upperarm_r',20*.85,-15*.90,12*.89],['lowerarm_r',23,0,12*.08],
  ['upperarm_l',-5*.85,-5*.90,-4*.89],['lowerarm_l',-19,0,-4*.08]
 ];
 const tmp=new THREE.Quaternion(),angle=new THREE.Euler(),rad=Math.PI/180;
 function prepare(K){
  const parts=[];
  for(const [name,x,y,z] of accents){
   const e=K.bones.find(o=>o.n===name);
   if(!e?.qa||!e.b?.parent)return null;
   const q=new THREE.Quaternion().setFromEuler(angle.set(x*rad,y*rad,z*rad,'YXZ'));
   q.premultiply(tmp.copy(e.qa).invert()).multiply(e.qa).normalize();
   parts.push([e.b,q]);
  }
  return parts;
 }
 function beat(t,start,peak,end){
  return ease180((t-start)/(peak-start))*ease180((end-t)/(end-peak));
 }
 applyBody180=function(r,K,p=P){
  const result=old356.apply(this,arguments);
  if(!p||p.cls!=='dansci'||p!==P||p.rig!==r||p.actSk!==SKILLS.y_kesik||p.act!=='combo2'||p.combo!==2)return result;
  const q=currentCast271;
  if(!q?.confirmed||!q.fin||q.cast?.sk!==p.actSk||q.cast.combo!==2||q.stamp!==p.actStamp||
    p.actContactStamp07!==q.stamp||q.r!==r||q.z!==Z||q.w!==r.weapon||!TRACE271.will(q.cast)||
    p.eq?.weapon?.base!=='Hilal Bıçakları'||p.eq.weapon.uid||r.wm10!=='blades'||r.arms315?.on||
    !r.weaponL10?.visible||r.weaponL10.parent!==r.handL||!K?.s?.visible||K!==r.kg170||
    MODE!=='play'||Z?.kind!=='dungeon'||r.gm||r.roll10||!CLS17.on||!enabled173()||CHG10.on||
    SET.nf12||SET.motion180===false||KOR182.reduce.matches||p.dead||p.riding||p.hurt>0||p.roll>0||
    p.leap||p.whirl||p.jump||p.dashS||p.ail?.frozen||r.vA&&!BASIC3.includes(r.vA.n))return result;
  const at=p.actContact07,span=p.actDur-at,elapsed=TEMAS272.phase(p)-at;
  if(!(at>0&&span>.14&&elapsed>0&&elapsed<.95*span))return result;
  // Görsel temas tutuşu çözülmeden başlama. Bırakırken 272'nin hızlı saat
  // telafisini kollara iki kat hız olarak geçirme.
  const t=Math.min((p.actT-at)/span,.16+elapsed/span),w=(LOW?.19:.48)*(1-ease180(((p.moving||0)-.45)/1.05));
  if(w<=0)return result;
  const a=w*beat(t,.20,.425,.72),b=w*beat(t,.31,.65,.95);
  if(!a&&!b)return result;
  if(K.hilal356===undefined)K.hilal356=prepare(K);
  const parts=K.hilal356;if(!parts)return result;
  for(let i=0;i<parts.length;i++){
   const f=i<2?a:b;
   if(f)parts[i][0].quaternion.multiply(tmp.identity().slerp(parts[i][1],f));
  }
  return result;
 };
}
