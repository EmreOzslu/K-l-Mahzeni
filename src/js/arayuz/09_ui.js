/* ================= ARAYÜZ: mesajlar, afiş, hasar sayıları, paneller (çanta, beceriler, ayarlar…), envanter ızgarası ================= */
const INV_MAX=48,CHARM_MAX=48,STASH_MAX=80;
function msg(h){const d=document.createElement('div');d.className='msg';d.innerHTML=h;$('#msgs').appendChild(d);setTimeout(()=>d.remove(),3500);while($('#msgs').children.length>5)$('#msgs').firstChild.remove();}
function banner(t,s){
 const b=$('#banner');if(!b)return;
 if(!b.dataset.note230)b.setAttribute('role','status');
 b.innerHTML=`<h2>${esc(t)}</h2>${s?`<p>${s}</p>`:''}`;
 // Two matching opacity-only names restart without forcing synchronous layout.
 b.dataset.note230=b.dataset.note230==='a'?'b':'a';b.classList.add('show');
}
const DNS=[];const DNC={phys:'#f4eee2',fire:'#ffa050',cold:'#8fe0ff',light:'#f0e070',hurt:'#ff4a4a',evade:'#d0d0d0',stun:'#fff0b0',gold:'#f1c15a'};
/* Each visible label takes a bounded screen-space slot. Critical and player
   feedback are placed first, then older ordinary numbers. No DOM geometry reads. */
const DNslots=new Float32Array(48*4),DNpoint=new THREE.Vector3(),DNmotion=matchMedia('(prefers-reduced-motion: reduce)');
const DNlanes=[0,0,0,-1,-1,0,1,0,0,-2,-1,-1,1,-1,-1,-2,1,-2,0,-3,-2,-1,2,-1,-2,0,2,0,-1,-3,1,-3,0,-4];
function dmgNum(x,z,v,type,crit,size,dx,dz){
 if(DNS.length>44){const o=DNS.shift();o.el.remove();}
 const el=document.createElement('div');el.className='dn';el.textContent=crit?v+'!':v;el.style.visibility='hidden';el.style.color=DNC[type]||'#fff';
 if(typeof LANG12!=='undefined'&&LANG12==='en')el.textContent=el.textContent.replace(/^\d{4,}(?=!?$)/,text=>text.replace(/\B(?=(\d{3})+(?!\d))/g,','));
 LBL.appendChild(el);DNS.push({el,x:x+R(-.2,.2),z,y:1.7,t:0,age:0,vx:dx!=null?dx*2.2+R(-.3,.3):R(-.6,.6),vz:dz!=null?dz*2.2:0,crit,big:+v>0&&crit,
  type,size,zone:Z,lane:0,sx:0,sy:0,ndc:0,visible:false});
}
function dnPriority(n){return n.type==='hurt'||n.type==='heal'||n.type==='player'?2:n.crit?1:0;}
function updateDN(dt){
 const W=innerWidth,H=innerHeight;
 if(DNS.length)camera.updateMatrixWorld();
 for(let i=DNS.length-1;i>=0;i--){const n=DNS[i];n.t+=dt||.016;n.age+=dt||.016;
  if(n.t>1||n.age>1.45||n.zone!==Z){n.el.remove();DNS.splice(i,1);}
 }
 let L=0;const tiny=document.body.classList.contains('mob'),quiet=DNmotion.matches||SET.nf12===true;
 for(let rank=2;rank>=0;rank--)for(let i=0;i<DNS.length;i++){
  const n=DNS[i];if(dnPriority(n)!==rank)continue;
  const t=quiet?0:n.t;
  const x=n.x+n.vx*t,z=n.z+n.vz*t;
  DNpoint.set(x,n.y+t*3.2-t*t*3.4+(typeof gY10==='function'?gY10(n.x,n.z):0),z).project(camera);
  n.visible=false;n.ndc=DNpoint.z;
  const fs=(n.crit?(tiny?13:18):rank===2?(tiny?11:15):n.size===1?(tiny?9:11):(tiny?10:13))*(tiny?.8:1);
  const sc=quiet?1:n.crit?1+Math.max(0,.26-n.t*2):1+Math.max(0,.16-n.t*2);
  n.fs=fs;n.scale=sc;
  if(n.appliedFS!==fs){n.el.style.setProperty('font-size',fs+'px','important');n.appliedFS=fs;}
  const sx=(DNpoint.x+1)*W/2,sy=(1-DNpoint.y)*H/2;
  const h=Math.ceil(fs*1.35*sc/2)+2,w=Math.min(W*.27,Math.ceil(n.el.textContent.length*fs*.73*sc/2)+5);
  if(n.ndc>=-1&&n.ndc<=1&&sx>=-10&&sy>=-10&&sx<=W+10&&sy<=H+10){
   for(let j=-1;j<DNlanes.length/2;j++){
    const lane=j<0?n.lane:j;if(j>=0&&lane===n.lane)continue;
    const px=clamp(sx+DNlanes[lane*2]*Math.max(42,w*2+17),w+5,W-w-5);
    const py=clamp(sy+DNlanes[lane*2+1]*(tiny?27:34),h+5,H-h-5);
    let k=0;for(;k<L;k+=4)if(Math.abs(DNslots[k]-px)<DNslots[k+2]+w&&Math.abs(DNslots[k+1]-py)<DNslots[k+3]+h)break;
    if(k<L)continue;
    n.visible=true;n.sx=px;n.sy=py;n.lane=lane;
    DNslots[L++]=px;DNslots[L++]=py;DNslots[L++]=w;DNslots[L++]=h;break;
   }
  }
  n.alpha=n.visible?clamp((1-n.t)*2.2,0,1):0;
  if(SET.dnGL12===false){
   n.el.style.visibility=n.visible?'visible':'hidden';
   if(n.visible){n.el.style.transform=`translate(${n.sx|0}px,${n.sy|0}px) translate(-50%,-50%) scale(${sc})`;n.el.style.opacity=n.alpha;}
  }
 }
 if(typeof drawDn12==='function')drawDn12(W,H);
}

/* ---------- HUD ---------- */
const HC={};function setS(id,prop,v){const k=id+prop;if(HC[k]!==v){HC[k]=v;const el=$(id);if(el)el.style[prop]=v;}}
function setT(id,v){const k=id+'t';if(HC[k]!==v){HC[k]=v;const el=$(id);if(el)el.textContent=v;}}
function setH(id,v){const k=id+'h';if(HC[k]!==v){HC[k]=v;const el=$(id);if(el)el.innerHTML=v;}}
const TAGN={attack:'saldırı',spell:'büyü',melee:'yakın',area:'alan',projectile:'mermi',chain:'zincir',dot:'süreli',totem:'totem',trap:'tuzak',minion:'minyon',curse:'lanet',warcry:'nara'};
/* ---------- panels ---------- */
let PANEL=null,SEL=null,PTAB=null,NPCK=null;
const panelOpen=()=>!!PANEL;
function openPanel(kind,tab){if(!PANEL){modalReleaseJoy9();sfx('ui_open');}PANEL=kind;PTAB=tab||PTAB;$('#panel').classList.remove('hide');renderPanel();}
function closePanel(){if(PANEL)sfx('ui_close');PANEL=null;SEL=null;$('#panel').classList.add('hide');calcStats();refreshSkillBtns();}
function togglePanel(k){if(PANEL===k)closePanel();else{SEL=null;PTAB=null;openPanel(k);}}
function renderPanel(){const T2={inv:'Çanta',skills:'Beceriler',pas:'Gelişim',npc:'',set:'Ayarlar',net:'Parti · Çevrimiçi'};let title=T2[PANEL]||'';
 if(PANEL==='x'&&XP[XK])title=XP[XK].t;if(PANEL==='npc')title={smith:NPCS.smith.n,alch:NPCS.alch.n,occ:NPCS.occ.n,gam:NPCS.gam.n,stash:'Sandık',wp:T16('Kül Kuyusu','Ash Well'),tier:'Dünya Kademesi',device:'Harita Cihazı',stab:NPCS.stab.n}[NPCK];
 $('#pTitle').textContent=title;$('#pGold').textContent=P.gold+' altın';let tabs='';
 if(PANEL==='pas'){PTAB=PTAB||'tree';tabs=[['tree','Ağaç'],['asc','Yükseliş'],['char','Karakter']].map(([k,n])=>`<button class="tab${PTAB===k?' on':''}" data-tab="${k}" aria-pressed="${PTAB===k}">${n}</button>`).join('');}
 if(PANEL==='npc'&&NPCK==='smith'){PTAB=PTAB||'salv';tabs=[['salv','Söküm'],['craft','Üretim'],['temper','Tavlama'],['sell','Satış']].map(([k,n])=>`<button class="tab${PTAB===k?' on':''}" data-tab="${k}" aria-pressed="${PTAB===k}">${n}</button>`).join('');}
 if(PANEL==='npc'&&NPCK==='alch'){PTAB=PTAB||'ex';tabs=[['ex','Takas'],['flask','İksirler'],['gem','Taş Kesme']].map(([k,n])=>`<button class="tab${PTAB===k?' on':''}" data-tab="${k}" aria-pressed="${PTAB===k}">${n}</button>`).join('');}
 if(PANEL==='npc'&&NPCK==='occ'){PTAB=PTAB||'codex';tabs=[['codex','Kodeks'],['extract','Öz Çıkar'],['imprint','İşle']].map(([k,n])=>`<button class="tab${PTAB===k?' on':''}" data-tab="${k}" aria-pressed="${PTAB===k}">${n}</button>`).join('');}
 if(PANEL==='x'&&XP[XK]&&XP[XK].tabs){PTAB=PTAB||XP[XK].tabs[0][0];tabs=XP[XK].tabs.map(([k,n])=>`<button class="tab${PTAB===k?' on':''}" data-tab="${k}" aria-pressed="${PTAB===k}">${n}</button>`).join('');}
 $('#pTabs').innerHTML=tabs;$$('#pTabs [data-tab]').forEach(b=>b.onclick=()=>{PTAB=b.dataset.tab;SEL=null;sfx('ui_tab');renderPanel();});
 const body=$('#pBody');
 try{if(PANEL==='inv')body.innerHTML=invHTML();else if(PANEL==='skills')body.innerHTML=skillsHTML();else if(PANEL==='pas')body.innerHTML=pasHTML();else if(PANEL==='set')body.innerHTML=setHTML();else if(PANEL==='npc')body.innerHTML=npcHTML();else if(PANEL==='net')body.innerHTML=netHTML();else if(PANEL==='x'&&XP[XK])body.innerHTML=XP[XK].html();}catch(e){console.error(e);body.textContent='Hata: '+e.message;}
 bindPanel();if(PANEL==='net')bindNet();if(PANEL==='x'&&XP[XK]&&XP[XK].bind)try{XP[XK].bind(body);}catch(e){console.error(e);}if(PAD.glyph)body.insertAdjacentHTML('beforeend',`<div class="padh"><span><b>✕</b> Seç</span>${PANEL==='inv'?'<span><b>□</b> Akıllı kuşan</span><span><b>△</b> Gereksizi sat</span>':''}<span><b>L1/R1</b> Sekme</span><span><b>L2/R2</b> Panel</span><span><b>○</b> Kapat</span></div>`);}
