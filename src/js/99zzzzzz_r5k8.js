/* ================= K8 · Kayıt/online sağlamlık + oynanış (kalanlar; B31 B33 B34 → R1, C41 C46 → R4, C44 zaten vardı)
   C43 Uber Nişanı harcanır: 5 nişan → seçili mitik eşya aynı yuvada yeniden atılır (Uber Sunağı).
   C47 Kodeks → Beceri gücü: "5 hedefte" sütunu + sınıflar arası karşılaştırma.
   C48 Haftalık sezon görevleri: her hafta 3 görev (öldür / kat / patron), ödül Kül Kristali (sezon puanı).
   C36 Üs tezgâhı: ocak yanında Tezgâh + Örs → Ocak İksiri, Bileme Taşı, Sur Onarım Kiti.
   C37 Açık dünyada soğuk göstergesi: gece düşer, ocak/meşale yanında dolar, sıfırda yavaş can kaybı; zindanda kapalı.
   C45 Hızlı mesaj (parti): Buraya / Yardım / İksir yok / Patron · 4 sn bekleme; lider aktarır.
   B32 Kül Kuyusu ve Uber parti oylamasıyla birlikte girilir (konuklar lideri izler). Sefer liderlik tablosu yüzünden tek kişilik kalır. ================= */
PERSIST.push('ubSp14','wq14','whet14');

/* ---- C43 Uber Nişanı ---- */
function ubLeft14(){return Math.max(0,(P.uber12||0)-(P.ubSp14||0));}
function ubMyth14(){const L=[];for(const s in P.eq){const it=P.eq[s];if(it&&it.rar===5)L.push({it,w:'eq',s});}(P.inv||[]).forEach((it,i)=>{if(it&&it.rar===5)L.push({it,w:'inv',i});});return L;}
function ubReroll14(k){const L=ubMyth14(),o=L[k];if(!o||ubLeft14()<5)return;const old=o.it;let nw;try{nw=makeMythic(Math.max(old.il||0,(P.lvl||1)+5),old.slot,P.cls);}catch(e){return;}if(!nw)return;
 if(o.w==='eq')P.eq[o.s]=nw;else P.inv[o.i]=nw;P.ubSp14=(P.ubSp14||0)+5;try{calcStats();}catch(e){}try{sfx('unique');}catch(e){}banner('Nişan harcandı',esc(old.name||'')+' → '+esc(nw.name||''));try{save();}catch(e){}openUber12();}
{const _ou=openUber12;openUber12=function(){const r=_ou.apply(this,arguments);try{const c=document.querySelector('#rcO .rcw');if(!c)return r;const L=ubMyth14(),n=ubLeft14();
  const d=document.createElement('div');d.className='ub14';d.innerHTML=`<b>Uber Nişanı: ${n}</b> · 5 nişan → seçili mitiği aynı yuvada yeniden at`+(L.length?`<div class="ub14l">${L.map((o,i)=>`<button class="btn sm" data-ub14="${i}" ${n>=5?'':'disabled'}>${esc(o.it.name||'Mitik')}${o.w==='eq'?' ●':''}</button>`).join('')}</div>`:'<div style="opacity:.7">Elinde mitik eşya yok.</div>');
  const row=c.querySelector('.row');c.insertBefore(d,row);d.querySelectorAll('[data-ub14]').forEach(b=>b.onclick=()=>{const L2=ubMyth14(),o=L2[+b.dataset.ub14];if(o&&confirm(`${o.it.name} yeniden atılsın mı? (5 Uber Nişanı)`))ubReroll14(+b.dataset.ub14);});}catch(e){console.warn('ub14',e);}return r;};}

