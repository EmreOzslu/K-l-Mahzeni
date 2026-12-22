/* ===== DOVUS62 · Kapalı Beta 1 · Dövüşte beceri ifadesi =====
   1) Kusursuz kaçış: taklanın ilk 0,2 sn'sinde bir düşman vuruşu (yakın, mermi, alan) dokunulmazlığa çarparsa:
      kısa yavaşlama, takla beklemesi sıfırlanır, 2 sn içindeki ilk vuruşun garanti kritik ve 1,6× (karşı vuruş).
      DYZ40'ın kızıl uyarılı ağır vuruşu tam bunun için okunur. 0,9 sn'de en çok bir kez; arenada yok (denge).
   2) Kırılma: elit/nadir/patron/lord düşmanlarda alınan hasar birikir (eşik: canının %35'i, patron/lord %12).
      Dolunca KIRILDI: 2,2 sn sersemler ve %35 fazla hasar alır; her kırılmada eşik ×1,35 (zincirlenmez). 2 sn vurulmazsa
      birikim söner. Hedef çubuğunda (#bb) ince turkuaz kırılma çizgisi.
   Kare başına iş yok: birikim ON('hit') ile, sönüm ve çubuk 4 Hz. Yeni ışık/malzeme yok; efektler mevcut havuzdan.
   Kapatma: SET.dovus62=false. */
const DV62={on:!(typeof SET!=='undefined'&&SET.dovus62===false),pdT:-1e9,buff:0,used:0,t:0,last:null,bw:-1,el:null};
const labelScreen62=[0,0,false];
function lbl62(txt,col,x,z){try{let el=DV62.el;if(!el){el=document.createElement('div');el.id='pd62';document.body.appendChild(el);DV62.el=el;}
 toScreen(x==null?P.x:x,2.6,z==null?P.z:z,labelScreen62);const sx=labelScreen62[0],sy=labelScreen62[1];if(!labelScreen62[2])return;el.textContent=txt;el.style.color=col;el.style.left=(sx|0)+'px';el.style.top=(sy|0)+'px';el.classList.remove('on');void el.offsetWidth;el.classList.add('on');}catch(e){}}
function perfect62(){const n=performance.now();if(n-DV62.pdT<900)return;DV62.pdT=n;DV62.buff=2;DV62.used=0;P.rollCd=0;
 try{slowmo(.28);ringFx(P.x,P.z,0x7fe0ff,.4,2.4,.35);flashFx(P.x,1,P.z,0x9ff0ff,1.2,.14);sparks(P.x,1,P.z,[[.6,.95,1],[1,1,1]],10,3,.3,.08);sfx('shield');if(typeof rumble==='function')rumble(.3,.5,60);}catch(e){}
 lbl62('KUSURSUZ KAÇIŞ','#7fe0ff');}
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){try{if(DV62.on&&P&&!P.dead&&P.ifr>0&&P.roll>.14&&src&&src!==P&&!(Z&&Z.pvp)&&!(NET.tg&&!(src&&src.net))&&dmg>0)perfect62();}catch(e){}return _eh.apply(this,arguments);};}
function brkOk62(e){return e&&!e.dead&&e.pvp==null&&!e.ally&&!e.summon&&(e.boss||e.lord||(e.rar||0)>=1);}
ON.add('preHit',(e,s,C)=>{if(!DV62.on||!e||e.pvp!=null||(s&&s.cosm))return;
 if(DV62.buff>0){C.crit=1;C.m*=1.6;if(!DV62.used){DV62.used=1;lbl62('KARŞI VURUŞ','#ffd070');}}
 if(e.brk62>0)C.m*=1.35;},5,'dovus62');
ON.add('hit',(e,s,dmg)=>{if(!DV62.on||!brkOk62(e)||(s&&s.cosm)||!(dmg>0))return;const big=e.boss||e.lord;
 e.pz62=(e.pz62||0)+dmg;e.pzT62=performance.now();DV62.last=e;if(e.brk62>0)return;const th=e.max*(big?.12:.35)*(e.pzk62||1);
 if(e.pz62>=th){e.pz62=0;e.pzk62=(e.pzk62||1)*1.35;e.brk62=2.2;e.ail.stunned=Math.max(e.ail.stunned||0,2.2);
  try{shake(.3);hitstop(.06);ringFx(e.x,e.z,0x7fe0ff,.5,(e.r||.5)*5+1.5,.4);sparks(e.x,1.2,e.z,[[.7,.95,1],[1,.9,.6]],16,3.6,.45,.1);sfx('clang');}catch(x){}
  lbl62('KIRILDI','#7fe0ff',e.x,e.z);}},0,'dovus62');
XTICK.push(dt=>{if(DV62.buff>0){DV62.buff-=dt;if(DV62.used)DV62.buff=0;}DV62.t-=dt;if(DV62.t>0)return;DV62.t=.25;
 if(!Z||!Z.enemies)return;const now=performance.now();
 for(const e of Z.enemies){if(e.brk62>0)e.brk62-=.25;if(e.pz62>0&&now-e.pzT62>2000){e.pz62*=.8;if(e.pz62<1)e.pz62=0;}}
 /* hedef çubuğu: yalnız değişince yaz */
 const bb=document.getElementById('bb');const L=DV62.last;let w=-1;
 if(bb&&bb.style.display!=='none'&&L&&!L.dead&&brkOk62(L)){const big=L.boss||L.lord;w=L.brk62>0?100:Math.min(100,Math.round(100*(L.pz62||0)/(L.max*(big?.12:.35)*(L.pzk62||1))));}
 if(w!==DV62.bw){DV62.bw=w;let b=document.getElementById('bbP62');if(!b&&bb&&w>=0){const hb=bb.querySelector('.hb');b=document.createElement('div');b.id='bbP62';b.innerHTML='<i></i>';if(hb&&hb.parentNode)hb.parentNode.insertBefore(b,hb.nextSibling);else bb.appendChild(b);}
  if(b){b.style.display=w<0?'none':'';b.firstChild.style.width=Math.max(0,w)+'%';b.classList.toggle('full',w>=100);}}});
