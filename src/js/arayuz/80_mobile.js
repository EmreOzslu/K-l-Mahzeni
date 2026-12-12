/* ================= MOBİL RAHATLIK: sade HUD + otomatik kuşanma + 20 parçalı savaş otomasyonu (sadece mobil) ================= */
const MOB9=()=>document.body.classList.contains('mob');
/* ---- A) HUD: can/mana küreleri sol kenara, alt bar/flask/çanta kalkar; çanta harita sütununa ---- */
function mobHud9(){try{const on=MOB9()&&HMODE==='mob';document.body.classList.toggle('mh9',on);if(!on)return;
 let c=$('#orb9');if(!c){c=document.createElement('div');c.id='orb9';$('#hud').appendChild(c);}
 for(const id of['oH','oM']){const o=$('#'+id);if(o&&o.parentNode!==c)c.appendChild(o);}
 const vh=innerHeight,sz=Math.max(52,Math.min(76,vh*.15))*.8,k=sz/176;c.style.transform=`scale(${k})`;c.style.height=(176*2+30)+'px';const pl=$('#plate');const pb=pl?pl.getBoundingClientRect().bottom:60;c.style.top=Math.round(Math.max(56,pb+8)+vh*.08)+'px';c.style.bottom='auto';document.documentElement.style.setProperty('--xt9',Math.round(Math.max(56,pb+8))+'px');
 const oH=$('#oH'),oM=$('#oM');if(oH)oH.style.cssText='left:0;top:0;width:176px;height:176px';if(oM)oM.style.cssText='left:0;top:206px;width:176px;height:176px';
 let b=$('#bInv9');if(!b){b=document.createElement('button');b.className='dia';b.id='bInv9';b.setAttribute('aria-label','Çanta');b.innerHTML='<svg viewBox="0 0 24 24"><path d="M8 8V6a4 4 0 0 1 8 0v2h3l1 13H4L5 8zm2 0h4V6a2 2 0 0 0-4 0z" fill="currentColor"/></svg>';b.style.cssText='left:-30px;top:55px';b.onclick=()=>togglePanel('inv');$('#mmw').appendChild(b);}
 let a=$('#bAuto9');if(!a){a=document.createElement('button');a.className='dia';a.id='bAuto9';a.setAttribute('aria-label','Otomasyon');a.innerHTML='<b>OTO</b>';a.style.cssText='left:-30px;top:100px';a.onclick=()=>{SET.auto9=!SET.auto9;saveSet();au9Chip();llPush(!SET.auto9?'∥ Savaş otomasyonu kapalı':'▶ Savaş otomasyonu açık');};$('#mmw').appendChild(a);}
 au9Chip();const xp=$('#xpb');if(xp)xp.style.cssText=`position:fixed;left:30vw;width:34vw;bottom:calc(var(--sb) + 3px);top:auto;right:auto`;
 document.documentElement.style.setProperty('--hudH','0px');setTimeout(llFit,30);}catch(e){}}
function au9Chip(){const a=$('#bAuto9');if(a)a.classList.toggle('on9',!!SET.auto9);}
{const _hl=hudLayout;hudLayout=function(){const r=_hl.apply(this,arguments);mobHud9();return r;};}
setTimeout(mobHud9,300);setInterval(()=>{if(MOB9()&&!document.body.classList.contains('mh9'))mobHud9();},2000);
/* ---- B) OTOMATİK KUŞANMA: daha iyi eşya gelince kendiliğinden giyilir ---- */
let AEQ9=0;
/* Panelde incelenen eşyanın yeri değişmesin; zamanlayıcılar oyun döngüsünden bağımsızdır. */
function autoBagReady9(){if(!MOB9()||MODE!=='play'||!P||P.dead||PANEL||landscapeBlock87())return false;
 for(const el of document.querySelectorAll(GSEL+',#slotO,#cmdO,#atl7'))if(!el.classList.contains('hide')&&el.getClientRects().length)return false;
 return true;}
function autoEq9(){if(SET.aeq9===false||!autoBagReady9())return;const now=performance.now();if(now-AEQ9<1200)return;
 const up=P.inv.some(it=>it&&it.kind==='gear'&&!it.unid&&!(it.cls&&it.cls!==P.cls)&&isUpgrade(it)>0);if(!up)return;AEQ9=now;const sig=()=>Object.keys(P.eq).map(k=>P.eq[k]&&P.eq[k].id).join(',');const s0=sig();
 try{smartEquip();}catch(e){return;}if(sig()!==s0){calcStats();llPush('⛨ Daha iyi eşya otomatik kuşanıldı');try{sfx('eq_a');}catch(e){}}}
