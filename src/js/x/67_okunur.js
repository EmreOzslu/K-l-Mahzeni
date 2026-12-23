/* ===== 67 · Savaş okunabilirliği =====
   1) Hasar sayıları: aynı hedefe 0,45 sn içinde gelen vuruşlar tek, büyüyen sayıda toplanır (her vuruş ayrı sayı değil). Ekranda en çok 12 sayı.
      Ayar (Ayarlar → Oyun → Hasar sayıları): Birleşik (varsayılan) · Hepsi · Önemli (yalnız kritik + gelen hasar + iyileşme) · Kapalı.
   2) Savaş arayüzü: zindanda 11 m içinde canlı düşman varken ikincil HUD (görev takibi, ganimet günlüğü, DPS, seri, bildirim akışı, altın) solar;
      can, kaynak, yetenek tuşları ve harita net kalır. Çatışma bitince 1,5 sn sonra geri gelir. Yalnız opaklık: tıklanabilirlik değişmez.
   3) Tavanlar: kamera sarsıntısı 0,3 sn'lik pencerede en çok 0,55 birikir (üst üste vuruşta ekran zangırdamaz); kritik flaşı en sık 0,4 sn'de bir;
      ortadaki büyük yazı (KOMBO, MÜKEMMEL, İNFAZ…) en sık 0,8 sn'de bir — arada gelen sonuncusu kaybolmaz, sıradaki aralıkta gösterilir. */
const OK67={win:0,acc:0,cfT:0,bmT:0,bmQ:null,cbt:0,cbtT:0,sc:0};
const DNM67=new WeakMap(); // enemy identity → element/type → label
let DNTarget67=null,ownerDN67=null,modeDN67=null;
function dnClear67(){for(let i=DNS.length-1;i>=0;i--)DNS[i].el.remove();DNS.length=0;}
function dnOwner67(){if(ownerDN67===P&&modeDN67===MODE)return;ownerDN67=P;modeDN67=MODE;dnClear67();}
ON.add('bolgeOnce',(z,o)=>{if(z===o)return;dnClear67();OK67.zoneEpoch=(OK67.zoneEpoch||0)+1;OK67.sc=OK67.cbtT=0;if(OK67.cbt){OK67.cbt=0;document.body.classList.remove('cbt67');}},-100,'okunur67');
{const _hit=dealHit;dealHit=function(e){
 const prev=DNTarget67;DNTarget67=e&&typeof e==='object'?e:null;
 try{return _hit.apply(this,arguments);}finally{DNTarget67=prev;}
};}
{const _dn=dmgNum;dmgNum=function(x,z,v,type,crit,size,dx,dz){dnOwner67();const m=SET.dn67||'bir';
 /* iç zincir HER vuruşta çalışır: bazı sarmalayıcılar oyun etkisi taşır (kritik serisi güçlendirmesi, kritikte can yenileme…) */
 const prev=DNS[DNS.length-1];const r=_dn.apply(this,arguments);const tail=DNS[DNS.length-1],made=tail!==prev?tail:null;
 const drop=()=>{const i=DNS.indexOf(made);if(i>=0){DNS.splice(i,1);try{made.el.remove();}catch(e){}}};
 if(made){
  if(m==='off'&&type!=='heal'&&type!=='hurt')drop();
  else if(m==='imp'&&!crit&&type!=='hurt'&&type!=='heal'&&type!=='player')drop();
  else{const out=dnPriority(made)<2&&type!=='evade'&&typeof v==='number'&&Number.isFinite(v);
   const target=DNTarget67;
   // Other float-producing effects (burn tick, pickup, messages) are independent.
   if(out&&m!=='all'&&target&&target.x===x&&target.z===z){
    let kinds=DNM67.get(target);if(!kinds){kinds=new Map();DNM67.set(target,kinds);}
    const o=kinds.get(type);
    if(o&&o!==made&&DNS.indexOf(o)>=0&&o.zone===made.zone&&o.t<(m==='sade'?.9:.45)&&o.age<1.2&&o.acc67!=null){drop();o.acc67+=v;o.x=made.x;o.z=made.z;o.vx=made.vx;o.vz=made.vz;o.crit=o.crit||!!crit;o.big=o.big||(!!crit&&v>0);
     o.el.textContent=(typeof fmtN7==='function'?fmtN7(Math.round(o.acc67)):Math.round(o.acc67))+(o.crit?'!':'');
     if(o.t>.12)o.t=.12;}
    else{made.acc67=v;kinds.set(type,made);}}}}
 const cap=m==='sade'?6:(MOBILE||document.body.classList.contains('mob'))?8:12;while(DNS.length>cap){let k=0;for(let j=1;j<DNS.length;j++)if(dnPriority(DNS[j])<dnPriority(DNS[k]))k=j;DNS.splice(k,1)[0].el.remove();}
 return r;};}