function cellHTML(it,attr,sel){if(!it)return`<div class="ic5 e" ${attr}></div>`;const up=it.kind==='gear'?isUpgrade(it):0;
 return `<button class="ic5 r${it.kind==='gear'?it.rar:'x'}${it.unid?' unid':''}${it.cor?' cor':''}${sel?' sel':''}${it.nw?' nw':''}" style="--rc:${itemCol(it)}" ${attr} aria-pressed="${!!sel}" aria-label="${esc(labelText(it))}" title="${esc(labelText(it))}">${iconSVG(it)}${up>0?'<b class="up">▲</b>':up<0?'<b class="dn">▼</b>':''}${it.kind==='waystone'?`<i>T${it.tier}</i>`:it.kind==='gear'&&it.q?`<i>%${it.q}</i>`:''}</button>`;}
const DOLL=['weapon','helm','amulet','gloves','armor','ring1','boots','belt','ring2'];
let ITAB='all';const ITABS=[['all','Çanta'],['gear','Ekipman'],['jew','Takı'],['gem','Taş'],['charm','Tılsımlar']];
function invCnt(){return P.inv.reduce((a,i)=>a+(i&&i.kind!=='charm'?1:0),0);}function charmCnt(){return P.inv.reduce((a,i)=>a+(i&&i.kind==='charm'?1:0),0);}
let itabOk=it=>(ITAB==='all'&&it.kind!=='charm')||(ITAB==='charm'&&it.kind==='charm')||(ITAB==='gear'&&it.kind==='gear'&&!['ring','amulet','belt'].includes(it.slot))||(ITAB==='jew'&&it.kind==='gear'&&['ring','amulet','belt'].includes(it.slot))||(ITAB==='gem'&&it.kind!=='gear'&&it.kind!=='charm');
const DPOS={helm:[50,3],amulet:[78,8],weapon:[18,30],armor:[50,30],gloves:[18,56],ring1:[78,36],ring2:[82,60],belt:[50,56],boots:[50,79]};
function invHTML(){const sel=SEL&&SEL.it;
 let h=`<div class="inv5"><div class="dollw"><div class="doll5"><svg class="sil" viewBox="0 0 100 120"><path d="M50 6c-8 0-12 6-12 13s5 12 12 12 12-5 12-12-4-13-12-13zM34 34c-8 2-14 8-16 18l-4 30 8 2 6-26 2 40-4 34h12l6-30 6 30h12l-4-34 2-40 6 26 8-2-4-30c-2-10-8-16-16-18z" fill="currentColor"/></svg>`;
 for(const sl of DOLL){const[x,y]=DPOS[sl];const it=P.eq[sl];h+=`<div class="ds" style="left:${x}%;top:${y}%">${it?cellHTML(it,`data-eq="${sl}"`,sel===it):`<div class="ic5 e sl${typeof setMiss164==='function'&&setMiss164(sl)?' sm':''}"><svg viewBox="0 0 24 24">${IICON[SLOTICON[sl]]}</svg></div>`}<small>${SLN[sl]}</small></div>`;}
 h+=`</div><div class="chr">${[0,1,2].map(i=>i<ST.charm?(P.charms[i]?cellHTML(P.charms[i],`data-ch="${i}"`,sel===P.charms[i]):`<div class="ic5 e sl"><svg viewBox="0 0 24 24">${IICON.charm}</svg></div>`):`<div class="ic5 e lock">⚿</div>`).join('')}<span>Tılsımlar</span></div>`;
 const sn=statSnap(),bar=(n,v,mx,c)=>`<div class="sb5"><span>${n}</span><i><u style="width:${Math.min(100,v/mx*100).toFixed(0)}%;background:${c}"></u></i><b>${Math.round(v)}</b></div>`;
 h+=`<div class="st5">${bar('Can',sn.maxHp,Math.max(200,P.lvl*30),'#d03a2a')}${sn.maxEs?bar('Kalkan',sn.maxEs,Math.max(100,P.lvl*20),'#7fd0ff'):''}${bar('Zırh',sn.armor,Math.max(200,P.lvl*25),'#b0a080')}${bar('Kaçınma',sn.eva,Math.max(200,P.lvl*25),'#9fe07a')}${bar('Saldırı',sn.atk,Math.max(40,P.lvl*6),'#ff8a3c')}${bar('Büyü',sn.spell,Math.max(40,P.lvl*6),'#7a8aff')}
  <div class="res5"><span style="color:#ff8a4a">♨ ${sn.fire}%</span><span style="color:#8fe0ff">❄ ${sn.cold}%</span><span style="color:#f0e070">ϟ ${sn.light}%</span></div></div></div>`;
 const cnt=ITAB==='charm'?charmCnt():invCnt();let cells='';const shown=P.inv.map((it,i)=>[it,i]).filter(([it])=>itabOk(it));for(const[it,i]of shown)cells+=cellHTML(it,`data-i="${i}"`,sel===it);for(let k=shown.length;k<(ITAB==='all'||ITAB==='charm'?INV_MAX:Math.max(16,Math.ceil(shown.length/8)*8));k++)cells+='<div class="ic5 e"></div>';
 h+=`<div class="bagw"><div class="row bt5">${ITABS.map(([k,n])=>`<button class="tab${ITAB===k?' on':''}" data-itab="${k}" aria-pressed="${ITAB===k}">${n}</button>`).join('')}<span class="cap5"><i style="width:${cnt/INV_MAX*100}%"></i><b>${cnt}/${INV_MAX}</b></span></div><div class="bag5">${cells}</div>
  <div class="cur5">${Object.keys(CURR).map((k,ix)=>`<span title="${esc(CURR[k].n)}" class="${P.cur[k]?'':'z'}"><i style="--cc:hsl(${(ix*47+20)%360},65%,62%)">${CURR[k].s.slice(0,2)}</i><b>${P.cur[k]||0}</b></span>`).join('')}${Object.keys(MATS).map(k=>`<span title="${esc(MATS[k].n)}" style="--mc:${MATS[k].c}"><i class="mt"></i><b>${P.mats[k]||0}</b></span>`).join('')}<span class="gd5" title="altın"><i></i><b>${typeof gFmt11==='function'?gFmt11(P.gold):fmtN(P.gold)}</b></span></div>
  <div class="row" style="margin-top:6px;justify-content:center"><button class="btn sm pri" data-bulk="smart">ϟ Akıllı kuşan</button><button class="btn sm" data-bulk="junk">Gereksizleri sat</button><button class="btn sm" data-bulk="0">Normalleri sat</button><button class="btn sm" data-bulk="1">Büyülüleri sat</button><button class="btn sm" data-bulk="id">Tümünü tanımla</button><button class="btn sm" data-bulk="sort">Sırala</button></div>${MOBILE&&!PAD.glyph?'<div class="ihint">Çift dokun: kuşan · Basılı tut: hızlı işlem</div>':PAD.glyph?'':'<div class="ihint"><b>Çift tık</b>/<b>sağ tık</b> kuşan · <b>Shift+tık</b> sat · <b>G</b> akıllı kuşan · <b>J</b> gereksizi sat · <b>Z</b> hepsini topla · <b>Tab</b> gez</div>'}</div>`;
 h+=`<div class="tipw"><div class="tip${sel?' r'+(sel.kind==='gear'?sel.rar:'x'):''}" id="tip" style="--rc:${sel?itemCol(sel):'#5a4528'}">${sel?tipFull(SEL):'<div class="tip0">Bir eşyaya dokun<br><small>▲ yeşil ok: senin için daha iyi</small></div>'}</div></div></div>`;return h;}
