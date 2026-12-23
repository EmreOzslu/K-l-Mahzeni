/* ================= GÖRSEL CİLA + 10 YENİ ÖZELLİK ================= */
PERSIST.push('grave','ftime','wheelDay','pet','dpsBest','qtrack');
/* ---------- üst bilgi çipleri ---------- */
const RULEIC=['fire','moon','cloud','fire','note'];
let XH_T=0;
function xhud(dt){XH_T-=dt;if(XH_T>0)return;XH_T=.2;let el=$('#xhud');if(!el){el=document.createElement('div');el.id='xhud';$('#hud').appendChild(el);}
 const c=[];if(inDungeon()){const a=Z.act;
  if(Z.kuyu)c.push(`<span class="xc ku" title="${esc(Object.keys(Z.mods||{}).map(k=>modText(k,Z.mods[k])).join(' · '))}">${markSVG16('well')} Kuyu ${Z.kuyu}<small>${Object.keys(Z.mods||{}).length} kural</small></span>`);
  let extra='';if(a===2){const p=Math.min(1,RULE.still/2);extra=`<i class="xm" style="width:${p*100}%;background:${p>=1?'#7ae040':'#5a8a30'}"></i>`;}
  if(a===4){extra=RULE.bell>0?`<small style="color:#c070ff">ÇILGIN ${Math.ceil(RULE.bell)}</small>`:`<small>${Math.max(0,Math.ceil(15+RULE.bell))} sn</small>`;}
  c.push(`<span class="xc r${a}" title="${esc(ACTRULE[a].d)}">${markSVG16(RULEIC[a])} ${ACTRULE[a].n}${extra}</span>`);
  if(PACT&&PACT.z===Z)c.push(`<span class="xc pc" title="${esc(PACT.d)}">${markSVG16('rune')} ${esc(PACT.n)}</span>`);
  const b=Z.enemies.find(e=>e.boss&&!e.dead&&!e.hidden&&!e.gone&&Array.isArray(e.bm?.pil)&&e.bm.pil.length&&e.shieldT>0&&!(Z.lordArena&&Z.lord?.e===e));if(b){const total=b.bm.pil.length,al=b.bm.pil.filter(p=>p&&!p.dead).length;c.push(`<span class="xc bs">${markSVG16('cache')} ${T16('Sütunlar','Pillars')} ${total-al}/${total}</span>`);}
  const g=Z.enemies.find(e=>Number.isFinite(e.gob)&&e.gob>0&&!e.dead&&!e.hidden&&!e.gone);if(g){const name=g.chestRun?T16('Koşan Sandık','Running Chest'):g.thief?T16('Cüzdan Hırsızı','Purse Thief'):g.rainbow?T16('Gökkuşağı Goblini','Rainbow Goblin'):g.gobType==='altin'?T16('Altın Goblini','Gold Goblin'):g.gobType==='mucevher'?T16('Mücevher Goblini','Gem Goblin'):g.gobType==='run'?T16('Rün Goblini','Rune Goblin'):T16('Hazine Goblini','Treasure Goblin');c.push(`<span class="xc gb">${markSVG16('coin')} ${name} ${Math.ceil(g.gob)} ${T16('sn','s')}</span>`);}
  if(Z.clrN&&!Z.clrDone&&!Z.boss){const clr=Number.isFinite(Z.clr)?Math.max(0,Math.min(1,Z.clr)):0,pct=Math.floor(clr*100);c.push(`<span class="xc cl" title="${T16("Katın %90’ını temizle → ödül",'Clear 90% of the floor → reward')}">${markSVG16('banner')} ${T16('Temizlik %'+pct,'Cleared '+pct+'%')}<i class="xm" style="width:${Math.min(100,clr/.9*100)}%"></i></span>`);}
  if(Z.ft!=null){const best=(P.ftime||{})[Z.kuyu?'k'+Z.kuyu:Z.floor];c.push(`<span class="xc ti">${markSVG16('clock')} ${fmtT(Z.ft)}${best?`<small>${T16('en iyi','best')} ${fmtT(best)}</small>`:''}</span>`);}
  if(DPS.v>1)c.push(`<span class="xc dp">${markSVG16('sword')} ${fmtN(DPS.v)} DPS<small>rekor ${fmtN(P.dpsBest||0)}</small></span>`);}
 if(BONDN)c.push(`<span class="xc bd">${markSVG16('rune')} Bağ ×${BONDN}</span>`);
 const h=c.join('');if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h;}
 qTracker();}