/* ---- C47 beceri gücü: 5 hedef + sınıflar arası ---- */
function skPow14(cls){const L=[];for(const k of((CLASSES[cls]||{}).sk||[])){const sk=SKILLS[k];if(!sk)continue;let s;try{s=skillInst(k);}catch(e){continue;}if(!s||!s.pk)continue;let h=0;for(const el of ELS)h+=s.pk[el]||0;
  const cr=Math.min(1,(s.crit||0)/100),hit=h*(1+cr*((ST.critM||1.5)-1)),per=s.atk?1/(1.45*(s.rate||1)):1/(s.rate||1),cyc=Math.max(per,(sk.cd||0)*(s.cdM||1)*(1-(ST.cdr||0)/100));
  const area=/area|aoe/.test((sk.tags||[]).join(','))||['arc','circle','cone','ground','line'].includes(sk.a);const dps=hit/Math.max(.05,cyc);L.push({k,n:sk.n,lv:sk.lvl||1,hit,dps,d5:area?dps*5:dps,area,own:(P.load||[]).includes(k)});}return L;}
{const _cx=XP.codex,_h=_cx.html;_cx.html=function(){const h=_h.apply(this,arguments);if((PTAB||'c')!=='sk12')return h;try{const L=skPow14(P.cls).sort((a,b)=>b.d5-a.d5);if(!L.length)return h;const mx=L[0].d5||1,f=x=>Math.round(x).toLocaleString('tr');
  const t1=`<table class="sk14"><tr><td>Beceri</td><td>Sv</td><td>Vuruş</td><td>Tek hedef/sn</td><td>5 hedefte/sn</td><td></td></tr>${L.map(x=>`<tr><td>${x.own?'● ':''}${esc(x.n)}${x.area?' <small>(alan)</small>':''}</td><td>${x.lv}</td><td>${f(x.hit)}</td><td>${f(x.dps)}</td><td>${f(x.d5)}</td><td style="width:22%"><i style="width:${Math.round(x.d5/mx*100)}%"></i></td></tr>`).join('')}</table>`;
  const C=Object.keys(CLASSES).filter(c=>!CLASSES[c].hide).map(c=>{const S=skPow14(c);if(!S.length)return null;const b1=S.reduce((a,x)=>x.dps>a.dps?x:a,S[0]),b5=S.reduce((a,x)=>x.d5>a.d5?x:a,S[0]);return{c,n:CLASSES[c].n||c,b1,b5};}).filter(Boolean);
  const t2=C.length>1?`<h3 style="margin-top:12px">Sınıflar arası (senin donanım ve pasiflerinle, tahmini)</h3><table class="sk14"><tr><td>Sınıf</td><td>En iyi tek hedef</td><td>/sn</td><td>En iyi 5 hedef</td><td>/sn</td></tr>${C.map(o=>`<tr${o.c===P.cls?' style="color:#ffc070"':''}><td>${esc(o.n)}</td><td>${esc(o.b1.n)}</td><td>${f(o.b1.dps)}</td><td>${esc(o.b5.n)}</td><td>${f(o.b5.d5)}</td></tr>`).join('')}</table><small style="opacity:.7">Başka sınıfın becerileri senin silahınla hesaplanır; yalnız kaba kıyas içindir.</small>`:'';
  return h.replace(/<table[\s\S]*<\/table>/,t1+t2);}catch(e){return h;}};}