function statSnap(){return{maxHp:ST.maxHp,maxEs:ST.maxEs,maxMp:ST.maxMp,armor:Math.round(ST.armor),eva:Math.round(ST.eva),atk:ST.atkBase*(1+ST.inc.phys/100)*ST.aspd*1.45*ST.more.phys,spell:ST.spBase*(1+ST.inc.spell/100)*ST.cspd,fire:ST.res.fire,cold:ST.res.cold,light:ST.res.light,move:ST.move};}
const SNN={maxHp:'Can',maxEs:'Enerji Kalkanı',maxMp:'Mana',armor:'Zırh',eva:'Kaçınma',atk:'Saldırı gücü',spell:'Büyü gücü',fire:'Ateş dir.',cold:'Soğuk dir.',light:'Yıldırım dir.',move:'Hız'};
function previewStats09(it,slot,snapshot){
 const old=P.eq[slot],had=Object.prototype.hasOwnProperty.call(P.eq,slot),prev=NORIG;
 /* Geçici ekipman daha düşük tavan verirse calcStats kaynakları kırpar. */
 const hp=P.hp,mp=P.mp,es=P.es;
 NORIG=true;
 try{P.eq[slot]=it;calcStats();return snapshot();}
 finally{if(had)P.eq[slot]=old;else delete P.eq[slot];try{calcStats();}finally{NORIG=prev;P.hp=hp;P.mp=mp;P.es=es;}}
}
const SNNEN09={maxHp:'Life',maxEs:'Energy shield',maxMp:'Mana',armor:'Armor',eva:'Evasion',atk:'Attack power',spell:'Spell power',fire:'Fire res.',cold:'Cold res.',light:'Lightning res.',move:'Speed'};
function ringLabel09(slot){return T16('Yüzük ','Ring ')+(slot==='ring1'?1:2);}
function compareHTML(it,slot){
 const a=statSnap(),b=previewStats09(it,slot,statSnap),rows=[],labels=T16(SNN,SNNEN09);
 /* İki düğme aynı yüzüğü farklı parçalarla değiştirir. Her sütunda yalnız o yuvanın net farkı. */
 if(it.slot==='ring'){
  const other=(P.eq.ring1||P.eq.ring2)?previewStats09(it,slot==='ring1'?'ring2':'ring1',statSnap):b;
  const slots=slot==='ring1'?[b,other]:[other,b];
  for(const k in a){
   const ds=slots.map(s=>s[k]-a[k]);
   if(!ds.some(d=>Number.isFinite(d)&&Math.abs(d)>=.05))continue;
   const cells=ds.map((d,i)=>{
    if(!Number.isFinite(d)||Math.abs(d)<.05)return '<td>–</td>';
    const digits=k==='move'||Math.abs(d)<.1?2:Math.abs(d)<1?1:0;
    return `<td class="${d>0?'up':'dn2'}" title="${+Number(a[k]).toFixed(digits)} → ${+Number(slots[i][k]).toFixed(digits)}">${d>0?'+':''}${+d.toFixed(digits)}</td>`;
   });
   rows.push(`<tr><th scope="row">${labels[k]}</th>${cells.join('')}</tr>`);
  }
  return rows.length?`<div class="cmpStats"><table class="ringDiff09"><thead><tr><th scope="col">${T16('Değişim','Change')}</th><th scope="col">${ringLabel09('ring1')}</th><th scope="col">${ringLabel09('ring2')}</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`:'';
 }
 for(const k in a){
  const d=b[k]-a[k];if(!Number.isFinite(d)||Math.abs(d)<.05)continue;
  const digits=k==='move'?2:Math.abs(d)<.1?2:Math.abs(d)<1?1:0;
  const pct=['atk','spell'].includes(k)&&a[k]?` (${d>0?'+':''}${+(d/a[k]*100).toFixed(1)}%)`:'';
  rows.push(`<div><span>${labels[k]}</span><span>${+Number(a[k]).toFixed(digits)} → ${+Number(b[k]).toFixed(digits)}</span><b class="${d>0?'up':'dn2'}">${d>0?'+':''}${+d.toFixed(digits)}${pct}</b></div>`);
 }
 return rows.length?`<div class="cmpStats"><header><span>Kuşanırsan</span></header>${rows.join('')}</div>`:'';
}
function craftRow(it){const ks=Object.keys(CRAFT).filter(k=>(P.cur[k]||0)>0&&CRAFT[k].ok(it));if(!ks.length)return'';return `<div class="craft">${ks.map(k=>`<button class="btn sm" data-cr="${k}" title="${esc(CURR[k].d)}">${CURR[k].s} (${P.cur[k]})</button>`).join('')}</div>`;}
function tipFull(S){const it=S.it;let h=tipHTML(it),acts='';
 if(S.src==='inv'){
  if(it.kind==='gear'&&!it.unid&&(!it.cls||it.cls===P.cls)){if(it.slot==='ring')acts+=`<button class="btn pri sm" data-act="eq:ring1">${ringLabel09('ring1')}</button><button class="btn pri sm" data-act="eq:ring2">${ringLabel09('ring2')}</button>`;else acts+=`<button class="btn pri sm" data-act="eq:${it.slot}">Kuşan</button>`;}
  if(it.kind==='charm')acts+=`<button class="btn pri sm" data-act="charm">Tak</button>`;
  if(Z&&Z.kind==='town'&&STASH_MAX>P.stash.length&&PANEL==='npc')acts+=`<button class="btn sm" data-act="stash">Sandığa</button>`;
  acts+=`<button class="btn sm" data-act="sell">Sat (${itemValue(it)})</button>`;}
 else if(S.src==='eq')acts+=`<button class="btn sm" data-act="uneq">Çıkar</button>`;
 else if(S.src==='ch')acts+=`<button class="btn sm" data-act="unch">Çıkar</button>`;
 else if(S.src==='stash')acts+=`<button class="btn pri sm" data-act="unstash">Çantaya</button>`;
 h+=`<div class="acts">${acts}</div>`+craftRow(it);
 if(S.src==='inv'&&it.kind==='gear'&&!it.unid&&(!it.cls||it.cls===P.cls)){const sl=slotFor(it);h+=compareHTML(it,sl);if(P.eq[sl])h+=`<div class="cmp">${tipHTML(P.eq[sl])}</div>`;}
 return h;}
function itemAction(a){const S=SEL;if(!S)return;const it=S.it;
 if(a.startsWith('eq:')){const sl=a.slice(3);if(it.cls&&it.cls!==P.cls){msg('Bu silahı yalnızca '+CLASSES[it.cls].n+' kullanabilir');return;}const old=P.eq[sl];P.eq[sl]=it;P.inv.splice(P.inv.indexOf(it),1);if(old)P.inv.push(old);SEL={src:'eq',it,slot:sl};sfx(/weapon|off/.test(sl)?'eq_w':'eq_a');}
 else if(a==='uneq'){if(invCnt()>=INV_MAX){msg('Çanta dolu');return;}P.inv.push(it);delete P.eq[S.slot];SEL=null;}
 else if(a==='charm'){let i=P.charms.findIndex((c,k)=>!c&&k<ST.charm);if(i<0){if(ST.charm<1){msg('Tılsım yuvası yok (kemer gerekli)');return;}i=0;}const old=P.charms[i];P.charms[i]=it;P.charmCh[i]=1;P.inv.splice(P.inv.indexOf(it),1);if(old)P.inv.push(old);SEL=null;}
 else if(a==='unch'){if(charmCnt()>=CHARM_MAX)return;P.inv.push(it);P.charms[S.idx]=null;SEL=null;}
 else if(a==='sell'){if(it.lock){msg('Kilitli eşya satılamaz');return;}P.gold+=itemValue(it);P.inv.splice(P.inv.indexOf(it),1);SEL=null;sfx('gold');}
 else if(a==='stash'){P.stash.push(it);P.inv.splice(P.inv.indexOf(it),1);SEL=null;}
 else if(a==='unstash'){if(invCnt()>=INV_MAX){msg('Çanta dolu');return;}P.inv.push(it);P.stash.splice(P.stash.indexOf(it),1);SEL=null;}
 calcStats();renderPanel();}