function fmtT(t){if(t==null||!Number.isFinite(Number(t))||Number(t)<0)return '—';const m=Math.floor(t/60),s=Math.floor(t%60);return m+':'+String(s).padStart(2,'0');}
function fmtN(n){return n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e4?Math.round(n/1e3)+'k':n>=1e3?(n/1e3).toFixed(1)+'k':Math.round(n)+'';}
/* ---------- günlük görev izleyici ---------- */
function qTracker(){let el=$('#xqt');X0();if(!el){el=document.createElement('div');el.id='xqt';$('#hud').appendChild(el);el.onclick=()=>{P.qtrack=!(P.qtrack!==false)?true:false;qTracker();};}
 if(!P.qd){el.innerHTML='';return;}const show=P.qtrack!==false;const L=P.qd.L;const done=L.filter(q=>q.done).length;
 const h=`<b>Günlük ${done}/3 ${show?'▾':'▸'}</b>`+(show?L.map(q=>`<div class="${q.done?'ok':''}"><span>${esc(q.n.replace('{x}',q.x))}</span><i style="width:${Math.round(q.p/q.x*100)}%"></i><small>${q.done?'✔':q.p+'/'+q.x}</small></div>`).join(''):'');if(el.dataset.h!==h){el.dataset.h=h;el.innerHTML=h;}}
/* ---------- harita işaretleri ---------- */
function mmX(ox,oy,s){
 if(!Z)return;
 for(const it of Z.inter){
  if(it.used||it.hidden)continue;
  const X=ox+it.x*s,Y=oy+it.z*s;if(X<-5||Y<-5||X>205||Y>205)continue;
  if(it.kind==='cage')markCanvas16(mmc,'cave',X,Y,12,'#9fe07a');
  else if(it.kind==='shrine'&&it.label==='Şeytan Sunağı')markCanvas16(mmc,'rune',X,Y,12,'#ff3a6a');
  else if(it.kind==='grave')markCanvas16(mmc,'grave',X,Y,12,'#ffd060');
  else if(it.kind?.startsWith('xs_'))markCanvas16(mmc,'cache',X,Y,11,'#ffb060');
 }
 for(const e of Z.enemies){
  if(e.dead||(!e.gob&&!e.champ))continue;
  const X=ox+e.x*s,Y=oy+e.z*s;if(X<-5||Y<-5||X>205||Y>205)continue;
  markCanvas16(mmc,e.gob?'coin':'skull',X,Y,12,e.gob?'#ffd040':'#ff3a3a');
 }
}
/* ---------- skill yuvası rün rozeti ---------- */
{const _sb=skillBtnHTML;skillBtnHTML=function(i){let h=_sb(i);const k=P&&P.load&&P.load[i];if(k&&P.runes&&P.runes[k]>=0&&RUNES_OF(k))h+=`<b class="rbdg">${['I','II','III'][P.runes[k]]}</b>`;return h;};}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-rune]'))setTimeout(()=>{try{refreshSkillBtns();}catch(x){}},30);});
/* ---------- başarım ilerleme sayıları ---------- */
const ACHP={k100:['kills',100],k1k:['kills',1e3],k10k:['kills',1e4],e50:['elites',50],e500:['elites',500],b5:['bosses',5],g1:['goblins',1],r3:['rescues',3],p3:['pacts',3],t5:['townUp',5],q10:['quests',10],c500:['casts',500]};
{const _bh=XP.board.html;XP.board.html=function(){let h=_bh();if((PTAB||'q')!=='a')return h;for(const k in ACHP){const[st,n]=ACHP[k];const raw=Number(P.stt?.[st]??0),valid=Number.isFinite(raw),v=valid?Math.max(0,Math.min(n,raw)):0;const a=ACHS.find(x=>x[0]===k);if(!a||P.ach[k])continue;const aria=valid?` aria-valuenow="${v}"`:'';h=h.replace(`<small>${esc(a[2])}</small>`,`<small>${esc(a[2])}</small><em class="xap" role="progressbar" aria-label="${T16('Başarım ilerlemesi','Achievement progress')}" aria-valuemin="0" aria-valuemax="${n}"${aria}><i style="width:${v/n*100}%"></i><u>${valid?fmtN(v):'—'}/${fmtN(n)}</u></em>`);}return h;};}

