/* DONUS264 · V8-05 · Gövde öncülüklü dönüş ve kalkış/duruş eğilmesi (yalnız yerel oyuncunun GLB iskeletinde, görsel)
 Önce: dururken yön değişince tüm beden tek parça, döner tabla gibi dönüyordu ("kukla" hissinin bir kaynağı).
 Şimdi: dururken alt gövde daha yavaş döner (16 → 7/sn), omurga + boyun + baş kalan farkı önden kapatır (baş hedefe tam bakar,
 göğüs ~%60). Saldırı, takla, girdap, binek ve koşuda eski hızlı dönüş aynen kalır; saldırıda bükülme %30'a iner.
 Kalkışta gövde hafif öne, ani duruşta hafif geriye eğilir (en çok ~6°/4°; iki ayrı yumuşatılmış hız farkıyla, titreme süzülür).
 Kemikler her kare 170'te yeniden kurulduğu için ekleme birikmez. Hasar, yön (P.face), nişan ve ağ verisi değişmez.
 Kapatma: SET.donus264=false · LOW kalitede kapalı. Kare başına ayırma yok. */
const DON264={face:0,spF:0,spS:0,lean:0,up:new THREE.Vector3(),rt:new THREE.Vector3(1,0,0),R:new THREE.Quaternion(),t:new THREE.Quaternion(),c:new THREE.Quaternion(),
 W:{spine_01:.16,spine_02:.18,spine_03:.2,neck_01:.2,head:.26},LW:{spine_01:.45,spine_02:.35,spine_03:.2}};
function on264(){return typeof SET!=='undefined'&&SET.donus264!==false&&!LOW&&MODE==='play';}
{const _u=updatePlayerVisual;updatePlayerVisual=function(dt){let f=null;const r=P&&P.rig;
 try{if(r&&P){DON264.face=P.face;
  if(dt>0&&on264()&&!P.whirl&&!P.act&&!(P.roll>0)&&!P.dead&&!P.riding&&(P.moving||0)<1.2){const y=r.yaw.rotation.y,D=angDiff(P.face,y),k16=Math.min(1,dt*16),k7=Math.min(1,dt*7);
   if(k16>0&&Math.abs(D)>.05){f=P.face;P.face=y+D*k7/k16;}}
  if(dt>0){const s=P.dead||P.riding?0:(P.moving||0);DON264.spF+=(s-DON264.spF)*Math.min(1,dt*12);DON264.spS+=(s-DON264.spS)*Math.min(1,dt*3);
   const tgt=Math.max(-.07,Math.min(.1,(DON264.spF-DON264.spS)*.05));DON264.lean+=(tgt-DON264.lean)*Math.min(1,dt*9);}}}catch(e){}
 try{return _u.apply(this,arguments);}finally{if(f!=null)P.face=f;}};}
function don264(r,K){const p=P;if(p.dead||p.riding||p.whirl||p.roll>0||r.roll10)return;
 let err=angDiff(DON264.face,r.yaw.rotation.y);if(err>1.2)err=1.2;else if(err<-1.2)err=-1.2;if(p.act)err*=.3;
 const lean=DON264.lean;if(Math.abs(err)<.01&&Math.abs(lean)<.004)return;
 const D=DON264,L=K.bones;D.up.set(0,1,0).applyQuaternion(KG170.qb);
 for(let i=0;i<L.length;i++){const e=L[i],w=D.W[e.n],lw=D.LW[e.n];if(!w&&!lw)continue;
  D.R.identity();if(w)D.R.setFromAxisAngle(D.up,err*w);if(lw){D.t.setFromAxisAngle(D.rt,lean*lw);D.R.multiply(D.t);}
  const pm=e.p<0?e.pm0:L[e.p].m;if(!pm)continue;D.c.copy(pm).invert().multiply(D.R).multiply(pm);e.b.quaternion.premultiply(D.c);}}
{const _ab=applyBody180;applyBody180=function(r,K){const res=_ab.apply(this,arguments);try{if(P&&r===P.rig&&K&&K.bones&&on264())don264(r,K);}catch(e){}return res;};}
