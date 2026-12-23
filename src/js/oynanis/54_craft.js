/* ================= ÜRETİM TEZGÂHI · SETLER · KOVALAMACA EŞYALARI · YEMİNLER · GELİŞMİŞ İPUCU ================= */
const TAGS={ates:['Ateş',['fireFlat','fireP','fireRes','ignite']],soguk:['Soğuk',['coldFlat','coldP','coldRes','freezeP']],yildirim:['Yıldırım',['lightFlat','lightP','lightRes','shock']],
 savunma:['Savunma',['armor','eva','es','armP','evaP','esP','allRes']],can:['Can',['life','lifeP','regen','leech']],hiz:['Hız',['aspd','cspd','move','cdr']],kritik:['Kritik',['crit','critM','luck','luckVuln']],
 fiziksel:['Fiziksel',['physFlat','physP','stunP']],buyu:['Büyü',['spellP','cspd','mana','manaRegen','spirit']]};
const tagOf=k=>Object.keys(TAGS).filter(t=>TAGS[t][1].includes(k));
const MAXM=it=>it.rar===1?2:it.rar===2?5:6;
function fpOf(it){if(it.fp==null)it.fp=14+it.rar*6;return it.fp;}
function craftPool(it,tag){const pool=affPool(it);const w=a=>(a.w||5)*(tag&&TAGS[tag][1].includes(a.k)?6:1);const tot=pool.reduce((s,a)=>s+w(a),0)||1;return pool.map(a=>({a,p:w(a)/tot}));}
function addWeighted(it,tag,force){let L=craftPool(it,tag);if(force)L=L.filter(x=>TAGS[tag][1].includes(x.a.k));if(!L.length)return null;let r=Math.random()*L.reduce((s,x)=>s+x.p,0);let a=L[L.length-1].a;for(const x of L){r-=x.p;if(r<=0){a=x.a;break;}}
 const m={k:a.k,v:rollAff(a,it.il)};it.mods.push(m);return m;}
