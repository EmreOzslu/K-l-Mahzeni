/* ================= CMB25 · Part 3 (dövüş ve build derinliği) =================
   G40 ölüm zaman çizelgesi (son 5 sn, en çok 6 vuruş: −sn · kaynak · hasar · tür)
   G36 eşya özellik kademesi: her özelliğin yanında T1…T8 (eşya seviyesindeki aralığa göre; T1 en iyi)
   G39 Vaal sonuç tablosu: ipucunda olası sonuçlar ve yüzdeleri (05_items CRAFT.vaal ile aynı oranlar)
   G14 Aşırı Güç: her 9. beceri vuruşu, can+enerji kalkanının %35'i kadar ek hasar (büyük sayı, tok ses)
   G25/G26 Elektrik çarpması: şimşek hasarı düşmanda birikir; dolunca 2 sn kilit + şok (alınan hasar +%20)
   #60 altı yeni eşsiz (UEFF + UNI.push, mevcut eşsizlerin eşlemesi değişmez)
   Derinlik paneli (openX('dp25'), Kodeks yanında 🜂 düğmesi): G1/G2 Paragon panoları + glif · G3 Güç Kodeksi (eşsiz etkisi
   kopyalanır, nadire basılır) · G4 Tavlama (5 deneme) · G5 Ustalık (12 kademe, 4/8/12'de %25) · G16 beceri dalları · G22 silah takımı (X).
   Kare başına iş: yok (yalnız vuruş/ölüm/tıklama anında). */
const C25={op:0,opN:9};
PERSIST.push('par25','asp25','br25','ws25');
function p25(){if(!P.par25)P.par25={b:{},g:{},gx:{}};if(!P.asp25)P.asp25=[];if(!P.br25)P.br25={};return P.par25;}
/* ---------- G40 ---------- */
{const _dr=dthRecap;dthRecap=function(){const h=_dr.apply(this,arguments);try{if(!h||typeof DTHL==='undefined')return h;const now=performance.now();const L=DTHL.filter(x=>now-x.t<5200).slice(-6).reverse();if(!L.length)return h;
 const rows=L.map(x=>`<div class="dt25"><i>−${((now-x.t)/1000).toFixed(1)} sn</i><span>${esc(x.n)}</span><b style="color:${(typeof DNC!=='undefined'&&DNC[x.el])||'#f4eee2'}">${Math.round(x.net)}</b><small>${esc((typeof DTHE!=='undefined'&&DTHE[x.el])||x.el||'')}${x.tel?' · sinyalli':''}</small></div>`).join('');
 return h.replace(/<\/div>\s*$/,`<details class="dtl25"><summary>Son 5 saniye (${L.length} vuruş)</summary>${rows}</details></div>`);}catch(e){return h;}};}
/* ---------- G36 kademe ---------- */
function tier25(m,it){try{const a=AFF.find(x=>x.k===m.k);if(!a||typeof m.v!=='number')return 0;const t=tierM(it.il||1,a.p),lo=Math.min(a.a,a.b)*t,hi=Math.max(a.a,a.b)*t;if(hi-lo<=1e-6)return 1;
 const p=Math.max(0,Math.min(1,(Math.abs(m.v)-Math.abs(lo))/(Math.abs(hi)-Math.abs(lo))));return Math.max(1,Math.min(8,8-Math.floor(p*7.999)));}catch(e){return 0;}}
{const _t=tipHTML;tipHTML=function(it){let h=_t.apply(this,arguments);try{
 if(it&&it.kind==='gear'&&!it.unid&&it.rar>0&&it.rar<4&&it.mods&&it.mods.length){const full=`<div class="md">${it.mods.map(m=>esc(modText(m.k,m.v))).join('<br>')}</div>`;
  if(h.includes(full))h=h.replace(full,`<div class="md">${it.mods.map(m=>{const t=m.t25?0:tier25(m,it);return esc(modText(m.k,m.v))+(m.t25?' <i class="t25 tp">tavlı</i>':t?` <i class="t25 k${t<=2?1:t<=5?2:3}">T${t}</i>`:'');}).join('<br>')}</div>`);}
 if(it&&it.asp25&&UEFF[it.asp25])h+=`<div class="ueff">✦ Kodeks: ${esc(UEFF[it.asp25].d)}</div>`;
 if(it&&it.mw25)h+=`<div class="bs" style="color:#ffd37a">Ustalık ${it.mw25}/12${it.tmpN25?' · Tavlama '+it.tmpN25+'/5':''}</div>`;else if(it&&it.tmpN25)h+=`<div class="bs" style="color:#ffd37a">Tavlama ${it.tmpN25}/5</div>`;
 }catch(e){}return h;};}
