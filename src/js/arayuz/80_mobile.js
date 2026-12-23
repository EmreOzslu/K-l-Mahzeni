/* ================= MOBİL RAHATLIK: sade HUD + bağımsız otomatik kuşanma ================= */
const MOB9=()=>document.body.classList.contains('mob');
/* ---- A) Mobil yardımcı kontroller: can ve kaynak yalnız alttaki HUD'da ---- */
function mobHud9(){try{const on=MOB9()&&HMODE==='mob';document.body.classList.toggle('mh9',on);
 // Eski sol küre grubu bir önceki düzen açıkken kalmışsa, masaüstü kürelerini
 // kendi özgün yuvalarına döndür. Mobil alt çubuk ayrı ve tek göstergedir.
 const legacy=$('#orb9');
 if(legacy){
  for(const [o,target] of [['#oH','#hL'],['#oM','#hR']]){
   const orb=$(o),parent=$(target);if(orb?.parentNode!==legacy||!parent)continue;
   orb.style.removeProperty('left');orb.style.removeProperty('top');
   orb.style.removeProperty('width');orb.style.removeProperty('height');
   parent.prepend(orb);
  }
  legacy.remove();
 }
 if(!on)return;
 const plate=$('#plate'),bottom=plate?plate.getBoundingClientRect().bottom:60;
 document.documentElement.style.setProperty('--xt9',Math.round(Math.max(56,bottom+8))+'px');
 let b=$('#bInv9');if(!b){b=document.createElement('button');b.className='dia';b.id='bInv9';b.setAttribute('aria-label','Çanta');b.innerHTML='<svg viewBox="0 0 24 24"><path d="M8 8V6a4 4 0 0 1 8 0v2h3l1 13H4L5 8zm2 0h4V6a2 2 0 0 0-4 0z" fill="currentColor"/></svg>';b.style.cssText='left:-30px;top:55px';b.onclick=()=>togglePanel('inv');$('#mmw').appendChild(b);}
 const xp=$('#xpb');if(xp)xp.style.cssText=`position:fixed;left:30vw;width:34vw;bottom:calc(var(--sb) + 3px);top:auto;right:auto`;
 document.documentElement.style.setProperty('--hudH','0px');setTimeout(llFit,30);}catch(e){}}
{const _hl=hudLayout;hudLayout=function(){const r=_hl.apply(this,arguments);mobHud9();return r;};}
setTimeout(mobHud9,300);setInterval(()=>{if(MOB9()&&!document.body.classList.contains('mh9'))mobHud9();},2000);
/* ---- B) OTOMATİK KUŞANMA: daha iyi eşya gelince kendiliğinden giyilir ---- */
let AEQ9=0;
function autoEquipEnabled9(){return SET.aeq9===true;}
/* Panelde incelenen eşyanın yeri değişmesin; zamanlayıcılar oyun döngüsünden bağımsızdır. */
function autoBagReady9(){if(!MOB9()||MODE!=='play'||!P||P.dead||PANEL||landscapeBlock87())return false;
 for(const el of document.querySelectorAll(GSEL+',#slotO,#cmdO,#atl7'))if(!el.classList.contains('hide')&&el.getClientRects().length)return false;
 return true;}
function autoEq9(){if(!autoEquipEnabled9()||!autoBagReady9())return;const now=performance.now();if(now-AEQ9<1200)return;
 const up=P.inv.some(it=>it&&it.kind==='gear'&&!it.unid&&!(it.cls&&it.cls!==P.cls)&&isUpgrade(it)>0);if(!up)return;AEQ9=now;const sig=()=>Object.keys(P.eq).map(k=>P.eq[k]&&P.eq[k].id).join(',');const s0=sig();
 try{smartEquip();}catch(e){return;}if(sig()!==s0){calcStats();llPush('⛨ Daha iyi eşya otomatik kuşanıldı');try{sfx('eq_a');}catch(e){}}}
setInterval(autoEq9,700);
/* Eski kayıtlardaki auto9 değeri artık yürütülmez. Kuşanma ayrı ayardır. */
{const _sh=setHTML;setHTML=function(){const h=_sh.apply(this,arguments);if(!MOB9())return h;return h.replace('<div class="list">',`<div class="list"><div class="li"><span>${T16('Daha iyi eşyayı otomatik kuşan','Auto-equip upgrades')}</span><button class="btn sm${autoEquipEnabled9()?' pri':''}" data-s9="aeq">${autoEquipEnabled9()?T16('Açık','On'):T16('Kapalı','Off')}</button></div>`);};}
document.addEventListener('click',e=>{if(!e.target.closest?.('[data-s9="aeq"]'))return;SET.aeq9=!autoEquipEnabled9();saveSet();try{renderPanel();}catch(x){}},true);

