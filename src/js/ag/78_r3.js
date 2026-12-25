/* ================= ALFA 0.9.4 · TUR 3: eğlence + online ================= */
/* ---- 1) DERİNLEŞ YA DA ÇIK: kasabaya dönmeden geçilen her kat keseyi büyütür; kasabaya dönersen alırsın, ölürsen yanar ---- */
const DV8=()=>P.dv8||(P.dv8={n:0,kese:0});
function dvMul8(){const d=DV8();return Math.min(2.2,1+.12*d.n);}
{const _ef=enterFloor;enterFloor=function(f){const prev=Z,pf=prev&&prev.kind==='dungeon'&&prev.floor?prev.floor:0;const r=_ef.apply(this,arguments);
 setTimeout(()=>{try{if(!Z||Z.kind!=='dungeon'||!Z.floor||Z===prev)return;const d=DV8();
  if(pf&&Z.floor>pf){d.n++;const add=Math.round((40+Z.floor*12)*d.n);d.kese+=add;Z.wq=(Z.wq||0)+Math.round((dvMul8()-1)*100);dvCard8(add);}
  else if(!pf){d.n=Math.max(0,d.n);}dvHud8();}catch(e){}},900);return r;};}
function dvCard8(add){const d=DV8();let c=$('#dv8c');if(c)c.remove();c=document.createElement('div');c.id='dv8c';
 c.innerHTML=`<small>DERİNLEŞTİN · ${d.n}. kat üst üste</small><b>Kese ${d.kese.toLocaleString('tr-TR')} altın <i>+${add}</i></b><em>Ganimet ×${dvMul8().toFixed(2)} · ${d.n>=5?'kasabaya dönünce <u>efsanevi</u> de var':'5 kat üst üste: efsanevi garantisi'} · ölürsen kese yanar</em><div><button class="btn sm" data-dv="in">⬇ Devam</button><button class="btn sm pri" data-dv="out">⌂ Kasabaya dön, al</button></div>`;
 document.body.appendChild(c);c.onclick=e=>{const b=e.target.closest('[data-dv]');if(!b)return;c.remove();if(b.dataset.dv==='out')try{goTown();}catch(x){}};setTimeout(()=>{if(c.parentNode)c.classList.add('out');setTimeout(()=>c.remove(),500);},6500);}