let TZ={id:null,tag:'savunma'};
function tzItems(){const L=[];for(const s of EQS)if(P.eq[s])L.push({it:P.eq[s],eq:s});for(const it of P.inv)if(it.kind==='gear')L.push({it});return L.filter(x=>x.it.rar>=1&&x.it.rar<=3&&!x.it.chase&&!x.it.unid);}
function tzCur(){const L=tzItems();return(L.find(x=>x.it.id===TZ.id)||L[0]||{}).it;}
/* 09_ui'deki pay bu tanımın altında kalıyor: demircinin {gold:…} istekleri hep reddediliyordu */
function pay(c){for(const k in c){if(k==='g'||k==='gold'){if(P.gold<c[k])return false;}else if((P.mats[k]||0)<c[k])return false;}for(const k in c){if(k==='g'||k==='gold')P.gold-=c[k];else P.mats[k]-=c[k];}return true;}
const costTxt=c=>Object.entries(c).map(([k,v])=>v+' '+({g:'altın',demir:'demir',ruh:'ruh',kor:'kor',sir:'sır',keh:'kehanet'}[k]||k)).join(' + ');
function tzDone(t){UPC.sig='';try{CMP.c={};}catch(e){}calcStats();sfx(t&&/Tutmadı|Kırıldı/.test(t)?'craft_fail':'craft_ok');if(t)llPush(t);save();renderPanel();}
const TZA={
 reroll:{n:'Odaklı Yeniden Atma',d:'Kilitsiz bir özelliği siler, seçtiğin etikete 6 kat ağırlıklı yenisini atar. 5 Parıltı birikince sonraki atış etiketten garanti.',fp:3,c:it=>({demir:4,ruh:1}),
  ok:it=>it.mods.some(m=>!m.lock),go(it){const un=it.mods.filter(m=>!m.lock);const rm=pick(un);it.mods.splice(it.mods.indexOf(rm),1);P.par=P.par||0;const force=P.par>=5;const m=addWeighted(it,TZ.tag,force);if(force)P.par=0;
   if(m&&TAGS[TZ.tag][1].includes(m.k))return'Etiket tuttu: '+modText(m.k,m.v);P.par++;return'Tutmadı ('+(m?modText(m.k,m.v):'—')+') · Parıltı '+P.par+'/5';}},
 lock:{n:'Mühürle (Kır)',d:'Seçili özelliği kalıcı kilitler; yeniden atmalarda asla gitmez. Eşya başına en fazla 2.',fp:5,c:()=>({sir:1}),ok:it=>TZ.m!=null&&it.mods[TZ.m]&&!it.mods[TZ.m].lock&&it.mods.filter(m=>m.lock).length<2,go(it){it.mods[TZ.m].lock=1;return'Mühürlendi: '+modText(it.mods[TZ.m].k,it.mods[TZ.m].v);}},
 bench:{n:'Kesin İşleme',d:'Boş yuvaya seçtiğin özelliği orta değerle %100 ekler (eşya başına 1). Direnç ve can açıklarını kapatmak için.',fp:4,c:it=>({g:Math.round(250*(1+it.il/10)),demir:3}),
  ok:it=>it.mods.length<MAXM(it)&&!it.mods.some(m=>m.bench)&&TZ.bk,go(it){const a=AFFK[TZ.bk];const v=Math.round((a.a+a.b)/2*tierM(it.il,a.p)*10)/10;const m={k:a.k,v:a.f?v:Math.max(1,Math.round(v)),bench:1};it.mods.push(m);return'İşlendi: '+modText(m.k,m.v);}},
 exalt:{n:'Yüce Dokunuş',d:'Riskli son rötuş: %70 tüm kilitsiz değerler +%18; %30 bir özellik kırılır ve potansiyel biter.',fp:8,c:()=>({kor:1,ruh:2}),ok:it=>it.mods.length>0,
  go(it){if(chance(.7)){it.mods.forEach(m=>{if(!m.lock&&typeof m.v==='number')m.v=Number.isInteger(m.v)?Math.round(m.v*1.18):Math.round(m.v*11.8)/10;});return'Yüceldi! Değerler +%18';}
   const un=it.mods.filter(m=>!m.lock);if(un.length)it.mods.splice(it.mods.indexOf(pick(un)),1);it.fp=0;sfx('break');return'Kırıldı… bir özellik gitti, potansiyel tükendi';}},
 setx:{n:'Set Aktar',d:'Çantandaki bir set eşyasının set bağını bu nadir tabana taşır (kaynak eşya yok olur).',fp:6,c:()=>({sir:2,kor:5}),ok:it=>it.rar>=2&&!it.set&&P.inv.some(x=>x.set&&x!==it&&SETS[x.set].sl.includes(it.slot==='ring'?'ring':it.slot)),
  go(it){const src=P.inv.find(x=>x.set&&x!==it&&SETS[x.set].sl.includes(it.slot==='ring'?'ring':it.slot));it.set=src.set;P.inv.splice(P.inv.indexOf(src),1);return SETS[it.set].n+' bağı aktarıldı';}}};