/* ===== YENİ 1) MEZAR: ölünce kaybettiğin altının çoğu mezarında kalır ===== */
{const _pd=playerDie;playerDie=function(){const g0=P.gold;_pd();const lost=g0-P.gold;if(inDungeon()&&lost>0&&!guestNet()){P.grave={f:Z.kuyu?'k'+Z.kuyu:Z.floor,x:P.x,z:P.z,g:Math.round(lost*.8)};}deathRecap();};}
function placeGrave(){const G=P.grave;if(!G||!inDungeon())return;const key=Z.kuyu?'k'+Z.kuyu:Z.floor;if(G.f!==key)return;let p={x:G.x,z:G.z};if(blocked(p.x,p.z,.3))p=Z.start;
 const g=new THREE.Group();g.position.set(p.x,0,p.z);mesh(RG.box,propMats().stoneD,g,0,.55,0,.5,1.1,.18);mesh(RG.box,propMats().stoneD,g,0,.75,0,.9,.16,.18);Z.group.add(g);
 Z.inter.push({kind:'grave',x:p.x,z:p.z,r:1.6,label:(typeof T16==='function'?T16('Mezarın · '+G.g+' altın','Your Grave · '+G.g+' gold'):'Mezarın · '+G.g+' altın'),g,act:function(){this.used=true;g.visible=false;P.gold+=G.g;P.grave=null;banner('Mezarını buldun','+'+G.g+' altın geri alındı');sfx('coins');save();}});Z.labels.push({x:p.x,y:1.6,z:p.z,t:'✝ '+(typeof T16==='function'?T16('Mezarın','Your Grave'):'Mezarın')});}
/* ===== YENİ 2) KAT TEMİZLİĞİ ÖDÜLÜ ===== */
function clrTick(){if(!inDungeon()||Z.boss)return;if(Z.clrN==null){Z.clrN=Z.enemies.filter(e=>!e.dead&&!e.summon).length||1;Z.clrK=0;}Z.clr=Math.min(1,Z.clrK/Z.clrN);
 if(Z.clr>=.9&&!Z.clrDone){Z.clrDone=1;banner('Kat temizlendi','Temizlik ödülü düştü');sfx('vo_win');const x=P.x,z=P.z;for(let i=0;i<2;i++)after(.2+i*.2,()=>dropItem(makeGear(Z.alvl+1,Math.max(2,rollRarity(1.3))),x+R(-1,1),z+R(-1,1)));after(.6,()=>dropCur(rollCurrency(),x,z+1));dropGold(Math.round(R(60,120)*(1+Z.alvl*.5)),x,z);stat('clears');if(Z.ft!=null){const k=Z.kuyu?'k'+Z.kuyu:Z.floor;P.ftime=P.ftime||{};const old=P.ftime[k];if(Number.isFinite(Z.ft)&&Z.ft>=0&&(!old||Z.ft<old)){P.ftime[k]=Z.ft;if(P.ftime[k])msg('<b style="color:#7fe0ff">'+(old?T16('Yeni kat rekoru','New floor record'):T16('İlk kat süresi kaydedildi','First floor time recorded'))+'</b> · '+fmtT(Z.ft));}Z.ftStop=1;}}}
/* ===== YENİ 3) ŞAMPİYONLAR: adlı, güçlü, garantili ganimetli elitler ===== */
const CHN=['Kanlı','Çürük Dişli','Kör','Yedi Yaralı','Külyutan','Sessiz','Demir Çeneli','Uykusuz','Lanetli','Kemik Kıran'];const CHS=['Vorr','Mazgal','Teskin','Hıyar Ağa','Urgan','Kaşan','Sılık','Grenn','Ozal','Tırpan'];
function champRoll(){if(!inDungeon()||guestNet()||Z.boss)return;const z=Z;after(2,()=>{if(Z!==z||!chance(z.kuyu?.5:.28))return;const L=z.enemies.filter(e=>!e.dead&&!e.boss&&!e.summon&&!e.gob&&e.t!=='kulsutun'&&e.rar<2);if(!L.length)return;const e=pick(L);
 e.champ=pick(CHN)+' '+pick(CHS);e.rar=2;e.max*=7;e.hp=e.max;e.dmg*=1.6;if(e.rig){e.rig.root.scale.multiplyScalar(1.35);}e.name=e.champ;msg(`<b style="color:#ff5a3a">☠ Şampiyon:</b> ${esc(e.champ)} bu katta dolaşıyor`);});}