/* ---- C48 haftalık sezon görevleri ---- */
function WQ14(){const w=weekNo();let q=P.wq14;if(!q||q.w!==w){q=P.wq14={w,k:0,f:0,b:0,got:[0,0,0],all:0};}return q;}
function wqDef14(){const w=weekNo();return[{k:'k',n:'Düşman öldür',t:200+(w%4)*50,r:40},{k:'f',n:'Zindan katı in',t:6+(w%3)*2,r:40},{k:'b',n:'Patron yen',t:2+(w%2),r:50}];}
function wqChk14(){const q=WQ14(),D=wqDef14();D.forEach((d,i)=>{if(!q.got[i]&&q[d.k]>=d.t){q.got[i]=1;const S=S1();S.kr+=d.r;S.krT+=d.r;try{ntfMid10('Haftalık görev: '+d.n+' · +'+d.r+' Kül Kristali','#ff9a50');}catch(e){msg('Haftalık görev tamam: +'+d.r+' Kül Kristali');}try{sfx('crystal');}catch(e){}}});
 if(!q.all&&q.got.every(Boolean)){q.all=1;const S=S1();S.kr+=30;S.krT+=30;try{banner('Haftalık görevler tamam','+30 Kül Kristali');}catch(e){}}}
{const _ke=killEnemy;killEnemy=function(e){const was=e&&e.dead;const r=_ke.apply(this,arguments);try{if(e&&!was&&e.dead&&!e.summon&&!e.ally&&P&&Z&&Z.kind!=='town'&&!Z.train){const q=WQ14();q.k++;if(e.boss)q.b++;wqChk14();}}catch(x){}return r;};}
{const _ef=enterFloor;enterFloor=function(){const z0=Z;const r=_ef.apply(this,arguments);try{if(Z&&Z!==z0&&Z.kind==='dungeon'&&!Z.train){WQ14().f++;wqChk14();}}catch(e){}return r;};}
function wqHTML14(){const q=WQ14(),D=wqDef14(),nx=Math.ceil(7-((Date.now()/864e5+3)%7));
 return`<div class="wq14"><b>Haftalık görevler</b> <small>yenilenmeye ${nx} gün · hepsi: +30 bonus</small>${D.map((d,i)=>`<div class="wq14r${q.got[i]?' ok':''}"><span>${d.n}</span><i><u style="width:${Math.min(100,Math.round(q[d.k]/d.t*100))}%"></u></i><em>${Math.min(q[d.k],d.t)}/${d.t}</em><b>${q.got[i]?'✓':'+'+d.r}</b></div>`).join('')}</div>`;}
{const _s=XP.s1.html;XP.s1.html=function(){const h=_s.apply(this,arguments);try{return wqHTML14()+h;}catch(e){return h;}};}

/* ---- C36 üs tezgâhı ---- */
MATS.kit14={n:'Sur Onarım Kiti',c:'#c8a070'};
const TZ14=[
 {k:'iks',n:'Ocak İksiri',d:'Can ve mana iksirlerini tam doldurur.',c:{odun:8,tas:4},go(){P.fl=[P.flMax||3,P.flMax||3];msg('İksirler doldu');}},
 {k:'bil',n:'Bileme Taşı',d:'10 dakika +%12 fiziksel hasar (Örs).',c:{tas:6,demir:3},go(){P.whet14=Date.now()+6e5;try{calcStats();}catch(e){}msg('Silah bilendi · 10 dk +%12 fiziksel');}},
 {k:'kit',n:'Sur Onarım Kiti',d:'Baskında sur canını onarır (baskınlar 2. aşamada). Depoda birikir.',c:{odun:12,tas:10,demir:2},go(){P.mats.kit14=(P.mats.kit14||0)+1;msg('Sur Onarım Kiti üretildi · '+P.mats.kit14);}}];
function tezOpen14(){const b=typeof bget11==='function'&&bget11();if(!b){msg('Tezgâh üssünde, ocağın yanında');return;}
 const has=k=>P.mats[k]||0,cs=c=>Object.keys(c).map(k=>`${c[k]} ${(MATS[k]&&MATS[k].n)||k} <small style="opacity:.6">(${has(k)})</small>`).join(' · ');
 modal(`<div class="rcw" style="max-width:520px;border-color:#ffa04088"><small>ÜS · TEZGÂH + ÖRS</small><h3>Üretim</h3>
  ${TZ14.map(r=>`<div class="tz14"><div><b>${r.n}</b><span>${r.d}</span><small>${cs(r.c)}</small></div><button class="btn sm pri" data-tz14="${r.k}" ${hasM11(r.c)?'':'disabled'}>Üret</button></div>`).join('')}
  ${P.whet14>Date.now()?`<p style="color:#ffc070">Bileme: ${Math.ceil((P.whet14-Date.now())/6e4)} dk kaldı</p>`:''}
  <div class="row" style="gap:8px;margin-top:10px;justify-content:center"><button class="btn" data-tz14b>Ocağa dön</button><button class="btn" data-tz14x>Kapat</button></div></div>`,o=>{
  o.querySelectorAll('[data-tz14]').forEach(x=>x.onclick=()=>{const r=TZ14.find(q=>q.k===x.dataset.tz14);if(!r||!hasM11(r.c))return;payM11(r.c);r.go();try{sfx('craft');}catch(e){}try{save();}catch(e){}tezOpen14();});
  o.querySelector('[data-tz14b]').onclick=()=>baseOpen11('ocak');o.querySelector('[data-tz14x]').onclick=modalClose;});}
{const _bo=baseOpen11;baseOpen11=function(){const r=_bo.apply(this,arguments);try{const t=document.querySelector('#rcO [data-b11t]');if(t&&!document.querySelector('#rcO [data-tz14o]')){const x=document.createElement('button');x.className='btn sm';x.dataset.tz14o=1;x.textContent='Tezgâh';x.onclick=tezOpen14;t.parentNode.appendChild(x);}}catch(e){}return r;};}
{const _gs=gatherStats;gatherStats=function(){const s=_gs.apply(this,arguments);try{if(P&&P.whet14>Date.now())s.physP=(s.physP||0)+12;}catch(e){}return s;};}
{let on=0;setInterval(()=>{if(!P)return;const a=P.whet14>Date.now()?1:0;if(a!==on){on=a;try{calcStats();}catch(e){}if(!a&&P.whet14)msg('Bileme etkisi bitti');}},1000);}