function bindPanel(){const B=$('#pBody');
 B.querySelectorAll('[data-i]').forEach(b=>{const it=()=>P.inv[+b.dataset.i];
  b.onclick=()=>{const x=it();if(!x)return;const now=performance.now();if(SEL&&SEL.it===x&&now-(b._t||0)<380){quickAct(x);return;}b._t=now;x.nw=0;SEL={src:'inv',it:x};renderPanel();
  /* Dikeyde çift dokunuş süresince hücre yerinde kalsın. */
  if(innerWidth<innerHeight){const pick=SEL,body=$('#pBody'),pos=body.scrollTop;
   setTimeout(()=>{if(SEL!==pick||PANEL!=='inv'||body.scrollTop!==pos)return;
    const tip=$('#tip');if(tip&&tip.getBoundingClientRect().top>body.getBoundingClientRect().bottom-100)tip.scrollIntoView({block:'start'});},400);}
  setTimeout(()=>{const nb=$(`[data-i="${b.dataset.i}"]`);if(nb)nb._t=now;},0);};
  b.oncontextmenu=e=>{e.preventDefault();const x=it();if(x)quickAct(x);};
  b.onpointerenter=e=>{if(e.pointerType!=='mouse')return;const x=it();if(!x)return;x.nw=0;b.classList.remove('nw');const t=$('#tip');if(t&&(!SEL||SEL.it!==x)){t.innerHTML=tipFull({src:'inv',it:x});t.querySelectorAll('button').forEach(btn=>btn.inert=true);t.style.setProperty('--rc',itemCol(x));}};
  b.onpointerleave=e=>{if(e.pointerType!=='mouse'||(SEL&&SEL.it===it()))return;const t=$('#tip');if(t&&SEL){t.innerHTML=tipFull(SEL);t.style.setProperty('--rc',itemCol(SEL.it));}else if(t)t.innerHTML='<div class="tip0">Bir eşyaya dokun<br><small>Çift tık / sağ tık: kuşan · Shift+tık: sat</small></div>';};
  b.addEventListener('click',e=>{if(e.shiftKey){const x=it();if(x&&!x.lock){P.gold+=itemValue(x);P.inv.splice(P.inv.indexOf(x),1);SEL=null;sfx('gold');renderPanel();}}},true);});
 B.querySelectorAll('[data-eq]').forEach(b=>b.onclick=()=>{SEL={src:'eq',it:P.eq[b.dataset.eq],slot:b.dataset.eq};renderPanel();});
 B.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{SEL={src:'ch',it:P.charms[+b.dataset.ch],idx:+b.dataset.ch};renderPanel();});
 B.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{SEL={src:'stash',it:P.stash[+b.dataset.st]};renderPanel();});
 /* Çanta kartı fare/kumanda gezintisinde yeniden yazılır; olay sabit kapsayıcıda kalmalı. */
 const tip=B.querySelector('#tip');
 const apply=b=>{if(!b||b.inert||!SEL)return;if(b.dataset.act)itemAction(b.dataset.act);else if(applyCurrency(b.dataset.cr,SEL.it)){calcStats();renderPanel();}};
 if(tip)tip.onclick=e=>apply(e.target.closest('[data-act],[data-cr]'));
 B.querySelectorAll('[data-act],[data-cr]').forEach(b=>{if(!tip||!tip.contains(b))b.onclick=()=>apply(b);});
 B.querySelectorAll('[data-itab]').forEach(b=>b.onclick=()=>{ITAB=b.dataset.itab;renderPanel();});
 B.querySelectorAll('[data-bulk]').forEach(b=>b.onclick=()=>{const k=b.dataset.bulk;
  if(k==='smart'){smartEquip();return;}if(k==='junk'){sellJunk();return;}
  if(k==='id'){let n=0;for(const it of P.inv)if(it.unid&&P.cur.wis>0){P.cur.wis--;it.unid=false;n++;if(it.rar===4)sfx('unique');}msg(n?n+' eşya tanımlandı':'Tanımlanacak eşya ya da parşömen yok');}
  else if(k==='sort'){const o={gear:0,charm:1,support:2,waystone:3};P.inv.sort((a,b)=>(o[a.kind]-o[b.kind])||(b.rar-a.rar)||((a.slot||'').localeCompare(b.slot||'')));}
  else{const r=+k;let g=0;P.inv=P.inv.filter(it=>{if(it.kind==='gear'&&it.rar===r&&!it.unid){g+=itemValue(it);return false;}return true;});P.gold+=g;if(g){msg('+'+g+' altın');sfx('gold');}}
  SEL=null;renderPanel();});
 bindSkills(B);bindPas(B);bindSet(B);bindNpc(B);}

/* ---------- skills panel ---------- */
let SKSEL=null,SOCK=null;
function skTile(k,attrs,cls,sub){const s=SKILLS[k];const ok=P.lvl>=s.lvl;return `<button class="skt${cls||''}${ok?'':' lk'}" ${attrs} ${ok?'':'disabled'} style="--ec:${ELC[s.el]}" title="${esc(s.n+' — '+s.d)}"><div class="sf"><svg viewBox="0 0 24 24">${ICON[s.ic]}</svg>${ok?'':`<i>Sv ${s.lvl}</i>`}</div><b>${esc(s.n)}</b>${sub!=null?sub:`<small>${s.cost?Math.round(s.cost)+' '+CLASSES[P.cls].res.slice(0,3):s.gen?'+'+CLASSES[P.cls].res.slice(0,3):'—'}${s.cd?' · '+s.cd+'s':''}</small>`}</button>`;}
function skillsHTML(){const BL=boonListHTML();const KEYS=PAD.glyph?['✕','□','△','R1','R2']:['Spc','1','2','3','4'];
 let h=`<div class="sk5">${BL}<div class="ld5">`;
 for(let i=0;i<5;i++){const k=P.load[i];const s=k&&SKILLS[k];h+=`<button class="lds${SKSEL===i?' sel':''}" data-ls="${i}" style="--ec:${s?ELC[s.el]:'#6a5a44'}"><div class="sf"><svg viewBox="0 0 24 24">${s?ICON[s.ic]:ICON.empty}</svg></div><u>${KEYS[i]}</u><b>${s?esc(s.n):'Boş'}</b></button>`;}
 h+=`</div>`;
 const cur=SKSEL!=null?P.load[SKSEL]:null;
 if(SKSEL!=null){h+=`<div class="sub">${SKSEL===0?'Temel saldırı':'Yuva '+SKSEL} · bir beceri seç</div><div class="skg">`;for(const k of CLASSES[P.cls].sk)h+=skTile(k,`data-pick="${k}"`,cur===k?' on':'');h+=`<button class="skt" data-pick=""><div class="sf"><svg viewBox="0 0 24 24">${ICON.empty}</svg></div><b>Boşalt</b><small>&nbsp;</small></button></div>`;
  if(cur){const s=SKILLS[cur],si=skillInst(cur);h+=`<div class="skd" style="--ec:${ELC[s.el]}"><div class="sf"><svg viewBox="0 0 24 24">${ICON[s.ic]}</svg></div><div><b>${esc(s.n)}</b><p>${esc(s.d)}</p><div class="chips">${s.tags.map(t=>`<span>${TAGN[t]||t}</span>`).join('')}${si.total?`<span class="dmg">${Math.round(si.total)} hasar</span>`:''}${s.cd?`<span>${s.cd} sn</span>`:''}</div></div></div>`;}}
 h+=`<div class="sub">Destek taşları</div><div class="sup5">`;
 for(const k of new Set(P.load.filter(Boolean))){const sk=SKILLS[k],si=skillInst(k),nS=supN155(k);const arr=P.sup[k]||(P.sup[k]=[]);
  h+=`<div class="spr" style="--ec:${ELC[sk.el]}"><div class="sf sm"><svg viewBox="0 0 24 24">${ICON[sk.ic]}</svg></div><div class="spn"><b>${esc(sk.n)}</b><small>${si.total?`<em>${Math.round(si.total)}</em> hasar · `:''}${si.cost?Math.round(si.cost)+' '+(ST.bloodMagic?'can':CLASSES[P.cls].res):sk.gen?CLASSES[P.cls].res+' üretir':'bedelsiz'}</small></div><div class="gems">`;
  for(let j=0;j<nS;j++){const it=arr[j];h+=`<button class="gem${it?' full':''}${SOCK&&SOCK.k===k&&SOCK.j===j?' sel':''}" data-sock="${k}:${j}" title="${it?esc(SUPP[it.sk].n+' — '+SUPP[it.sk].d):'Boş yuva'}"><svg viewBox="0 0 24 24">${IICON.support}</svg>${it?`<small>${esc(SUPP[it.sk].n)}</small>`:'<small>+</small>'}</button>`;}h+='</div></div>';
  if(SOCK&&SOCK.k===k){const sups=P.inv.filter(it=>it.kind==='support');const ok=sups.filter(it=>{const s=SUPP[it.sk];return!s.req.length||s.req.some(t=>sk.tags.includes(t));});
   h+=`<div class="spick">${ok.length?ok.map(it=>`<button class="btn sm" data-put="${it.id}" title="${esc(SUPP[it.sk].d)}">◆ ${esc(SUPP[it.sk].n)}</button>`).join(''):'<small style="color:var(--dim)">Uyumlu destek taşı yok. Canavarlardan düşer.</small>'}</div>`;}}
 h+=`</div><div class="sub">Auralar · Ruh <b style="color:#7fe0ff">${ST.spiritUsed}/${ST.spiritTot}</b></div><div class="aur5">`;
 for(const k in AURAS){const a=AURAS[k],on=P.auras.includes(k),ok=P.lvl>=a.lvl;h+=`<button class="aut${on?' on':''}" data-aura="${k}" ${ok?'':'disabled'} title="${esc(a.d)}"><div class="sf sm"><svg viewBox="0 0 24 24">${ICON.buff}</svg></div><div><b>${esc(a.n)}</b><small>${ok?esc(a.d):'Seviye '+a.lvl}</small></div><i>${a.sp}</i></button>`;}
 h+=`</div>${ilahHTML()}<div class="sub">Ustalık hareketleri · seviye ilerledikçe açılır</div><div class="mst5">${MASTERY.map(m=>`<div class="mst${P.lvl>=m.lv?' on':''}"><i>${m.lv}</i><div><b>${esc(m.n)}</b><small>${esc(m.d)}</small></div></div>`).join('')}`;
 return h+'</div></div>';}
