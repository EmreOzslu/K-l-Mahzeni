/* 428 · Vuruş ağırlığı: Kül Şövalyesi ve Fırtına Cadısı (web sürümündeki iki sınıf).
   Emre: "dövüş mekaniklerini iki grup için de çok güçlendir, skiller çok daha etkili görünsün".
   Her kullanımın ilk teması: ağırlığa göre duraklama, sarsıntı, darbe yönüne kamera itişi, kıvılcım, parlama, halka;
   düşman sarsılması ve geri itme. Şövalyenin yakın dövüş temasında gövde darbeye doğru eğilir, ağır büyüde cadı geri teper.
   Seçkin/patron ölümünde kısa ağır çekim. Olay tabanlı (ON hit/kill/skill), yeni ışık yok;
   kare başına iş yalnız eğilme sürerken (en çok 0,26 sn), tahsis yok.
   Denge: hasar, maliyet ve bekleme aynı. Değişen tek oynanış sayısı geri itme: şövalye +%60, cadı +%35 (patron hariç).
   SET.impact (darbe hissi ayarı) ve hareket azaltma tercihine uyar. Kapatma: SET.vurus428=false */
const VURUS428={
 seen:new WeakMap(),lean:0,leanT:0,leanW:0,
 q:new THREE.Quaternion(),pq:new THREE.Quaternion(),t:new THREE.Quaternion(),ax:new THREE.Vector3(),v:new THREE.Vector3(),sc:new THREE.Vector3(),
 COL:{phys:[[1,.86,.62],[1,.62,.3]],fire:[[1,.55,.18],[1,.82,.35]],cold:[[.62,.88,1],[.9,.97,1]],light:[[.72,.8,1],[.95,.95,1]]},
 HEX:{phys:0xffc27a,fire:0xff7a2a,cold:0x9fdcff,light:0xb8c8ff},
 on(){return SET.vurus428!==false&&MODE==='play'&&!!P&&!P.dead&&(P.cls==='sovalye'||P.cls==='cadi');},
 lv(){const v=SET.impact==null?1:SET.impact;return v<=0?0:v<1?.6:1;},
 calm(){return SET.shake===false||!!KOR182?.reduce?.matches;},
 /* 0..1: çarpan ve maliyetten; sık vuran (yağmur, döngü, kule, yörünge) hafifler */
 weight(sk){
  if(!sk)return .4;const tg=sk.tags||[];
  let w=.28+.22*(sk.mult||1)+(sk.cost||0)/90;
  if(tg.includes('dot')||tg.includes('totem')||sk.a==='rain'||sk.a==='orbit'||sk.a==='whirl')w*=.55;
  return clamp(w,.3,1);
 }
};
ON.add('hit',(e,s,dmg,crit,o)=>{
 const V=VURUS428;
 if(!V.on()||!e||!s||!s.sk||!s.key||s.cosm||!(dmg>0))return;
 o=o||{};
 const lv=V.lv();if(!lv)return;
 const now=performance.now();let h=V.seen.get(s);
 if(!h){h={n:0,t:0};V.seen.set(s,h);}
 const first=h.n===0;if(!first&&now-h.t<120)return;
 h.n++;h.t=now;
 const sk=s.sk,melee=!!sk.tags?.includes('melee'),knight=P.cls==='sovalye';
 const w=Math.min(1.25,V.weight(sk)*(first?1:.42)*(crit?1.3:1)*(e.boss||e.mid?1.15:1));
 const el=V.COL[sk.el]?sk.el:'phys',calm=V.calm();
 if(first||crit)hitstop((melee||knight?.05+.06*w:.024+.04*w)*lv);
 if(!calm){
  shake((.1+.26*w)*lv);
  const fx=o.fx??P.x,fz=o.fz??P.z;
  camPunch(e.x-fx,e.z-fz,(.1+.2*w)*lv);
 }
 sparks(e.x,1,e.z,V.COL[el],Math.round((5+13*w)*lv),4.5+5*w,.38,.085,el==='fire'?-1:7);
 if(first){
  flashFx(e.x,1,e.z,V.HEX[el],.5+.7*w,.13);
  if(w>.5)ringFx(e.x,e.z,V.HEX[el],.25,1+1.5*w,.32);
 }
 if(e.fl35!=null||e.rig){e.fl35=Math.max(e.fl35||0,.26+.22*w);e.flk35=1;}
 if(!e.boss&&o.fx!=null&&e.kb){
  const l=Math.hypot(e.x-o.fx,e.z-o.fz)||1,kd=(o.kb||(s.atk?2.5:1.2))*(knight?.6:.35);
  e.kb[0]+=(e.x-o.fx)/l*kd;e.kb[1]+=(e.z-o.fz)/l*kd;
 }
 if(knight&&melee&&!calm&&o.fx===P.x&&o.fz===P.z){V.lean=1;V.leanT=now;V.leanW=.08+.09*w;}
},-1,'vurus428');
ON.add('kill',e=>{
 const V=VURUS428;
 if(!V.on()||!e||e.ally||e.summon||Math.hypot(e.x-P.x,e.z-P.z)>14)return;
 const lv=V.lv();if(!lv)return;
 const big=e.boss||e.mid||e.lord||(e.rar||0)>=2;
 if(!V.calm())shake((big?.42:.16)*lv);
 sparks(e.x,.9,e.z,V.COL.phys,Math.round((big?22:8)*lv),big?9:6,.5,.1);
 if(big){slowmo(.22*lv);ringFx(e.x,e.z,0xffd59a,.4,3.2,.45);}
},-1,'vurus428k');
ON.add('skill',idx=>{
 const V=VURUS428;
 if(!V.on()||P.cls!=='cadi'||V.calm())return;
 const sk=SKILLS[P.load?.[idx]];if(!sk||!sk.mult)return;
 const w=V.weight(sk);if(w<.55)return;
 V.lean=-1;V.leanT=performance.now();V.leanW=.05+.07*w;
 shake(.06*w*V.lv());
},-1,'vurus428s');
/* Darbe eğilmesi: göğüs (spine_02) karakterin yan ekseninde döner; ileri (şövalye teması) ya da geri (cadı salımı). */
function lean428(r,K){
 const V=VURUS428;if(!V.lean||!K?.bones||P?.rig!==r)return;
 const k=(performance.now()-V.leanT)/260;
 if(k>=1){V.lean=0;return;}
 const shape=k<.18?k/.18:1-ease180((k-.18)/.82),a=V.lean*V.leanW*shape;
 if(Math.abs(a)<1e-4)return;
 const G=K.lean428||(K.lean428=K.bones.find(e=>e.n==='spine_02')?.b||null);if(!G)return;
 V.ax.setFromMatrixColumn(K.s.matrixWorld,0).normalize();
 V.q.setFromAxisAngle(V.ax,a);
 G.parent.matrixWorld.decompose(V.v,V.pq,V.sc);
 V.t.copy(V.pq).invert().multiply(V.q).multiply(V.pq);
 G.quaternion.premultiply(V.t).normalize();
 G.updateMatrixWorld(true);
}
{const before428=applyStance180;applyStance180=function(r,K){
 const out=before428.apply(this,arguments);
 try{if(SET.vurus428!==false)lean428(r,K);}catch(e){}
 return out;
};}