/* sarsıntı tavanı */
{const _sh=shake;shake=function(a){const now=performance.now();if(now-OK67.win>300){OK67.win=now;OK67.acc=0;}const room=Math.max(0,.55-OK67.acc);const b=Math.min(a,room);OK67.acc+=b;
 if(b<=.01&&a>0){try{if(typeof rumble==='function')rumble(Math.min(1,a*1.6),Math.min(1,a*1.2),70+a*220);}catch(e){}return;}return _sh.call(this,b);};}
{const _cf=critFlash;critFlash=function(){const n=performance.now();if(n-OK67.cfT<400)return;OK67.cfT=n;return _cf.apply(this,arguments);};}
/* ortadaki büyük yazı: sıklık tavanı, sonuncusu kuyrukta beklenir */
function bmGate67(fn,self,args,combo){const n=performance.now();if(OK67.bmOwner!==P||OK67.bmMode!==MODE){OK67.bmOwner=P;OK67.bmMode=MODE;OK67.bmT=n-800;OK67.bmQ=null;clearTimeout(OK67.bmTo);OK67.bmTo=0;}
 if(n-OK67.bmT>=800){OK67.bmT=n;OK67.bmQ=null;return fn.apply(self,args);}
 // comboPop saf görseldir; bigMsg iç zincirinde oyun etkileri de bulunduğundan aynı kahramanın normal çağrı kuralı korunur.
 OK67.bmQ=[fn,self,args,P,MODE,combo?Z:null,combo,OK67.zoneEpoch];if(!OK67.bmTo)OK67.bmTo=setTimeout(()=>{OK67.bmTo=0;const q=OK67.bmQ;OK67.bmQ=null;
  if(q&&P===q[3]&&MODE===q[4]&&(!q[6]||Z===q[5]&&OK67.zoneEpoch===q[7]&&!P?.dead)){OK67.bmT=performance.now();try{q[0].apply(q[1],q[2]);}catch(e){}}},800-(n-OK67.bmT));}
{const _cp=comboPop;comboPop=function(){return bmGate67(_cp,this,arguments,true);};}
{const _bm=bigMsg;bigMsg=function(){return bmGate67(_bm,this,arguments);};}
/* savaş arayüzü */
XTICK.push(dt=>{dnOwner67();const fresh=OK67.owner!==P||OK67.zone!==Z,live=MODE==='play'&&P&&!P.dead&&Z&&Z.kind!=='town'&&SET.cbt67!==false;
 if(fresh||!live){OK67.owner=P;OK67.zone=Z;OK67.sc=OK67.cbtT=0;if(OK67.cbt){OK67.cbt=0;document.body.classList.remove('cbt67');}if(!live)return;}
 if((OK67.sc-=dt)>0)return;OK67.sc=.25;let near=false;
 if(Z.enemies){for(const e of Z.enemies){if(!e.dead&&!e.ally&&!e.gone&&!e.hidden&&Math.abs(e.x-P.x)<11&&Math.abs(e.z-P.z)<11){near=true;break;}}}
 if(near){OK67.cbtT=1.5;}else OK67.cbtT-=.25;const on=OK67.cbtT>0;if(on!==!!OK67.cbt){OK67.cbt=on?1:0;document.body.classList.toggle('cbt67',on);}});
{const st=document.createElement('style');st.textContent=`
body.cbt67 #xqt,body.cbt67 #lootlog,body.cbt67 #dps10,body.cbt67 #streak,body.cbt67 #bark10,body.cbt67 #info,body.cbt67 #gold,body.cbt67 #ntm10,body.cbt67 #upq,body.cbt67 #ml17{opacity:.28!important;transition:opacity .35s}
#xqt,#lootlog,#dps10,#streak,#bark10,#info,#gold,#ntm10,#upq,#ml17{transition:opacity .8s}`;document.head.appendChild(st);}
/* Ayarlar → Oyun */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='set')return r;const b=$('#pBody');if(!b||b.querySelector('.ok67'))return r;
 const d=document.createElement('div');d.className='clw ok67';d.dataset.t14='oyun';const O=[['bir','Birleşik'],['all','Hepsi'],['imp','Önemli'],['off','Kapalı']];
 const f=()=>{const s=SET.dn67||'bir';return `Hasar sayıları ${O.map(([k,l])=>`<button type="button" class="btn sm${s===k?' pri':''}" data-dn="${k}">${l}</button>`).join(' ')}
  <div style="margin-top:6px">Savaşta ikincil arayüzü soldur <button type="button" class="btn sm" data-cb="1">${SET.cbt67===false?'Kapalı':'Açık'}</button></div>`;};
 d.innerHTML=f();d.onclick=ev=>{const t=ev.target.closest('[data-dn]');if(t){SET.dn67=t.dataset.dn;saveSet();d.innerHTML=f();return;}if(ev.target.closest('[data-cb]')){SET.cbt67=SET.cbt67===false;saveSet();d.innerHTML=f();}};
 const p=b.querySelector('.gn66')||b.querySelector('.hz64');if(p)p.after(d);else{const bar=b.querySelector('.tabs15');(bar?bar.nextSibling:b.firstChild).before(d);}}catch(e){}return r;};}