function bindSkills(B){B.querySelectorAll('[data-ls]').forEach(b=>b.onclick=()=>{SKSEL=+b.dataset.ls;SOCK=null;renderPanel();});
 B.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{const k=b.dataset.pick||null;if(k){const j=P.load.indexOf(k);if(j>=0)P.load[j]=P.load[SKSEL];}P.load[SKSEL]=k;SKSEL=null;refreshSkillBtns();renderPanel();});
 B.querySelectorAll('[data-sock]').forEach(b=>b.onclick=()=>{const[k,j]=b.dataset.sock.split(':');const arr=P.sup[k];if(arr[+j]){if(invCnt()>=INV_MAX){msg('Çanta dolu');return;}P.inv.push(arr[+j]);arr[+j]=null;SOCK=null;}else SOCK={k,j:+j};renderPanel();});
 B.querySelectorAll('[data-put]').forEach(b=>b.onclick=()=>{const it=P.inv.find(x=>x.id==b.dataset.put);if(!it||!SOCK)return;P.sup[SOCK.k][SOCK.j]=it;P.inv.splice(P.inv.indexOf(it),1);SOCK=null;sfx('craft');renderPanel();});
 B.querySelectorAll('[data-aura]').forEach(b=>b.onclick=()=>{const k=b.dataset.aura;if(P.auras.includes(k))P.auras=P.auras.filter(x=>x!==k);else{if(ST.spiritUsed+AURAS[k].sp>ST.spiritTot){msg('Ruh yetmiyor');return;}P.auras.push(k);}calcStats();renderPanel();});}

/* ---------- passive panel ---------- */
let TV=null,TSEL=null;
function treeAvail(id){if(P.tree.includes(id))return false;return TREE[id].ln.some(n=>P.tree.includes(n));}
function nodeText(n){if(n.d)return esc(n.d);return Object.entries(n.st).map(([k,v])=>esc(modText(k,v))).join('<br>');}
function pasHTML(){
 if(PTAB==='tree'){if(!TV){const s0=TREE[P.tree[0]]||{x:0,y:0};TV={x:s0.x*1.6-260,y:s0.y*1.6-260,w:520,h:520};}let lines='',nodes='';
  for(const n of TREE){for(const m of n.ln)if(m>n.id){const o=TREE[m];const on=P.tree.includes(n.id)&&P.tree.includes(m);lines+=`<line x1="${n.x}" y1="${n.y}" x2="${o.x}" y2="${o.y}" stroke="${on?'#ff9a4a':'#4a3a2a'}" stroke-width="${on?4:2.5}"/>`;}}
  for(const n of TREE){const on=P.tree.includes(n.id),av=treeAvail(n.id),r=n.t==='k'?17:n.t==='n'?12:n.t==='c'?14:7.5;const col=n.arm>=0?ARMS[n.arm].col:'#c8b080';
   nodes+=`<circle data-node="${n.id}" cx="${n.x}" cy="${n.y}" r="${r}" fill="${on?col:'#1a120b'}" stroke="${TSEL===n.id?'#fff':on?'#ffd8a0':av?'#ff8a3c':'#5a4a3a'}" stroke-width="${av||TSEL===n.id?3:2}"/>`;
   if(n.t==='k'||n.t==='n')nodes+=`<text x="${n.x}" y="${n.y+r+13}" fill="${on?'#ffd8a0':'#a19380'}" font-size="11" text-anchor="middle" style="pointer-events:none">${esc(n.name)}</text>`;}
  const sn=TSEL!=null?TREE[TSEL]:null;
  return `<div id="treeWrap"><svg id="treeSvg" viewBox="${TV.x} ${TV.y} ${TV.w} ${TV.h}">${lines}${nodes}</svg>
   <div id="treeZoom"><button class="btn sm" data-z="in">+</button><button class="btn sm" data-z="out">−</button><button class="btn sm" data-z="reset">Tümünü sıfırla (${P.lvl<30?"ücretsiz":100*P.lvl+" altın"})</button></div>
   <div id="treeInfo"><b style="color:var(--ember)">${P.treePts} puan</b> · ${P.tree.length-1} düğüm ayrıldı${sn?`<div style="margin-top:4px"><b>${esc(sn.name||(sn.t==='c'?'Başlangıç':'Küçük düğüm'))}</b><br>${nodeText(sn)}${treeAvail(sn.id)?`<div style="margin-top:6px"><button class="btn pri sm" data-alloc="${sn.id}" ${P.treePts>0?'':'disabled'}>Ayır</button></div>`:''}</div>`:'<div style="color:var(--dim);font-size:12px">Turuncu çerçeveli düğümler ayrılabilir. Sürükleyerek gez.</div>'}</div></div>`;}
 if(PTAB==='asc'){if(P.acts<1)return'<div class="card"><b>Yükseliş kilitli</b><small>1. bölgenin patronunu (4. kat) yen. Her bölge patronu +2 yükseliş puanı verir.</small></div>';
  if(!P.asc)return`<div class="sub">Bir yükseliş sınıfı seç (kalıcı)</div><div class="cards">${Object.keys(ASC).map(k=>`<div class="card"><b style="color:var(--ember)">${ASC[k].n}</b><small>${ASC[k].d}</small>${ASC[k].nodes.map(n=>`<small>· <b>${n.n}</b>: ${esc(n.d)}</small>`).join('')}<button class="btn pri sm" style="margin-top:6px" data-asc="${k}">Seç</button></div>`).join('')}</div>`;
  const A=ASC[P.asc];return`<div class="sub">${A.n} · ${P.ascPts} puan</div><div class="cards">${A.nodes.map((n,i)=>{const on=P.ascN.includes(i);return`<div class="card" style="${on?'border-color:#ff8a3c':''}"><b>${n.n}${on?' ✓':''}</b><small>${esc(n.d)}</small>${on?'':`<button class="btn pri sm" style="margin-top:6px" data-ascn="${i}" ${P.ascPts>0?'':'disabled'}>Ayır</button>`}</div>`;}).join('')}</div>`;}
 const rows=[['Seviye',P.lvl],['Maks. can',ST.maxHp],['Enerji kalkanı',ST.maxEs],['Maks. mana',ST.maxMp],['Zırh',Math.round(ST.armor)],['Kaçınma',Math.round(ST.eva)+' (%'+Math.round(evadeChance()*100)+')'],
  ['Ateş direnci','%'+ST.res.fire],['Soğuk direnci','%'+ST.res.cold],['Yıldırım direnci','%'+ST.res.light],['Saldırı tabanı',ST.atkBase.toFixed(1)],['Büyü tabanı',ST.spBase.toFixed(1)],
  ['Saldırı hızı','x'+ST.aspd.toFixed(2)],['Büyü hızı','x'+ST.cspd.toFixed(2)],['Kritik çarpanı','%'+Math.round(ST.critM*100)],['Can yenilenmesi',ST.regen.toFixed(1)+'/sn'],['Hareket',ST.move.toFixed(2)],
  ['Ruh',ST.spiritUsed+'/'+ST.spiritTot],['Şanslı vuruş','+%'+ST.luck],['Öldürülen',P.kills],['Kademe',TIERS[P.tier].n],['Bölgeler',P.acts+'/'+ACTS.length],['En iyi katliam','x'+(P.bestStreak||0)],['Haritalar',P.mapsDone||0]];
 return `<div class="stt">${rows.map(([a,b])=>`<div>${a}<b>${b}</b></div>`).join('')}</div>`;}
function bindPas(B){const svg=B.querySelector('#treeSvg');
 B.querySelectorAll('[data-asc]').forEach(b=>b.onclick=()=>{P.asc=b.dataset.asc;sfx('lvl');renderPanel();});
 B.querySelectorAll('[data-ascn]').forEach(b=>b.onclick=()=>{if(P.ascPts<1)return;P.ascPts--;P.ascN.push(+b.dataset.ascn);calcStats();sfx('craft');renderPanel();});
 B.querySelectorAll('[data-alloc]').forEach(b=>b.onclick=()=>{const id=+b.dataset.alloc;if(P.treePts<1||!treeAvail(id))return;P.treePts--;P.tree.push(id);calcStats();sfx('craft');renderPanel();});
 B.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>{const z=b.dataset.z;if(z==="reset"){const c=P.lvl<30?0:100*P.lvl;if(P.gold<c){msg('Altın yetmiyor');return;}if(P.tree.length<=1)return;P.gold-=c;P.treePts+=P.tree.length-1;P.tree=[0];calcStats();renderPanel();return;}
  const f=z==='in'?.75:1.33;const cx=TV.x+TV.w/2,cy=TV.y+TV.h/2;TV.w=clamp(TV.w*f,250,1600);TV.h=clamp(TV.h*f,250,1600);TV.x=cx-TV.w/2;TV.y=cy-TV.h/2;renderPanel();});
 if(svg){let drag=null,moved=0;
  svg.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,tx:TV.x,ty:TV.y};moved=0;});
  svg.addEventListener('pointermove',e=>{if(!drag)return;const r=svg.getBoundingClientRect(),s=Math.max(TV.w/r.width,TV.h/r.height);const dx=e.clientX-drag.x,dy=e.clientY-drag.y;moved+=Math.abs(dx)+Math.abs(dy);TV.x=drag.tx-dx*s;TV.y=drag.ty-dy*s;svg.setAttribute('viewBox',`${TV.x} ${TV.y} ${TV.w} ${TV.h}`);});
  svg.addEventListener('pointerup',e=>{const was=drag;drag=null;if(moved<8&&was){const t=e.target.closest('[data-node]');if(t){TSEL=+t.dataset.node;renderPanel();}}});
  svg.addEventListener('wheel',e=>{e.preventDefault();const f=e.deltaY>0?1.12:.89;const cx=TV.x+TV.w/2,cy=TV.y+TV.h/2;TV.w=clamp(TV.w*f,250,1600);TV.h=clamp(TV.h*f,250,1600);TV.x=cx-TV.w/2;TV.y=cy-TV.h/2;svg.setAttribute('viewBox',`${TV.x} ${TV.y} ${TV.w} ${TV.h}`);},{passive:false});}}

