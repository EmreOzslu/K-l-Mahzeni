/* ===== 66 · Daha az, daha iyi ganimet =====
   1) Eritme: yere düşecek sıradan (ve varsayılan filtrede büyülü) ekipman, oyuncu için yükseltme DEĞİLSE yere düşmez; sökme tablosu kadar
      malzemeye dönüşür. Başka sınıfın silahı (efsanevi altı) da erir: hiç kullanılamaz. Malzemeler 1,6 sn'de bir tek satırda toplanır ("+3 Demir Parçası").
   2) Bütçe: dropLoot'u 10 sistem sarıyor (pakt, yarık, elit, mühür, kademe…) ve birçoğu düşüşü katlıyor. En dış sarmalayıcı öldürme başına
      yerdeki ekipman sayısını sınırlar (sıradan 2 · elit 3 · boss sınırsız); aşan ekipman da erir. Para birimi, tılsım, destek taşı sınırsız.
   3) Akıllı yuva: nadir+ ekipmanın %35'i boş ya da en düşük seviyeli kuşanılmış yuvaya düşer.
   Ayar: Ayarlar → Oyun → "Yerde göster": Hepsi · Büyülü+ · Nadir+ (varsayılan Nadir+). Misafir (çevrim içi) oyunda kapalı: düşüşü ev sahibi yönetir. */
const GN66={ctx:null,acc:{},t:0,n:0};
function gnOn66(){return !(typeof guestNet==='function'&&guestNet())&&Z&&Z.kind!=='town'&&P;}
function gnMin66(){const v=SET.gn66;return v==='all'?0:v==='mag'?1:2;}
function gnMelt66(it){const g={0:{demir:1},1:{demir:2,ruh:chance(.2)?1:0},2:{demir:1,ruh:RI(1,2)}}[Math.min(2,it.rar|0)];
 for(const k in g){if(!g[k])continue;P.mats[k]=(P.mats[k]||0)+g[k];GN66.acc[k]=(GN66.acc[k]||0)+g[k];}GN66.n++;}
function gnKeep66(it){if(!it||it.kind!=='gear'||it.lock||it.quest||it.bound||it.rar>=3||it.shop47)return true;
 try{if(!it.unid&&isUpgrade(it)>0)return true;}catch(e){return true;}
 if(it.cls&&P.cls&&it.cls!==P.cls)return false;
 return it.rar>=gnMin66();}
/* en dış dropLoot sarmalayıcısı: öldürme başına bütçe bağlamı */
{const _dl=dropLoot;dropLoot=function(x,z,rar,boss){if(!gnOn66()||GN66.ctx)return _dl.apply(this,arguments);
 GN66.ctx={n:0,cap:boss?99:rar===2?3:2};try{return _dl.apply(this,arguments);}finally{GN66.ctx=null;}};}
{const _di=dropItem;dropItem=function(it,x,z){if(it&&it.kind==='gear'&&gnOn66()){
  if(!gnKeep66(it)){gnMelt66(it);return;}
  const c=GN66.ctx;if(c&&it.rar<3){if(c.n>=c.cap){gnMelt66(it);return;}c.n++;}}
 return _di.apply(this,arguments);};}
/* nadir+ ekipmanın bir kısmı en zayıf yuvaya */
{const _mg=makeGear;makeGear=function(il,rar,slot){if(!slot&&GN66.ctx&&rar>=2&&rar<4&&P&&P.eq&&chance(.35)){let best=null,bl=1e9;
  for(const s of GSLOTS){const e=s==='ring'?(!P.eq.ring1||!P.eq.ring2?null:(P.eq.ring1.il<P.eq.ring2.il?P.eq.ring1:P.eq.ring2)):P.eq[s];const l=e?(e.il||0):-1;if(l<bl){bl=l;best=s;}}
  if(best)slot=best;}return _mg.call(this,il,rar,slot);};}
/* eriyen malzemeler: tek satır, savaşta kalabalık yapmasın */
XTICK.push(dt=>{if(!GN66.n||(GN66.t-=dt)>0)return;GN66.t=1.6;const a=GN66.acc;const parts=Object.keys(a).filter(k=>a[k]>0).map(k=>`<span style="color:${MATS[k].c}">+${a[k]} ${MATS[k].n}</span>`);
 GN66.acc={};const n=GN66.n;GN66.n=0;if(parts.length)msg(`<small style="opacity:.8">${n} eşya eritildi</small> `+parts.join(' · '));});
/* Ayarlar → Oyun */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='set')return r;const b=$('#pBody');if(!b||b.querySelector('.gn66'))return r;
 const d=document.createElement('div');d.className='clw gn66';d.dataset.t14='oyun';const O=[['all','Hepsi'],['mag','Büyülü+'],['rare','Nadir+']];
 const f=()=>{const s=SET.gn66||'rare';return `Yerde göster ${O.map(([k,l])=>`<button type="button" class="btn sm${s===k?' pri':''}" data-gn="${k}">${l}</button>`).join(' ')}<small style="display:block;color:#8a7a5a">Altındaki ekipman yere düşmez, malzemeye erir. Yükseltme olan eşya her zaman düşer.</small>`;};
 d.innerHTML=f();d.onclick=ev=>{const t=ev.target.closest('[data-gn]');if(!t)return;SET.gn66=t.dataset.gn;saveSet();d.innerHTML=f();};
 const p=b.querySelector('.hz64')||b.querySelector('.bat14');if(p)p.after(d);else{const bar=b.querySelector('.tabs15');(bar?bar.nextSibling:b.firstChild).before(d);}}catch(e){}return r;};}
/* 4) Yer kalabalığı: 40 öldürmede yere ~24 nesne düşüyordu; çoğu altın, küre ve malzeme (ekipman zaten azdı).
   Aynı noktaya (1,4 m) düşen altın ve malzeme tek yığında birleşir (değer aynen korunur); malzeme zaten mıknatısla toplandığı için yer etiketi gösterilmez. */
function gnNear66(kind,x,z,key){if(!Z||!Z.ground)return null;for(let i=Z.ground.length-1;i>=0&&i>=Z.ground.length-24;i--){const o=Z.ground[i];if(o.kind===kind&&(key==null||o.mk===key)&&Math.abs(o.x-x)<1.4&&Math.abs(o.z-z)<1.4)return o;}return null;}
{const _dg=dropGold;dropGold=function(n,x,z){if(Z&&Z.kind!=='town'){const o=gnNear66('gold',x,z);if(o){const before=Z.ground.length;_dg.apply(this,arguments);const nw=Z.ground[Z.ground.length-1];
  if(Z.ground.length>before&&nw&&nw.kind==='gold'){o.n+=nw.n;Z.ground.pop();try{nw.g.parent&&nw.g.parent.remove(nw.g);}catch(e){}}return;}}return _dg.apply(this,arguments);};}
{const _dm=dropMat;dropMat=function(k,n,x,z){const before=Z?Z.ground.length:0;const r=_dm.apply(this,arguments);try{if(!Z||Z.ground.length<=before)return r;const nw=Z.ground[Z.ground.length-1];if(!nw||nw.kind!=='mat')return r;
  if(nw.el){nw.el.remove();nw.el=null;}Z.ground.pop();const o=gnNear66('mat',nw.x,nw.z,nw.mk);Z.ground.push(nw);
  if(o&&o!==nw){o.n+=nw.n;Z.ground.pop();try{nw.g.parent&&nw.g.parent.remove(nw.g);}catch(e){}}}catch(e){}return r;};}