/* ---- C37 soğuk ---- */
const CO14={v:100,el:null,last:-1};
setInterval(()=>{if(typeof MODE==='undefined'||MODE!=='play'||!P||document.hidden)return;const w=Z&&Z.world&&!P.dead;if(!w){if(CO14.el&&CO14.last!==-1){CO14.el.classList.add('hide');CO14.last=-1;}CO14.v=100;return;}
 const st=.5;if(CO14.v<=0)P.hp=Math.max(1,P.hp-ST.maxHp*.006*st);
 let warm=false;const b=typeof bget11==='function'&&bget11();if(b&&Math.hypot(P.x-b.x,P.z-b.z)<(B11.R||7))warm=true;
 if(!warm&&Z.lights)for(const l of Z.lights){if(Math.abs(l.x-P.x)<3.5&&Math.abs(l.z-P.z)<3.5){warm=true;break;}}
 const n=(typeof WT!=='undefined'&&WT.night)||0;CO14.v=clamp(CO14.v+(warm?4:(n>.5?-.55*n:.35))*st,0,100);
 if(!CO14.el){const d=document.createElement('div');d.id='cold14';d.innerHTML='<span>❄</span><i><u></u></i>';($('#hud')||document.body).appendChild(d);CO14.el=d;}
 const q=Math.round(CO14.v/5);if(q!==CO14.last){CO14.last=q;CO14.el.classList.remove('hide');CO14.el.classList.toggle('lo',CO14.v<25);CO14.el.classList.toggle('warm',warm);CO14.el.querySelector('u').style.width=(q*5)+'%';CO14.el.title=CO14.v<=0?'Donuyorsun: ateş ya da ocak bul':'Sıcaklık';}},500);

/* ---- C45 hızlı mesaj ---- */
const QM14={L:[['📍','Buraya'],['🆘','Yardım'],['🧪','İksir yok'],['💀','Patron']],cd:0,el:null,on:-1};
function qmShow14(m){const n=QM14.L[m.i];if(!n)return;const me=m.by===P.name;msg(`<span style="color:#ffd070">${n[0]} ${esc(m.by||'?')}: ${n[1]}</span>`);
 try{if(!me&&m.zk===zoneKey())ringFx(m.x,m.z,m.i===1?0xff4030:0xffd070,.3,2.2,1.2);}catch(e){}try{if(!me)sfx('ping');}catch(e){}}
function qmSend14(i){if(!NET.on)return;const now=performance.now();if(now<QM14.cd){msg('Hızlı mesaj: biraz bekle');return;}QM14.cd=now+4000;
 const m={k:'qm14',i,by:P.name,x:Math.round(P.x*10)/10,z:Math.round(P.z*10)/10,zk:zoneKey()};try{if(NET.host)bcast(m);else if(NET.peers[0])sendP(NET.peers[0],m);}catch(e){}qmShow14(m);qmClose14();}
