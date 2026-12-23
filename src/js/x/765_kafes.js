/* 765 · Kafese as (Emre, 23 Ara). Zorluk menüden değil kuyunun başında seçilir: Kademe taşı, Mühür (sözleşme), Kâbus taşı ve Lanet taşları
   kafese asılır; zincir inler, kafes yük kadar çöker. Sonsuz İniş, Hız Koşusu, Haftalık Yasa, Haftalık Sefer, Çukur ve Sınav da aynı panelden başlar.
   • Yeni kural yok, eski kapılar tek yerde: P.tier, P.ct63, P.ch25.nm ve koşuların kendi kayıtları olduğu gibi kullanılır. Kayıt taşınmaz, ödül değişmez.
   • Yeni olan yalnız Lanet taşları: 730'un lanetleri normal inişte de asılır (en çok 3, 10. kattan sonra); her yük ganimete +%8. Kaleye dönene kadar sürer.
   • Kâbus düzeltmesi: mühür kat kurulduktan sonra işlendiği için kattaki düşmana değmiyordu (ne can ne ödül). Artık yazdığı gibi. Yarışlarda sayılmaz.
   • Kalkan girişler: sözleşme düğmesi, Meydan Okumalar'ın Kâbus/Çukur/Sınav sekmeleri, menüdeki Haftalık Sefer, ayarlardaki Sonsuz İniş satırı.
   • Haftalık Sefer ve Çukur kaleden başlatılınca hiç başlamıyordu (yükleme kartı); ikisi de kat kurulunca başlar.
     Singvar, Sefer Ustası Rhovan ve Yarış Levhası bu paneli açar. Pazar düğmesi menüye (Eşya ve Üretim) geçti.
   Kuyuda alçak bir kafes durur (kule yok, kamerayı kapatmaz): 3 çizim çağrısı, ışık yok; yalnız asılınca hareket eder.
   Kayıt: P.kafes765={l:[lanet]}, P.ktr765 (süren iniş). Kapatma: Ayarlar ya da ?c765=0 (eski düğmeler geri gelir) */