const BENCH=['fireRes','coldRes','lightRes','allRes','life','armor','eva','es','move'];
XP.tezgah={t:'Üretim Tezgâhı',html(){const it=tzCur();let h=`<div class="tz"><div class="tzl">${tzItems().map(x=>`<button class="tzi ${rarCls(x.it)}${it&&x.it.id===it.id?' on':''}" data-tzi="${x.it.id}">${iconSVG(x.it)}<span>${esc(x.it.name)}${x.eq?' · takılı':''}</span></button>`).join('')||'<small>Nadirlik büyülü–efsanevi arası eşya yok.</small>'}</div>`;
 if(it){const fp=fpOf(it);h+=`<div class="tzr"><div class="tzh"><b class="${rarCls(it)}">${esc(it.name)}</b><span>Üretim potansiyeli <em>${fp}</em> · Parıltı ${P.par||0}/5 · Malzeme: ${['demir','ruh','kor','sir'].map(k=>(P.mats[k]||0)+' '+k).join(', ')}</span></div>
  <div class="tzm">${it.mods.map((m,i)=>`<button class="tzmod${TZ.m===i?' on':''}${m.lock?' lk':''}" data-tzm="${i}">${m.lock?'⚿ ':m.bench?'⚒ ':''}${esc(modText(m.k,m.v))}<small>${tagOf(m.k).map(t=>TAGS[t][0]).join('/')}</small></button>`).join('')}</div>
  <div class="tztag">${Object.keys(TAGS).map(t=>`<button class="tg${TZ.tag===t?' on':''}" data-tzt="${t}">${TAGS[t][0]}</button>`).join('')}</div>
  <div class="tzp"><small>Seçili etiketle olasılıklar:</small>${craftPool(it,TZ.tag).sort((a,b)=>b.p-a.p).slice(0,8).map(x=>`<span>${esc(modText(x.a.k,'#'))} <b>%${(x.p*100).toFixed(1)}</b></span>`).join('')}</div>
  <div class="tzb"><small>Kesin işleme:</small>${BENCH.filter(k=>AFFK[k]).map(k=>`<button class="tg${TZ.bk===k?' on':''}" data-tzb="${k}">${esc(modText(k,'#'))}</button>`).join('')}</div>
  <div class="tza">${Object.keys(TZA).map(k=>{const A=TZA[k],c=A.c(it);const ok=A.ok(it)&&fp>=A.fp;return`<button class="btn sm${ok?' pri':''}" data-tza="${k}" ${ok?'':'disabled'} title="${esc(A.d)}"><b>${A.n}</b><small>${costTxt(c)} · ${A.fp} potansiyel</small></button>`;}).join('')}</div>
  <small class="tzd">${Object.values(TZA).map(A=>'<b>'+A.n+':</b> '+esc(A.d)).join('<br>')}</small></div>`;}
 h+=`<div class="sub">Kovalamaca eşyaları · Kehanet Parçası: <b style="color:#d0a0ff">${P.mats.keh||0}/60</b></div><div class="chs">${Object.keys(CHASE).map(k=>{const C=CHASE[k];return`<div class="chc"><b>${C.n}</b><small>${esc(C.d)}</small><button class="btn sm${(P.mats.keh||0)>=60?' pri':''}" data-chf="${k}" ${(P.mats.keh||0)>=60?'':'disabled'}>60 parçayla dök</button></div>`;}).join('')}</div>`;
 return h+'</div>';},
 bind(B){B.querySelectorAll('[data-tzi]').forEach(b=>b.onclick=()=>{TZ.id=+b.dataset.tzi;TZ.m=null;renderPanel();});B.querySelectorAll('[data-tzm]').forEach(b=>b.onclick=()=>{TZ.m=+b.dataset.tzm;renderPanel();});
  B.querySelectorAll('[data-tzt]').forEach(b=>b.onclick=()=>{TZ.tag=b.dataset.tzt;renderPanel();});B.querySelectorAll('[data-tzb]').forEach(b=>b.onclick=()=>{TZ.bk=b.dataset.tzb;renderPanel();});
  B.querySelectorAll('[data-tza]').forEach(b=>b.onclick=()=>{const it=tzCur(),A=TZA[b.dataset.tza];if(!it||!A.ok(it)||fpOf(it)<A.fp)return;if(!pay(A.c(it))){msg('Malzeme yetmiyor');return;}it.fp=fpOf(it)-A.fp;const t=A.go(it);if(it.fp<0)it.fp=0;TZ.m=null;tzDone(t);});
  B.querySelectorAll('[data-chf]').forEach(b=>b.onclick=()=>{if((P.mats.keh||0)<60)return;P.mats.keh-=60;const it=makeChase(b.dataset.chf,Math.max(5,P.lvl+2));P.inv.push(it);chaseFx(P.x,P.z,it);tzDone();});}};
/* Demirci sekmesi + komut menüsü */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{const T=$('#pTabs');if(PANEL==='npc'&&NPCK==='smith'&&T&&!T.querySelector('[data-tzo]')){T.insertAdjacentHTML('beforeend','<button class="tab" data-tzo="1">Tezgâh</button>');T.querySelector('[data-tzo]').onclick=()=>openX('tezgah');}}catch(e){}return r;};}
setTimeout(()=>{try{if(!CMDS.some(c=>c[1]==='Üretim Tezgâhı'))CMDS.push(['⚒','Üretim Tezgâhı','',()=>openX('tezgah')]);}catch(e){}},900);

