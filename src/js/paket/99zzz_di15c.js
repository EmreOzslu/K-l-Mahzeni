/* ================= DI3 · eşya ve build derinliği (docs/arsiv/fikir/DI50.md) =================
   #11 kuşanınca Kalite aktarımı (oyunda +N yükseltme yok; karşılığı "Kalite %") · #12 set kartında kuşanılı parça sayısı (SETS mevcut: 4 tema, 2/3 parça)
   #15 özellik aileleri (Vahşet/Bariyer/İntikam/Çeviklik): bir eşyada aynı aileden 3 özellik = aile puanı · #16 Cephanelik: 4 yuvalı build kaydı (kuşanım + beceri dizilimi)
   #19 kolyelerde 1–3 beceri yuvası (+%2…+%10 o beceriye). Kalıcı veri: P.arm15, it.sks15 (eşya içinde, kayıtla birlikte). */
const DI15C={xferMs:300,xferHide:9000,fam:{
  vah:{n:'Vahşet',c:'#ff8a5a',k:['physFlat','fireFlat','coldFlat','lightFlat','physP','fireP','coldP','lightP','spellP','crit','critM'],d:'+%3 hasar'},
  bar:{n:'Bariyer',c:'#8fc0ff',k:['life','es','armor','eva','armP','evaP','esP','lifeP','fireRes','coldRes','lightRes','allRes'],d:'+%3 maks. can'},
  int:{n:'İntikam',c:'#ff6a8a',k:['leech','regen','luckVuln','stunP','freezeP','ignite','shock','flaskP','manaRegen','mana'],d:'saniyede maks. canın %0,3’ü yenilenir'},
  cev:{n:'Çeviklik',c:'#9fef8a',k:['aspd','cspd','move','cdr','areaP','luck','luckMana','spirit'],d:'+%2 hareket hızı'}},famCap:4,
 skRar:2,skN:[1,1,2,2,3],skMin:2,skMax:10};
PERSIST.push('arm15');
/* --- #15 · aile puanı --- */
const FAMK15={};for(const f in DI15C.fam)for(const k of DI15C.fam[f].k)FAMK15[k]=f;
function famOf15(it){const c={};if(!it||!it.mods)return c;for(const m of it.mods){const f=FAMK15[m.k];if(f)c[f]=(c[f]||0)+1;}return c;}
function famPts15(){const p={};if(!P||!P.eq)return p;for(const s in P.eq){const it=P.eq[s];if(!it||it.unid||it.kind!=='gear')continue;const c=famOf15(it);for(const f in c)if(c[f]>=3)p[f]=Math.min(DI15C.famCap,(p[f]||0)+1);}return p;}
const FP15={p:{}};
{const _cs=calcStats;calcStats=function(){const r=_cs.apply(this,arguments);try{const p=famPts15();FP15.p=p;
  if(p.bar)ST.maxHp=Math.round(ST.maxHp*(1+.03*p.bar));if(p.cev)ST.move*=1+.02*p.cev;if(p.int)ST.regen=(ST.regen||0)+ST.maxHp*.003*p.int;}catch(e){}return r;};}
/* --- #19 · kolye beceri yuvaları --- */
function skPool15(){try{return (CLASSES[P.cls].sk||[]).filter(k=>SKILLS[k]);}catch(e){return [];}}
{const _mg=makeGear;makeGear=function(il,rar,slot){const it=_mg.apply(this,arguments);try{if(it&&it.slot==='amulet'&&it.rar>=DI15C.skRar&&it.rar<=3&&P){const pool=skPool15();if(pool.length){const n=Math.min(pool.length,pick(DI15C.skN)+(it.rar>=3?0:0));const L=[];
   while(L.length<n){const k=pick(pool);if(!L.some(x=>x.k===k))L.push({k,v:RI(DI15C.skMin,DI15C.skMax)});}it.sks15=L;}}}catch(e){}return it;};}