/* ---------- G39 ---------- */
try{if(typeof CU14!=='undefined')CU14.vaal='Eşyayı bozar, geri alınamaz. Ekipman: %30 değişmez · %30 örtük özellik · %20 yeniden doğar (eşsizde değerler +%20) · %20 bir özellik +%30. Geçit taşı: %50 kademe +1 · %50 iki özellik.';
 if(CURR&&CURR.vaal)CURR.vaal.d=CU14.vaal;}catch(e){}
/* ---------- G14 + G25/26 + G16 dalı (hasar) ---------- */
{const _dh=dealHit;dealHit=function(e,s,mult,o){if(s&&s.key&&!s.cosm&&P.br25&&P.br25[s.key]==='dmg')mult=(mult||1)*1.2;if(e&&e.el25T>0&&e.el25T>performance.now())mult=(mult||1)*1.2;
 const h0=e&&!e.dead?e.hp:0;const r=_dh.apply(this,[e,s,mult,o]);try{if(!e||!s||s.cosm||h0<=e.hp)return r;const dmg=h0-e.hp;
  if(s.pk&&s.pk.light>0&&!e.dead){let tot=0;for(const k in s.pk)tot+=s.pk[k]||0;const sh=tot>0?s.pk.light/tot:0;e.el25=(e.el25||0)+dmg*sh/Math.max(1,e.max)*(e.boss?120:260);
   if(e.el25>=100){e.el25=0;e.el25T=performance.now()+2000;e.ail.stunned=Math.max(e.ail.stunned||0,2);e.ail.shock=Math.max(e.ail.shock||0,4);ringFx(e.x,e.z,0xf0e070,.3,2,.35);dmgNum(e.x,e.z,'ÇARPILDI','light',false,1);sfx('zap');}}
  if(s.key&&!e.dead){C25.op++;if(C25.op>=C25.opN){C25.op=0;const b=Math.round(((P.hp||0)+(P.es||0))*.35);if(b>0){e.hp-=b;dmgNum(e.x,e.z,b,'stun',true,2);ringFx(e.x,e.z,0xffd060,.4,2.6,.35);shake(.18);sfx('slam');if(!C25.seen){C25.seen=1;bigMsg('AŞIRI GÜÇ','#ffd060');}if(e.hp<=0)killEnemy(e,s);}}}
 }catch(x){}return r;};}