function dvHud8(){let h=$('#dv8h');const d=DV8();const show=MODE==='play'&&Z&&Z.kind==='dungeon'&&d.kese>0;if(!show){if(h)h.remove();return;}if(!h){h=document.createElement('div');h.id='dv8h';document.body.appendChild(h);}h.innerHTML=`⬇${d.n} · ¤${d.kese>=1e4?fmtN7(d.kese):d.kese}`;}
setInterval(()=>{try{dvHud8();}catch(e){}},1000);
{const _gt=goTown;goTown=function(){const d=P&&DV8();const was=Z&&Z.kind==='dungeon';const r=_gt.apply(this,arguments);try{if(was&&d&&d.kese>0){const k=d.kese,n=d.n;P.gold+=k;let leg='';if(n>=5){const it=makeGear(Math.max(2,(Z&&Z.alvl)||P.lvl),3);P.inv.push(it);leg=' + efsanevi eşya çantanda';}
  setTimeout(()=>{banner('Kese güvende','+'+k.toLocaleString('tr-TR')+' altın'+leg);sfx('coins');},900);d.n=0;d.kese=0;save();}}catch(e){}return r;};}
{const _pd=playerDie;playerDie=function(){const d=P&&!P.dead&&DV8();const r=_pd.apply(this,arguments);try{if(d&&d.kese>0){const k=d.kese;d.kese=0;d.n=0;setTimeout(()=>llPush(`♨ Kese yandı · ${k.toLocaleString('tr-TR')} altın kayboldu`),1200);}else if(d)d.n=0;}catch(e){}return r;};}
{const _se=spawnEnemy;spawnEnemy=function(z){const e=_se.apply(this,arguments);try{if(e&&!e.ally&&P&&P.dv8&&P.dv8.n&&z&&z.kind==='dungeon')e.xpm=(e.xpm||1)*(1+.06*P.dv8.n);}catch(x){}return e;};}
/* ---- 2) ELİT HİKÂYELERİ: elitlere isim + unvan + şampiyonların kısa sözü (intikam sistemiyle uyumlu) ---- */
const EN8a=['Vor','Kar','Zul','Mor','Gra','Sev','Tok','Dra','Ul','Haz','Bel','Kır','Yag','Os','Ruk'],EN8b=['gar','zak','dun','mir','tek','vol','ran','gul','den','bar','soy','tar','kun','mel'];
const ET8=['Kemik Kıran','Cüruf Yiyen','Son Nöbetçi','Kör Avcı','Mezar Açan','Sessiz Cellat','Yarım Ruh','Paslı Diş','Gölge Dilencisi','Kan Saymanı','Eski Bekçi','Lanetli Kâtip'];
const EL8=['Burası benim mezarım; seninki değil.','Kaçanları sayarım. Sen dokuzuncusun.','Sesini duydum, iki kat yukarıdan.','Kül soğumadan bitireceğim bunu.','Ustam bana senin adını söyledi.','Her adımın taşta iz bırakıyor.','Benden önce gelenleri sor istersen.'];
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(e&&rar>=1&&!e.boss&&!e.nem&&!e.ally&&!e.duel7){const nm=pick(EN8a)+pick(EN8b);e.title8=pick(ET8);e.name=nm+', '+e.title8;if(rar>=2)e.line8=pick(EL8);}}catch(x){}return e;};}
{const _ag=aggro;aggro=function(e){const was=e&&e.aggro;const r=_ag.apply(this,arguments);try{if(e&&!was&&e.line8&&!e.said8){e.said8=1;llPush(`☠ <b>${esc(e.name)}</b>: “${esc(e.line8)}”`);}}catch(x){}return r;};}
/* ---- 3) BOSS GANİMETİ ÖNİZLEMESİ: boss kartında yalnızca o boss'un düşürdüğü eşsiz ---- */
{const _bc=bossCard;bossCard=function(n,sub,col,e){
 const r=_bc.apply(this,arguments),z=Z,a=ACTS[z?.act];
 // Wardens also fill bossE for the health bar. Only the story arena passes
 // its actual enemy here; require the area boss definition, not the card text.
 if(!z?.boss||z.lordArena||!realFloor(z)||!a||!e?.boss||e!==z.bossE||e.t!==a.boss||
    e.guard||e.lord||e.mid||e.mapBoss||e.practice10||e.heart||e.wboss||e.sea)return r;
 const bu=BUNI.find(b=>b.boss===z.act),d=$('#bossin');
 if(bu&&d){
  const x=document.createElement('div');x.className='bl8';
  const fx=bu.fx&&UEFF[bu.fx]?UEFF[bu.fx].d:'';
  x.innerHTML=`<small>${T16('YALNIZCA BU BOSS DÜŞÜRÜR','ONLY THIS BOSS DROPS IT')}</small><b>${esc(trItemName12(bu.name))}</b>${fx?`<em>${esc(fx)}</em>`:''}`;
  d.appendChild(x);
 }
 return r;
};}
/* ---- 4) YANKI RUHLARI: hesabı olan oyuncuların öldüğü kat, diğer oyuncularda ruh olarak görünür ---- */
const ECH8={cache:{},busy:0};
async function echoPost8(msg){if(!accOn()||!accReady()||SET.echo7===false)return;try{const t=await accTok();const f={uid:{stringValue:ACC.uid},u:{stringValue:String(ACC.user||'?').slice(0,20)},c:{stringValue:P.cls},l:{integerValue:String(P.lvl)},f:{integerValue:String(Z.floor||1)},m:{stringValue:String(msg).slice(0,80)},t:{integerValue:String(Date.now())}};
 await fetch(`https://firestore.googleapis.com/v1/projects/${FB5.projectId}/databases/(default)/documents/echoes`,{method:'POST',headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({fields:f})});}catch(e){}}
