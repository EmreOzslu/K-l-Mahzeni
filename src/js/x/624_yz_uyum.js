/* ================= 624 · Oyuncuya uyum: alışkanlık, sahte hamle, savunma, sinerji =================
  9  · Alışkanlık okuyucu: düşman yuvarlanma yönünü (sağ/sol) sayar. Bir yana belirgin eğilim varsa (en az 4 takla, %35 fark)
       10. kattan sonra sıçrayan ve hücum eden türler hedefini o yana 0,9 m kaydırır (uyarı halkası da oraya çizilir).
       Sürekli uzaklaşıp kaçıyorsan (kiting) mesafe kapatan türler hamlesini daha sık yapar.
  10 · Sahte hamle ve kırılmaz vuruş: Karşı Duruş oranın %40'ı geçerse (en az 4 savuşturma) 12. kattan sonra ya da seçkinlerde
       düşman bazen vuruşu geciktirir (aynı hareket, daha uzun bekleme) ya da kızıl parıltıyla savuşturulamaz vuruş yapar.
       Kırmızı vuruşa takla atarsın, savuşturamazsın.
  20 · Savunma: 6. kattan sonra ezici türler ve kalkanlı seçkinler önden gelen vuruşu %65 keser (kıvılcım, çınlama).
       Üçüncü engellemede kalkanları kırılır: 0,8 sn sersem. Çevik türler (kanat, ışınlanan, sıçrayan) yavaş büyü
       mermilerinden 3 sn'de bir yana sekerek kaçabilir.
  15 · Sinerji: 5. kattan sonra destekçi, yakınındaki ezici ya da hücumcuya 5 sn öfke verir (%30 hız). Leş yiyenler
       (zombi, gulyabani, mezar köpeği, sülük, tazı, boğulmuş) 3 m içindeki taze leşi 1 sn yiyip %25 iyileşir; vurursan kesilir.
 Kapatma: SET.yz624=false. Çevrimiçi misafirde çalışmaz. */
const YZ624={L:0,R:0,kite:0,par:0,land:0,cT:0,said:{},corpse:[],
 MIN:{aliskanlik:10,kite:4,sahte:12,savunma:6,sinerji:5,lesyiyen:3,sek:4},
 on(){return YZ621.on()&&!(typeof SET!=='undefined'&&SET.yz624===false);},
 fl(){return (typeof Z!=='undefined'&&Z&&(Z.ff||Z.floor))||1;},
 gate(k,e){if(!this.on())return false;if(this.fl()<(this.MIN[k]||1)&&!(k==='sahte'&&e&&e.rar>=2))return false;return typeof YZ625==='undefined'||YZ625.allow(k);},
 side(){const n=this.L+this.R;if(n<4)return 0;const f=(this.L-this.R)/n;return Math.abs(f)<.35?0:Math.sign(f);},
 rate(){const n=this.par+this.land;return n<6||this.par<4?0:this.par/n;},
 note(k,tr,en){if(this.said[k])return;this.said[k]=1;try{msg(T16(tr,en));}catch(_){}}
};
const EAT624={zombie:1,ghoul:1,gravedog:1,leech:1,hound:1,drowned:1};