/* ---------- G16 dalı (bekleme) ---------- */
{const _us=useSkill;useSkill=function(idx){const k=P&&P.load?P.load[idx]:null;const r=_us.apply(this,arguments);try{if(r!==false&&k&&P.br25&&P.br25[k]==='cd'&&P.cds[k]>0){P.cds[k]*=.8;P.cdMax[k]=P.cds[k];}}catch(e){}return r;};}
/* ---------- #60 yeni eşsizler ---------- */
const U25={t:0};
UEFF.kanzinc25={d:'Kritik vuruşların en yakın 2 düşmana %40 hasarla seker.',hit(e,s){if(!s||!s.key||!s._crit25)return;const now=performance.now();if(now-U25.t<200)return;U25.t=now;let n=0;for(const o of Z.enemies){if(n>=2)break;if(o===e||o.dead||dist(o.x,o.z,e.x,e.z)>5)continue;n++;dealHit(o,s,.4,{fx:e.x,fz:e.z});boltFx&&boltFx(e.x,1,e.z,o.x,1,o.z,0xff5050);}}};
UEFF.donmus25={d:'Donmuş düşmanı öldürünce etrafa buz kırıkları saçılır (alan hasarı + üşütme).',kill(e){if(!e||!e.ail||!(e.ail.frozen>0))return;const s=uS();if(s)hitArea(e.x,e.z,2.4,s,.8,{kb:2});ringFx(e.x,e.z,0x8fe0ff,.3,2.4,.35);}};
UEFF.kalkan25={d:'Canın %35 altına inince 6 sn boyunca canının %30\'u kadar kalkan (20 sn bekleme).',hit(){const now=performance.now();if(!P||P.hp>ST.maxHp*.35||now<(U25.k||0))return;U25.k=now+20000;P.es=(P.es||0)+ST.maxHp*.3;buff('kalk25',6,'Son Siper','#7fe0ff');ringFx(P.x,P.z,0x7fe0ff,.4,1.6,.4);}};
UEFF.golge25={d:'Takla attıktan sonraki ilk vuruşun %60 daha fazla hasar verir.',hit(e,s){}};
UEFF.yanki25={d:'Bekleme süreli becerilerin 0,6 sn sonra %35 güçle yankılanır.',cast(s){if(!s||!s.sk||!s.sk.cd||s.echo25)return;const x=P.x,z=P.z;after(.6,()=>{try{if(!Z||P.dead)return;const e2=Object.assign({},s,{echo25:1});hitArea(x,z,3,e2,.35,{kb:1});ringFx(x,z,0xc080ff,.3,3,.3);}catch(_){}});}};
UEFF.kul25={d:'Öldürdüğün her 15 düşman için 8 sn boyunca %25 saldırı hızı (Kül Çanı).',kill(){U25.n=(U25.n||0)+1;if(U25.n>=15){U25.n=0;buff('kulcan25',8,'Kül Çanı','#ff9a50');calcStats();}}};
{const _cs=calcStats;calcStats=function(){const r=_cs.apply(this,arguments);try{if(P&&P.buff&&P.buff.kulcan25>0)ST.aspd*=1.25;parStats25();}catch(e){}return r;};}
{const _dh=dealHit;dealHit=function(e,s,m,o){try{if(s&&s.key&&P.gl25>0&&uActive().some(u=>u===UEFF.golge25)){m=(m||1)*1.6;P.gl25=0;}}catch(x){}return _dh.call(this,e,s,m,o);};}
{const _dr=doRoll;doRoll=function(){const r=_dr.apply(this,arguments);try{if(P.roll>0)P.gl25=1;}catch(e){}return r;};}
UNI.push(
 {id:'u25_zinc',slot:'gloves',base:'Kül Eldiven',name:'Kanlı Zincir',mods:{crit:4,critM:35,physP:20},fx:'kanzinc25',fl:'Bir yara ötekini çağırır.'},
 {id:'u25_buz',slot:'ring',base:'Lal Yüzük',name:'Kırık Kış',mods:{coldP:35,freezeP:20,coldRes:25},fx:'donmus25',fl:'Kış kırılınca keskinleşir.'},
 {id:'u25_siper',slot:'chest',base:'Kül Zırh',name:'Son Siper',mods:{life:60,armP:40},fx:'kalkan25',fl:'Duvar, düşenin arkasında yükselir.'},
 {id:'u25_golge',slot:'boots',base:'Kül Çizme',name:'Gölge Adımı',mods:{move:12,eva:60,crit:2},fx:'golge25',fl:'Görmediğin yerden vurur.'},
 {id:'u25_yanki',slot:'amulet',base:'Kül Kolye',name:'Yankı Taşı',mods:{cdr:8,spellP:25},fx:'yanki25',fl:'Söylenen her söz iki kez söylenir.'},
 {id:'u25_can',slot:'helm',base:'Kül Miğfer',name:'Kül Çanı',mods:{life:40,aspd:6},fx:'kul25',fl:'On beşinci ölüde çalar.'});
