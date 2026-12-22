/* 172 · Okunur boy: oyuncu %17, kasaba/şehir NPC'leri %10 büyük (Emre, 2026-12-11: "karakter net belli olmuyor").
   Ölçek yaw grubunda: kök ölçeğini (yükseliş ×1.35, öfke ×1.22, şampiyon) başka sistemler yazıyor, onlarla çakışmaz.
   Oyun mantığı (çarpışma, menzil) değişmez; yalnız görüntü. GLB kahraman (170) ebeveyn ölçeğini hesaba katar. Kapatma: SET.boy172=false */
const BOY172={P:1.17,N:1.10,z:null,n:-1,tn:-1};
function on172(){return !(typeof SET!=='undefined'&&SET.boy172===false);}
{const _bp=buildPlayerRig;buildPlayerRig=function(){const out=_bp.apply(this,arguments);try{if(on172()&&P&&P.rig&&P.rig.yaw)P.rig.yaw.scale.setScalar(BOY172.P);}catch(e){console.warn('boy172',e);}return out;};}
/* NPC'ler: bölge kurulunca ya da listeye yenisi eklenince bir kez (kare başına tarama yok: yalnız sayı/bölge değişince) */
XTICK.push(()=>{if(!on172()||typeof Z==='undefined'||!Z||!Z.anim)return;const A=Z.anim;if(Z===BOY172.z&&A.length===BOY172.n)return;BOY172.z=Z;BOY172.n=A.length;
 for(let i=0;i<A.length;i++){const a=A[i],r=a&&a.t==='npc'&&a.r;if(!r||!r.yaw||r.boy172)continue;r.boy172=1;r.npc172=1;r.yaw.scale.multiplyScalar(BOY172.N);}});
/* kasaba yaşamı aktörleri (98_town10: bekçi/işçi/sığınmacı) de aynı boy ve dik duruş */
XTICK.push(()=>{if(!on172()||typeof TL10==='undefined'||!TL10.act)return;const A=TL10.act;if(A.length===BOY172.tn)return;BOY172.tn=A.length;
 for(let i=0;i<A.length;i++){const o=A[i],r=o&&o.rig;if(!r||!r.yaw||r.boy172||(o.kind!=='guard'&&o.kind!=='work'&&o.kind!=='ref'))continue;r.boy172=1;r.npc172=1;r.yaw.scale.multiplyScalar(BOY172.N);}});
/* mobil bildirim günlüğü bilerek küçük punto (Emre): N15 okunurluk büyütmesi (109, en az 10 px) bu kutuya dokunmasın; konum/biçim 99_z172_bildirim.css */
if(typeof B109!=='undefined'&&B109.skip.indexOf('#lootlog')<0)B109.skip+=',body.hud-mob #lootlog';
/* NPC'ler "yan yatıyor" görünüyordu (Emre): gövde dikti, ama eli sarkık NPC'nin silahı/değneği elin ileri ekseninde YATAY duruyordu (Fener Bekçisi Mord'un
   fener değneği kalçadan yana 1,5 m) ve eğik kameradan yatmış beden gibi okunuyordu. Boştaki NPC'de eldeki silah dik tutulur: uzun ekseni (ucu yukarı) dünyada
   dikeye, hafif öne. Eksen silah başına bir kez ölçülür; kare başına yalnız animasyonu dönen NPC için birkaç kuaterniyon işlemi. */
const WP172={m:new THREE.Matrix4(),m2:new THREE.Matrix4(),b:new THREE.Box3(),bb:new THREE.Box3(),q:new THREE.Quaternion(),q2:new THREE.Quaternion(),v:new THREE.Vector3(),f:new THREE.Vector3()};
function wax172(w){const W=WP172;w.updateWorldMatrix(true,true);W.m.copy(w.matrixWorld).invert();W.b.makeEmpty();
 w.traverse(o=>{if(!o.isMesh||!o.geometry)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();W.bb.copy(o.geometry.boundingBox).applyMatrix4(W.m2.multiplyMatrices(W.m,o.matrixWorld));W.b.union(W.bb);});
 if(W.b.isEmpty())return null;const mn=W.b.min,mx=W.b.max,d=[mx.x-mn.x,mx.y-mn.y,mx.z-mn.z],i=d.indexOf(Math.max(d[0],d[1],d[2]));if(d[i]<.5)return null;
 const k=['x','y','z'][i],ax=new THREE.Vector3();ax[k]=Math.abs(mx[k])>=Math.abs(mn[k])?1:-1;return ax;}
{const _ar=animRig;animRig=function(r,dt,s){const out=_ar.apply(this,arguments);
 try{if(r&&r.npc172&&dt&&on172()){const w=r.weapon;if(w&&w.visible&&w.parent===r.handR&&!(s&&s.act)){const u=w.userData;if(u.ax172===undefined)u.ax172=wax172(w);
  if(u.ax172){const W=WP172;r.yaw.getWorldQuaternion(W.q);W.f.set(0,0,1).applyQuaternion(W.q);W.v.set(W.f.x*.18,1,W.f.z*.18).normalize();
   r.handR.updateWorldMatrix(true,false);r.handR.getWorldQuaternion(W.q2).invert();W.q.setFromUnitVectors(u.ax172,W.v);w.quaternion.copy(W.q2).multiply(W.q);}}}}
 catch(e){if(!BOY172.err){BOY172.err=1;console.warn('wp172',e);}}
 /* NPC dik duruş: yana yatma (kalça/göğüs/baş z) sınırlı; kontrapost katmanları tabanı kaydırsa da NPC hiçbir zaman 6-8°'den fazla yatmaz */
 if(r&&r.npc172&&!(s&&s.act)){const c=(o,m)=>{if(o){const z=o.rotation.z;if(z>m)o.rotation.z=m;else if(z<-m)o.rotation.z=-m;}};c(r.hips,.07);c(r.chest,.08);c(r.head,.1);}
 return out;};}
/* düşmanlar da okunur boyda (Emre: "karakteri büyüttük, düşmanlar çok küçük kalmasın"): sıradan +%10, patron +%5. Yaw ve temas yarıçapı aynı çarpanı paylaşır; saldırı menzili değişmez */
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(on172()&&e&&e.rig&&e.rig.yaw&&!e.rig.boy172){e.rig.boy172=1;const k=e.boss?1.05:1.1;e.rig.yaw.scale.multiplyScalar(k);e.r*=k;}}catch(er){console.warn('boy172e',er);}return e;};}
/* "arkada kalınca aura" (149) Blender sonrası yürürken karakterin üstüne düşüyordu (Emre): sprite gövdenin .55 m önündeydi, %17 büyük GLB'nin kalkanı/kolu/silahı/pelerini
   bundan daha öne taşıp "örten nesne" sayılıyordu. Sprite boya göre 1.15 m öne ve %17 büyük; araya giren gerçek nesneler (duvar, ağaç, çatı) bundan uzakta kalır. */
XTICK.push(()=>{try{const s=typeof AU149!=='undefined'&&AU149.s;if(!s||!s.visible||!on172())return;const k=(P.rig&&P.rig.yaw?P.rig.yaw.scale.x:1);
 const v=AU149.v;v.set(camera.position.x-P.x,camera.position.y-1.05*k,camera.position.z-P.z).normalize().multiplyScalar(1.15*k);s.position.set(P.x+v.x,1.05*k+v.y,P.z+v.z);s.scale.set(1.25*k,2.5*k,1);}catch(e){}});