/* ---------- basicAI: tahmin, sahte hamle, öfke, leş ---------- */
{const _ba=basicAI;basicAI=function(e,dt,d,dx,dz,slow){
 if(!YZ624.on()||!e||!e.d||e.boss)return _ba.apply(this,arguments);
 const ai=e.d.ai;
 if(e.rg624>0){e.rg624-=dt;slow*=1.3;}
 /* 15 · leş yeme */
 const eat=e.eat624;
 if(eat){if(e.dead||(e.ail&&(e.ail.stunned>0||e.ail.frozen>0))||e.hurt>.55){e.eat624=null;e.act=null;}
  else{eat.t-=dt;e.actT=1-eat.t;if(eat.t<=0){e.eat624=null;e.act=null;e.hp=Math.min(e.max,e.hp+e.max*.25);try{sparks(e.x,.6,e.z,[[.6,.1,.08]],10,2.5,.5,.1);}catch(_){}}return 0;}}
 if(!e.act&&EAT624[e.t]&&e.hp<e.max*.8&&YZ624.corpse.length&&YZ624.gate('lesyiyen')){
  for(let i=0;i<YZ624.corpse.length;i++){const c=YZ624.corpse[i];if(Math.hypot(c.x-e.x,c.z-e.z)<3&&d>2.2){YZ624.corpse.splice(i,1);
   enemyAct(e,'bite',1);e.hitDone=1;e.eat624={t:1};e.face=Math.atan2(c.x-e.x,c.z-e.z);YZ624.note('les','Leş yiyor: vur, kesilsin','Feeding: hit it to interrupt');return 0;}}}
 /* 9 · kaçana daha sık sıçra */
 if(YZ624.kite>.5&&YZ624.gate('kite')){if(ai==='leaper'&&e.tm.lp!=null)e.tm.lp-=dt*.6;if(ai==='charger'&&e.tm.ch!=null)e.tm.ch-=dt*.6;}
 /* 9 · yuvarlanma tahmini */
 const sd=YZ624.side();let ox=0,oz=0;
 if(sd&&(ai==='leaper'||ai==='charger')&&YZ624.gate('aliskanlik')&&Math.random()<.6){
  const tmr=ai==='leaper'?e.tm.lp:e.tm.ch;if(tmr!=null&&tmr-dt<=0){const px=dz/d,pz=-dx/d;ox=px*sd*.9;oz=pz*sd*.9;
   if(typeof blocked==='function'&&blocked(P.x+ox,P.z+oz,.3)){ox=0;oz=0;}}}
 const st0=e.actStamp;let r;
 if(ox||oz){if(ai==='leaper'){const x=P.x,z=P.z;P.x+=ox;P.z+=oz;try{r=_ba.call(this,e,dt,d,dx+ox,dz+oz,slow);}finally{P.x=x;P.z=z;}}
  else r=_ba.call(this,e,dt,d,dx+ox,dz+oz,slow);
  if(e.actStamp!==st0)YZ624.note('tahmin','Yuvarlanma yönünü okuyorlar','They read your dodge');}
 else r=_ba.call(this,e,dt,d,dx,dz,slow);
 /* 10 · sahte hamle / kırılmaz vuruş */
 if(e.actStamp!==st0&&e.act&&(e.hitAt==null||e.hitAt<1)&&ai!=='ranged'&&ai!=='summoner'&&ai!=='exploder'){
  const rt=YZ624.rate();if(rt>.4&&YZ624.gate('sahte',e)&&Math.random()<Math.min(.5,rt*.8)){
   if(Math.random()<.5){e.hitAt=Math.min(.9,(e.hitAt||.55)*1.4);e.actDur*=1.3;YZ624.note('sahte','Sahte hamle: zamanlamanı bekletiyorlar','Feint: they hold the swing');}
   else{e.unp624=e.actStamp;try{ringFx(e.x,e.z,0xff1010,.3,1.4,.45);flashFx(e.x,1.2,e.z,0xff2010,1.4,.3);}catch(_){}
    YZ624.note('kirmizi','Kızıl parıltı: savuşturulamaz, takla at','Red glint: unparryable, roll');}}}
 return r;};}

/* ---------- 20 · çevik türlerin mermiden sekmesi + 15 · öfke ---------- */
function tick624(dt){const S=YZ621.S;
 YZ624.cT-=dt;const now=performance.now()/1000;YZ624.corpse=YZ624.corpse.filter(c=>now-c.t<8);
 /* kiting: oyuncu mangadan uzaklaşıyor mu */
 if(S.n&&INP&&INP.mv){const mx=INP.mv.x,mz=INP.mv.z,ml=Math.hypot(mx,mz),ux=S.cx-P.x,uz=S.cz-P.z,ul=Math.hypot(ux,uz);
  const away=ml>.3&&ul>.5?-(mx*ux+mz*uz)/(ml*ul):0;YZ624.kite+=((away>.6?1:0)-YZ624.kite)*Math.min(1,dt*.5);}
 if(typeof PROJ!=='undefined'&&YZ624.gate('sek'))for(const e of S.list){if(e.dead||e.act||!(e.d.ai==='flank'||e.d.ai==='blink'||e.d.ai==='leaper'))continue;
  if((e.sk624||0)>now)continue;
  for(const p of PROJ){if(p.own==='e'||!(p.spd<9))continue;const rx=e.x-p.x,rz=e.z-p.z,rd=Math.hypot(rx,rz);if(rd>4)continue;
   const vl=Math.hypot(p.vx,p.vz)||1,ax=p.vx/vl,az=p.vz/vl,along=rx*ax+rz*az;if(along<.5)continue;const lat=Math.abs(rx*az-rz*ax);if(lat>.9)continue;
   e.sk624=now+3;if(Math.random()>.35)break;const sgn=(rx*az-rz*ax)>=0?1:-1;e.kb[0]+=az*sgn*7;e.kb[1]+=-ax*sgn*7;
   try{smoke(e.x,.1,e.z,3,[.2,.18,.15]);}catch(_){}break;}}
 if(YZ624.gate('sinerji'))for(const s of S.list){if(!s.sup622||s.dead)continue;s.rs624=(s.rs624==null?3:s.rs624)-dt;if(s.rs624>0)continue;s.rs624=8;
  for(const o of S.list){if(o===s||o.dead||!(o.d.ai==='slammer'||o.d.ai==='charger')||Math.hypot(o.x-s.x,o.z-s.z)>6||o.rg624>0)continue;o.rg624=5;
   try{ringFx(o.x,o.z,0xff3010,.3,1.5,.5);if(typeof spr13==='function'&&FX13.on&&!LOW)spr13('ember',o.x,2*(o.d.sc||1),o.z,.8,.7,{col:0xff3020,gr:.6});}catch(_){}break;}}}