/* kritik bilgisini kanzinc25'e geçir: critFlash dealHit içinde yalnız krit+beceri vuruşunda çağrılır */
{const _cf=critFlash;critFlash=function(){try{C25.critAt=performance.now();}catch(e){}return _cf.apply(this,arguments);};}
{const _h=UEFF.kanzinc25.hit;UEFF.kanzinc25.hit=function(e,s){if(!s||performance.now()-(C25.critAt||0)>30)return;s._crit25=1;try{_h.call(this,e,s);}finally{s._crit25=0;}};}
/* ---------- Paragon (G1/G2) ---------- */
const PB25=[['kan','Kan','#c83a3a',[['life',8,'+8 can'],['lifeP',2,'+%2 can'],['leech',.2,'+%0,2 can çalma']]],
 ['kor','Kor','#ff8a3c',[['fireP',4,'+%4 ateş hasarı'],['critM',4,'+%4 kritik çarpanı'],['allP',2,'+%2 tüm hasar']]],
 ['golge','Gölge','#9a70ff',[['crit',.5,'+%0,5 kritik'],['aspd',1.5,'+%1,5 saldırı hızı'],['move',1,'+%1 hareket']]],
 ['demir','Demir','#a8b4c0',[['armP',4,'+%4 zırh'],['allRes',2,'+%2 tüm direnç'],['es',6,'+6 enerji kalkanı']]]];
function parPts25(){return Math.max(0,(P.lvl||1)-59)+(P.ilah||0)*5;}
function parUsed25(){const p=p25();let n=0;for(const k in p.b)n+=p.b[k];return n;}
function parAdd25(f){if(!P||!P.par25)return;const p=P.par25;for(const [k,,,N] of PB25){const n=p.b[k]||0;if(!n)continue;const gl=1+(p.g[k]?.1*(typeof glSv165==='function'?glSv165(k):Math.min(10,1+(p.gx[k]||0)/25|0)):0);for(let i=0;i<n;i++){const [st,v]=N[i%3];f(st,v*gl);}}}
/* mod anahtarları gatherStats'a girer (eşyalarla aynı yol); allP yalnız calcStats'ta ST.more.all çarpanı */
{const _g=gatherStats;gatherStats=function(){const s=_g.apply(this,arguments);try{parAdd25((k,v)=>{if(k!=='allP')s[k]=(s[k]||0)+v;});}catch(e){}return s;};}
function parStats25(){let m=1;parAdd25((k,v)=>{if(k==='allP')m*=1+v/100;});if(m!==1)ST.more.all*=m;}
{const _kE=killEnemy;killEnemy=function(e,s,info){const was=e&&e.dead;_kE.apply(this,arguments);try{if(!e||was||!(e.rar>=1||e.elite||e.boss)||!P.par25)return;for(const k in P.par25.g)if(P.par25.g[k])P.par25.gx[k]=(P.par25.gx[k]||0)+(e.boss?5:1);}catch(x){}};}
/* ---------- G3 Güç Kodeksi: eşsizi sökünce etkisi kopyalanır ---------- */
{const _sv=salvage;salvage=function(it){try{const k=it&&uEffOf(it);if(k&&UEFF[k]){p25();if(!P.asp25.includes(k)){P.asp25.push(k);msg('✦ Güç Kodeksi: '+(UEFF[k].d||k).slice(0,60));}}}catch(e){}return _sv.apply(this,arguments);};}
{const _u=uEffOf;uEffOf=function(it){if(it&&it.asp25&&it.rar!==4&&UEFF[it.asp25])return it.asp25;return _u.apply(this,arguments);};}
/* uActive yalnız rar 4 eşyalara bakıyordu; kodeks basılı nadirler uEffOf üzerinden zaten döner (uActive uEffOf çağırır) */
/* ---------- G4 Tavlama + G5 Ustalık ---------- */
const TMP25=[['life',[18,40]],['physP',[8,18]],['crit',[1,3]],['aspd',[3,7]],['move',[3,7]],['fireRes',[8,16]],['coldRes',[8,16]],['lightRes',[8,16]]];
function tempCost25(it){return Math.round(400+(it.il||1)*40*(1+(it.tmpN25||0)*.5));}
function mwCost25(it){const n=it.mw25||0;return {g:Math.round(300*(n+1)*(1+(it.il||1)/30)),d:1+Math.floor(n/3)};}
function temper25(it){if(!it||(it.tmpN25||0)>=5)return;const c=tempCost25(it);if(P.gold<c){msg('Altın yetmiyor');return;}P.gold-=c;it.tmpN25=(it.tmpN25||0)+1;it.mods=it.mods.filter(m=>!m.t25);
 const [k,[a,b]]=pick(TMP25);it.mods.push({k,v:Math.round(R(a,b)*(1+(it.il||1)/80)),t25:1});sfx('curr');calcStats();save();}
