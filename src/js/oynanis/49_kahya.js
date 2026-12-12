/* ================= KÂHYA NEDİM: 1000 altına tüm buildi kurar ================= */
/* 1) Kodeks: üstteki simge kalkar, Beceriler panelinde yan sekme olur */
(function(){const b=document.getElementById('bCodex');if(b)b.style.display='none';})();
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{const T=$('#pTabs');if(PANEL==='skills'&&T&&!T.querySelector('[data-kcx]')){T.insertAdjacentHTML('beforeend',`<button class="tab on" data-kcx="sk">Beceriler</button><button class="tab" data-kcx="cx">Kodeks</button><button class="tab" data-kcx="kh">Kâhya</button>`);T.querySelectorAll('[data-kcx]').forEach(b=>b.onclick=()=>{const k=b.dataset.kcx;if(k==='cx')openX('codex','c');else if(k==='kh')openX('kahya');});}
 if(PANEL==='x'&&(XK==='codex'||XK==='kahya')&&T&&!T.querySelector('[data-kcx]')){T.insertAdjacentHTML('afterbegin',`<button class="tab" data-kcx="sk">◂ Beceriler</button>`);T.querySelector('[data-kcx]').onclick=()=>{XK=null;PTAB=null;openPanel('skills');};}}catch(e){}return r;};}

/* 2) Odaklar: ağırlıklar (logaritmik: azalan getiri → dengeli, mantıklı build) */
const KH_FOC={
 yikim:{n:'Yıkım',d:'Her şey hasara. Can ve direnç yalnızca ölmeyecek kadar.',w:{d:1,h:.32,a:.12,r:.25,m:.12}},
 denge:{n:'Denge',d:'Hasar ile hayatta kalma eşit. Çoğu oyun için en sağlamı.',w:{d:.75,h:.6,a:.28,r:.45,m:.15}},
 kale:{n:'Kale',d:'Can, zırh, direnç. Zor kademeler ve lordlar için.',w:{d:.38,h:1,a:.55,r:.8,m:.08}},
 ruzgar:{n:'Rüzgâr',d:'Hız, kaçınma ve vur-kaç hasarı.',w:{d:.75,h:.42,a:.35,r:.35,m:.7}}};
let KH_SEL='denge',KH_LAST=null;const KH_COST=1000;
function khObj(w){calcStats();const m=measure();const r=ST.res||{};const rs=['fire','cold','light'].reduce((a,k)=>a+Math.min(75,Math.max(-60,r[k]||0)),0);
 return w.d*Math.log(1+m.d)+w.h*Math.log(1+m.h)+w.a*Math.log(1+m.a)+w.r*(rs/75)+w.m*Math.log(1+(ST.move||1)*4);}
function khSk(k){const s=SKILLS[k];if(!s||P.lvl<s.lvl)return 0;const si=skillInst(k);let v=si.total||0;if(!v)return 0;
 v*=1+.35*Math.max(0,(si.proj||1)-1);if(s.tags.includes('area'))v*=1+.25*(si.area||1);if(s.tags.includes('chain'))v*=1+.3*(si.chains||0);if(s.tags.includes('dot'))v*=1.2;if(s.cd)v/=Math.max(1,s.cd/1.6);return v;}