XTICK.push(dt=>{if(!inDungeon())return;for(const e of Z.enemies){if(!e.champ||e.dead)continue;if(chance(dt*10))PA.emit(e.x+R(-.4,.4),R(.3,2),e.z+R(-.4,.4),0,R(.4,1.2),0,.6,.18,[[1,.15,.1],[1,.4,.1]],-.2,1,0);}});
function champKill(e){if(!e.champ||guestNet())return;banner('Şampiyon düştü',esc(e.champ));sfx('elitekill');shake(.4);const x=e.x,z=e.z;after(.3,()=>dropItem(makeGear(Z.alvl+2,chance(.6)?4:3),x,z));after(.5,()=>dropItem(makeGear(Z.alvl+1,2),x+1,z));for(let i=0;i<2;i++)after(.7+i*.1,()=>dropCur(rollCurrency(),x+R(-1,1),z+R(-1,1)));stat('champs');}
/* ===== YENİ 4) ŞANS ÇARKI (günde 1 bedava) ===== */
const WHEEL=[['Altın kesesi','#f1c15a',30],['Para birimi ×3','#e6d6a8',22],['Nadir eşya','#ffe56a',20],['Tecrübe','#9fe07a',14],['Efsanevi eşya','#ff8a24',8],['Eşsiz eşya','#d4a35a',5],['MİTİK','#3dffd0',.6]];
let WSPIN=null;
function wheelPrize(i){const x=P.x,z=P.z+1.4;if(i===0)P.gold+=Math.round(300*(1+P.lvl*.8));else if(i===1){for(let k=0;k<3;k++)dropCur(rollCurrency(),x+R(-1,1),z);}else if(i===2)dropItem(makeGear(P.lvl,2),x,z);else if(i===3)gainXp(Math.round(xpNeed(Math.min(99,P.lvl))*.25));else if(i===4)CAD418.fixed(makeGear(P.lvl+2,3),x,z);else if(i===5)CAD418.fixed(makeGear(P.lvl+2,4),x,z);else CAD418.fixed(makeMythic(P.lvl),x,z);}
XP.wheel={t:'Şans Çarkı',html(){X0();const free=P.wheelDay!==today();const cost=Math.round(800*(1+P.lvl*.5));let acc=0;const tot=WHEEL.reduce((a,w)=>a+w[2],0);
 const grad=WHEEL.map(w=>{const a0=acc/tot*360;acc+=w[2];return `${w[1]} ${a0}deg ${acc/tot*360}deg`;}).join(',');
 return `<div class="xwh"><div class="xwhw"><div class="xwhd" id="whd" style="background:conic-gradient(${grad})"></div><div class="xwhp">▼</div></div><div class="xwhr">${WHEEL.map(w=>`<span><em style="background:${w[1]}"></em>${w[0]} <small>%${(w[2]/tot*100).toFixed(w[2]<1?1:0)}</small></span>`).join('')}</div>
 <div class="row" style="justify-content:center"><button class="btn pri big" data-wh="1" ${WSPIN?'disabled':''}>${free?'Bedava çevir (bugün)':'Çevir · '+cost+' altın'}</button></div><p class="xnote">Her gün bir bedava çevirme hakkın var.</p></div>`;},
 bind(B){const b=B.querySelector('[data-wh]');if(b)b.onclick=()=>{if(WSPIN)return;const free=P.wheelDay!==today();const cost=Math.round(800*(1+P.lvl*.5));if(!free){if(P.gold<cost){msg('Altın yetmiyor');return;}P.gold-=cost;}else P.wheelDay=today();
  const tot=WHEEL.reduce((a,w)=>a+w[2],0);let r=Math.random()*tot,i=0;for(;i<WHEEL.length;i++){r-=WHEEL[i][2];if(r<=0)break;}i=Math.min(i,WHEEL.length-1);let a0=0;for(let k=0;k<i;k++)a0+=WHEEL[k][2];const mid=(a0+WHEEL[i][2]*R(.2,.8))/tot*360;
  const d=$('#whd');const rot=360*6+(360-mid);WSPIN=1;b.disabled=true;d.style.transition='transform 4s cubic-bezier(.15,.85,.2,1)';d.style.transform=`rotate(${rot}deg)`;sfx('craft');
  let tk=0;const iv=setInterval(()=>{if(++tk>26){clearInterval(iv);return;}sfx('ui_tab');},140);setTimeout(()=>{WSPIN=null;wheelPrize(i);banner('Çark: '+WHEEL[i][0],'');sfx(i>=4?'myth':'coins');save();renderPanelIf('x');},4200);};}};