/* ---- SETLER: 2–3 parça, sınıf üstü, işlevsel; aynı anda en fazla 2 set bonusu ---- */
const SETS={
 kor:{n:'Kor Nöbeti',sl:['gloves','ring','amulet'],b2:'Öldürünce 3 sn %20 daha fazla hasar',b3:'Nöbet sırasında vuruşlar canının %2’sini çalar'},
 tas:{n:'Taş Yemin',sl:['belt','boots','ring'],b2:'%25 artırılmış zırh; durunca %15 daha az hasar alırsın',b3:'+%12 tüm elemental dirençler'},
 sis:{n:'Sis Gezgini',sl:['helm','gloves','amulet'],b2:'%15 bekleme süresi azalması',b3:'Beceri kullanınca 2 sn %25 hareket hızı'},
 ruh:{n:'Ruh Yayı',sl:['ring','amulet','belt'],b2:'%30 artırılmış enerji kalkanı, %15 büyü hasarı',b3:'Kalkan doluyken %15 daha fazla hasar'}};
function setCounts(){const c={};const seen=new Set();for(const s of EQS){const it=P.eq[s];if(it&&it.set&&!it.unid){c[it.set]=(c[it.set]||0)+1;}}const act={};Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,2).forEach(([k,n])=>{if(n>=2)act[k]=n;});return act;}
{const _mg=makeGear;makeGear=function(il,rar,slot){const it=_mg.apply(this,arguments);try{if(it&&(it.rar===2||it.rar===3)&&chance(.05)){const sk=it.slot==='ring'?'ring':it.slot;const ok=Object.keys(SETS).filter(k=>SETS[k].sl.includes(sk));if(ok.length){it.set=pick(ok);it.name=SETS[it.set].n+' · '+it.name;}}}catch(e){}return it;};}
/* ---- KOVALAMACA EŞYALARI: kuralı büken, ödünlü, her sınıfa uyan ---- */
const CHASE={
 kadeh:{n:'Sonsuz Kadeh',sl:'belt',d:'İksir etkisi hiç bitmez: saniyede maks. canının %2,5’i yenilenir. Ödün: maks. can −%12.'},
 ters:{n:'Ters Kalkan',sl:'armor',d:'Her 100 zırh %2 daha fazla hasar verir. Ödün: zırhın %40’ı kaybolur.'},
 kulk:{n:'Kül Kalbi',sl:'amulet',d:'Her öldürme 4 sn %8 daha fazla hasar (5 yığın). Ödün: can yenilenmesi ve can çalma kapanır.'}};
function makeChase(k,il){const C=CHASE[k];const it=makeGear(il,3,C.sl);it.rar=4;it.chase=k;it.set=null;it.asp=null;it.mods=it.mods.slice(0,2);it.name=C.n;it.unid=false;it._k=1;return it;}
function chaseFx(x,z,it){sfx('myth');sfx('unique');bigMsg('KOVALAMACA · '+it.name,'#ff7af0');try{ringFx(x,z,0xff60e0,.4,7,1.2);flashFx(x,3,z,0xff80f0,3,1);}catch(e){}}
/* ---- YEMİNLER (kilit taşları): sert ödünler, en fazla 2 ---- */
const OATHS={
 kan:{n:'Kanlı Yemin',d:'Beceriler mana yerine candan ödenir; %20 daha fazla hasar.'},
 kor:{n:'Kör Öfke',d:'Kritik vuruş yapamazsın; %35 daha fazla hasar.'},
 demir:{n:'Demir İrade',d:'%10 daha yavaş hareket; %20 daha az fiziksel hasar alırsın.'},
 cam:{n:'Cam Top',d:'Maks. can −%30; %30 daha fazla hasar, %10 hareket hızı.'}};
PERSIST.push('oath');
/* ---- istatistiklere uygula ---- */
const SFXB={kill:0,cast:0,kk:0,kkT:0,still:0};
{const _gs=gatherStats;gatherStats=function(){const s=_gs.apply(this,arguments);const add=(k,v)=>{s[k]=(s[k]||0)+v;};try{const A=setCounts();
 if(A.tas>=2)add('armP',25);if(A.tas>=3)add('allRes',12);if(A.sis>=2)add('cdr',15);if(A.ruh>=2){add('esP',30);add('spellP',15);}
 if(A.kor>=3&&SFXB.kill>0)add('leech',2);if(A.sis>=3&&SFXB.cast>0)add('move',25);
 const O=P.oath||[];if(O.includes('kan'))add('bloodMagic',1);if(O.includes('cam'))add('move',10);if(O.includes('demir')){add('move',-10);add('physRed',20);}}catch(e){}return s;};}