function skBon15(key){let b=0;const a=P&&P.eq&&P.eq.amulet;if(a&&!a.unid&&a.sks15)for(const x of a.sks15)if(x.k===key)b+=x.v;return b;}
{const _dh=dealHit;dealHit=function(e,s,m){try{if(s&&s.key&&typeof m==='number'){let k=1;const b=skBon15(s.key);if(b)k*=1+b/100;if(FP15.p.vah)k*=1+.03*FP15.p.vah;if(k!==1)arguments[2]=m*k;}}catch(x){}return _dh.apply(this,arguments);};}
/* --- kart satırları: aile, set sayacı, beceri yuvaları --- */
{const _tip=tipHTML;tipHTML=function(it){let h=_tip.apply(this,arguments);try{if(it&&it.kind==='gear'&&!it.unid){let x='';
  const c=famOf15(it);for(const f in c)if(c[f]>=2){const F=DI15C.fam[f];x+=`<div class="bs" style="color:${c[f]>=3?F.c:'#9a8f80'}">${c[f]>=3?'✦':'◇'} ${F.n} ailesi ${Math.min(3,c[f])}/3${c[f]>=3?' · '+F.d:''}</div>`;}
  if(it.set&&typeof SETS!=='undefined'&&SETS[it.set]){let n=0;for(const s in P.eq){const q=P.eq[s];if(q&&q.set===it.set&&!q.unid)n++;}x+=`<div class="bs" style="color:${n>=2?'#7fef7f':'#9a8f80'}">Set: ${SETS[it.set].n} · kuşanılı ${n}/${SETS[it.set].sl.length}</div>`;}
  if(it.sks15)for(const s of it.sks15)x+=`<div class="bs" style="color:#ffd070">◆ ${SKILLS[s.k]?SKILLS[s.k].n:s.k}: +%${s.v} hasar</div>`;
  if(x)h+=x;}}catch(e){}return h;};}
/* --- #11 · Kalite aktarımı: yuvadaki eşya kalitesi daha düşük yenisiyle değişince onay --- */
const XF15={t:0,m:null,old:null,nu:null,hide:0};
function xfShow15(old,nu){XF15.old=old;XF15.nu=nu;XF15.hide=performance.now()+DI15C.xferHide;let el=document.getElementById('xf15');
 if(!el){el=document.createElement('div');el.id='xf15';document.body.appendChild(el);el.addEventListener('click',e=>{const b=e.target.closest('[data-xf15]');if(!b)return;e.stopPropagation();if(b.dataset.xf15==='1')xfDo15();xfHide15();});}
 el.innerHTML=`<div>Eski eşyanın <b>Kalite %${old.q}</b> değeri yenisine aktarılsın mı?<br><small>${esc(old.name)} → ${esc(nu.name)} · eskisi %0 olur</small></div><button class="btn" data-xf15="1">Aktar</button><button class="btn" data-xf15="0">Hayır</button>`;el.classList.add('on');}
function xfHide15(){const el=document.getElementById('xf15');if(el)el.classList.remove('on');XF15.old=XF15.nu=null;}
function xfDo15(){const o=XF15.old,n=XF15.nu;if(!o||!n||!(o.q>0))return;const inEq=Object.values(P.eq).includes(n);if(!inEq)return;n.q=Math.max(n.q||0,o.q);o.q=0;calcStats();UPC.sig='';sfx('craft');msg(`Kalite aktarıldı · <b>${esc(n.name)}</b> %${n.q}`);try{save();}catch(e){}}
XTICK.push(()=>{const now=performance.now();if(now<XF15.t||!P||!P.eq||MODE!=='play')return;XF15.t=now+DI15C.xferMs;if(XF15.hide&&now>XF15.hide){XF15.hide=0;xfHide15();}
 const cur={};for(const s in P.eq)cur[s]=P.eq[s];if(!XF15.m){XF15.m=cur;return;}
 for(const s in cur){const nu=cur[s],old=XF15.m[s];if(nu&&old&&nu!==old&&nu.kind==='gear'&&(old.q||0)>(nu.q||0)&&!old.cor&&!nu.cor&&(P.inv.includes(old)||(P.stash||[]).includes(old))&&!ARM15.busy){xfShow15(old,nu);break;}}XF15.m=cur;});