townStation('wheel',23,33.5,0xffd040,'Şans Çarkı','Günde bir bedava',()=>openX('wheel'));
/* ===== YENİ 5) RUH YOLDAŞI ===== */
const PET={m:null,x:0,z:0,cd:0,y:1.6};
XTICK.push(dt=>{X0();const on=P.petUnl&&P.pet!==false;if(!on||!P.rig){if(PET.m){PET.m.parent&&PET.m.parent.remove(PET.m);PET.m=null;}return;}
 if(!PET.m||PET.m.parent!==scene){PET.m=new THREE.Group();const c=mesh(RG.sph,mkMat(0x9fe8ff,{e:0x7fe0ff,ei:2,nomap:1}),PET.m,0,0,0,.16,.16,.16);PET.m.userData.core=c;scene.add(PET.m);PET.x=P.x;PET.z=P.z;}
 const tx=P.x-Math.sin(P.face)*.9+Math.cos(T*1.3)*.4,tz=P.z-Math.cos(P.face)*.9+Math.sin(T*1.3)*.4;const k=1-Math.exp(-dt*4);PET.x=lerp(PET.x,tx,k);PET.z=lerp(PET.z,tz,k);PET.m.position.set(PET.x,PET.y+Math.sin(T*3)*.15,PET.z);
 if(chance(dt*12))PA.emit(PET.x,PET.m.position.y,PET.z,R(-.2,.2),R(.1,.5),R(-.2,.2),.5,.08,[[.6,.95,1],[.9,1,1]],0,1,0);
 if(!inDungeon()||P.dead)return;PET.cd-=dt;if(PET.cd<=0){PET.cd=1.4;let best=null,bd=8;for(const e of Z.enemies){if(e.dead||e.t==='kulsutun')continue;const d=Math.hypot(e.x-PET.x,e.z-PET.z);if(d<bd){bd=d;best=e;}}
  if(best){const s=uS();if(s){boltFx([[PET.x,PET.m.position.y,PET.z],[best.x,1,best.z]],0x9fe8ff,2);dealHit(best,s,.3,{fx:PET.x,fz:PET.z,kb:.5});}}}});
/* ===== YENİ 6) KAT ZAMANLAYICISI ===== */
XTICK.push(dt=>{if(!inDungeon()){return;}if(Z.ft==null)Z.ft=0;if(!Z.ftStop&&!P.dead)Z.ft+=dt;clrTick();});
/* ===== YENİ 7) EŞYA KİLİDİ ===== */
{const _tf2=tipFull;tipFull=function(sel){let h=_tf2(sel);if(sel&&sel.it&&sel.it.kind==='gear'&&(sel.src==='inv'||sel.src==='eq'))h+=`<div class="xlk"><button class="btn sm" data-lock="1">${sel.it.lock?'◌ Kilidi aç':'⚿ Kilitle (satılamaz/sökülemez)'}</button></div>`;return h;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lock]');if(!b||!SEL||!SEL.it)return;SEL.it.lock=!SEL.it.lock;sfx(SEL.it.lock?'lockK':'unlock');renderPanel();save();});
{const _ch=cellHTML;cellHTML=function(it,attr,sel){let h=_ch(it,attr,sel);if(it&&it.lock)h=h.replace(/<\/button>$/,'<b class="lkb">⚿</b></button>');return h;};}
/* ===== YENİ 8) HAVA / ATMOSFER ===== */
let WX_T=0;XTICK.push(dt=>{if(!inDungeon()||SET.q==='low')return;const a=Z.act;const n=a===2?14:a===0?5:a===4?3:a===3?6:2;WX_T+=dt*n;while(WX_T>1){WX_T--;const x=P.x+R(-12,12),z=P.z+R(-9,9);
  if(a===2)PA.emit(x,R(6,9),z,R(-.5,.5),-R(9,12),R(-.2,.2),.8,.05,[[.6,.7,.8]],0,1,0);
  else if(a===0)PA.emit(x,R(4,7),z,R(-.3,.3),-R(.6,1.2),R(-.3,.3),4,.07,[[.5,.45,.4],[.9,.4,.15]],0,1,0);
  else if(a===3)PA.emit(x,R(.1,.5),z,R(-.2,.2),R(1.5,3),R(-.2,.2),1.5,.08,[[1,.5,.1],[1,.8,.3]],-.3,1,0);
  else if(a===4)PA.emit(x,R(3,6),z,0,-R(.2,.5),0,4,.09,[[.8,.7,1]],0,1,0);
  else PA.emit(x,R(.5,2),z,R(-.2,.2),R(-.1,.1),R(-.2,.2),3,.06,[[.3,.8,.8]],0,1,0);}
 if(a===2&&chance(dt*.06)){flashFx(P.x+R(-10,10),12,P.z+R(-8,8),0xcfe8ff,22,.18);setTimeout(()=>sfx('roar'),400);}});
/* ===== YENİ 9) ÖLÜM DÖKÜMÜ ===== */
const HITLOG=[];
{const _eh3=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){const h0=P.hp+(P.es||0);const r=_eh3(src,dmg,el,kind);const d=h0-(P.hp+(P.es||0));if(d>0){HITLOG.push({n:src?(src.champ||src.name||(src.d&&src.d.n)||'Düşman'):'Çevre / tuzak',d:Math.round(d),el:el||'phys',t:performance.now(),k:kind});if(HITLOG.length>8)HITLOG.shift();}return r;};}
function deathRecap(){const box=$('#deadO>div');if(!box)return;let r=box.querySelector('.xrc');if(!r){r=document.createElement('div');r.className='xrc';box.insertBefore(r,box.querySelector('.row'));}
 const now=performance.now(),L=HITLOG.filter(h=>now-h.t<8000).slice(-5).reverse();const tot=L.reduce((a,h)=>a+h.d,0)||1;
 r.innerHTML=L.length?`<b>Son darbeler</b>${L.map(h=>`<div><span style="color:${ELC[h.el]||'#ddd'}">●</span>${esc(h.n)}<i style="width:${h.d/tot*100}%;background:${ELC[h.el]||'#c33'}"></i><u>${fmtN(h.d)}</u></div>`).join('')}<small>${({fire:'Ateş direncine bak.',cold:'Soğuk direncine bak.',light:'Yıldırım direncine bak.',phys:'Zırh ya da kaçınma işe yarar.'})[L[0].el]||''}</small>`:'';}