setInterval(autoEq9,700);
/* ---- C) 20 PARÇALI SAVAŞ OTOMASYONU ---- */
const AU9={aim:null,last:{},roll:0,bossPrep:null,step:0};
const AUTO9_LIST=['Otomatik temel saldırı','Yakındaki düşmana otomatik yaklaşma','Alan becerileri (3+ düşman ya da elit)','Tek hedef becerileri','Güçlendirme becerilerini yenileme','Çağrı / totem / tuzak yenileme','Elit ve boss\'a lanet','Mana koruma (%25 altı)','Alan becerilerini en kalabalık kümeye nişanlama','Elit ve boss önceliği','Hedef ölünce sıradakine geçme','İşaretli saldırı alanından takla','Kuşatılınca kaçış taklası','Zemin tehlikesinden çıkış','Öfke Kalbi\'ni doğru anda açma','Uzak hedefe atılma becerisi','Sandık, sunak, mezar açma','Daha iyi eşyayı kuşanma','Çanta dolunca sıradanları sökme','Boss başında hazırlık'];
{const _at=aimTarget;aimTarget=function(){if(AU9.aim)return AU9.aim;return _at.apply(this,arguments);};}
function au9Busy(){if(Object.values(INP.keys||{}).some(Boolean)||INP.pad)return true;if(INP.hold&&INP.hold.some(Boolean))return true;if(typeof AIMO!=='undefined'&&AIMO.i>=0)return true;return false;}
function au9Targets(){const L=[];for(const e of Z.enemies){if(e.dead||e.ally||e.hidden||e.gone)continue;const d=dist(e.x,e.z,P.x,P.z);if(d<12)L.push([e,d]);}L.sort((a,b)=>a[1]-b[1]);return L;}
function au9Pick(L){let best=null,bs=1e9;for(const[e,d]of L){if(d>9)continue;const s=d-(e.boss?6:e.rar>=2||e.champ?3.5:e.rar>=1?2:0)+(e.hp/e.max)*.4;if(s<bs){bs=s;best=e;}}return best;}
function au9Cluster(L,r){let best=null,bn=0;for(const[e,d]of L){if(d>11)continue;let n=0;for(const[o]of L)if(dist(o.x,o.z,e.x,e.z)<r)n++;if(n>bn){bn=n;best=e;}}return best?{x:best.x,z:best.z,e:best,n:bn}:null;}
function au9Cast(i,tgt){const k=P.load[i];if(!k)return false;AU9.aim=tgt?{x:tgt.x,z:tgt.z,e:tgt.e||tgt}:null;let ok=false;try{ok=useSkill(i);}catch(e){}AU9.aim=null;if(ok)AU9.last[k]=performance.now();return ok;}
function au9Roll(dx,dz){if(P.rollCd>0||P.roll>0)return false;const l=Math.hypot(dx,dz)||1;P.face=Math.atan2(dx/l,dz/l);const mv={x:INP.mv.x,z:INP.mv.z};INP.mv.x=0;INP.mv.z=0;try{doRoll();}catch(e){}INP.mv.x=mv.x;INP.mv.z=mv.z;AU9.roll=performance.now();return true;}
function au9Escape(test){let best=null,bs=-1;for(let a=0;a<16;a++){const an=a/16*6.283,dx=Math.sin(an),dz=Math.cos(an),x=P.x+dx*3.2,z=P.z+dz*3.2;if(blocked(x,z,.35)||test(x,z))continue;let s=0;for(const e of Z.enemies)if(!e.dead&&!e.ally)s+=Math.min(6,dist(e.x,e.z,x,z));if(s>bs){bs=s;best=[dx,dz];}}return best;}
setInterval(()=>{try{
 if(!MOB9()||!SET.auto9||MODE!=='play'||!Z||Z.kind==='town'||!P||P.dead||PANEL||P.riding)return;if(au9Busy())return;
 const L=au9Targets();const now=performance.now();const moving=!!INP.joy&&Math.hypot(INP.mv.x,INP.mv.z)>.2;
 /* 12) işaretli alan / 14) zemin tehlikesi → takla */
 if(!moving&&now-AU9.roll>700){const danger=(x,z)=>{for(const o of Z.tele||[]){if(o.own!=='e')continue;if((o.delay-o.t)<.55&&teleHits(o,x,z,.35))return true;}for(const h of Z.hazards||[]){if(h.own==='p'||h.own==null&&h.s)continue;if(dist(h.x,h.z,x,z)<(h.r||1)+.2)return true;}return false;};
  if(danger(P.x,P.z)){const d=au9Escape(danger);if(d&&au9Roll(d[0],d[1]))return;}}
 if(!L.length)return;const near=L.filter(([e,d])=>d<2.2).length;
 /* 13) kuşatılınca kaçış */
 if(!moving&&near>=5&&P.hp<ST.maxHp*.5&&now-AU9.roll>1500){const d=au9Escape((x,z)=>Z.enemies.some(e=>!e.dead&&!e.ally&&dist(e.x,e.z,x,z)<1.6));if(d&&au9Roll(d[0],d[1]))return;}
 const tgt=au9Pick(L);const bossNear=L.some(([e,d])=>e.boss&&d<12);const eliteNear=L.some(([e,d])=>(e.rar>=1||e.champ)&&d<9);
 /* 20) boss başında hazırlık · 15) öfke kalbi */
 if(bossNear&&AU9.bossPrep!==Z){AU9.bossPrep=Z;if(tgt)TLOCK=L.find(([e])=>e.boss)[0];}
 if(typeof OFK!=='undefined'&&OFK.v>=100&&(bossNear||L.filter(([e,d])=>d<5).length>=4)){try{ofkGo();}catch(e){}}
 /* 10/11) hedef önceliği ve geçiş */
 if(tgt&&(!TLOCK||TLOCK.dead||!Z.enemies.includes(TLOCK)||dist(TLOCK.x,TLOCK.z,P.x,P.z)>12))TLOCK=(tgt.boss||tgt.rar>=1||tgt.champ)?tgt:null;
 const mpF=ST.maxMp?P.mp/ST.maxMp:1,saveMana=mpF<.25&&!bossNear&&!ST.bloodMagic;
 /* 3–9, 16) beceriler */
 for(let i=1;i<5;i++){const k=P.load[i];if(!k)continue;const sk=SKILLS[k];if(!sk||(P.cds[k]||0)>0)continue;const a=sk.a,rng=ARCH_RANGE[a]||((sk.p&&sk.p.r)||3)+1.2,lt=AU9.last[k]||0;
  if(saveMana&&!['buff'].includes(a))continue;
  if(a==='buff'){if(L.some(([e,d])=>d<8)&&now-lt>Math.max(6000,(sk.dur||8)*1000)){if(au9Cast(i))break;}continue;}
  if(a==='summon'||a==='totem'||a==='trap'){if(L.some(([e,d])=>d<7)&&now-lt>10000){const c=au9Cluster(L,3);if(au9Cast(i,c||tgt))break;}continue;}
  if(a==='curse'){const el=L.find(([e,d])=>(e.boss||e.rar>=1||e.champ)&&d<rng);if(el&&now-lt>6000){if(au9Cast(i,el[0]))break;}continue;}
  if(a==='dash'||a==='leap'){if(!moving&&tgt&&ARCH_RANGE.proj&&basicRange()<3){const d=dist(tgt.x,tgt.z,P.x,P.z);if(d>4&&d<rng&&now-lt>3000){if(au9Cast(i,tgt))break;}}continue;}
  const area=['circle','cone','rain','ground','nova','whirl','arc','wall','orbit','line','corpse'].includes(a);
  if(area){const c=au9Cluster(L,2.6);if(c&&dist(c.x,c.z,P.x,P.z)<rng&&(c.n>=3||(c.e.boss||c.e.rar>=1)&&!moving)){if(au9Cast(i,c))break;}continue;}
  if(!moving&&tgt&&dist(tgt.x,tgt.z,P.x,P.z)<rng){if(au9Cast(i,tgt))break;}}
 /* 1–2) temel saldırı ve yaklaşma (joystick boşken, tıklama yürüyüşünün mantığıyla) */
 if(!moving&&tgt&&!(CLK.mm6&&CLK.kind==='move')){const d=dist(tgt.x,tgt.z,P.x,P.z);if(d<7.5){CLK.kind='enemy';CLK.tgt=tgt;CLK.atkT=0;if(!CLK.path)CLK.repath=0;}}
}catch(e){}},110);
/* 17) yürürken sandık/sunak/mezar aç (kat değiştiren ve kumar/lanet etkileşimleri hariç) */
setInterval(()=>{try{if(!MOB9()||!SET.auto9||MODE!=='play'||!Z||P.dead||PANEL)return;for(const it of Z.inter||[]){if(it.used||it.hidden||!it.act)continue;if(!/chest|shrine|well|urn|grave|echo8|w3secret|kuyu|sandik/i.test(it.kind||''))continue;if(/cchest5|curse|bet|kuyu|kafes|cage|inis|desc|wp|portal|stair|gate/i.test(it.kind)||/İn|Desc|Kafes|Geçit|Kuyu|iniş/i.test(String(it.label||'')))continue;/* Emre 2026-12-10: iniş taşı/kuyu yanından geçince kendiliğinden tetiklenmesin */if(dist(it.x,it.z,P.x,P.z)<Math.min(1.3,it.r||1.3)){it.act();break;}}}catch(e){}},300);
/* 19) çanta dolunca sıradan (beyaz) eşyaları sök */
setInterval(()=>{try{if(!SET.auto9||!autoBagReady9()||invCnt()<INV_MAX-1)return;let n=0;for(const it of P.inv.slice()){if(it.kind==='gear'&&it.rar===0&&!it.lock&&!(isUpgrade(it)>0)){salvage(it);n++;}}if(n){llPush(`♻ Çanta doluydu · ${n} sıradan eşya söküldü`);calcStats();}}catch(e){}},2500);
/* ayarlar */
{const _sh=setHTML;setHTML=function(){const h=_sh.apply(this,arguments);if(!MOB9())return h;return h.replace('<div class="list">',`<div class="list"><div class="li"><span>Mobil savaş otomasyonu <small style="color:var(--dim)">(20 sistem · ${AUTO9_LIST.slice(0,4).join(', ')}…)</small></span><button class="btn sm${SET.auto9?' pri':''}" data-s9="auto">${SET.auto9?'Açık':'Kapalı'}</button></div><div class="li"><span>Daha iyi eşyayı otomatik kuşan</span><button class="btn sm${SET.aeq9===false?'':' pri'}" data-s9="aeq">${SET.aeq9===false?'Kapalı':'Açık'}</button></div>`);};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-s9]');if(!b)return;if(b.dataset.s9==='auto')SET.auto9=!SET.auto9;else SET.aeq9=SET.aeq9===false;saveSet();au9Chip();try{renderPanel();}catch(x){}},true);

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
setInterval(()=>{if(!document.body.classList.contains('mh9'))return;let top=1e9,left=1e9;for(const b of document.querySelectorAll('#tsk .hs')){const r=b.getBoundingClientRect();if(!r.width)continue;top=Math.min(top,r.top);left=Math.min(left,r.left);}
 for(const l of document.querySelectorAll('#labels .lbl')){const r=l.getBoundingClientRect();l.classList.toggle('dim9',r.right>left-10&&r.bottom>top-10);}},250);