/* ---------- settings ---------- */
let RESET2=false;
function setHTML(){return`<div class="list">
 <div class="li"><span>Grafik kalitesi <small style="color:var(--dim)">(yeniden yüklemede uygulanır)</small></span><div class="row">${[['auto',ANDROID296&&!TV10?T16('Otomatik (Android)','Auto (Android)'):T16('Otomatik','Auto')],['high','Yüksek (güçlü ekran kartı)'],['mid','Orta'],['low','Düşük']].map(([k,n])=>`<button class="btn sm${SET.q===k?' pri':''}" data-set="q:${k}">${n}</button>`).join('')}</div></div>
 <div class="li"><span>Ses</span><button class="btn sm" data-set="sound">${SET.sound?'Açık':'Kapalı'}</button></div>
 <div class="li"><span>Ganimet filtresi</span><div class="row">${[['0','Hepsi'],['1','Büyülü+'],['2','Nadir+']].map(([k,n])=>`<button class="btn sm${(SET.filt||0)==+k?' pri':''}" data-set="filt:${k}">${n}</button>`).join('')}</div></div>
 <div class="li"><span>Kumanda titreşimi</span><button class="btn sm" data-set="rumble">${SET.rumble===false?'Kapalı':'Açık'}</button></div>
 <div class="li"><span>Ekran sarsıntısı</span><button class="btn sm" data-set="shake">${SET.shake===false?'Kapalı':'Açık'}</button></div>
 <div class="li"><span>Karakter · slot ${SLOT+1}/16</span><button class="btn sm" data-set="slots">Karakter değiştir</button></div><div class="li" style="flex-wrap:wrap"><span>Kayıt kodu</span><div class="row"><button class="btn sm" data-set="exp">Dışa aktar</button><button class="btn sm" data-set="imp">İçe aktar</button></div><textarea id="saveTx" style="width:100%;min-height:60px;background:#100a06;color:#eadfc8;border:1px solid #4a3a26;border-radius:6px;font:11px monospace" placeholder="Kayıt kodu"></textarea></div>
 <div class="li"><span>Otomatik toplama</span><div class="row">${['Kapalı','Büyülü+','Hepsi','Sadece daha iyiler'].map((n,i)=>`<button class="btn sm${SET.pick===i?' pri':''}" data-set="pick:${i}">${n}</button>`).join('')}</div></div>
 <div class="li"><span>Kaydı sil ve baştan başla</span><button class="btn sm" data-set="reset" style="${RESET2?'border-color:#f44;color:#f88':''}">${RESET2?'Emin misin? Tekrar dokun':'Sil'}</button></div>
 <div class="li" style="display:block;color:var(--dim);font-size:12.5px">DualShock 4 (Diablo IV düzeni): sol çubuk hareket · sağ çubuk nişan · ✕ temel vuruş/etkileşim · □ ana beceri · △ beceri 2 · R1 beceri 3 · R2 beceri 4 · ○ takla/inme · L1 can iksiri · L2 mana iksiri · ↓ portal · → binek · ← beceriler · ↑ etkileşim · Options çanta · Share menü çekmecesi · Start ayarlar · L3 etiket filtresi · R3 yakınlaştır · menüde yön tuşları + ✕, ○ kapat.<br>Sesler: ElevenLabs ile üretilmiş efektler + Kenney (CC0) Impact, RPG ve Sci-Fi ses paketleri.<br>Klavye: WASD hareket · Space/fare temel beceri · 1–4 beceriler · Shift takla · Q/E iksir · F etkileşim · T portal · I çanta · K beceriler · P gelişim. Fare imleci nişan alır; dokunmatikte en yakın düşmana kendiliğinden nişan alınır.</div></div>`;}
function bindSet(B){B.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{const[k,v]=b.dataset.set.split(':');
 if(k==='rumble'){SET.rumble=SET.rumble===false;if(SET.rumble)rumble(.8,.8,200);}else if(k==='filt')SET.filt=+v;else if(k==='shake')SET.shake=SET.shake===false;
 else if(k==='slots'){save();closePanel();MODE='title';$('#hud').classList.add('hide');showTitle();showSlots();return;}
 else if(k==='exp'){save();try{$('#saveTx').value=btoa(unescape(encodeURIComponent(localStorage.getItem(SAVEK)||'')));msg('Kod hazır, kopyala');}catch(e){msg('Dışa aktarılamadı');}return;}
 else if(k==='imp'){try{const s=decodeURIComponent(escape(atob($('#saveTx').value.trim())));JSON.parse(s);localStorage.setItem(SAVEK,s);location.reload();}catch(e){msg('Kod geçersiz');}return;}
 else if(k==='q')SET.q=v;else if(k==='pick')SET.pick=+v;else if(k==='sound'){SET.sound=!SET.sound;if(SET.sound)auInit();else auWake();if(!dmusWant())setBgmVol();}else if(k==='hideNormal')SET.hideNormal=!SET.hideNormal;
 else if(k==='reset'){if(!RESET2){RESET2=true;renderPanel();return;}try{localStorage.removeItem(SAVEK);}catch(e){}location.reload();return;}saveSet();renderPanel();});}