function khRun(focus){const F=KH_FOC[focus],w=F.w;if(P.gold<KH_COST){msg('Kâhya: "1000 altın, efendim. Peşin."');return null;}
 P.gold-=KH_COST;const rep={eq:[],sk:[],sup:0,aura:[],tree:0,asc:0,sold:0,gold:0,salv:0,mats:{}};
 const _sfx=sfx,_msg=msg;sfx=()=>{};msg=()=>{};NORIG=true;let before;
 try{calcStats();const m0=measure();before=m0;
  /* tanımlama */for(const it of P.inv)if(it.unid&&P.cur.wis>0&&it.kind==='gear'){P.cur.wis--;it.unid=false;}
  /* A) beceri dizilimi: temel saldırı bedelsizlerden, 4 yuva değer sırasıyla; kale/denge'de bir destek becerisi korunur */
  const all=CLASSES[P.cls].sk.filter(k=>P.lvl>=SKILLS[k].lvl);
  const base=all.filter(k=>!SKILLS[k].cost||SKILLS[k].gen).sort((a,b)=>khSk(b)-khSk(a));
  const old=P.load.slice();if(base[0])P.load[0]=base[0];
  let rest=all.filter(k=>k!==P.load[0]).sort((a,b)=>khSk(b)-khSk(a));const util=rest.filter(k=>!khSk(k));let dmg=rest.filter(k=>khSk(k)>0);
  const nU=focus==='yikim'?0:focus==='kale'?2:1;const pick=[...dmg.slice(0,4-Math.min(nU,util.length)),...util.slice(0,nU)];while(pick.length<4&&dmg.length>pick.length)pick.push(dmg.find(k=>!pick.includes(k)));
  for(let i=1;i<5;i++)P.load[i]=pick[i-1]||null;for(let i=0;i<5;i++)if(P.load[i]!==old[i]&&P.load[i])rep.sk.push(SKILLS[P.load[i]].n);
  /* B) destek taşları: hepsini topla, en çok kazandıran yuvaya ata */
  const pool=P.inv.filter(it=>it.kind==='support');for(const k in P.sup)for(const it of P.sup[k]||[])if(it)pool.push(it);P.inv=P.inv.filter(it=>it.kind!=='support');for(const k in P.sup)P.sup[k]=[];
  const live=P.load.filter(Boolean);const pri=[...new Set(live)].sort((a,b)=>khSk(b)-khSk(a));
  for(const k of pri){const nS=supN155(k);P.sup[k]=P.sup[k]||[];for(let j=0;j<nS;j++){let best=null,bv=khSk(k);for(const it of pool){const sp=SUPP[it.sk];if(!sp||(sp.req.length&&!sp.req.some(t=>SKILLS[k].tags.includes(t))))continue;if((P.sup[k]||[]).some(x=>x&&x.sk===it.sk))continue;P.sup[k][j]=it;const v=khSk(k);P.sup[k][j]=null;if(v>bv*1.01){bv=v;best=it;}}
   if(best){P.sup[k][j]=best;pool.splice(pool.indexOf(best),1);rep.sup++;}}}
  for(const it of pool)P.inv.push(it);
  /* C) yükseliş: seçilmemişse en iyi sınıfı dene, puanları dağıt */
  if(typeof ASC!=='undefined'){const spend=()=>{while(P.ascPts>0){const A=ASC[P.asc];let bi=-1,bv=-1e9;A.nodes.forEach((n,i)=>{if(P.ascN.includes(i))return;P.ascN.push(i);const v=khObj(w);P.ascN.pop();if(v>bv){bv=v;bi=i;}});if(bi<0)break;P.ascN.push(bi);P.ascPts--;rep.asc++;}};
   if(!P.asc&&P.ascPts>0){let bk=null,bv=-1e9;for(const k in ASC){P.asc=k;const s0=P.ascPts,n0=P.ascN.slice();spend();const v=khObj(w);P.ascPts=s0;P.ascN=n0;rep.asc=0;if(v>bv){bv=v;bk=k;}}P.asc=bk;rep.ascN=ASC[bk].n;}
   if(P.asc)spend();}
  /* D) pasif ağaç: 2 adım ileri bakan açgözlü yol bulucu (yol düğümlerini de hesaba katar) */
  const nb=id=>TREE[id].ln.filter(n=>!P.tree.includes(n));
  while(P.treePts>0){const base0=khObj(w);const av=[];for(const id of P.tree)for(const n of TREE[id].ln)if(!P.tree.includes(n)&&!av.includes(n))av.push(n);if(!av.length)break;
   let best=null,bv=-1e9;for(const id of av){P.tree.push(id);const g1=khObj(w)-base0;let g2=0;if(P.treePts>1){for(const n2 of nb(id)){P.tree.push(n2);const g=(khObj(w)-base0)/2;P.tree.pop();if(g>g2)g2=g;}}P.tree.pop();const v=Math.max(g1,g2);if(v>bv){bv=v;best=id;}}
   P.tree.push(best);P.treePts--;rep.tree++;}
  /* E) auralar: ruh yettiğince en çok kazandıranı ekle */
  P.auras=[];calcStats();for(;;){const b0=khObj(w);let bk=null,bv=0;for(const k in AURAS){const a=AURAS[k];if(P.auras.includes(k)||P.lvl<a.lvl||ST.spiritUsed+a.sp>ST.spiritTot)continue;P.auras.push(k);const v=khObj(w)-b0;P.auras.pop();if(v>bv){bv=v;bk=k;}}if(!bk)break;P.auras.push(bk);rep.aura.push(AURAS[bk].n);}
  /* F) ekipman: yuva yuva koordinat inişi, 3 tur (set/sinerji etkileşimini yakalar). Nadirlik değil, gerçek stat hesabı. */
  const fits=(it,sl)=>it&&it.kind==='gear'&&!it.unid&&(!it.cls||it.cls===P.cls)&&(it.slot===sl||(it.slot==='ring'&&(sl==='ring1'||sl==='ring2')));
  const start={};for(const s of DOLL)start[s]=P.eq[s];
  for(let pass=0;pass<3;pass++){let ch=0;for(const sl of DOLL){const cur=P.eq[sl];let best=cur,bv=khObj(w);for(const it of P.inv){if(!fits(it,sl))continue;P.eq[sl]=it;const v=khObj(w);if(v>bv+1e-4){bv=v;best=it;}}P.eq[sl]=cur;
    if(best!==cur){P.eq[sl]=best;P.inv.splice(P.inv.indexOf(best),1);if(cur)P.inv.push(cur);ch++;}}if(!ch)break;}
  for(const s of DOLL)if(P.eq[s]!==start[s]&&P.eq[s])rep.eq.push(P.eq[s]);UPC.sig='';
  /* G) gereksizler: kullanılmayan ve yedeği gerekmeyen eşyalar → satmak mı sökmek mi daha kârlı, ona bakar */
  calcStats();const obj=khObj(w);const keep=new Set();
  /* her yuva için en iyi yedeği tut (farklı odakta lazım olabilir) */
  for(const sl of DOLL){let best=null,bv=-1e9;for(const it of P.inv){if(!fits(it,sl)||it.rar>=3)continue;const c=P.eq[sl];P.eq[sl]=it;const v=khObj(w);P.eq[sl]=c;if(v>bv){bv=v;best=it;}}if(best&&bv>obj-.04)keep.add(best);}
  calcStats();
  const need={demir:(P.mats.demir||0)<40?2:1,ruh:(P.mats.ruh||0)<15?2:1};const MP={demir:4,ruh:18};
  const sy={0:{demir:1},1:{demir:2,ruh:.2},2:{demir:1,ruh:1.5}};
  for(const it of P.inv.slice()){if(it.kind!=='gear'||it.lock||it.bound||it.rar>=3||keep.has(it))continue;if(it.unid&&it.rar>=2)continue;
   const sv=itemValue(it);const y=sy[it.rar]||{};let mv=0;for(const k in y)mv+=y[k]*MP[k]*(need[k]||1);
   if(mv>sv&&!it.unid){salvage(it);rep.salv++;for(const k in y)rep.mats[k]=(rep.mats[k]||0)+y[k];}else{P.inv.splice(P.inv.indexOf(it),1);P.gold+=sv;rep.gold+=sv;rep.sold++;}}
 }catch(e){console.error(e);}finally{NORIG=false;sfx=_sfx;msg=_msg;calcStats();refreshSkillBtns();}
 const m1=measure();rep.dd=before.d?(m1.d-before.d)/before.d:0;rep.dh=before.h?(m1.h-before.h)/before.h:0;rep.da=(m1.a-before.a)/Math.max(1,before.a);rep.f=F.n;
 sfx('smart');KH_LAST=rep;try{save();}catch(e){}return rep;}
