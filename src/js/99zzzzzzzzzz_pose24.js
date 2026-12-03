/* ================= POSE24 · Karakter yan yatma koruması =================
   Belirti: kombatta hareket ederken karakter yan yatmış kalıyor.
   Neden: takla (yuvarlanma) gövdeyi X ekseninde döndürür; sıfırlama yalnız P.roll sayacı bittiğinde çalışır.
   Sayaç takılırsa gövde döndüğü hâlde kalır.
   Önlem (her kare, ucuz): yuvarlanma 1,2 sn'den uzun sürerse zorla bitir; yuvarlanmada değilken gövde eğimini sıfırla.
   Ayrıca gövde/göğüs/kök yana eğimi her karede sınırlanır (gövde ±0,2, göğüs ±0,3). Kare maliyeti: birkaç karşılaştırma; yeni nesne yok. */
const PO24={t0:0};
XTICK.push(()=>{try{if(!P||!P.rig||P.dead)return;const now=performance.now();
 if(P.roll>0){if(!PO24.t0)PO24.t0=now;else if(now-PO24.t0>1200){P.roll=0;PO24.t0=0;}}else PO24.t0=0;
 if(!(P.roll>0)&&!P.leap){const R=P.rig,B=R.body,C=R.chest;if(B){if(B.rotation.x)B.rotation.x=0;if(B.scale.x!==1||B.scale.y!==1)B.scale.set(1,1,1);if(Math.abs(B.rotation.z)>.2)B.rotation.z=Math.sign(B.rotation.z)*.2;}
  if(C&&Math.abs(C.rotation.z)>.3)C.rotation.z=Math.sign(C.rotation.z)*.3;
  if(R.root&&(R.root.rotation.x||R.root.rotation.z)){R.root.rotation.x=0;R.root.rotation.z=0;}}}catch(e){}});
/* Ön eğilme sınırı (kahraman): animasyonlarda chX 0,85'e (zemin/balyoz/yere vuruş) ve duruş tabanı 0,45 üstüne eklendiğinde
   üst gövde ~60° öne yatıyordu; tepeden bakan kamerada karakter yatmış görünüyordu. Her kare chest.x ±0,5 ile sınırlanır. */
{const _ar=animRig;animRig=function(r,dt,s){const ret=_ar.apply(this,arguments);try{if(r&&r.hero10&&r.chest){const c=r.chest.rotation;if(c.x>.5)c.x=.5;else if(c.x<-.5)c.x=-.5;}}catch(e){}return ret;};}
/* Kahraman GLB modeli: saldırı klipleri kalça/kök kemiğini döndürebiliyor (ilk temel vuruşta karakter tur atıyor).
   Kalça/kök kemiği her karede bağlama (bind) pozunda tutulur; yön yalnız gövde yaw'ından gelir. Kol ve omurga animasyonu korunur. */
{const _gp=gmPlayer;gmPlayer=function(dt){const r=P&&P.rig;try{const G=r&&r.gm;if(G&&G.obj&&!G.pbones){G.pbones=[];G.obj.traverse(n=>{if(n.isBone&&/^(root|hips?|pelvis|armature)$/i.test(n.name.replace(/[^a-z]/gi,'')))G.pbones.push({b:n,q:n.quaternion.clone()});});}}catch(e){}
 const ret=_gp.apply(this,arguments);try{const G=r&&r.gm;if(G&&G.pbones)for(const p of G.pbones)p.b.quaternion.copy(p.q);}catch(e){}return ret;};}