/* --- #16 · Cephanelik: 4 yuva (kuşanım kimlikleri + beceri dizilimi); çanta ve (kasabada) zuladan kuşanır --- */
const ARM15={save:false,busy:0,open:false,shown:false};
function armSave15(i){if(!P.arm15)P.arm15=[null,null,null,null];const eq={};for(const s in P.eq)if(P.eq[s])eq[s]=P.eq[s].id;P.arm15[i]={eq,load:(P.load||[]).slice(),t:Date.now()};msg(`Cephanelik ${i+1} kaydedildi`);try{save();}catch(e){}}
function armLoad15(i){const a=P.arm15&&P.arm15[i];if(!a){msg(`Cephanelik ${i+1} boş · önce “Kaydet” seç`);return;}ARM15.busy=1;let miss=0,n=0;
 const src=()=>P.inv.concat(Z&&Z.kind==='town'&&P.stash?P.stash:[]);
 for(const s in a.eq){const id=a.eq[s];if(P.eq[s]&&P.eq[s].id===id)continue;const it=src().find(x=>x.id===id);if(!it){miss++;continue;}
  const fromS=!P.inv.includes(it);const L=fromS?P.stash:P.inv;L.splice(L.indexOf(it),1);const old=P.eq[s];P.eq[s]=it;if(old)P.inv.push(old);n++;}
 if(Array.isArray(a.load)&&a.load.every(k=>!k||SKILLS[k]))P.load=a.load.slice();
 calcStats();UPC.sig='';P.hp=Math.min(P.hp,ST.maxHp);XF15.m=null;ARM15.busy=0;try{eqLook();}catch(e){}try{save();}catch(e){}
 sfx('ui_tab');msg(`Cephanelik ${i+1} yüklendi · ${n} parça${miss?` · <b style="color:#ffb060">${miss} parça bulunamadı</b>`:''}`);renderPanel();}