function chaseOn(k){for(const s of EQS){const it=P.eq[s];if(it&&it.chase===k)return true;}return false;}
{const _cs=calcStats;calcStats=function(){const r=_cs.apply(this,arguments);try{const O=P.oath||[];let mm=1;
 if(O.includes('kan'))mm*=1.2;if(O.includes('kor')){mm*=1.35;ST.crit=0;}if(O.includes('cam')){mm*=1.3;ST.maxHp=Math.round(ST.maxHp*.7);}
 if(chaseOn('kadeh'))ST.maxHp=Math.round(ST.maxHp*.88);if(chaseOn('ters')){mm*=1+.02*Math.floor((ST.armor||0)/100);ST.armor*=.6;}if(chaseOn('kulk')){ST.leech=0;}
 /* eşik ustalıkları */const r0=ST.res||{};if(['fire','cold','light'].every(k=>(r0[k]||0)>=75)){mm*=1.08;ST.thrEl=1;}else ST.thrEl=0;if((ST.armor||0)>=2500){ST.physRed=Math.min(.9,(ST.physRed||0)+.08);ST.thrAr=1;}else ST.thrAr=0;if((ST.eva||0)>=2500){ST.move*=1.06;ST.thrEv=1;}else ST.thrEv=0;
 ST.more.all*=mm;if(P.hp>ST.maxHp)P.hp=ST.maxHp;}catch(e){}return r;};}
{let acc=0;XTICK.push(dt=>{if(!P||P.dead)return;let ch=false;if(SFXB.kill>0){SFXB.kill-=dt;if(SFXB.kill<=0)ch=true;}if(SFXB.cast>0){SFXB.cast-=dt;if(SFXB.cast<=0)ch=true;}if(SFXB.kkT>0){SFXB.kkT-=dt;if(SFXB.kkT<=0)SFXB.kk=0;}
 if(chaseOn('kadeh'))P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.025*dt);if(chaseOn('kulk')&&ST.regen)P.hp=Math.max(1,P.hp-0);
 SFXB.still=(Math.abs(INP.mv.x)+Math.abs(INP.mv.z)<.05)?SFXB.still+dt:0;if(ch)calcStats();});}
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);try{if(was&&!e.summon){const A=setCounts();if(A.kor>=2){const f=SFXB.kill<=0;SFXB.kill=3;if(f&&A.kor>=3)calcStats();}if(chaseOn('kulk')){SFXB.kk=Math.min(5,SFXB.kk+1);SFXB.kkT=4;}
  /* kovalamaca ve kehanet */if(Z&&Z.kind!=='town'){const big=e.boss||e.lord;const pc=big?.02:e.rar>=2?.0025:.00025;if(chance(pc)){const it=makeChase(pick(Object.keys(CHASE)),Math.max(5,(Z.alvl||P.lvl)+1));CAD418.announce(it,e.x,e.z,()=>chaseFx(e.x,e.z,it));}
   const k=big?RI(4,6):(e.rar>=2&&chance(.06))?1:0;if(k){P.mats.keh=(P.mats.keh||0)+k;llPush(`<b style="color:#d0a0ff">+${k} Kehanet Parçası</b> (${P.mats.keh}/60)`);}}}}catch(x){}return r;};}
{const _us=useSkill;useSkill=function(i){const r=_us.apply(this,arguments);try{if(r!==false&&i>0){const A=setCounts();if(A.sis>=3){const f=SFXB.cast<=0;SFXB.cast=2;if(f)calcStats();}}}catch(e){}return r;};}
{const _dh=dealHit;dealHit=function(e,s,mult,o){try{let m=1;const A=setCounts();if(A.kor>=2&&SFXB.kill>0)m*=1.2;if(A.ruh>=3&&ST.maxEs>0&&P.es>=ST.maxEs-1)m*=1.15;if(SFXB.kk)m*=1+.08*SFXB.kk;if(m!==1)mult=(mult||1)*m;}catch(x){}return _dh.call(this,e,s,mult,o);};}
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){try{const A=setCounts();if(A.tas>=2&&SFXB.still>.6)dmg*=.85;}catch(e){}return _eh.call(this,src,dmg,el,kind);};}
/* Yeminler: Gelişim panelinde sekme */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{const T=$('#pTabs');if(PANEL==='pas'&&T&&!T.querySelector('[data-oth]')){T.insertAdjacentHTML('beforeend','<button class="tab" data-oth="1">Yeminler</button>');T.querySelector('[data-oth]').onclick=()=>openX('oath');}}catch(e){}return r;};}
XP.oath={t:'Yeminler · Kilit Taşları',html(){const O=P.oath||[];return`<div class="oth"><small>En fazla 2 yemin. Her biri sert bir ödün ister; ücretsiz bozulur.</small>${Object.keys(OATHS).map(k=>`<button class="khf${O.includes(k)?' on':''}" data-oa="${k}"><b>${OATHS[k].n}</b><small>${esc(OATHS[k].d)}</small></button>`).join('')}
 <div class="sub">Eşik ustalıkları (otomatik)</div><div class="bpl"><span>${ST.thrEl?'✓':'◇'} Üç direnç de %75: %8 daha fazla hasar</span><span>${ST.thrAr?'✓':'◇'} 2500 zırh: %8 daha az fiziksel hasar</span><span>${ST.thrEv?'✓':'◇'} 2500 kaçınma: %6 hareket hızı</span></div>
 <div class="sub">Aktif setler</div><div class="bpl">${Object.entries(setCounts()).map(([k,n])=>`<span><b>${SETS[k].n}</b> ${setLine164(k,n)}</span>`).join('')||'<span>Set yok. Nadir ve efsanevi düşüşlerin %5’i set parçası.</span>'}</div></div>`;},
 bind(B){B.querySelectorAll('[data-oa]').forEach(b=>b.onclick=()=>{const k=b.dataset.oa;P.oath=P.oath||[];if(P.oath.includes(k))P.oath=P.oath.filter(x=>x!==k);else{if(P.oath.length>=2){msg('En fazla 2 yemin');return;}P.oath.push(k);}calcStats();sfx('craft');save();renderPanel();});}};