/* bildirim şeridi: mobilde harita ile savaş tuşları arasındaki boşlukta, sağa yaslı */
{const _lf=llFit;llFit=function(){if(!document.body.classList.contains('mh9'))return _lf.apply(this,arguments);try{const m=$('#mmw').getBoundingClientRect();let top=1e9;for(const b of document.querySelectorAll('#tsk .hs')){const r=b.getBoundingClientRect();if(r.width&&r.top<top)top=r.top;}
 const o=$('#ofk5');if(o&&o.offsetParent){const r=o.getBoundingClientRect();if(r.width&&r.top<top&&r.left>innerWidth*.6)top=r.top;}if(top>9e8)top=innerHeight*.55;
 const y0=Math.round(m.bottom+4),h=Math.max(28,Math.round(top-y0-6));const L=LLOG.style;L.display='flex';L.left='auto';L.right='calc(var(--sr,0px) + 58px)';L.top=y0+'px';L.bottom='auto';L.transform='none';L.maxHeight=h+'px';L.maxWidth='44vw';L.overflow='hidden';L.alignItems='flex-end';L.justifyContent='flex-end';}catch(e){}};}
setInterval(()=>{if(document.body.classList.contains('mh9'))llFit();},1500);

/* portal tuşu: haritanın altında, sağa yaslı (parti düğmesiyle çakışmasın) */
function sT9(){if(!document.body.classList.contains('mh9'))return;const t=$('#sT'),m=$('#mmw');if(!t||!m)return;const r=m.getBoundingClientRect(),w=t.offsetWidth||40;const sr=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sr'))||0;
 t.style.left=(innerWidth-sr-w-6)+'px';t.style.top=(r.bottom+4)+'px';}
{const _hl=hudLayout;hudLayout=function(){const r=_hl.apply(this,arguments);try{sT9();llFit();}catch(e){}return r;};}
setInterval(sT9,1500);setTimeout(sT9,400);
/* savaş tuşlarının üstüne düşen dünya etiketleri soluklaşır */
const TK80={t:-1e9,w:0,h:0,top:1e9,left:1e9};
setInterval(()=>{if(!document.body.classList.contains('mh9'))return;const E=document.querySelectorAll('#labels .lbl');if(!E.length)return;/* tuşların yeri saniyede bir okunur (yerleşim değişince hemen) */const nw=performance.now();if(nw-TK80.t>1000||TK80.w!==innerWidth||TK80.h!==innerHeight){TK80.t=nw;TK80.w=innerWidth;TK80.h=innerHeight;TK80.top=TK80.left=1e9;for(const b of document.querySelectorAll('#tsk .hs')){const r=b.getBoundingClientRect();if(!r.width)continue;TK80.top=Math.min(TK80.top,r.top);TK80.left=Math.min(TK80.left,r.left);}}const top=TK80.top,left=TK80.left;
 /* önce hepsi okunur, sonra yalnız değişen yazılır: aralarda yerleşim yeniden hesaplanmaz */const V=[];for(const l of E){const r=l.getBoundingClientRect();V.push(r.right>left-10&&r.bottom>top-10);}
 for(let i=0;i<V.length;i++)if(E[i].classList.contains('dim9')!==V[i])E[i].classList.toggle('dim9',V[i]);},250);
/* mobil bildirim şeridi: satırlar yavaş akar, ~10 sn kalır, üstte yumuşakça silinir */
{const _ll=llPush;llPush=function(h){if(!document.body.classList.contains('mh9'))return _ll.apply(this,arguments);try{const d=document.createElement('div');d.className='ll ll9';d.innerHTML=h;LLOG.appendChild(d);
 while(LLOG.children.length>14)LLOG.removeChild(LLOG.firstChild);setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),900);},10000);}catch(e){}};}
/* portal ışınlanması 2,5 sn: hareket, hasar ya da tekrar basma iptal eder; ilerleme halkası */
XTICK.push(dt=>{try{if(!P)return;if(P.tpBack>0){P.tpBack-=dt;if(INP.mv.x||INP.mv.z||P.dead){P.tpBack=0;msg('Portal bozuldu');}else if(P.tpBack<=0){P.tpBack=0;returnToDungeon();}}
 const t=P.tpCast>0?P.tpCast:P.tpBack>0?P.tpBack:0;let el=$('#tpc9');if(t>0){if(!el){el=document.createElement('div');el.id='tpc9';el.innerHTML='<i></i><b></b><small>hareket edersen iptal</small>';document.body.appendChild(el);}el.querySelector('b').textContent='Portal · '+t.toFixed(1)+' sn';el.querySelector('i').style.width=((1-t/2.5)*100)+'%';}else if(el)el.remove();}catch(e){}});
/* Mobile touch HUD has no Quick Delve shortcut beside the interaction target. */