function mw25(it){if(!it||(it.mw25||0)>=12)return;const c=mwCost25(it);if(P.gold<c.g||(P.mats.demir||0)<c.d){msg('Altın ya da demir yetmiyor');return;}P.gold-=c.g;P.mats.demir-=c.d;it.mw25=(it.mw25||0)+1;
 if(it.mw25%4===0){const ms=it.mods.filter(m=>typeof m.v==='number'&&!m.t25);if(ms.length){const m=pick(ms);m.v=Math.round(m.v*1.25*10)/10;msg('✦ Ustalık '+it.mw25+': '+modText(m.k,m.v));sfx('myth');}}else sfx('curr');calcStats();save();}
/* ---------- G22 silah takımı ---------- */
function wswap25(){if(!P||P.dead)return;const a=P.eq.weapon||null,b=P.ws25||null;if(!a&&!b){msg('İkinci silah yok: Derinlik → Silah takımı');return;}if(b&&b.cls&&b.cls!==P.cls){msg('Bu silah sınıfına uygun değil');return;}
 if(b)P.eq.weapon=b;else delete P.eq.weapon;P.ws25=a;calcStats();sfx('eq_w');msg('⇄ Silah takımı '+(P.wsI25=(P.wsI25||0)^1?'II':'I'));}
addEventListener('keydown',e=>{if(e.code==='KeyX'&&!e.repeat&&typeof MODE!=='undefined'&&MODE==='play'&&!(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))&&!panelOpen())wswap25();});
/* ---------- Derinlik paneli ---------- */
XP.dp25={t:'Derinlik',tabs:[['par','Paragon'],['asp','Güç Kodeksi'],['frg','Tavlama · Ustalık'],['br','Beceri dalları'],['ws','Silah takımı']],
 html(){p25();const t=PTAB||'par',p=P.par25;
  if(t==='par'){const pts=parPts25(),u=parUsed25();return `<p class="xnote">Seviye 60'tan sonra her seviye 1, her ilahlık 5 Paragon puanı. Pano başına 15 düğüm; 5 düğümde glif yuvası açılır (elit öldürdükçe glif seviye atlar, panonun etkisini %10/sv büyütür).</p><p>Puan: <b>${pts-u}</b> / ${pts}</p><div class="pb25">${PB25.map(([k,n,c,N])=>{const v=p.b[k]||0,gl=p.g[k];return `<div class="pbc25" style="--c:${c}"><b>${n}</b><small>${N.map(x=>x[2]).join(' · ')} (sırayla)</small><div class="pbd25">${Array.from({length:15},(_,i)=>`<i class="${i<v?'on':''}"></i>`).join('')}</div><div class="row"><button class="btn sm pri" data-pb25="${k}" ${pts-u>0&&v<15?'':'disabled'}>+1 düğüm</button>${v>=5?`<button class="btn sm" data-pg25="${k}">${gl?'Glif sv '+Math.min(10,1+(p.gx[k]||0)/25|0):'Glif yerleştir'}</button>`:'<small>glif: 5 düğüm</small>'}</div></div>`;}).join('')}</div><button class="btn sm" data-pr25="1">Panoları sıfırla (${fmtN(2000+parUsed25()*150)} altın)</button>`;}
  if(t==='asp'){const L=P.asp25;const eq=Object.entries(P.eq).filter(([,it])=>it&&it.kind==='gear'&&it.rar>=2&&it.rar<4);
   return `<p class="xnote">Eşsiz bir eşyayı sökünce etkisi Güç Kodeksi'ne girer. Sonra kuşandığın bir nadir eşyaya 1500 altına basabilirsin (eşya başına tek etki, eskisinin yerine geçer).</p>${L.length?L.map(k=>`<div class="asp25"><b>✦</b><span>${esc(UEFF[k]?UEFF[k].d:k)}</span><select data-as25="${k}"><option value="">Eşyaya bas…</option>${eq.map(([sl,it])=>`<option value="${sl}">${esc(it.name)}</option>`).join('')}</select></div>`).join(''):'<small>Henüz kayıt yok: bir eşsiz sök.</small>'}`;}
  if(t==='frg'){const eq=Object.entries(P.eq).filter(([,it])=>it&&it.kind==='gear'&&!it.unid);return `<p class="xnote">Tavlama: eşyaya seçilmiş havuzdan bir ek özellik (5 deneme, yenisi eskisinin yerine). Ustalık: 12 kademe; 4, 8 ve 12'de rastgele bir özellik %25 büyür (altın + demir).</p>`+
   eq.map(([sl,it])=>{const c=mwCost25(it);return `<div class="frg25"><b style="color:${itemCol(it)}">${esc(it.name)}</b><small>${it.tmpN25||0}/5 tavlama · ${it.mw25||0}/12 ustalık</small><div class="row"><button class="btn sm" data-tp25="${sl}" ${(it.tmpN25||0)<5?'':'disabled'}>Tavla (${fmtN(tempCost25(it))})</button><button class="btn sm pri" data-mw25="${sl}" ${(it.mw25||0)<12?'':'disabled'}>Ustalık (${fmtN(c.g)} · ${c.d} demir)</button></div></div>`;}).join('')+`<small>Demir: ${P.mats.demir||0}</small>`;}
  if(t==='br'){const L=[...new Set(P.load.filter(Boolean))];return `<p class="xnote">Seviye 10'da her becerin bir dal seçer: <b>Güç</b> (+%20 hasar) ya da <b>Akış</b> (−%20 bekleme). Değiştirmek 500 altın.</p>`+(P.lvl<10?'<small>Seviye 10\'da açılır.</small>':L.map(k=>{const s=SKILLS[k],b=P.br25[k];return `<div class="frg25"><b>${esc(s.n)}</b><div class="row"><button class="btn sm${b==='dmg'?' pri':''}" data-br25="${k}|dmg">Güç +%20</button><button class="btn sm${b==='cd'?' pri':''}" data-br25="${k}|cd" ${s.cd?'':'disabled'}>Akış −%20</button></div></div>`;}).join(''));}
  const w=P.ws25;const cand=P.inv.filter(i=>i.kind==='gear'&&i.slot==='weapon'&&!i.unid&&(!i.cls||i.cls===P.cls));
  return `<p class="xnote">İkinci silah takımı: <b>X</b> tuşu (ya da aşağıdaki düğme) iki silah arasında geçer.</p><p>Yedek: <b>${w?esc(w.name):'yok'}</b></p><div class="row"><button class="btn sm pri" data-wsx25="1">⇄ Takım değiştir</button>${w?'<button class="btn sm" data-wsu25="1">Yedeği çantaya al</button>':''}</div><h4 class="xh4">Çantadan yedek seç</h4>${cand.map(i=>`<button class="btn sm" data-wss25="${i.id}">${esc(i.name)}</button>`).join(' ')||'<small>Çantada uygun silah yok</small>'}`;},
 bind(B){const on=(sel,f)=>B.querySelectorAll(sel).forEach(b=>b.onclick=()=>{f(b);renderPanel();});
  on('[data-pb25]',b=>{const p=p25(),k=b.dataset.pb25;if(parPts25()-parUsed25()>0&&(p.b[k]||0)<15){p.b[k]=(p.b[k]||0)+1;calcStats();save();sfx('ui_tick');}});
  on('[data-pg25]',b=>{const p=p25(),k=b.dataset.pg25;if(!p.g[k]){p.g[k]=1;calcStats();save();sfx('myth');}});
  on('[data-pr25]',()=>{const c=2000+parUsed25()*150;if(P.gold<c){msg('Altın yetmiyor');return;}P.gold-=c;P.par25={b:{},g:{},gx:P.par25.gx,gl165:P.par25.gl165};calcStats();save();});
  B.querySelectorAll('[data-as25]').forEach(s=>s.onchange=()=>{const sl=s.value,k=s.dataset.as25,it=P.eq[sl];if(!it)return;if(P.gold<1500){msg('Altın yetmiyor');return;}P.gold-=1500;it.asp25=k;calcStats();save();sfx('myth');renderPanel();});
  on('[data-tp25]',b=>temper25(P.eq[b.dataset.tp25]));on('[data-mw25]',b=>mw25(P.eq[b.dataset.mw25]));
  on('[data-br25]',b=>{const [k,v]=b.dataset.br25.split('|');if(P.br25[k]&&P.br25[k]!==v){if(P.gold<500){msg('Altın yetmiyor');return;}P.gold-=500;}P.br25[k]=v;save();});
  on('[data-wsx25]',()=>wswap25());on('[data-wsu25]',()=>{if(invCnt()>=INV_MAX){msg('Çanta dolu');return;}P.inv.push(P.ws25);P.ws25=null;save();});
  on('[data-wss25]',b=>{const it=P.inv.find(i=>String(i.id)===b.dataset.wss25);if(!it)return;P.inv.splice(P.inv.indexOf(it),1);if(P.ws25)P.inv.push(P.ws25);P.ws25=it;save();sfx('eq_w');});}};