PERSIST.push('kafes765','ktr765');
const KAFES765=(()=>{
 const T=(a,b)=>T16(a,b),MAXL=3,PAY=8;
 const on=()=>acik710(765)&&!(typeof SET!=='undefined'&&SET.kafes765===false);
 const R0=()=>{let r=P.kafes765;if(!r||typeof r!=='object'||!Array.isArray(r.l))r=P.kafes765={l:[]};r.l=r.l.filter((x,i,a)=>LANET730.L[x]&&a.indexOf(x)===i).slice(0,MAXL);return r;};
 const U={sec:false,k:'',hiz:0,ayrinti:false,tablo:false,yar:0};
 /* ---------- kilitler ---------- */
 const acikP=()=>!!P&&((P.lvl||1)>=5||(P.maxFloor||1)>=5);/* ilk katlarda panel sade kalır */
 const kabusOk=()=>!gateLocked27('x:ch25'),lanetOk=()=>(P.maxFloor||1)>=10&&acik710(730),muhurOk=()=>!!ctOpen63();
 /* ---------- yük ve etki ---------- */
 function etki(){const t=TIERS[P.tier]||TIERS[0],c=CT63[ct63().k],nm=ch25().nm&&kabusOk(),L=lanetOk()?R0().l:[],yl=LANET730.yuk(L);
  return{hp:t.hp*c.hp*(nm?1.6:1)*(L.includes('tas')?1.35:1),dmg:t.dmg*c.dmg*(nm?1.4:1)*(L.includes('deri')?1.25:1),drop:t.drop*(1+(c.wq+yl*PAY)/100),yuk:(P.tier||0)*3+(ct63().k==='kapak'?4:ct63().k==='konsey'?2:0)+(nm?4:0)+yl};}
 const N=v=>{const x=Math.round(v*100)/100;return String(x).replace('.',T(',','.'));};
 /* ---------- asma ---------- */
 function as(ag){try{sfx('chain');}catch(_){}if(ag){try{sfx('clang');}catch(_){}}G.sal=1;taslar();try{save();}catch(_){}}
 function kademe(d){const n=(P.tier||0)+d;if(n<0||n>=TIERS.length||n>=P.tiersOpen)return false;P.tier=n;calcStats();as(d>0);return true;}
 function muhur(k){if(!muhurOk()||!CT63[k]||ct63().k===k)return false;ct63().k=k;as(k!=='yok');return true;}
 function kabus(){if(!kabusOk())return false;const p=ch25();p.nm=!p.nm;as(p.nm);return true;}
 function lanet(k){if(!lanetOk()||!LANET730.L[k])return false;const r=R0(),i=r.l.indexOf(k);if(i>=0)r.l.splice(i,1);else{if(r.l.length>=MAXL){msg(T('Üç kancan var. Önce birini indir.','You have three hooks. Take one down first.'));sfx('ui_err');return false;}r.l.push(k);}as(i<0);return true;}
 /* ---------- koşular ---------- */
 const sinavKat=()=>{let f=clamp((P.maxFloor||1)-2,1,47);/* üç kat bir patrona denk gelmesin */for(const b of [25,50])if(f<=b&&f+2>=b)f=b-3;return Math.max(1,f);};
 const KOSU={
  son:{n:T('Sonsuz İniş','Endless Descent'),d:T('Her 5 katta bir lanet seçersin. Dibi yok.','You pick a curse every 5 floors. There is no bottom.'),ok:()=>SON730.acikMi(),kilit:T('50. kattan sonra','After floor 50'),
   bilgi(){const r=SON730.rec();return r.d?`${T('Süren koşu','Current run')} · ${T('derinlik','depth')} ${r.d} · ${T('yük','load')} ${LANET730.yuk(r.l)}`:`${T('En iyin','Your best')} · ${T('yük','load')} ${r.b.y} · ${T('derinlik','depth')} ${r.b.d}`;},
   sec(){const r=SON730.rec();return r.d?[['go',T('Sürdür','Resume')+' · '+SON730.devam()],['new',T('Baştan başla','Start over')]]:[];},git:s=>SON730.basla(s==='new'?1:0),tablo:()=>SON730.pano(),yaris:1},
  hiz:{n:T('Hız Koşusu','Speed Run'),d:T('Beş kat, günün aynı tohumu. Yanında hayaletin koşar.','Five floors, the same seed all day. Your ghost runs beside you.'),ok:()=>acik710(731)&&acik710(730),kilit:'',
   bilgi:()=>'',sec:()=>HIZ731.PARK.map(f=>[String(f),f+'–'+(f+HIZ731.N-1),!HIZ731.acikMi(f)]),git:s=>HIZ731.basla(+s||1),tablo:()=>HIZ731.pano(),yaris:1},
  yasa:{n:T('Haftalık Yasa','Weekly Law'),d:T('Herkese aynı üç kat, aynı iki lanet. Tek deneme.','The same three floors and two curses for everyone. One attempt.'),ok:()=>acik710(732)&&acik710(730)&&(P.maxFloor||1)>=5,kilit:T('5. kattan sonra','After floor 5'),
   bilgi(){const d=HAFTA732.deneme(),y=HAFTA732.yasa(weekNo());return d?`${T('Bu haftaki denemen','This week’s attempt')} · ${d.kat}/${HAFTA732.N} · ${d.p} ${T('puan','points')}`:LANET730.ad(y.l);},bitti:()=>!!HAFTA732.deneme(),sec:()=>[],git:()=>HAFTA732.basla(),tablo:()=>HAFTA732.pano(),yaris:1},
  sefer:{n:T('Haftalık Sefer','Weekly Expedition'),d:T('Herkes aynı katta: hız, temizlik ve hasar puan olur.','Everyone on the same floor: speed, clearing and damage make the score.'),ok:()=>!gateLocked27('x:sefer'),kilit:T('12. seviyede','At level 12'),
   bilgi(){const s=SFS();return `${T('Haftalık rekorun','Your weekly best')} · ${s.best||'—'}`;},sec:()=>[],git(){sfStart();return true;},tablo:()=>openX('sefer'),yaris:1},
  cukur:{n:T('Çukur','The Pit'),d:T('Dört dakikada hedefe ulaş, kademe atla. Ödülü demir.','Reach the target in four minutes to climb a rank. Pays iron.'),ok:kabusOk,kilit:T('7. seviyede','At level 7'),
   bilgi(){const p=ch25();return `${T('Kademe','Rank')} ${p.pit} · ${60+p.pit*12} ${T('öldürme','kills')}`;},sec:()=>[],git(){if(RUN25.pit)return false;const k=ch25().pit;U.cuk=k;enterFloor(Math.min(MAXFLOOR,2+k));return true;}},
  sinav:{n:T('Sınav','The Trial'),d:T('Üç kat üst üste, ölürsen biter. Her katta bir nimet ya da lanet.','Three floors in a row, death ends it. A boon or a curse on each floor.'),ok:kabusOk,kilit:T('7. seviyede','At level 7'),
   bilgi:()=>`${T('Kat','Floors')} ${sinavKat()}–${sinavKat()+2}`,sec:()=>[['0',T('Seçerek','You choose')],['1',T('Kaos · rastgele','Chaos · random')]],git(s){if(RUN25.trial)return false;RUN25.trial={f:0,chaos:s==='1'};enterFloor(sinavKat());return true;}}};
 function in_(k,s){const q=KOSU[k];if(!q||!q.ok())return false;if(NET.on&&k!=='cukur'&&k!=='sinav'){msg(T('Bu iniş tek kişiliktir. Önce partiden ayrıl.','This descent is solo. Leave the party first.'));sfx('ui_err');return false;}
  if(q.bitti&&q.bitti()){msg(T('Bu haftanın denemesini kullandın.','You have used this week’s attempt.'));sfx('ui_err');return false;}
  const o=q.sec(),x=o.find(a=>a[0]===String(s)&&!a[2])||o.find(a=>!a[2]);closePanel();return q.git(x?x[0]:undefined);}
 /* paneldeki küçük kafes: yük arttıkça zincir uzar, asılan taş kancada görünür */
 function resim(){const e=etki(),y=Math.min(34,e.yuk*1.9),y0=U.yk==null?y:U.yk,L=lanetOk()?R0().l.length:0,c=ct63().k;U.yk=y;
  const kan=(x,d)=>`<path d="M${x} 88v7" stroke="#8c734b" stroke-width="2"/>${d||''}`;
  return `<svg class="k765c" viewBox="0 0 150 170" aria-hidden="true" style="--a:${y0-y}px"><path d="M75 -40V${46+y}" stroke="#b89b6a" stroke-width="4" stroke-dasharray="7 4"/><g transform="translate(0 ${y})"><g class="k765g2"><path d="M40 60Q75 28 110 60" fill="none" stroke="#8c734b" stroke-width="4"/><path d="M32 60H118M34 128H116M40 60V128M57 60V128M75 60V128M93 60V128M110 60V128" fill="none" stroke="#6d5a45" stroke-width="4"/><path d="M28 88H122" stroke="#8c734b" stroke-width="4"/>
   ${kan(38,P.tier>0?`<path d="M30 95h16l4 13-6 13H32l-6-13z" fill="${P.tier>2?'#8a3220':P.tier>1?'#9a5a2e':'#7f7262'}" stroke="#ffad86" stroke-width="1.5"/><path d="M38 100v14" stroke="#ffad86" stroke-width="3"/>`:'')}${kan(63,c!=='yok'?`<circle cx="63" cy="106" r="11" fill="${c==='kapak'?'#8a5a3a':'#b0a080'}" stroke="#d4ba8a" stroke-width="1.5"/><circle cx="63" cy="106" r="5" fill="${c==='kapak'?'#3a1a12':'#6b9494'}"/>`:'')}${kan(88,ch25().nm&&kabusOk()?'<path d="M77 104a11 11 0 0 1 22 0v8l-5 3v6H82v-6l-5-3z" fill="#3a1c1e" stroke="#c0452c" stroke-width="1.5"/><path d="M83 106h4M90 106h4" stroke="#ff7a50" stroke-width="3"/>':'')}${kan(113,Array.from({length:L},(_,i)=>`<path d="M${107+(i%2)*2} ${95+i*12}h10l3 6-4 5h-9l-3-5z" fill="#57505e" stroke="#a79ab4" stroke-width="1.2"/>`).join(''))}</g></g></svg>`;}
 /* ---------- panel: 626'nın iniş paneline eklenir ---------- */
 const dug=(k,v,t,c,off)=>`<button type="button" class="${c||''}" data-k765="${k}:${v}" ${off?'disabled':''}>${t}</button>`;
 function asHTML(){const e=etki(),t=TIERS[P.tier]||TIERS[0],c=ct63().k,nm=ch25().nm,r=R0(),son=(P.tier||0)+1>=P.tiersOpen,nx=TIERS[(P.tier||0)+1];
  const kn=(ad,alt,ic)=>`<div class="k765k"><b>${ad}</b><div class="k765d">${ic}</div><small>${alt}</small></div>`;
  let h=`<div class="k765h"><h3>${T('Kafese as','Hang on the cage')}</h3><span>${T('yük','load')} <b>${e.yuk}</b></span></div><div class="k765e"><span>${T('Düşman canı','Enemy life')} <b>×${N(e.hp)}</b></span><span>${T('Vuruşu','Their blows')} <b>×${N(e.dmg)}</b></span><span>${T('Ganimet','Loot')} <b>×${N(e.drop)}</b></span></div>`;
  h+=kn(T('Kademe taşı','Tier stone'),son&&nx?esc(T(nx.rq||'Üst kademe kapalı.','The next tier is still locked.')):`${T('Direnç','Resistance')} ${t.res}% · ${T('tecrübe','experience')} ×${N(t.xp)}`,dug('t','-1','−','k765s',!(P.tier>0))+`<strong>${esc(t.n)}</strong>`+dug('t','1','+','k765s',son||!nx));
  if(muhurOk())h+=kn(T('Mühür','Seal'),c==='yok'?T('Kese her zamanki gibi.','The purse stays as it is.'):`${T('Kese','Purse')} ×${N(CT63[c].kese)} · ${T('ganimet','loot')} +%${CT63[c].wq}${c==='kapak'?' · '+T('ölürsen bulduğunun yarısı yanar','die and half your finds burn'):''}`,[['yok',T('Yok','None')],['konsey',T('Konsey','Council')],['kapak',T('Kapakçı','Lidkeeper')]].map(([k,n])=>dug('m',k,n,c===k?'on':'')).join(''));
  if(kabusOk())h+=kn(T('Kâbus taşı','Nightmare stone'),T('Can +%60, vuruş +%40. Her ölü altın, arada ganimet bırakır.','Life +60%, blows +40%. Each kill drops gold, sometimes loot.'),dug('n','1',nm?T('Asılı','Hung'):T('As','Hang'),nm?'on':''));
  if(lanetOk())h+=kn(`${T('Lanet taşı','Curse stone')} ${r.l.length}/${MAXL}`,r.l.length?LANET730.ad(r.l)+` · ${T('ganimet','loot')} +%${LANET730.yuk(r.l)*PAY}`:T('Kaleye dönene kadar seninle. Yükü ganimete eklenir.','With you until you return. Its load adds to your loot.'),dug('l','ac',U.sec?T('Kapat','Close'):T('Seç','Choose'),U.sec?'on':''))
   +(U.sec?`<div class="k765l">${Object.keys(LANET730.L).map(k=>{const l=LANET730.L[k];return dug('c',k,`<b>${l.n}</b><span>${l.d}</span><em>${T('yük','load')} ${l.y}</em>`,r.l.includes(k)?'on':'');}).join('')}</div>`:'');
  return h;}
 function koHTML(){const K=Object.keys(KOSU),ac=K.filter(k=>KOSU[k].ok()),kp=K.filter(k=>!KOSU[k].ok()&&KOSU[k].kilit);if(!ac.includes(U.k))U.k='';const q=KOSU[U.k];
  let h=`<div class="k765h"><h3>${T('Başka bir iniş','Another descent')}</h3></div>`;if(ac.length)h+=`<div class="k765r">${ac.map(k=>dug('r',k,KOSU[k].n,U.k===k?'on':'')).join('')}</div>`;
  if(q){const o=q.sec(),b=q.bitti&&q.bitti(),i=q.bilgi();h+=`<div class="k765q"><p>${q.d}${i?`<br><small>${i}</small>`:''}${q.yaris&&(ch25().nm||R0().l.length)?`<br><small>${T('Yarışta Kâbus ve lanet taşları sayılmaz.','Nightmare and curse stones do not count in a race.')}</small>`:''}</p><div class="k765g">${(o.length?o:[['','↓ '+T('İn','Descend')]]).map(([v,n,x])=>dug('g',v,(o.length?'↓ ':'')+n,'k765go',b||x)).join('')}${q.tablo?dug('b','1',T('Tablo','Board')):''}</div></div>`;}
  if(kp.length)h+=`<p class="k765n">${kp.map(k=>`${KOSU[k].n} · ${KOSU[k].kilit.toLowerCase()}`).join('<br>')}</p>`;
  return h;}
 function bas(k,v){if(k==='t')kademe(+v);else if(k==='m')muhur(v);else if(k==='n')kabus();else if(k==='c')lanet(v);else if(k==='l'){U.sec=!U.sec;sfx('ui_tab');}else if(k==='r'){U.k=U.k===v?'':v;sfx('ui_tab');}
  else if(k==='g'){in_(U.k,v);return;}else if(k==='b'){const q=KOSU[U.k];if(q&&q.tablo){closePanel();after(.05,q.tablo);}return;}
  U.y=document.getElementById('pBody')?.scrollTop||0;renderPanel();}
 function ekle(B,panel){const core=B.querySelector('.w626core'),deck=B.querySelector('.w626deck');if(!core||!deck)return false;const eskiT=B.querySelector('.w626tier'),eskiR=B.querySelector('.w626race');if(!eskiT||!eskiR)return false;
  const a=document.createElement('section'),b=document.createElement('section');a.className='k765as';b.className='k765in';a.innerHTML=asHTML();b.innerHTML=koHTML();
  /* haftalık derinlik tablosu en altta, katlı durur */const t=document.createElement('section');t.className='k765tb';eskiT.remove();deck.insertBefore(a,eskiR);deck.insertBefore(b,eskiR);deck.insertBefore(t,eskiR);t.appendChild(eskiR);panel.classList.add('kafes765');U.son=[a,b];const ar=B.querySelector('.w626art');if(ar)ar.insertAdjacentHTML('beforeend',resim());
  for(const s of [a,b])s.querySelectorAll('[data-k765]').forEach(d=>d.onclick=()=>{const i=d.dataset.k765.indexOf(':');bas(d.dataset.k765.slice(0,i),d.dataset.k765.slice(i+1));});return true;}
 /* sıcak renderPanel sarılmaz: kuyu paneli çizilirken npcHTML çağrılır, ek bölüm aynı görevin sonunda (boyamadan önce) takılır */
 let bek=0;function tak(){bek=0;try{const p=document.getElementById('panel'),B=document.getElementById('pBody');if(!p||!B)return;if(p.classList.contains('inis997'))return;/* 997 kendi çizer */if(!(PANEL==='npc'&&NPCK==='wp'&&p.classList.contains('well626')&&on()&&acikP()&&!guestNet())){p.classList.remove('kafes765');return;}
   if(B.querySelectorAll('.k765as').length)return;ekle(B,p);if(U.y!=null){B.scrollTop=U.y;U.y=null;}}catch(e){console.warn('765 panel',e);}}
 {const _nh=npcHTML;npcHTML=function(){if(NPCK==='wp'&&!bek){bek=1;queueMicrotask(tak);}return _nh.apply(this,arguments);};}
 {const _cp=closePanel;closePanel=function(){U.sec=false;U.yk=null;document.getElementById('panel')?.classList.remove('kafes765');return _cp.apply(this,arguments);};}
 function ac(k){if(k&&KOSU[k]){U.k=k;U.iste=1;}openNpc('wp');}
 /* ---------- eski kapılar ---------- */
 {const _on=openNpc;openNpc=function(k){if(k==='tier'&&on()&&acikP()&&Z===TOWN){arguments[0]='wp';return _on.call(this,'wp');}return _on.apply(this,arguments);};}
 {const _cb=ctBtn63;ctBtn63=function(){if(!on())return _cb.apply(this,arguments);const b=IN63.btn;if(b&&b.style.display!=='none')b.style.display='none';};}
 {const t0=XP.ch25.tabs.slice(),gz=new Set(['nm','pit','tr']);Object.defineProperty(XP.ch25,'tabs',{configurable:true,enumerable:true,get:()=>on()?t0.filter(x=>!gz.has(x[0])):t0});
  const _h=XP.ch25.html;XP.ch25.html=function(){if(on()&&gz.has(PTAB))PTAB='ses';return _h.apply(this,arguments);};}
 const HUB={sefer:null,ch:null};
 function hub(){const a=on();for(const c of HUB26){if(c[0]==='mac'){const i=c[2].findIndex(x=>x[0]==='x:sefer');if(a&&i>=0)HUB.sefer=[i,c[2].splice(i,1)[0]];else if(!a&&i<0&&HUB.sefer)c[2].splice(HUB.sefer[0],0,HUB.sefer[1]);
    const m=c[2].find(x=>x[0]==='x:ch25');if(m){if(HUB.ch==null)HUB.ch=m[3];m[3]=a?'Oturum hedefleri, Dalgalar, in patronu, şöhret, haraç':HUB.ch;}}
   if(c[0]==='esy'){const i=c[2].findIndex(x=>x[0]==='x:pazar734');if(a&&i<0&&XP.pazar734)c[2].push(['x:pazar734','⚖','Pazar','Oyuncular arası alım satım']);else if(!a&&i>=0)c[2].splice(i,1);}}
  const g=G27['x:sefer'];if(g)g[2]=a?T('Kale · Kül Kuyusu','Keep · Ash Well'):t27('Menü','Menu');}
 {const _gn=gateName27;gateName27=function(id){return id==='x:sefer'&&on()?['⛺',T('Haftalık sefer','Weekly expedition'),'']:_gn.apply(this,arguments);};}
 {const _ho=hubOpen26;hubOpen26=function(id){if(id==='x:sefer'&&on()&&Z===TOWN&&!gateLocked27(id)){ac('sefer');return;}return _ho.apply(this,arguments);};}
 {const _sh=setHTML;setHTML=function(){let h=_sh.apply(this,arguments);if(on())h=h.replace(/<div class="li"><span>[^<]*<\/span><button class="btn sm" data-b730="1">[^<]*<\/button><\/div>/,'');const a=!(SET.kafes765===false);
  return h+`<div class="li"><span>${T('Kafese as','Hang on the cage')}<br><small style="opacity:.7">${T('Zorluk ve özel inişler kuyunun başında. Kapatırsan eski düğmeler döner.','Difficulty and special descents at the well. Off brings the old buttons back.')}</small></span><button class="btn sm${a?' pri':''}" data-b765="1">${a?T('Açık','On'):T('Kapalı','Off')}</button></div>`;};}
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-b765]')){SET.kafes765=SET.kafes765===false;saveSet();hub();taslar();renderPanel();}});
 function kisiler(){for(const it of TOWN.inter){if(it.k765)continue;if(it.kind==='npc3'&&/^Rhovan/.test(it.label||'')||it.kind==='levha732'){it.k765=1;const a0=it.act,k=it.kind==='levha732'?'':'sefer';it.act=function(){if(!on()||!acikP()||k&&gateLocked27('x:sefer'))return a0.apply(this,arguments);sfx('ui_tab');ac(k);};}}}
 /* ---------- kural: Kâbus ve lanet taşları ---------- */
 const yarisMi=()=>!!(YOL730.var||YOL730.S.want||U.yar||typeof SFR!=='undefined'&&SFR&&SFR.z===Z);
 function kabusKur(z){if(!z||!z.nm25||z.nm765||guestNet())return 0;z.nm765=1;let n=0;for(const e of z.enemies)if(!e.dead&&!e.nm25&&!e.ally&&!e.neutral&&!e.summon){e.max*=1.6;e.hp*=1.6;e.nm25=1;n++;}return n;}
 {const _fs=floorStart25;floorStart25=function(){const p=ch25(),nm=p.nm,y=on()&&yarisMi();if(y)p.nm=false;try{return _fs.apply(this,arguments);}finally{if(y)p.nm=nm;if(on())kabusKur(Z);}};}
 /* yükleme kartı (297) katı bir sonraki kareye bıraktığı için kaleden başlayan Sefer kaleyi "kat" sanıp hemen bitiyor, Çukur da kaleye bağlanıyordu: ikisi kat kurulunca başlar */
 {const _ss=sfStart;sfStart=function(){if(!on()||NET.on&&NET.peers.length)return _ss.apply(this,arguments);U.yar=1;const r=_ss.apply(this,arguments);if(SFR&&SFR.z===TOWN){U.sf=SFR;SFR=null;sfHud();}return r;};}
 ON.add('floor',()=>{const z=Z;if(z===TOWN)return;
  if(U.sf){const f=U.sf;U.sf=null;if(z.floor===sfFloor(f.w)){SFR=Object.assign(f,{z,t0:performance.now(),dmg:0,kills:0,deaths:0,tot:Math.max(1,z.enemies.filter(e=>!e.dead&&!e.summon).length),fin:0});z.sefer=1;sfHud();}}
  if(U.cuk){const k=U.cuk;U.cuk=0;RUN25.pit={z,t:240,k:0,need:60+k*12,tier:k};if(k>=5){z.nm25=1;kabusKur(z);}after(.6,()=>{if(Z===z)banner(T('Çukur · Kademe ','The Pit · Rank ')+k,T('4 dk içinde ','')+RUN25.pit?.need+T(' öldürme',' kills in 4 minutes'));});}
  U.yar=0;},-5000,'kafes765b');
 ON.add('preFloor',()=>{try{if(on()&&P&&Z===TOWN){const l=lanetOk()?R0().l:[];P.ktr765=l.length?{l:l.slice(),inD:0}:null;}}catch(e){}return undefined;},5000,'kafes765i');
 ON.add('floor',()=>{const z=Z,k=P&&P.ktr765;if(!on()||!k||!Array.isArray(k.l)||!k.l.length||!realFloor(z)||yarisMi()||z.prolog10||NET.on)return;
  if(z.ktz765)return;z.ktz765=1;LANET730.kat(z,k.l);z.wq=(z.wq||0)+LANET730.yuk(k.l)*PAY;if(!k.inD){k.inD=1;after(1.6,()=>{if(Z===z)banner(T('Lanet taşları','Curse stones'),LANET730.ad(k.l));});}},-119,'kafes765');
 /* ---------- kuyudaki kafes ---------- */
 const G={z:null,k:null,t:null,zn:null,y:0,h:0,sal:0,sT:0,ilk:0};
 const X=K21.cx,Q=K21.cz,OL=1.28,ACI=[-1.05,-.38,.38,1.05],r1=1.35;
 function kafesGeo(){const L=[[RG.cyl,0,-.42,0,1.28,.08,1.28,0x3a2a1c],[RG.tor,0,1.36,0,1.36,1.36,.6,0x5a5048,1.5708]];for(let i=0;i<12;i++){const a=i*Math.PI/6,s=Math.sin(a),c=Math.cos(a);L.push([RG.cyl,s*r1,.45,c*r1,.035,1.75,.035,0x4c4640]);for(const y of [-.38,1.32])L.push([RG.box,s*r1,y,c*r1,.74,.09,.09,0x5a5048,0,0,a]);}
  for(const a of ACI)L.push([RG.box,Math.sin(a)*1.5,1.12,Math.cos(a)*1.5,.05,.05,.34,0x7a6a50,0,0,a],[RG.box,Math.sin(a)*1.64,1.02,Math.cos(a)*1.64,.05,.22,.05,0x7a6a50]);return KIR718.paint(L);}
 function tasGeo(){const L=[],p=(i,y)=>[Math.sin(ACI[i])*1.64,y,Math.cos(ACI[i])*1.64],t=P.tier||0;
  if(t>0){const[x,y,z]=p(0,.66),s=Math.min(.34,.2+t*.03);L.push([RG.box,x,y,z,s*1.5,s*1.9,s*1.1,t>2?0x8a3220:t>1?0x7a4a2a:0x6f6558,0,.12,ACI[0]],[RG.box,x,y,z+.02,s*.5,s*1.2,s*1.2,0xffa060,0,.12,ACI[0]]);}
  const c=ct63().k;if(c!=='yok'&&muhurOk()){const[x,y,z]=p(1,.72);L.push([RG.cyl,x,y,z,.24,.08,.24,c==='kapak'?0x8a5a3a:0xb0a080,1.5708],[RG.cyl,x,y,z+.05,.13,.06,.13,c==='kapak'?0x3a1a12:0x6B9494,1.5708]);}
  if(ch25().nm&&kabusOk()){const[x,y,z]=p(2,.68);L.push([RG.sph,x,y,z,.24,.3,.22,0x2a1416],[RG.sph,x-.08,y+.04,z+.17,.05,.06,.05,0xd04a2a],[RG.sph,x+.08,y+.04,z+.17,.05,.06,.05,0xd04a2a]);}
  if(lanetOk())R0().l.forEach((k,i)=>{const[x,y,z]=p(3,.84-i*.3),y0=LANET730.L[k].y;L.push([RG.box,x,y,z,.16+y0*.04,.2,.16+y0*.03,0x4a4450,.3*i,.4*i,ACI[3]+i]);});
  return L.length?KIR718.paint(L):null;}
 const M4=new THREE.Matrix4(),V0=new THREE.Vector3(),V1=new THREE.Vector3(),VU=new THREE.Vector3(0,1,0),QQ=new THREE.Quaternion(),VS=new THREE.Vector3();
 function zincir(){const m=G.zn;if(!m)return;for(let i=0;i<4;i++){const a=Math.PI/4+i*Math.PI/2;V0.set(X+Math.sin(a)*4.55,1.66,Q+Math.cos(a)*4.55);V1.set(X+Math.sin(a)*r1*OL,1.36*OL-.1+G.y,Q+Math.cos(a)*r1*OL);VS.subVectors(V1,V0);const l=VS.length();QQ.setFromUnitVectors(VU,VS.normalize());V0.add(V1).multiplyScalar(.5);M4.compose(V0,QQ,VS.set(.055,l,.055));m.setMatrixAt(i,M4);}m.instanceMatrix.needsUpdate=true;}
 function kurK(){const z=TOWN;if(!z||!z.group||!z.wellEntry21)return;G.z=z;const g=G.k=new THREE.Group();g.position.set(X,0,Q);g.scale.setScalar(OL);g.userData.k21=1;g.userData.keep12=1;g.add(new THREE.Mesh(kafesGeo(),KIR718.mt()));z.group.add(g);
  G.zn=new THREE.InstancedMesh(RG.box,new THREE.MeshLambertMaterial({color:0x4a433c}),4);G.zn.frustumCulled=false;G.zn.userData.k21=1;G.zn.userData.keep12=1;z.group.add(G.zn);G.t=null;taslar();G.y=G.h;yaz();zincir();}
 function taslar(){if(!G.k)return;const v=on();G.k.visible=v;G.zn.visible=v;if(!v)return;if(G.t){G.k.remove(G.t);G.t.geometry.dispose&&G.t.geometry.dispose();G.t=null;}const q=tasGeo();if(q){G.t=new THREE.Mesh(q,KIR718.mt());G.k.add(G.t);}G.h=-Math.min(.62,etki().yuk*.035);G.imza=imza();}
 const imza=()=>[P.tier||0,ct63().k,ch25().nm?1:0,R0().l.join()].join('|');
 function yaz(){G.k.position.y=G.y-.1;G.k.rotation.z=G.sal>.01?Math.sin(G.sT*7)*.05*G.sal:0;}
 let tk=1;XTICK.push(dt=>{if(!P||MODE!=='play')return;if((tk-=dt)<=0){tk=.5;const z=Z;
    if(z===TOWN){if(G.z!==TOWN||G.k&&!G.k.parent){G.k=null;try{kurK();}catch(e){G.z=TOWN;console.warn('765 kafes',e);}}else if(G.k&&G.imza!==imza())taslar();kisiler();ctBtn63(false);
     if(P.ktr765){if(P.ktr765.inD)P.ktr765=null;else{P.ktr765.b=(P.ktr765.b||0)+.5;if(P.ktr765.b>14)P.ktr765=null;}}if(LANET730.z&&!YOL730.var)LANET730.birak();}
    else if(on()&&z&&z.nm25&&!z.nm765)kabusKur(z);}
   if(Z===TOWN&&G.k&&(Math.abs(G.y-G.h)>.002||G.sal>.01)){G.sT+=dt;G.y+=(G.h-G.y)*Math.min(1,dt*5);G.sal*=Math.max(0,1-dt*2.2);if(G.sal<=.01)G.sal=0;yaz();zincir();}});
 try{hub();}catch(e){console.warn('765 menü',e);}
 return{on,U,G,KOSU,resim,etki,kademe,muhur,kabus,lanet,in_,ac,kabusKur,asHTML,koHTML,sinavKat,rec:R0,MAXL,PAY,hub,bas,acikP,kabusOk,lanetOk,muhurOk,N};})();