/* ---- GELİŞMİŞ İPUCU: kademe, aralık, yerel/küresel, etiket ---- */
{const _tf=tipFull;tipFull=function(S){let h=_tf.apply(this,arguments);try{const it=S&&S.it;if(it&&it.kind==='gear'&&!it.unid){let x='<div class="adv"><b>Gelişmiş</b>';
 for(const m of it.mods){const a=AFFK[m.k];if(!a)continue;const lo=a.a*tierM(it.il,a.p),hi=a.b*tierM(it.il,a.p);const f=hi>lo?Math.max(0,Math.min(1,(m.v-lo)/(hi-lo))):1;const T=5-Math.min(4,Math.floor(f*5));
  const loc=it.slot==='weapon'&&m.k==='physFlat'?'Yerel':'Küresel';const pool=/P$|More/.test(m.k)?'toplamsal %':'düz';x+=`<span>${m.lock?'⚿':m.bench?'⚒':''}T${T} · ${esc(modText(m.k,m.v))} <i>[${a.f?lo.toFixed(1):Math.round(lo)}–${a.f?hi.toFixed(1):Math.round(hi)}] ${loc} · ${pool}${tagOf(m.k).length?' · '+tagOf(m.k).map(t=>TAGS[t][0]).join('/'):''}</i></span>`;}
 if(it.rar>=1&&it.rar<=3)x+=`<span>Üretim potansiyeli: ${fpOf(it)}</span>`;if(it.set&&SETS[it.set]&&!SETS[it.set].six){const S2=SETS[it.set];x+=`<span class="st">${S2.n} (${S2.sl.join(', ')}) · 2: ${S2.b2} · 3: ${S2.b3}</span>`;}if(it.chase)x+=`<span class="ch">${esc(CHASE[it.chase].d)}</span>`;
 h=h.replace('<div class="xlk">',x+'</div><div class="xlk">');if(!h.includes('class="adv"'))h+=x+'</div>';}}catch(e){}return h;};}