const khPct=v=>`<b class="${v>.001?'up':v<-.001?'dn':''}">${v>0?'+':''}${(v*100).toFixed(0)}%</b>`;
XP.kahya={t:'Kâhya Velkren · Build Ustası',html(){let h=`<div class="khw"><p class="khq">"Siz nasıl dövüşmek istediğinizi söyleyin, gerisini ben hallederim. Eşyaya bakarım, rengine değil. Bazen sarı bir yüzük, efsane bir kılıçtan iyidir."</p><div class="khc">`;
 for(const k in KH_FOC){const F=KH_FOC[k];h+=`<button class="khf${KH_SEL===k?' on':''}" data-khf="${k}"><b>${F.n}</b><small>${F.d}</small></button>`;}
 h+=`</div><div class="khr"><button class="btn pri" data-khgo="1" ${P.gold<KH_COST?'disabled':''}>Buildimi kur · ${KH_COST} altın</button><small>Eşyalar, beceriler, destek taşları, auralar, pasif ağaç ve yükseliş puanları. Kilitli eşyalara, efsanevi ve üstüne dokunmaz.</small></div>`;
 const r=KH_LAST;if(r)h+=`<div class="khrep"><b>Son kurulum · ${r.f}</b><div class="khd"><span>DPS ${khPct(r.dd)}</span><span>Can ${khPct(r.dh)}</span><span>Savunma ${khPct(r.da)}</span></div>
  ${r.eq.length?`<div>Kuşandı: ${r.eq.map(it=>`<span class="${rarCls(it)}">${esc(it.name)}</span>`).join(', ')}</div>`:'<div>Ekipman zaten en iyisiydi.</div>'}
  ${r.sk.length?`<div>Beceri dizilimi: ${r.sk.map(esc).join(', ')}</div>`:''}<div>${r.sup} destek taşı yerleşti${r.aura.length?' · Auralar: '+r.aura.map(esc).join(', '):''}${r.tree?' · '+r.tree+' pasif puan':''}${r.asc?' · '+r.asc+' yükseliş puanı':''}${r.ascN?' ('+esc(r.ascN)+' seçildi)':''}</div>
  <div>${r.sold} eşya satıldı (+${r.gold} altın) · ${r.salv} eşya söküldü${Object.keys(r.mats).length?' ('+Object.entries(r.mats).map(([k,v])=>Math.round(v)+' '+k).join(', ')+')':''}</div></div>`;
 return h+'</div>';},
 bind(B){B.querySelectorAll('[data-khf]').forEach(b=>b.onclick=()=>{KH_SEL=b.dataset.khf;sfx('ui_tab');renderPanel();});const g=B.querySelector('[data-khgo]');if(g)g.onclick=()=>{const r=khRun(KH_SEL);if(r)msg(`Kâhya buildi kurdu · DPS ${(r.dd*100).toFixed(0)}% · Can ${(r.dh*100).toFixed(0)}%`);renderPanel();};}};
/* 3) Kasabaya Kâhya Velkren */
function khSpawn(z){if(!z||z.khN)return;z.khN=1;const fp=freeSpot(z,46,46);const rig=buildRig({rig:'hum',col:0x2a2238,skin:0xc89a78,eye:0x222222,cloak:0x3a2a18});rig.root.position.set(fp.x,0,fp.z);z.group.add(rig.root);z.anim.push({t:'npc',r:rig});
 z.labels.push({x:fp.x,y:2.2,z:fp.z,t:'Kâhya Velkren',sub:'Build Ustası'});z.inter.push({kind:'npc3',x:fp.x,z:fp.z,r:1.8,label:'Kâhya Velkren · buildini kur',g:rig.root,act(){rig.yaw.rotation.y=Math.atan2(P.x-fp.x,P.z-fp.z);sfx('ui_tab');openX('kahya');}});}
try{if(typeof TOWN!=='undefined'&&TOWN)khSpawn(TOWN);}catch(e){console.error(e);}
{const _wn=w6Npcs;w6Npcs=function(z){const r=_wn.apply(this,arguments);try{khSpawn(z);}catch(e){}return r;};}