/* ---------- NPCs ---------- */
let OCCSEL=null,TMPSEL=null,DEVSEL=null;
function openNpc(k){NPCK=k;PTAB=null;SEL=null;OCCSEL=null;TMPSEL=null;DEVSEL=null;openPanel('npc');}
const gambleCost=()=>Math.round(90+P.lvl*22+(P.atlas?120:0));
const EXCH=[{g:['trans',3],t:['alch',1]},{g:['aug',3],t:['regal',1]},{g:['alch',4],t:['chaos',1]},{g:['chaos',6],t:['exalt',1]},{g:['exalt',5],t:['divine',1]},{g:['splinter',15],t:['chaos',1]},{g:['splinter',40],t:['exalt',1]},{g:['regal',3],t:['vaal',1]}];
const BUY=[['wis',12],['trans',35],['aug',28],['whet',30],['scrap',30]];
function npcHTML(){const k=NPCK;
 if(k==='smith'){if(PTAB==='sell')return invSellHTML();
  if(PTAB==='salv'){const mats=Object.keys(MATS).map(m=>`<span class="cc" style="color:${MATS[m].c}">${MATS[m].n} <b>${P.mats[m]||0}</b></span>`).join('');
   return`<div class="sub">Eşyaları malzemeye sök. Normal/büyülü → Demir, nadir → Ruh Tozu, efsanevi → Kor Özü, eşsiz → Kadim Sır.</div><div class="cur" style="margin-bottom:8px">${mats}</div>
   <div class="row" style="margin-bottom:8px"><button class="btn sm" data-salvr="0">Normalleri sök</button><button class="btn sm" data-salvr="1">Büyülüleri sök</button><button class="btn sm" data-salvr="2">Nadirleri sök</button></div>
   <div class="grid">${P.inv.map((it,i)=>it.kind==='gear'&&!it.unid?`<div style="display:flex;flex-direction:column;gap:2px">${cellHTML(it,'data-i="'+i+'"',SEL&&SEL.it===it)}<button class="btn sm" data-salv="${it.id}">Sök</button></div>`:'').join('')||'<small>Sökülecek tanımlı eşya yok.</small>'}</div>${SEL?`<div class="tip" style="margin-top:8px">${tipHTML(SEL.it)}</div>`:''}`;}
  if(PTAB==='craft'){const rc=craftCost();return`<div class="sub">Üretim: seçtiğin yuvaya ${P.lvl}. seviye eşya döver. Eşya tanımlanmış gelir.</div>
   <div class="li"><span>Nadir eşya · ${rc.gold} altın, ${rc.demir} Demir, ${rc.ruh} Ruh Tozu</span></div><div class="cards">${GSLOTS.map(s=>`<button class="card" data-craft="2:${s}"><b>${SLN[s]}</b><small>Nadir</small></button>`).join('')}</div>
   <div class="li" style="margin-top:8px"><span class="r3">Efsanevi eşya · ${rc.gold*2} altın, ${rc.ruh*2} Ruh Tozu, ${rc.kor} Kor Özü</span></div><div class="cards">${GSLOTS.map(s=>`<button class="card" data-craft="3:${s}"><b class="r3">${SLN[s]}</b><small>Rastgele öz</small></button>`).join('')}</div>
   <div class="li" style="margin-top:8px"><span>Tılsım · 400 altın, 12 Demir, 3 Ruh Tozu</span><button class="btn sm" data-craft="charm">Üret</button></div>`;}
  const pool=[...EQS.map(s=>P.eq[s]).filter(Boolean),...P.inv.filter(i=>i.kind==='gear')].filter(it=>!it.unid&&it.rar>=1&&!it.cor);
  let h=`<div class="sub">Tavlama: eşyaya kalıcı bir ek özellik işler (eşya başına bir tane; yenisi eskisinin yerine geçer). Bozulmuş eşyalar işlenmez.</div><div class="grid">${pool.map(it=>cellHTML(it,`data-tsel="${it.id}"`,TMPSEL===it)).join('')||'<small>Uygun eşya yok.</small>'}</div>`;
  if(TMPSEL){const cost=60+TMPSEL.il*9;h+=`<div class="tip" style="margin-top:8px">${tipHTML(TMPSEL)}<div class="sub" style="text-align:center">Tarif seç · ${cost} altın + 3 Demir + 1 Ruh Tozu</div><div class="craft">${Object.keys(TEMPER).map(t=>`<button class="btn sm" data-temp="${t}" title="${TEMPER[t].o.map(o=>modText(o[0],o[1])).join(' / ')}">${TEMPER[t].n}</button>`).join('')}</div></div>`;}
  return h;}
 if(k==='alch'&&PTAB==='flask'){const L=P.flaskLv,c=flaskCost();return`<div class="card"><b>İksir seviyesi ${L}/5</b><small>Can iksiri maks. canın %${Math.round(flaskHeal()*100)}'ini yeniler · ${P.flMax} doz</small>${L<5?`<small>Sonraki seviye: %${Math.round((.38+(L+1)*.07)*100)} iyileşme · ${3+Math.floor((L+1)/2)} doz</small><button class="btn pri sm" style="margin-top:6px" data-flask="1">Geliştir · ${c.gold} altın, ${c.demir} Demir, ${c.ruh} Ruh Tozu</button>`:'<small>En üst seviye.</small>'}</div>`;}
 if(k==='alch'&&PTAB==='gem')return`<div class="card"><b>Destek taşı kes</b><small>Ruh Tozundan rastgele bir destek taşı keser. 250 altın + 6 Ruh Tozu.</small><button class="btn pri sm" style="margin-top:6px" data-gemcut="1">Kes</button></div><div class="sub">Sahip olduğun destek taşları: ${P.inv.filter(i=>i.kind==='support').length}</div>`;
 if(k==='stab')return`<div class="sub">Binek: H tuşu ya da binek düğmesi. Savaşta binilmez; bir beceri kullanınca inip %50 güçlü bir iniş vuruşu yaparsın.</div><div class="cards">${Object.keys(MOUNTS).map(m=>{const M=MOUNTS[m],own=(P.mounts||[]).includes(m);const cost=Object.entries(M.cost).map(([a,b])=>a==='gold'?b+' altın':b+' '+MATS[a].n).join(', ');
   return`<div class="card" style="${P.mount===m?'border-color:#ff8a3c':''}"><b>${M.n}</b><small>${M.d}</small><small>+%${M.spd} hareket hızı</small>${own?`<button class="btn sm${P.mount===m?' pri':''}" style="margin-top:6px" data-mnt="${m}">${P.mount===m?'Seçili':'Seç'}</button>`:`<small>${cost}</small><button class="btn pri sm" style="margin-top:6px" data-buym="${m}">Satın al</button>`}</div>`;}).join('')}</div>`;
 if(k==='alch')return`<div class="sub">Takas</div><div class="list">${EXCH.map((e,i)=>`<div class="li"><span>${e.g[1]} ${CURR[e.g[0]].s} <small style="color:var(--dim)">(${P.cur[e.g[0]]||0})</small> → ${e.t[1]} ${CURR[e.t[0]].s}</span><button class="btn sm" data-ex="${i}" ${(P.cur[e.g[0]]||0)>=e.g[1]?'':'disabled'}>Takas</button></div>`).join('')}</div>
  <div class="sub">Satın al</div><div class="list">${BUY.map(([c,p],i)=>`<div class="li"><span>${CURR[c].n} <small style="color:var(--dim)">(${P.cur[c]||0})</small></span><button class="btn sm" data-buy="${i}" ${P.gold>=p?'':'disabled'}>${p} altın</button></div>`).join('')}</div>`;
 if(k==='occ'){
  if(PTAB==='codex')return`<div class="sub">Güç Kodeksi · çıkarılan özler kalıcıdır, en iyi değer saklanır</div><div class="cards">${Object.keys(ASP).map(a=>{const v=P.codex[a];return`<div class="card" style="${v?'border-color:#ff8a24':'opacity:.55'}"><b class="r3">${ASP[a].n}</b><small>${v?esc(ASP[a].t.replace('{v}',fmt(v))):'Henüz bulunmadı · '+esc(ASP[a].t.replace('{v}','?'))}</small></div>`;}).join('')}</div>`;
  if(PTAB==='extract'){const l=P.inv.filter(i=>i.kind==='gear'&&i.rar===3&&!i.unid);return`<div class="sub">Efsanevi eşyayı yok ederek özünü Kodekse kaydet</div><div class="list">${l.map(it=>`<div class="li"><span class="r3">${esc(it.name)} <small style="color:var(--dim)">${ASP[it.asp.k].n} ${fmt(it.asp.v)}</small></span><button class="btn sm pri" data-extr="${it.id}">Öz çıkar</button></div>`).join('')||'<small style="color:var(--dim)">Çantanda tanımlanmış efsanevi eşya yok.</small>'}</div>`;}
  const owned=Object.keys(P.codex);let h=`<div class="sub">1) Kodeksten bir öz seç</div><div class="row">${owned.map(a=>`<button class="btn sm${OCCSEL===a?' pri':''}" data-osel="${a}">${ASP[a].n} ${fmt(P.codex[a])}</button>`).join('')||'<small style="color:var(--dim)">Kodeks boş.</small>'}</div>`;
  if(OCCSEL){const cost=150+P.lvl*15;const l=[...EQS.map(s=>P.eq[s]).filter(Boolean),...P.inv.filter(i=>i.kind==='gear')].filter(it=>!it.unid&&!it.cor&&(it.rar===2||it.rar===3));
   h+=`<div class="sub">2) Nadir ya da efsanevi bir eşya seç · ${cost} altın</div><div class="list">${l.map(it=>`<div class="li"><span class="r${it.rar}">${esc(it.name)} <small style="color:var(--dim)">${SLN[it.slot]}</small></span><button class="btn sm pri" data-imp="${it.id}" ${P.gold>=cost?'':'disabled'}>İşle</button></div>`).join('')||'<small>Uygun eşya yok.</small>'}</div>`;}
  return h;}
 if(k==='gam'){const c=gambleCost();return`<div class="sub">Kumar · ${c} altın · eşya tanımlanmamış gelir, nadir ve üstü şansı yüksektir</div><div class="cards">${GSLOTS.map(s=>`<button class="card" data-gam="${s}" ${P.gold>=c?'':'disabled'}><b>${SLN[s]}</b><small>${c} altın</small></button>`).join('')}</div>`;}
 if(k==='stash')return`<div class="cols" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,280px)"><div><div class="sub">Sandık ${P.stash.length}/${STASH_MAX}</div><div class="grid">${P.stash.map((it,i)=>cellHTML(it,`data-st="${i}"`,SEL&&SEL.it===it)).join('')||'<small>Boş.</small>'}</div></div>
  <div><div class="sub">Çanta ${P.inv.length}/${INV_MAX}</div><div class="grid">${P.inv.map((it,i)=>cellHTML(it,`data-i="${i}"`,SEL&&SEL.it===it)).join('')}</div></div><div><div class="tip">${SEL?tipFull(SEL):'<small>Bir eşyaya dokun.</small>'}</div></div></div>`;
 if(k==='wp'){let h=`<div class="sub">Kontrol noktaları · her 5 katta bir · en derin: ${floorFF(P.maxFloor)}. kat (${ACTS[floorAct(P.maxFloor)].n})</div>`;
  ACTS.forEach((A,ai)=>{const open=ai===0||P.acts>=ai;const top=P.ckpt&&P.ckpt[ai]||(open?ai*FLOORS_PER_ACT+1:0);
   h+=`<div class="wpa${open?'':' lk'}"><div class="wph"><b>${ai+1}. ${A.n}</b><small>${open?`Alan sv ${floorAlvl(ai*50+1)}–${floorAlvl(ai*50+50)}`:'Kilitli · önceki bölge patronunu yen'}</small><i style="width:${open?Math.round((floorFF(Math.max(top,ai*50+1))/50)*100):0}%"></i></div><div class="wpl">`;
   const pts=[1,5,10,15,20,25,30,35,40,45,50];for(const ff of pts){const f=ai*FLOORS_PER_ACT+ff,ok=open&&top>=f;h+=`<button class="wpn${ff===50?' bs':''}${ok?'':' lk'}" ${ok?`data-wp="${f}"`:'disabled'} title="${ff}. kat"><span>${ff===50?'☠':ff}</span></button>`;}
   h+='</div></div>';});return h;}
 if(k==='tier')return`<div class="sub">Zorluk arttıkça canavarlar güçlenir; tecrübe ve ganimet artar, dirençlerin düşer. Yeni bölgelerde uygulanır.</div><div class="cards">${TIERS.map((t,i)=>{const ok=i<P.tiersOpen;return`<button class="card" data-tier="${i}" ${ok?'':'disabled'} style="${P.tier===i?'border-color:#ff8a3c':''}${ok?'':';opacity:.45'}"><b>${t.n}${P.tier===i?' ✓':''}</b><small>Can x${t.hp} · Hasar x${t.dmg} · Tecrübe x${t.xp} · Ganimet x${t.drop} · Direnç ${t.res}%</small>${ok?'':`<small>${t.rq}</small>`}</button>`;}).join('')}</div>`;
 if(k==='device'){if(!P.atlas)return`<div class="card"><b>Harita Cihazı uykuda</b><small>Son bölgenin patronunu (${MAXFLOOR}. kat) yen. Atlas ve sonsuz haritalar açılır.</small></div>`;
  const l=P.inv.filter(i=>i.kind==='waystone');let h=`<div class="sub">Bir Geçit Taşı yerleştir. Taş harcanır; harita patronunu yenince yeni taşlar düşer. Taşları kürelerle de geliştirebilirsin.</div><div class="grid">${l.map(it=>cellHTML(it,`data-dev="${it.id}"`,DEVSEL===it)).join('')||'<small style="color:var(--dim)">Çantanda Geçit Taşı yok.</small>'}</div>`;
  if(DEVSEL)h+=`<div class="tip" style="margin-top:8px">${tipHTML(DEVSEL)}<div class="acts"><button class="btn pri" data-open="${DEVSEL.id}">Haritayı aç</button></div>${craftRow(DEVSEL)}</div>`;return h;}
 return'';}