(function(){try{const b=document.createElement('button');b.id='bDp25';b.className='xdia';b.textContent='🜂';b.title='Derinlik: Paragon, Güç Kodeksi, Tavlama, Ustalık';b.onclick=()=>openX('dp25','par');const h=$('#hud');if(h)h.appendChild(b);}catch(e){}})();
{const st=document.createElement('style');st.textContent=`.t25{font-style:normal;font-size:.78em;padding:0 4px;border-radius:3px;margin-left:4px;background:#0006}.t25.k1{color:#ffd060}.t25.k2{color:#9fe07a}.t25.k3{color:#9a9088}.t25.tp{color:#7fe0ff}
.dtl25{margin-top:6px;text-align:left}.dtl25 summary{cursor:pointer;color:#c8b090}.dt25{display:grid;grid-template-columns:54px 1fr auto;gap:2px 8px;font-size:12px;padding:2px 0;border-bottom:1px solid #fff1}.dt25 small{grid-column:2/4;opacity:.65}
.pb25{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:8px;margin:8px 0}.pbc25{border:1px solid var(--c);border-radius:8px;padding:8px;background:#0005}.pbc25>b{color:var(--c);font:900 15px Cinzel,serif}.pbc25 small{display:block;opacity:.75;margin:2px 0 6px}
.pbd25{display:grid;grid-template-columns:repeat(15,1fr);gap:2px;margin-bottom:6px}.pbd25 i{height:8px;border-radius:2px;background:#fff2}.pbd25 i.on{background:var(--c)}
.asp25,.frg25{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 0;border-bottom:1px solid #c8b09022}.asp25 span{flex:1;min-width:160px}.frg25 small{opacity:.7;margin-left:auto}.frg25 .row{width:100%;gap:6px}
#bDp25{font-size:18px}`;document.head.appendChild(st);}