function qmClose14(){const w=document.getElementById('qmw14');if(w)w.remove();}
function qmOpen14(){if(document.getElementById('qmw14')){qmClose14();return;}const w=document.createElement('div');w.id='qmw14';w.innerHTML=QM14.L.map((x,i)=>`<button class="btn" data-qm14="${i}">${x[0]} ${x[1]}</button>`).join('');document.body.appendChild(w);
 w.querySelectorAll('[data-qm14]').forEach(b=>b.onclick=()=>qmSend14(+b.dataset.qm14));setTimeout(()=>{if(document.getElementById('qmw14'))qmClose14();},6000);}
setInterval(()=>{const on=NET.on&&NET.peers.some(p=>p.open)&&typeof MODE!=='undefined'&&MODE==='play'?1:0;if(on===QM14.on)return;QM14.on=on;if(!QM14.el){const b=document.createElement('button');b.id='qm14';b.textContent='💬';b.title='Hızlı mesaj (T)';b.onclick=qmOpen14;document.body.appendChild(b);QM14.el=b;}QM14.el.classList.toggle('hide',!on);if(!on)qmClose14();},1000);
addEventListener('keydown',e=>{if(e.repeat||e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;const w=document.getElementById('qmw14');if(w&&/^[1-4]$/.test(e.key)){qmSend14(+e.key-1);e.preventDefault();return;}if((e.key==='t'||e.key==='T')&&QM14.on===1){qmOpen14();e.preventDefault();}});
{const _rr=rcRecv;rcRecv=function(p,m){if(m&&m.k==='rq3'&&m.kind==='ku'){if(NET.host&&!NET.rc)rcStart(m.f||1,0,{kind:'ku',by:m.i,lead:m.n||rcName(m.i)});return true;}if(m&&m.k==='qm14'){if(NET.host)try{bcast(m,false,p);}catch(e){}qmShow14(m);return true;}return _rr.apply(this,arguments);};}

/* ---- B32 parti: Kül Kuyusu ve Uber birlikte ---- */
function party14(){return NET.on&&NET.peers.some(p=>p.open);}
{const _ek=enterKuyu;enterKuyu=function(d){if(party14()&&NET.host&&!NET.rcGo&&!NET.lock){rcAsk('ku',d);return;}if(party14()&&!NET.host&&!NET.lock){rcAsk('ku',d);return;}return _ek.apply(this,arguments);};}
{const _eu=enterUber12;enterUber12=function(){if(party14()&&!NET.rcGo&&!NET.lock){if(!NET.host){msg('Partide Uber\'i lider başlatır');return;}if(!uberOk12()){msg('Uber Sunağı 250. katı geçince açılır');return;}rcAsk('ub',MAXFLOOR);return;}return _eu.apply(this,arguments);};}
{const _go=rcGo;rcGo=function(R){if(R&&(R.kind==='ku'||R.kind==='ub')){NET.rcGo=1;try{if(R.kind==='ku')enterKuyu(R.f);else enterUber12();}catch(e){console.warn('rcGo14',e);}finally{NET.rcGo=0;}return;}return _go.apply(this,arguments);};}
{const _rt=rcTitle;rcTitle=function(R){if(R&&R.kind==='ku')return esc(R.lead||'Lider')+' Kül Kuyusu '+R.f+'. derinliğe inmek istiyor';if(R&&R.kind==='ub')return esc(R.lead||'Lider')+' Uber kademeye girmek istiyor';return _rt.apply(this,arguments);};}
{const _rr=rcRecv;rcRecv=function(p,m){let k=null,f=0;if(m&&m.k==='rcg'&&NET.rc&&NET.rc.id===m.id){k=NET.rc.kind;f=NET.rc.f;}const r=_rr.apply(this,arguments);
  try{if(k&&!NET.host){if(k==='ku'){NET.lock=1;try{enterKuyu(f);}finally{NET.lock=0;}}else if(k==='ub'){UB12.on=true;}}}catch(e){console.warn('rcg14',e);}return r;};}
