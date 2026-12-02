/* ================= ÖLÜM KAYDI · DONANIM PROFİLLERİ · PATLATMA KOMBOSU · AV ODAĞI · ARAMA ================= */
/* 1) Ölüm kaydı: son 5 sn halka tampon */
const DTHL=[];const DTHH=[];
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){const h0=P.hp+(P.es||0),t=performance.now();const r=_eh.apply(this,arguments);try{const h1=P.hp+(P.es||0);const net=Math.max(0,h0-h1);if(net>0||dmg>0){DTHL.push({t,n:(src&&(src.name||src.champ||(src.d&&src.d.n)))||'Ortam tehlikesi',raw:Math.round(dmg),net:Math.round(net),el:el||'phys',k:kind||'',hp:Math.round(P.hp),tel:!!(kind&&/tele|area|zone|aoe/.test(kind))||!src,mods:src&&src.mods?src.mods.map(m=>m.n||m).join(', '):''});while(DTHL.length&&t-DTHL[0].t>5000)DTHL.shift();}}catch(e){}return r;};}
XTICK.push(()=>{if(!P||P.dead||MODE!=='play')return;const t=performance.now();if(!DTHH.length||t-DTHH[DTHH.length-1].t>200){DTHH.push({t,h:P.hp/Math.max(1,ST.maxHp)});while(DTHH.length&&t-DTHH[0].t>5200)DTHH.shift();}});
const DTHE={phys:'Fiziksel',fire:'Ateş',cold:'Soğuk',light:'Yıldırım',chaos:'Kaos'};
function dthRecap(){const now=performance.now();const L=DTHL.filter(x=>now-x.t<5200).slice(-5);if(!L.length)return'';const pts=DTHH.map((p,i)=>`${(i/(Math.max(1,DTHH.length-1))*200).toFixed(1)},${(36-p.h*34).toFixed(1)}`).join(' ');
 const last=L[L.length-1];const burst=L.filter(x=>last.t-x.t<700).reduce((a,x)=>a+x.net,0);const kind=burst>=ST.maxHp*.6?'Tek vuruş (ani ölüm)':'Zamana yayılan erime';
 const r=ST.res||{};const tip=last.tel?'Sinyalli bir saldırı: çember/işaret vardı, kaçınılabilirdi.':'Standart saldırı: hata ekipmanda ya da konumda.';
 return`<div class="dlog"><div class="dlh"><b>Ölüm Kaydı</b><span>${kind}</span><button class="btn sm" id="dlcopy">Kopyala</button></div><svg viewBox="0 0 200 38" class="dsp"><polyline points="${pts}"/></svg>
 <table><tr><th>sn</th><th>Kaynak</th><th>Tür</th><th>Ham</th><th>Net</th><th>Can</th></tr>${L.map(x=>`<tr><td>-${((now-x.t)/1000).toFixed(1)}</td><td>${esc(x.n)}${x.tel?' ⚠':''}</td><td>${DTHE[x.el]||x.el}</td><td>${x.raw}</td><td class="n">${x.net}</td><td>${x.hp}</td></tr>`).join('')}</table>
 <small>${tip} · Ölüm anı: zırh ${Math.round(ST.armor||0)}, direnç A/S/Y %${Math.round(r.fire||0)}/%${Math.round(r.cold||0)}/%${Math.round(r.light||0)}, maks can ${ST.maxHp}</small></div>`;}
{const _pd=playerDie;playerDie=function(){const was=P.dead;const r=_pd.apply(this,arguments);try{if(!was&&P.dead)setTimeout(()=>{const o=$('#deadO>div');if(o){const old=o.querySelector('.dlog');if(old)old.remove();o.insertAdjacentHTML('beforeend',dthRecap());const b=o.querySelector('#dlcopy');if(b)b.onclick=()=>{try{navigator.clipboard.writeText(JSON.stringify({log:DTHL,res:ST.res,armor:ST.armor,maxHp:ST.maxHp,zone:Z&&Z.name}));b.textContent='Kopyalandı';}catch(e){}};}},0);}catch(e){}return r;};}
/* 2) Patlatma kombosu: 3 yığın zırh kırığı olan düşmana ana beceriyle vur → yığınlar patlar (+%60 o vuruş, çevreye sıçrar) · iç bekleme 0,8 sn, özyineleme yok */
let DTHD=0;
{const _dh=dealHit;dealHit=function(e,s,mult,o){if(!DTHD&&P.lvl>=22&&e&&!e.dead&&e.sh>=3&&s&&s.key&&s.key!==P.load[0]&&performance.now()<(e.shT||0)&&!(e.detCd>performance.now())){DTHD=1;try{e.sh=0;e.detCd=performance.now()+800;mult=(mult||1)*1.6;flashFx(e.x,1.2,e.z,0xffb040,1.4,.25);sfx('detonate');
  for(const f of Z.enemies){if(f!==e&&!f.dead&&Math.hypot(f.x-e.x,f.z-e.z)<2.6)_dh.call(this,f,s,.35,{fx:e.x,fz:e.z,kb:2,noLuck:1});}const r=_dh.call(this,e,s,mult,o);return r;}finally{DTHD=0;}}return _dh.call(this,e,s,mult,o);};}