if(typeof ON!=='undefined'){
 ON.add('enemies',dt=>{if(!YZ624.on())return;YZ624.T=(YZ624.T||0)-dt;if(YZ624.T>0)return;const st=.2-YZ624.T;YZ624.T=.2;tick624(st);},2,'yz624');
 ON.add('roll',()=>{if(!YZ624.on())return;const S=YZ621.S;let n=null,nd=8;for(const e of S.list){if(e.d621<nd){nd=e.d621;n=e;}}if(!n)return;
  const fx=(P.x-n.x)/(nd||1),fz=(P.z-n.z)/(nd||1),c=P.rdx*fz-P.rdz*fx;if(Math.abs(c)<.4)return;
  YZ624.L*=.92;YZ624.R*=.92;if(c>0)YZ624.L+=1;else YZ624.R+=1;},-20,'yz624r');
 ON.add('hurt',(dmg,src,el,kind)=>{if(kind==='attack'&&src&&src.unp624&&src.unp624===src.actStamp&&typeof KD599!=='undefined'&&KD599.S)KD599.S.press=-9;},130,'yz624u');
 ON.add('hurt',(dmg,src,el,kind)=>{if(kind==='attack'&&src&&!src.ally&&src!==P){YZ624.land=YZ624.land*.95+1;}},-60,'yz624l');
 ON.add('kill',e=>{if(!YZ624.on()||!e||e.summon||e.boss)return;YZ624.corpse.push({x:e.x,z:e.z,t:performance.now()/1000});if(YZ624.corpse.length>8)YZ624.corpse.shift();},-26,'yz624k');
 ON.add('preHit',(e,s,C)=>{if(!YZ624.on()||!e||!C||e.boss||!YZ624.gate('savunma'))return;
  const sh=e.d.ai==='slammer'||(e.rar>=2&&e.aff&&e.aff.indexOf&&e.aff.indexOf('kalkan')>=0);if(!sh||e.act||(e.ail&&(e.ail.stunned>0||e.ail.frozen>0)))return;
  const a=Math.atan2(P.x-e.x,P.z-e.z);if(Math.abs(angDiff(a,e.face||0))>.7)return;
  C.m*=.35;e.bl624=(e.bl624||0)+1;try{sparks(e.x,1.2,e.z,[[1,.85,.5]],8,3.5,.3,.08);sfx('clang');}catch(_){}
  if(e.bl624>=3){e.bl624=0;e.ail.stunned=Math.max(e.ail.stunned||0,.8);try{ringFx(e.x,e.z,0xffe0a0,.3,1.6,.4);}catch(_){}YZ624.note('kalkan','Kalkanı kırıldı: şimdi vur','Guard broken: strike now');}
  else YZ624.note('blok','Önden kalkanla karşılıyor: yanından dolan ya da üç kez vur','Blocks from the front: flank it or hit three times');},8,'yz624b');
}
if(typeof KD599!=='undefined'&&KD599.on)KD599.on('parry',()=>{YZ624.par=YZ624.par*.95+1;});
