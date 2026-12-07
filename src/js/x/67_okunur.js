/* ===== 67 · Savaş okunabilirliği =====
   1) Hasar sayıları: aynı hedefe 0,45 sn içinde gelen vuruşlar tek, büyüyen sayıda toplanır (her vuruş ayrı sayı değil). Ekranda en çok 12 sayı.
      Ayar (Ayarlar → Oyun → Hasar sayıları): Birleşik (varsayılan) · Hepsi · Önemli (yalnız kritik + gelen hasar + iyileşme) · Kapalı.
   2) Savaş arayüzü: zindanda 11 m içinde canlı düşman varken ikincil HUD (görev takibi, ganimet günlüğü, DPS, seri, bildirim akışı, altın) solar;
      can, kaynak, yetenek tuşları ve harita net kalır. Çatışma bitince 1,5 sn sonra geri gelir. Yalnız opaklık: tıklanabilirlik değişmez.
   3) Tavanlar: kamera sarsıntısı 0,3 sn'lik pencerede en çok 0,55 birikir (üst üste vuruşta ekran zangırdamaz); kritik flaşı en sık 0,4 sn'de bir;
      ortadaki büyük yazı (KOMBO, MÜKEMMEL, İNFAZ…) en sık 0,8 sn'de bir — arada gelen sonuncusu kaybolmaz, sıradaki aralıkta gösterilir. */
const OK67={win:0,acc:0,cfT:0,bmT:0,bmQ:null,cbt:0,cbtT:0,sc:0};
const DNM67=new Map();/* hedef anahtarı → DNS girdisi */
function dnKey67(x,z){return (Math.round(x*1.6))+','+(Math.round(z*1.6));}
{const _dn=dmgNum;dmgNum=function(x,z,v,type,crit,size,dx,dz){const m=SET.dn67||'bir';
 /* iç zincir HER vuruşta çalışır: bazı sarmalayıcılar oyun etkisi taşır (kritik serisi güçlendirmesi, kritikte can yenileme…) */
 const n0=DNS.length;const r=_dn.apply(this,arguments);const made=DNS.length>n0?DNS[DNS.length-1]:null;
 const drop=()=>{const i=DNS.indexOf(made);if(i>=0){DNS.splice(i,1);try{made.el.remove();}catch(e){}}};
 if(made){
  if(m==='off'&&type!=='heal'&&type!=='hurt')drop();
  else if(m==='imp'&&!crit&&type!=='hurt'&&type!=='heal'&&type!=='player')drop();
  else{const out=type!=='hurt'&&type!=='heal'&&type!=='player'&&type!=='evade'&&typeof v==='number';
   if(out&&m!=='all'){const k=dnKey67(x,z)+'|'+type,o=DNM67.get(k);
    if(o&&o!==made&&DNS.indexOf(o)>=0&&o.t<.45&&o.acc67!=null){drop();o.acc67+=v;o.crit=o.crit||!!crit;o.big=o.big||(!!crit&&v>0);
     o.el.textContent=(typeof fmtN7==='function'?fmtN7(Math.round(o.acc67)):Math.round(o.acc67))+(o.crit?'!':'');
     o.el.style.fontSize=Math.min(30,(parseFloat(o.el.style.fontSize)||15)+1.2)+'px';if(o.t>.12)o.t=.12;}
    else{made.acc67=v;DNM67.set(k,made);}}}}
 const cap=MOBILE?10:12;while(DNS.length>cap){const o=DNS.shift();try{o.el.remove();}catch(e){}}
 if(DNM67.size>64)DNM67.clear();return r;};}
/* sarsıntı tavanı */
{const _sh=shake;shake=function(a){const now=performance.now();if(now-OK67.win>300){OK67.win=now;OK67.acc=0;}const room=Math.max(0,.55-OK67.acc);const b=Math.min(a,room);OK67.acc+=b;
 if(b<=.01&&a>0){try{if(typeof rumble==='function')rumble(Math.min(1,a*1.6),Math.min(1,a*1.2),70+a*220);}catch(e){}return;}return _sh.call(this,b);};}
{const _cf=critFlash;critFlash=function(){const n=performance.now();if(n-OK67.cfT<400)return;OK67.cfT=n;return _cf.apply(this,arguments);};}
/* ortadaki büyük yazı: sıklık tavanı, sonuncusu kuyrukta beklenir */
function bmGate67(fn,self,args){const n=performance.now();if(n-OK67.bmT>=800){OK67.bmT=n;OK67.bmQ=null;return fn.apply(self,args);}
 OK67.bmQ=[fn,self,args];if(!OK67.bmTo)OK67.bmTo=setTimeout(()=>{OK67.bmTo=0;const q=OK67.bmQ;OK67.bmQ=null;if(q){OK67.bmT=performance.now();try{q[0].apply(q[1],q[2]);}catch(e){}}},800-(n-OK67.bmT));}
{const _cp=comboPop;comboPop=function(){return bmGate67(_cp,this,arguments);};}
{const _bm=bigMsg;bigMsg=function(){return bmGate67(_bm,this,arguments);};}
/* savaş arayüzü */
XTICK.push(dt=>{if((OK67.sc-=dt)>0)return;OK67.sc=.25;let near=false;
 if(P&&!P.dead&&Z&&Z.kind!=='town'&&Z.enemies&&SET.cbt67!==false){for(const e of Z.enemies){if(!e.dead&&Math.abs(e.x-P.x)<11&&Math.abs(e.z-P.z)<11){near=true;break;}}}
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