/* mobil bildirim şeridi: satırlar yavaş akar, ~10 sn kalır, üstte yumuşakça silinir */
{const _ll=llPush;llPush=function(h){if(!document.body.classList.contains('mh9'))return _ll.apply(this,arguments);try{const d=document.createElement('div');d.className='ll ll9';d.innerHTML=h;LLOG.appendChild(d);
 while(LLOG.children.length>14)LLOG.removeChild(LLOG.firstChild);setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),900);},10000);}catch(e){}};}
/* portal ışınlanması 2,5 sn: hareket, hasar ya da tekrar basma iptal eder; ilerleme halkası */
XTICK.push(dt=>{try{if(!P)return;if(P.tpBack>0){P.tpBack-=dt;if(INP.mv.x||INP.mv.z||P.dead){P.tpBack=0;msg('Portal bozuldu');}else if(P.tpBack<=0){P.tpBack=0;returnToDungeon();}}
 const t=P.tpCast>0?P.tpCast:P.tpBack>0?P.tpBack:0;let el=$('#tpc9');if(t>0){if(!el){el=document.createElement('div');el.id='tpc9';el.innerHTML='<i></i><b></b><small>hareket edersen iptal</small>';document.body.appendChild(el);}el.querySelector('b').textContent='Portal · '+t.toFixed(1)+' sn';el.querySelector('i').style.width=((1-t/2.5)*100)+'%';}else if(el)el.remove();}catch(e){}});
/* mobil: Hızlı Mahzen alt-orta yerine haritanın solundaki küçük sütunda (etkileşim düğmesiyle çakışmasın) */
setInterval(()=>{try{const on=document.body.classList.contains('mh9');let d=$('#qk9');const show=on&&MODE==='play'&&Z&&Z.kind==='town'&&!PANEL&&(P.maxFloor||0)>=2;
 if(show&&!d){d=document.createElement('button');d.className='dia';d.id='qk9';d.setAttribute('aria-label','Hızlı Mahzen');d.innerHTML='<b>ϟ</b>';d.style.cssText='left:-30px;top:145px';d.onclick=()=>{try{quick6();}catch(e){}};$('#mmw').appendChild(d);}
 else if(!show&&d)d.remove();}catch(e){}},600);