/* ===== YENİ 10) CANLI DPS ===== */
const DPS={w:[],v:0};
{const _dh=dealHit;dealHit=function(e,s,mult,o){const h0=e&&!e.dead?e.hp:0;const r=_dh(e,s,YUM994(e,s,mult),o);if(e&&h0>e.hp&&!(s&&s.cosm)){DPS.w.push([performance.now(),h0-Math.max(0,e.hp)]);}return r;};}
XTICK.push(dt=>{const now=performance.now();while(DPS.w.length&&now-DPS.w[0][0]>4000)DPS.w.shift();const sum=DPS.w.reduce((a,b)=>a+b[1],0);DPS.v=DPS.w.length?sum/4:0;if(DPS.v>(P.dpsBest||0)&&DPS.w.length>6){P.dpsBest=Math.round(DPS.v);}xhud(dt);});
/* ---------- kancalar ---------- */
{const _ef3=enterFloor;enterFloor=function(f,s){const b=Z;_ef3(f,s);if(Z!==b&&inDungeon()){placeGrave();champRoll();}};}
{const _ek=enterKuyu;enterKuyu=function(d){const b=Z;_ek(d);if(Z!==b&&inDungeon()){placeGrave();champRoll();}};}
{const _kE2=killEnemy;killEnemy=function(e,s,info){const was=e&&e.dead;_kE2(e,s,info);if(!e||was)return;if(inDungeon()&&!e.summon&&Z.clrK!=null)Z.clrK++;champKill(e);};}
{const _re=respawn;respawn=function(){_re();const r=$('#deadO .xrc');if(r)r.innerHTML='';};}
/* gardırop: yoldaş anahtarı */
{const _wh=XP.ward.html;XP.ward.html=function(){return _wh().replace('<p class="xnote">',`<div class="xw"><h4>Ruh Yoldaşı</h4><div class="xwr"><button class="xwo${P.pet!==false?' on':''}" data-pet="1"><span>${P.petUnl?(P.pet!==false?'Açık':'Kapalı'):'⚿ 1. bölüm 25. kat ödülü'}</span></button></div></div><p class="xnote">`);};
 const _wb=XP.ward.bind;XP.ward.bind=function(B){_wb(B);const p=B.querySelector('[data-pet]');if(p)p.onclick=()=>{if(!P.petUnl){msg('Ruh Yoldaşı 1. bölümün 25. katında kazanılır');return;}P.pet=P.pet===false?true:false;calcStats();renderPanel();save();};};}