/* 3) Boss ölünce sahnedeki düşman çemberleri anında silinir (ucuz ölüm yok) */
{const _ke=killEnemy;killEnemy=function(e){const big=e&&!e.dead&&(e.boss||e.lord);const r=_ke.apply(this,arguments);try{if(big&&Z&&Z.tele){for(const t of Z.tele.slice())if(t.own==='e'){if(t.g)Z.group.remove(t.g);Z.tele.splice(Z.tele.indexOf(t),1);}P.ifr=Math.max(P.ifr||0,1);}}catch(x){}return r;};}
/* 4) Av odağı: seçilen yuva türünün düşme ağırlığı artar */
PERSIST.push('hunt');
{const _mg=makeGear;makeGear=function(il,rar,slot){if(!slot&&P&&P.hunt&&chance(.35))slot=P.hunt;return _mg.call(this,il,rar,slot);};}
/* 5) Donanım profilleri (Armory): 2 yuva, yalnızca kasabada değişir */
PERSIST.push('arm');
function armSave(i){P.arm=P.arm||[null,null];P.arm[i]={eq:Object.fromEntries(EQS.map(s=>[s,P.eq[s]?P.eq[s].id:null])),tree:P.tree.slice(),treePts:P.treePts,load:P.load.slice(),auras:P.auras.slice(),oath:(P.oath||[]).slice()};save();msg('Profil '+(i+1)+' kaydedildi');renderPanel();}
function armLoad(i){const A=P.arm&&P.arm[i];if(!A)return;if(Z&&Z.kind!=='town'){msg('Profil yalnızca kasabada değişir');return;}
 for(const s of EQS){const id=A.eq[s];const cur=P.eq[s];if((cur?cur.id:null)===id)continue;let it=null;if(id!=null){const j=P.inv.findIndex(x=>x.id===id);if(j>=0)it=P.inv.splice(j,1)[0];else{const s2=EQS.find(k=>P.eq[k]&&P.eq[k].id===id);if(s2){it=P.eq[s2];P.eq[s2]=null;}}}
  if(cur)P.inv.push(cur);P.eq[s]=it;}
 P.tree=A.tree.slice();P.treePts=A.treePts;P.load=A.load.slice();P.auras=A.auras.slice();P.oath=A.oath.slice();UPC.sig='';calcStats();refreshSkillBtns();sfx('craft');save();msg('Profil '+(i+1)+' yüklendi');renderPanel();}
XP.armory={t:'Donanım Profilleri · Av Odağı',html(){const A=P.arm||[null,null];const SN={weapon:'Silah',helm:'Miğfer',armor:'Zırh',gloves:'Eldiven',boots:'Çizme',belt:'Kemer',amulet:'Kolye',ring:'Yüzük'};
 return`<div class="oth"><small>İki profil: ekipman, pasif ağaç, beceri dizilimi, auralar ve yeminler birlikte saklanır. Örneğin biri harita temizleme, biri boss. Değiştirmek yalnızca kasabada.</small>
 ${[0,1].map(i=>`<div class="khf"><b>Profil ${i+1}${A[i]?'':' · boş'}</b><small>${A[i]?A[i].tree.length+' pasif · '+A[i].load.filter(Boolean).length+' beceri':'Şu anki kurulumunu kaydet'}</small><div class="row"><button class="btn sm" data-arms="${i}">Kaydet</button>${A[i]?`<button class="btn sm pri" data-arml="${i}">Yükle</button>`:''}</div></div>`).join('')}
 <div class="sub">Av Odağı</div><small>Seçtiğin eşya türü daha sık düşer (rastgele düşüşlerin %35’i).</small><div class="tztag">${['',...Object.keys(SN)].map(k=>`<button class="tg${(P.hunt||'')===k?' on':''}" data-hunt="${k}">${k?SN[k]:'Kapalı'}</button>`).join('')}</div></div>`;},
 bind(B){B.querySelectorAll('[data-arms]').forEach(b=>b.onclick=()=>armSave(+b.dataset.arms));B.querySelectorAll('[data-arml]').forEach(b=>b.onclick=()=>armLoad(+b.dataset.arml));B.querySelectorAll('[data-hunt]').forEach(b=>b.onclick=()=>{P.hunt=b.dataset.hunt||null;save();renderPanel();});}};
setTimeout(()=>{try{if(!CMDS.some(c=>c[1]==='Profiller'))CMDS.push(['⇄','Profiller','',()=>openX('armory')]);}catch(e){}},950);
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{const T=$('#pTabs');if(0&&PANEL==='inv'&&T&&!T.querySelector('[data-armo]')){/* P5: Profiller artık Ayarlar > Kısayollar */T.insertAdjacentHTML('beforeend','<button class="tab" data-armo="1">Profiller</button>');T.querySelector('[data-armo]').onclick=()=>openX('armory');}
 /* 6) Çanta arama çubuğu */if(PANEL==='inv'){const b=$('#pBody');if(b&&!b.querySelector('#invq')){b.insertAdjacentHTML('afterbegin',`<input id="invq" placeholder="Ara: ad, özellik (ör. ateş, direnç, yüzük)" value="${esc(QVINQ)}">`);const q=b.querySelector('#invq');q.oninput=()=>{QVINQ=q.value;const p=q.selectionStart;renderPanel();const q2=$('#invq');if(q2){q2.focus();q2.setSelectionRange(p,p);}};}}}catch(e){}return r;};}
let QVINQ='';
{const _io=itabOk;itabOk=it=>{if(!_io(it))return false;if(!QVINQ)return true;try{const s=(labelText(it)+' '+(it.base||'')+' '+(it.mods||[]).map(m=>modText(m.k,m.v)).join(' ')+' '+(it.slot||'')).toLocaleLowerCase('tr');return QVINQ.toLocaleLowerCase('tr').split(/\s+/).filter(Boolean).every(w=>s.includes(w));}catch(e){return true;}};}