function invSellHTML(){return`<div class="row" style="margin-bottom:8px"><button class="btn sm" data-bulk="0">Normalleri sat</button><button class="btn sm" data-bulk="1">Büyülüleri sat</button><button class="btn sm" data-sellr="2">Tanımlı nadirleri sat</button></div>
 <div class="cols" style="grid-template-columns:minmax(0,1fr) minmax(0,300px)"><div><div class="grid">${P.inv.map((it,i)=>cellHTML(it,`data-i="${i}"`,SEL&&SEL.it===it)).join('')||'<small>Boş.</small>'}</div></div><div><div class="tip">${SEL?tipFull(SEL):'<small>Bir eşyaya dokun.</small>'}</div></div></div>`;}
function bindNpc(B){
 B.querySelectorAll('[data-salv]').forEach(b=>b.onclick=()=>{const it=P.inv.find(i=>i.id==b.dataset.salv);if(it){salvage(it);SEL=null;renderPanel();}});
 B.querySelectorAll('[data-salvr]').forEach(b=>b.onclick=()=>{const r=+b.dataset.salvr;P.inv.filter(it=>it.kind==='gear'&&it.rar===r&&!it.unid).forEach(salvage);SEL=null;renderPanel();});
 B.querySelectorAll('[data-craft]').forEach(b=>b.onclick=()=>{const v=b.dataset.craft;const rc=craftCost();if(invCnt()>=INV_MAX){msg('Çanta dolu');return;}
  if(v==='charm'){if(!pay({gold:400,demir:12,ruh:3}))return;const c=makeCharm(P.lvl);P.inv.push(c);SEL={src:'inv',it:c};}
  else{const[r,sl]=v.split(':');const cost=r==='3'?{gold:rc.gold*2,ruh:rc.ruh*2,kor:rc.kor}:{gold:rc.gold,demir:rc.demir,ruh:rc.ruh};if(!pay(cost))return;const it=makeGear(P.lvl,+r,sl);it.unid=false;P.inv.push(it);SEL={src:'inv',it};msg('Üretildi: <span class="r'+it.rar+'">'+esc(it.name)+'</span>');}
  sfx('craft');shake(.1);renderPanel();});
 B.querySelectorAll('[data-flask]').forEach(b=>b.onclick=()=>{if(P.flaskLv>=5||!pay(flaskCost()))return;P.flaskLv++;P.flMax=3+Math.floor(P.flaskLv/2);P.fl=[P.flMax,P.flMax];sfx('lvl');renderPanel();});
 B.querySelectorAll('[data-gemcut]').forEach(b=>b.onclick=()=>{if(invCnt()>=INV_MAX)return;if(!pay({gold:250,ruh:6}))return;const g=makeSupport();P.inv.push(g);sfx('craft');msg('Kesildi: <span class="rs">'+esc(g.name)+'</span>');renderPanel();});
 B.querySelectorAll('[data-buym]').forEach(b=>b.onclick=()=>{const m=b.dataset.buym;if(!pay(MOUNTS[m].cost))return;P.mounts=P.mounts||[];P.mounts.push(m);P.mount=m;sfx('whinny');banner(MOUNTS[m].n,'Artık senin');renderPanel();});
 B.querySelectorAll('[data-mnt]').forEach(b=>b.onclick=()=>{P.mount=b.dataset.mnt;if(P.riding)dismount();renderPanel();});
 B.querySelectorAll('[data-tsel]').forEach(b=>b.onclick=()=>{TMPSEL=[...EQS.map(s=>P.eq[s]),...P.inv].find(i=>i&&i.id==b.dataset.tsel);renderPanel();});
 B.querySelectorAll('[data-temp]').forEach(b=>b.onclick=()=>{const it=TMPSEL,cost=60+it.il*9;if(!pay({gold:cost,demir:3,ruh:1}))return;const o=pick(TEMPER[b.dataset.temp].o);let v=R(o[1],o[2])*(1+it.il*.02);v=o[2]<6?Math.round(v*10)/10:Math.round(v);it.tmp={k:o[0],v};sfx('craft');msg('Tavlandı: '+esc(modText(o[0],v)));calcStats();renderPanel();});
 B.querySelectorAll('[data-sellr]').forEach(b=>b.onclick=()=>{let g=0;P.inv=P.inv.filter(it=>{if(it.kind==='gear'&&it.rar===2&&!it.unid){g+=itemValue(it);return false;}return true;});P.gold+=g;if(g)msg('+'+g+' altın');renderPanel();});
 B.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>{const e=EXCH[+b.dataset.ex];if((P.cur[e.g[0]]||0)<e.g[1])return;P.cur[e.g[0]]-=e.g[1];P.cur[e.t[0]]=(P.cur[e.t[0]]||0)+e.t[1];sfx('craft');renderPanel();});
 B.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const[c,p]=BUY[+b.dataset.buy];if(P.gold<p)return;P.gold-=p;P.cur[c]=(P.cur[c]||0)+1;sfx('gold');renderPanel();});
 B.querySelectorAll('[data-extr]').forEach(b=>b.onclick=()=>{const it=P.inv.find(i=>i.id==b.dataset.extr);if(!it)return;const a=it.asp;const was=P.codex[a.k];if(!was||a.v>was)P.codex[a.k]=a.v;P.inv.splice(P.inv.indexOf(it),1);sfx('unique');msg(`<span class="r3">${ASP[a.k].n}</span> Kodekse ${was&&a.v<=was?'(daha iyisi zaten var)':'kaydedildi'}`);renderPanel();});
 B.querySelectorAll('[data-osel]').forEach(b=>b.onclick=()=>{OCCSEL=b.dataset.osel;renderPanel();});
 B.querySelectorAll('[data-imp]').forEach(b=>b.onclick=()=>{const it=[...EQS.map(s=>P.eq[s]),...P.inv].find(i=>i&&i.id==b.dataset.imp);const cost=150+P.lvl*15;if(!it||P.gold<cost)return;P.gold-=cost;it.asp={k:OCCSEL,v:P.codex[OCCSEL]};it.rar=3;nameItem(it);sfx('unique');msg('<span class="r3">Öz işlendi</span>');calcStats();renderPanel();});
 B.querySelectorAll('[data-gam]').forEach(b=>b.onclick=()=>{const c=gambleCost();if(P.gold<c)return;if(invCnt()>=INV_MAX){msg('Çanta dolu');return;}P.gold-=c;const r=Math.random();const it=makeGear(Math.max(1,P.lvl),r<.03?4:r<.09?3:r<.4?2:1,b.dataset.gam);it.unid=it.rar>=2;P.inv.push(it);SEL={src:'inv',it};sfx('gold');msg('Kumar: '+esc(labelText(it)));renderPanel();});
 B.querySelectorAll('[data-wp]').forEach(b=>b.onclick=()=>{closePanel();enterFloor(+b.dataset.wp);});
 B.querySelectorAll('[data-tier]').forEach(b=>b.onclick=()=>{P.tier=+b.dataset.tier;calcStats();msg('Kademe: '+TIERS[P.tier].n);renderPanel();});
 B.querySelectorAll('[data-dev]').forEach(b=>b.onclick=()=>{DEVSEL=P.inv.find(i=>i.id==b.dataset.dev);SEL={src:'inv',it:DEVSEL};renderPanel();});
 B.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{const it=P.inv.find(i=>i.id==b.dataset.open);if(!it)return;P.inv.splice(P.inv.indexOf(it),1);closePanel();openMap(it);});
 if(NPCK==='device'&&DEVSEL)B.querySelectorAll('[data-cr]').forEach(b=>b.onclick=()=>{if(applyCurrency(b.dataset.cr,DEVSEL))renderPanel();});
}

function pay(c){for(const k in c){const have=k==='gold'?P.gold:(P.mats[k]||0);if(have<c[k]){sfx('ui_err');msg('Yetersiz: '+(k==='gold'?'altın':MATS[k].n));return false;}}for(const k in c){if(k==='gold')P.gold-=c[k];else P.mats[k]-=c[k];}return true;}
const craftCost=()=>({gold:250+P.lvl*20,demir:8+Math.floor(P.lvl/3),ruh:2+Math.floor(P.lvl/8),kor:2});
const flaskCost=()=>({gold:Math.round(300*Math.pow(P.flaskLv,1.6)),demir:10*P.flaskLv,ruh:2*(P.flaskLv-1)});
const flaskHeal=()=>(.38+P.flaskLv*.07)*ST.flask;
function salvage(it){if(it&&it.lock){msg('Kilitli eşya sökülemez');return;}const i=P.inv.indexOf(it);if(i<0)return;P.inv.splice(i,1);const g={0:{demir:1},1:{demir:2,ruh:chance(.2)?1:0},2:{demir:1,ruh:RI(1,2)},3:{ruh:2,kor:1},4:{kor:1,sir:1},5:{kor:10,sir:10}}[it.rar];for(const k in g)P.mats[k]=(P.mats[k]||0)+g[k];sfx('break');}
