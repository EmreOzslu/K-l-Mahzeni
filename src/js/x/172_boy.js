/* 172 · Okunur boy: oyuncu %17, kasaba/şehir NPC'leri %10 büyük (Emre, 2026-12-11: "karakter net belli olmuyor").
   Ölçek yaw grubunda: kök ölçeğini (yükseliş ×1.35, öfke ×1.22, şampiyon) başka sistemler yazıyor, onlarla çakışmaz.
   Oyun mantığı (çarpışma, menzil) değişmez; yalnız görüntü. GLB kahraman (170) ebeveyn ölçeğini hesaba katar. Kapatma: SET.boy172=false */
const BOY172={P:1.17,N:1.10,z:null,n:-1};
function on172(){return !(typeof SET!=='undefined'&&SET.boy172===false);}
{const _bp=buildPlayerRig;buildPlayerRig=function(){const out=_bp.apply(this,arguments);try{if(on172()&&P&&P.rig&&P.rig.yaw)P.rig.yaw.scale.setScalar(BOY172.P);}catch(e){console.warn('boy172',e);}return out;};}
/* NPC'ler: bölge kurulunca ya da listeye yenisi eklenince bir kez (kare başına tarama yok: yalnız sayı/bölge değişince) */
XTICK.push(()=>{if(!on172()||typeof Z==='undefined'||!Z||!Z.anim)return;const A=Z.anim;if(Z===BOY172.z&&A.length===BOY172.n)return;BOY172.z=Z;BOY172.n=A.length;
 for(let i=0;i<A.length;i++){const a=A[i],r=a&&a.t==='npc'&&a.r;if(!r||!r.yaw||r.boy172)continue;r.boy172=1;r.yaw.scale.multiplyScalar(BOY172.N);}});
/* mobil bildirim günlüğü bilerek küçük punto (Emre): N15 okunurluk büyütmesi (109, en az 10 px) bu kutuya dokunmasın; konum/biçim 99_z172_bildirim.css */
if(typeof B109!=='undefined'&&B109.skip.indexOf('#lootlog')<0)B109.skip+=',body.hud-mob #lootlog';
