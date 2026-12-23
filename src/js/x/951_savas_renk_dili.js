/* 951 · Renkten bağımsız isteğe bağlı işaretler. Mevcut palet/842 dili varsayılan kalır.
   Aynı harita projeksiyonu ve aynı 18 m düşman sınırı; yeni bilgi açmaz. */
const RENK951=(()=>{
 const enabled=!/[?&]d951=0(?:&|$)/.test(location.search),S={t:0,on:false};
 const on=()=>enabled&&SET.renk951===true;
 const sync=()=>{const value=on();if(value!==S.on){S.on=value;document.body.classList.toggle('renk951',value);}};
 function marks(g,z,p,zoom){
  if(!z||z.kind==='town'||!p||p.dead)return;
  const s=4.2*(zoom>1.1?.8:1),ox=100-p.x*s,oy=100-p.z*s;
  g.save();g.beginPath();g.arc(100,100,89,0,2*Math.PI);g.clip();g.beginPath();
  // Hostile = a short diagonal slash over the existing colored dot.
  // Elite/boss already has an outlined diamond from 782; leave it untouched.
  for(const e of z.enemies||[]){
   if(e.dead||e.gone||e.ally||e.boss||e.lord||e.rar>=2)continue;
   const dx=e.x-p.x,dz=e.z-p.z;if(dx*dx+dz*dz>=324)continue;
   const x=ox+e.x*s,y=oy+e.z*s;g.moveTo(x-2.5,y+2.5);g.lineTo(x+2.5,y-2.5);
  }
  // Ally = plus, not only green. Never show an ally outside the already rendered map.
  for(const a of z.allies||[]){if(a.dead)continue;const x=ox+a.x*s,y=oy+a.z*s;g.moveTo(x-2.7,y);g.lineTo(x+2.7,y);g.moveTo(x,y-2.7);g.lineTo(x,y+2.7);}
  g.lineWidth=2.35;g.strokeStyle='#171311';g.stroke();
  g.lineWidth=1;g.strokeStyle='#f8ead1';g.stroke();g.restore();
 }
 if(enabled){const old=drawMap;drawMap=function(){const r=old.apply(this,arguments);if(on())marks(mmc,Z,P,cam.zoom);return r;};}
 function settings(){
  if(PANEL!=='set')return;
  const b=$('#pBody'),parent=b?.querySelector('.ok67');
  if(!parent||parent.querySelector('.renk951set'))return;
  const d=document.createElement('div');d.className='renk951set';
  const label=document.createElement('span');label.textContent=T16('Renk dışı savaş işaretleri','Non-color combat symbols');
  const btn=document.createElement('button');btn.type='button';btn.className='btn sm';btn.setAttribute('aria-label',label.textContent);btn.setAttribute('aria-describedby','renk951info');
  const status=()=>{btn.textContent=on()?T16('Açık','On'):T16('Kapalı','Off');btn.setAttribute('aria-pressed',String(on()));};
  btn.onclick=()=>{SET.renk951=!on();saveSet();sync();status();};
  const info=document.createElement('small');info.id='renk951info';info.textContent=T16('Haritada çizgi: düşman, artı: dost. Saldırı şekli ve güvenli alan desenleri.','Map slash: hostile, plus: ally. Attack and safe-area patterns.');
  d.append(label,btn,info);parent.appendChild(d);status();
 }
 function tick(dt){S.t-=dt;if(S.t>0)return;S.t=.20;sync();if(enabled)settings();}
 XTICK.push(tick);sync();return{marks,on,tick,S};
})();