function armMode15(d){
 const b=d.querySelector('#arm15save');
 b.classList.toggle('sv',ARM15.save);b.setAttribute('aria-pressed',String(ARM15.save));
 b.textContent=ARM15.save?T16('Vazgeç','Cancel'):T16('Kaydet','Save');
 d.querySelector('#arm15hint').textContent=ARM15.save?T16('Kaydetmek için bir yuva seç.','Choose a slot to save to.'):T16('Ekipman ve beceri dizilimleri','Equipment and skill presets');
 for(const b of d.querySelectorAll('.arm15slots [data-arm15]')){
  const i=+b.dataset.arm15+1,filled=b.classList.contains('on');
  b.setAttribute('aria-label',ARM15.save?T16(i+'. yuvaya kaydet','Save to slot '+i):
   T16('Yuva '+i+' · '+(filled?'Kayıtlı':'Boş'),'Slot '+i+' · '+(filled?'Saved':'Empty')));
 }
}
function armOpen15(d,on){
 ARM15.open=on;
 if(!on)ARM15.save=false;
 if(!d)return;
 d.classList.toggle('armOpen15',on);d.querySelector('#arm15toggle').setAttribute('aria-expanded',String(on));
 d.querySelector('#arm15pop').hidden=!on;armMode15(d);
}
function armClose15(restore=false){
 if(!ARM15.open)return false;
 const b=$('#arm15toggle');armOpen15(b?.parentElement,false);
 if(restore&&PANEL==='inv')b?.focus({preventScroll:true});
 return true;
}
const armFocused15=()=>!!document.activeElement?.closest('.arm15');
document.addEventListener('click',e=>{
 const b=e.target.closest?.('#arm15pop [data-arm15]');
 if(!b||PANEL!=='inv'||!P||!ARM15.open)return;
 e.stopPropagation();const v=b.dataset.arm15;
 if(v==='s'){ARM15.save=!ARM15.save;armMode15(b.closest('.arm15'));return;}
 const i=+v;if(!(i>=0&&i<4&&Number.isInteger(i)))return;
 if(ARM15.save){ARM15.save=false;armSave15(i);renderPanel();}else armLoad15(i);
},true);
document.addEventListener('pointerdown',e=>{
 if(ARM15.open&&!e.target.closest?.('.arm15'))armClose15(armFocused15());
},true);
function armScroll15(e){
 if(ARM15.open&&e.target.closest?.('#panel')&&!e.target.closest('#arm15pop'))armClose15(armFocused15());
}
document.addEventListener('scroll',armScroll15,{capture:true,passive:true});
document.addEventListener('wheel',armScroll15,{capture:true,passive:true});
addEventListener('resize',()=>armClose15(armFocused15()),{passive:true});
addEventListener('keydown',e=>{
 if(PANEL!=='inv')return;
 if(e.key==='Escape'&&armClose15(true)){e.preventDefault();e.stopImmediatePropagation();}
 // Preserve focus traversal instead of the game's Tab-to-swap-panels binding.
 else if(e.key==='Tab'&&e.target.closest?.('.arm15'))e.stopImmediatePropagation();
},true);
{const _cp=closePanel;closePanel=function(){
 armClose15();ARM15.shown=false;return _cp.apply(this,arguments);
};}
{const _rp=renderPanel;renderPanel=function(){
 const a=document.activeElement,keep=a?.closest('.arm15')?a.id:null,first=!ARM15.shown;
 const r=_rp.apply(this,arguments);
 if(PANEL!=='inv'){ARM15.open=ARM15.save=ARM15.shown=false;return r;}
 const pb=$('#pBody');if(!pb||pb.querySelector('.arm15'))return r;
 const d=document.createElement('div');d.className='arm15';
 const title=T16('Cephanelik','Armory'),dot=kdxDot15()?' dot15':'';
 let h=`<button type="button" class="btn${dot}" id="arm15toggle" aria-expanded="false" aria-controls="arm15pop"><span>${title}</span><span aria-hidden="true">▾</span></button>
  <div id="arm15pop" role="group" aria-labelledby="arm15toggle" hidden><p id="arm15hint" role="status"></p><div class="arm15slots">`;
 for(let i=0;i<4;i++){
  const a=P.arm15?.[i],status=a?T16('Kayıtlı','Saved'):T16('Boş','Empty');
  h+=`<button type="button" class="btn${a?' on':''}" id="arm15slot${i}" data-arm15="${i}"><b>${i+1}</b><small>${status}</small></button>`;
 }
 h+=`</div><div class="arm15actions"><button type="button" class="btn" id="arm15save" data-arm15="s">${T16('Kaydet','Save')}</button>
   <button type="button" class="btn${dot}" id="arm15codex" data-kdxo15="1">${T16('Kodex','Codex')}</button></div></div>`;
 d.innerHTML=h;pb.prepend(d);ARM15.shown=true;
 const trigger=d.querySelector('#arm15toggle');
 trigger.onclick=()=>armOpen15(d,!ARM15.open);
 d.addEventListener('focusout',e=>{if(e.relatedTarget instanceof Node&&!d.contains(e.relatedTarget))armClose15();});
 armOpen15(d,ARM15.open);
 const old=keep&&document.getElementById(keep);
 if(old&&(ARM15.open||old===trigger))old.focus({preventScroll:true});
 else if(first&&document.activeElement===document.body&&typeof dev131==='function'&&dev131()==='kb')trigger.focus({preventScroll:true});
 return r;
};}