async function echoGet8(floor){const c=ECH8.cache[floor];if(c&&Date.now()-c.t<300000)return c.L;if(!accOn()||!accReady())return[];try{const t=await accTok();
 const r=await fetch(`https://firestore.googleapis.com/v1/projects/${FB5.projectId}/databases/(default)/documents:runQuery`,{method:'POST',headers:{'Authorization':'Bearer '+t,'Content-Type':'application/json'},body:JSON.stringify({structuredQuery:{from:[{collectionId:'echoes'}],where:{fieldFilter:{field:{fieldPath:'f'},op:'EQUAL',value:{integerValue:String(floor)}}},limit:20}})});
 const j=await r.json();const L=(Array.isArray(j)?j:[]).filter(x=>x.document).map(x=>{const F=x.document.fields;return{uid:F.uid&&F.uid.stringValue,u:F.u&&F.u.stringValue,c:F.c&&F.c.stringValue,l:+(F.l&&F.l.integerValue||0),m:F.m&&F.m.stringValue,t:+(F.t&&F.t.integerValue||0)};}).filter(e=>e.uid!==ACC.uid);
 ECH8.cache[floor]={t:Date.now(),L};return L;}catch(e){return[];}}
function echoMsg8(){let boss=null,elite=null;for(const e of Z.enemies){if(e.dead||dist(e.x,e.z,P.x,P.z)>12)continue;if(e.boss)boss=e;else if(e.rar>=1)elite=e;}
 if(boss)return pick(['Patron burada. Hazırlıksız gelme.','Bu boss iki kere vurur, ben bir kere.',`${boss.name} beni bitirdi.`]);if(elite)return pick([`${elite.name} burada bekliyor.`,'Seçkine dikkat, yalnız değil.']);
 return pick(['Kalabalık birden geliyor.','İksirini saklama.','Burada takla atmayı unuttum.','Sağ taraf tuzak dolu.','Çok derin indim, kese yandı.']);}
{const _pd=playerDie;playerDie=function(){const go=P&&!P.dead&&Z&&Z.kind==='dungeon'&&Z.floor;let m='';try{if(go)m=echoMsg8();}catch(e){}const r=_pd.apply(this,arguments);if(go&&m)echoPost8(m);return r;};}
{const _ef=enterFloor;enterFloor=function(){const r=_ef.apply(this,arguments);setTimeout(async()=>{try{if(!Z||Z.kind!=='dungeon'||!Z.floor||SET.echo7===false)return;const z0=Z;const L=(await echoGet8(Z.floor)).sort(()=>Math.random()-.5).slice(0,5);if(Z!==z0||!L.length)return;
  for(const e of L){const rm=pick(Z.rooms.slice(1));const q=rm&&randIn(Z,rm);if(!q)continue;const g=new THREE.Group();const m=new THREE.Mesh(new THREE.SphereGeometry(.22,12,8),new THREE.MeshBasicMaterial({color:0x7fd8ff,transparent:true,opacity:.75}));m.position.y=1.1;g.add(m);
   const h=new THREE.Mesh(new THREE.ConeGeometry(.28,.9,10,1,true),new THREE.MeshBasicMaterial({color:0x4aa8ff,transparent:true,opacity:.25,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));h.position.y=.6;g.add(h);g.position.set(q.x,0,q.z);Z.group.add(g);
   const o={kind:'echo8',x:q.x,z:q.z,r:1.5,label:'✧ Yankı ruhu',g,act:function(){if(this.used)return;this.used=true;g.visible=false;llPush(`✧ <b>${esc(e.u)}</b> (${esc((CLASSES[e.c]||{}).n||'')} · Sv ${e.l}): “${esc(e.m)}”`);gainXp(Math.round(xpNeed(P.lvl)*.02));sfx('click');}};Z.inter.push(o);XTICK7.push(dt=>{m.position.y=1.1+Math.sin(performance.now()/500+q.x)*.12;});}
  llPush(`✧ Bu katta ${L.length} yankı ruhu var`);}catch(e){}},1600);return r;};}
/* ---- 5) GÖREV ZİNCİRLERİ: Demirci Garrod ve Kâhya Velkren · her adım bir seçim, seçimin kalıcı sonucu var ---- */
const QC8={
 smith:{n:'Demirci Garrod',s:[
  {t:'Paslı Örs',d:'“Babamın örsü çatladı. 40 yaratık kes, kanlarıyla dövülmüş demir lazım.”',goal:{kills:40},a:['Örsü onar','Kalıcı +%4 artırılmış zırh',{armP:4}],b:['Hurdaya sat','+400 altın',{gold:400}]},
  {t:'Kor Kömürü',d:'“Ocak sönüyor. İki kat daha derine in, kor kömürü getir.”',goal:{floors:2},a:['Ocağa ver','Kalıcı +%5 ateş hasarı',{fireP:5}],b:['Kendine sakla','+%5 ateş direnci ve 250 altın',{fireRes:5,gold:250}]},
  {t:'Ustanın Mührü',d:'“Bir büyülü, nadir ya da şampiyon düşman devir. Mührünü bana getir.”',goal:{elite:1},a:['Garrod\'a öğret','Kalıcı +%6 fiziksel hasar',{physP:6}],b:['Mührü kendin tak','Kalıcı +%2 kritik şansı',{crit:2}]}]},
 kahya:{n:'Kâhya Velkren',s:[
  {t:'Eski Defter',d:'“Önceki efendinin defteri iki kat aşağıda kaldı. Bul, ama okuma.”',goal:{floors:2},a:['Defteri yak','Kalıcı +%5 tecrübe',{xpP8:5}],b:['Defteri sat','+600 altın',{gold:600}]},
  {t:'Kayıp Kâtip',d:'“Kâtibim bir patronun inine sürüklendi. O patronu devir.”',goal:{boss:1},a:['Kâtibi kurtar','Kalıcı +%4 can',{lifeP:4}],b:['Ödülü al','1 efsanevi eşya',{leg:1}]},
  {t:'Kâhyanın Sırrı',d:'“200 düşman daha… sonra sana bu evin sırrını anlatırım.”',goal:{kills:200},a:['Sırrı sakla','Kalıcı +%3 hareket hızı',{move:3}],b:['Sırrı ifşa et','Kalıcı +%8 ganimet bulma',{wq8:8}]}]}};
const QEN8={
 smith:[['Rusted Anvil','“My father’s anvil cracked. Defeat 40 creatures; I need iron forged in their blood.”','Repair the anvil','Permanent +4% increased armour','Sell for scrap','+400 gold'],
 ['Ember Coal','“The forge is going out. Descend two more floors and bring me ember coal.”','Feed the forge','Permanent +5% fire damage','Keep it','+5% fire resistance and 250 gold'],
 ['Master’s Seal','“Defeat a magic, rare, or champion enemy. Bring me its seal.”','Teach Garrod','Permanent +6% physical damage','Wear the seal','Permanent +2% critical chance']],
 kahya:[['Old Ledger','“The former lord’s ledger lies two floors below. Find it, but do not read it.”','Burn the ledger','Permanent +5% experience','Sell the ledger','+600 gold'],
 ['Missing Scribe','“My scribe was dragged into a boss’s lair. Defeat that boss.”','Rescue the scribe','Permanent +4% life','Take the reward','1 legendary item'],
 ['Steward’s Secret','“Two hundred more enemies… then I’ll tell you this keep’s secret.”','Keep the secret','Permanent +3% movement speed','Reveal the secret','Permanent +8% loot find']]
};
function qNpc8(k){return T16(QC8[k].n,k==='smith'?'Smith Garrod':'Steward Velkren');}
function qWords8(k,S,i){return T16([S.t,S.d,S.a[0],S.a[1],S.b[0],S.b[1]],QEN8[k][i]);}
function qs8(k){P.qc8=P.qc8||{};return P.qc8[k]||(P.qc8[k]={s:0,acc:0,k0:0,f0:0,e0:0,b0:0,done:0,perk:{}});}
// Do not replace damaged or foreign quest records just to render a panel.
function qState8(k){if(!P||!Object.prototype.hasOwnProperty.call(QC8,k))return null;
 const o=P.qc8,v=o?.[k];if(o!=null&&(typeof o!=='object'||Array.isArray(o))||v!=null&&(typeof v!=='object'||Array.isArray(v)))return null;
 return qs8(k);}
function qStage8(k,q){const i=Number(q?.s);return q&&Number.isInteger(i)&&i>=0&&i<QC8[k].s.length&&String(i)===String(q.s)?QC8[k].s[i]:null;}
function qChoice8(q,ch){return !Object.keys(ch[2]).some(kk=>kk!=='gold'&&kk!=='leg')||!!(q.perk&&typeof q.perk==='object'&&!Array.isArray(q.perk));}
function qProg8(k){const q=qState8(k),S=q&&qStage8(k,q);if(!S||!q.acc)return null;
 const g=S.goal,need=g.kills||g.floors||g.elite||g.boss;
 const v=g.kills?(P.kills||0)-q.k0:g.floors?(P.maxFloor||0)-q.f0:g.elite?(P.qe8||0)-q.e0:g.boss?(P.qb8||0)-q.b0:0;
 if(!Number.isFinite(v))return null;return [Math.max(0,Math.min(v,need||1)),need||1];}
function qHTML8(k){if(!Object.prototype.hasOwnProperty.call(QC8,k))return'';const C=QC8[k],q=qState8(k),name=qNpc8(k),heading=T16('GÖREV ZİNCİRİ','QUEST CHAIN')+' · '+name;
 const unavailable=()=>`<div class="qc8"><small>${esc(heading)}</small><b>${T16('Görev bilgisi şu anda gösterilemiyor.','Quest information is unavailable right now.')}</b></div>`;
 if(!q)return unavailable();
 if(q.done)return`<div class="qc8"><small>${esc(heading)}</small><b>${T16('Zincir tamamlandı','Chain complete')}</b><em>${esc(T16(name+' sana minnettar. Seçimlerinin etkileri kalıcı.',name+' is grateful. Your choices have permanent effects.'))}</em></div>`;
 const S=qStage8(k,q);if(!S)return unavailable();const i=Number(q.s),W=qWords8(k,S,i),pr=qProg8(k),ok=!!pr&&pr[0]>=pr[1];
 const progress=pr?`<div class="qp8" role="progressbar" aria-label="${T16('Görev ilerlemesi','Quest progress')}" aria-valuemin="0" aria-valuemax="${pr[1]}" aria-valuenow="${pr[0]}"><i style="width:${Math.round(pr[0]/pr[1]*100)}%"></i><span>${pr[0]} / ${pr[1]}</span></div>`:`<span class="dim">${T16('İlerleme bilgisi yok.','Progress information unavailable.')}</span>`;
 return`<div class="qc8"><small>${esc(heading)} · ${i+1}/${C.s.length}</small><b>${esc(W[0])}</b><em>${esc(W[1])}</em>${q.acc?progress:''}
 <div class="row">${!q.acc?`<button class="btn sm pri" data-q8="${k}:acc">${T16('Kabul et','Accept')}</button>`:ok?`<button class="btn sm pri" data-q8="${k}:a"${qChoice8(q,S.a)?'':' disabled'} title="${esc(W[3])}">${esc(W[2])}<small>${esc(W[3])}</small></button><button class="btn sm" data-q8="${k}:b"${qChoice8(q,S.b)?'':' disabled'} title="${esc(W[5])}">${esc(W[4])}<small>${esc(W[5])}</small></button>${!qChoice8(q,S.a)||!qChoice8(q,S.b)?'<span class="dim">'+T16('Bu seçim için etki verisi gösterilemiyor.','Choice effect data is unavailable.')+'</span>':''}`:pr?'<span class="dim">'+T16('Görev sürüyor…','Quest in progress…')+'</span>':''}</div></div>`;
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-q8]');if(!b||!P||MODE!=='play')return;const[k,a,extra]=b.dataset.q8.split(':');if(extra!==undefined||!['acc','a','b'].includes(a))return;
 const q=qState8(k),S=q&&qStage8(k,q);if(!S||q.done)return;const W=qWords8(k,S,Number(q.s));
 if(a==='acc'){if(q.acc)return;q.acc=1;q.k0=P.kills||0;q.f0=P.maxFloor||0;q.e0=P.qe8||0;q.b0=P.qb8||0;llPush(T16('❡ Görev alındı: ','❡ Quest accepted: ')+W[0]);}
 else{const pr=qProg8(k);if(!pr||pr[0]<pr[1])return;const ch=a==='a'?S.a:S.b,fx=ch[2];if(!qChoice8(q,ch))return;
  for(const kk in fx){if(kk==='gold')P.gold+=fx[kk];else if(kk==='leg')P.inv.push(makeGear(Math.max(2,P.lvl),3));else q.perk[kk]=(q.perk[kk]||0)+fx[kk];}
  const at=a==='a'?2:4;banner(W[0]+' · '+W[at],W[at+1]);sfx('lvl');q.s++;q.acc=0;if(q.s>=3)q.done=1;calcStats();}
 save();try{renderPanel();}catch(x){}},true);
{const _ke=killEnemy;killEnemy=function(e){const r=_ke.apply(this,arguments);try{if(e&&!e.ally){if(e.boss)P.qb8=(P.qb8||0)+1;else if(e.rar>=1||e.champ)P.qe8=(P.qe8||0)+1;}}catch(x){}return r;};}
{const _gs=gatherStats;gatherStats=function(){const s=_gs.apply(this,arguments);try{for(const k in(P.qc8||{})){const pk=P.qc8[k].perk||{};for(const m in pk)if(m!=='xpP8'&&m!=='wq8')s[m]=(s[m]||0)+pk[m];}}catch(e){}return s;};}
{const _se=spawnEnemy;spawnEnemy=function(z){const e=_se.apply(this,arguments);try{let x=0;for(const k in(P.qc8||{}))x+=(P.qc8[k].perk||{}).xpP8||0;if(e&&x)e.xpm=(e.xpm||1)*(1+x/100);}catch(x){}return e;};}
{const _ef=enterFloor;enterFloor=function(){const r=_ef.apply(this,arguments);try{let w=0;for(const k in(P.qc8||{}))w+=(P.qc8[k].perk||{}).wq8||0;if(w&&Z)Z.wq=(Z.wq||0)+w;}catch(e){}return r;};}
{const _nh=npcHTML;npcHTML=function(){const h=_nh.apply(this,arguments);try{if(NPCK==='smith'&&(!PTAB||!/sell|salv/.test(PTAB)))return qHTML8('smith')+h;}catch(e){}return h;};}
{const X=XP.kahya;const _h=X.html;X.html=function(){return qHTML8('kahya')+_h.apply(this,arguments);};}
setInterval(()=>{try{if(!P||MODE!=='play')return;for(const k in QC8){const q=qState8(k);if(!q||!q.acc||q.n8===q.s)continue;const pr=qProg8(k);if(pr&&pr[0]>=pr[1]){q.n8=q.s;const name=qNpc8(k),title=qWords8(k,qStage8(k,q),Number(q.s))[0];llPush(T16(`❡ ${title} tamam · ${name}'a dön, seçimini yap`,`❡ ${title} complete · return to ${name} and choose your reward`));}}}catch(e){}},1500);
/* ---- 6) SEFER BUILD VİTRİNİ: skorla birlikte build özeti gönderilir, ilk 10'da incelenebilir ---- */
function sfBuild8(){try{const sk=(P.load||[]).filter(Boolean).slice(0,6).map(k=>SKILLS[k]&&SKILLS[k].n).filter(Boolean);const eq=['weapon','armor','helm','amulet','ring','gloves'].map(s=>P.eq[s]).filter(Boolean).map(i=>({n:(i.name||labelText(i)||'').slice(0,40),r:i.rar}));return{sk,eq,ds:Math.round(P.dpsRec||0)};}catch(e){return null;}}
PERSIST.push('dv8','qc8','qe8','qb8');
{const _sh=setHTML;setHTML=function(){const h=_sh.apply(this,arguments);return h.replace('<div class="list">',`<div class="list"><div class="li"><span>Yankı ruhları <small style="color:var(--dim)">(hesaplıysan ölüm notun başkalarına görünür)</small></span><button class="btn sm${SET.echo7===false?'':' pri'}" data-s8="echo">${SET.echo7===false?'Kapalı':'Açık'}</button></div>`);};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-s8]');if(!b)return;SET.echo7=SET.echo7===false;saveSet();try{renderPanel();}catch(x){}},true);
