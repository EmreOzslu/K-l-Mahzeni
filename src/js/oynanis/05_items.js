/* ================= EŞYA: özellik atma, isimlendirme, ekipman/benzersiz/tılsım/destek üretimi, ipucu HTML, para birimi uygulama ================= */
let NORIG=false;
let UID=(Date.now()%1e8)|0;
const tierM=(il,p)=>p?Math.sqrt(1+(il-1)*.12):1+(il-1)*.15;
function rollAff(a,il){const v=R(a.a,a.b)*tierM(il,a.p);return a.f?Math.round(v*10)/10:Math.max(1,Math.round(v));}
const GEARBASE222=new Map();
const baseOf=n=>{if(GEARBASE222.has(n))return GEARBASE222.get(n);for(const s in BASES)for(const b of BASES[s])if(b.n===n)return b;return null;};
function rarCls(it){if(it.kind==='support')return'rs';if(it.kind==='charm')return'rch';if(it.kind==='waystone')return'r'+it.rar;return'r'+it.rar;}
function affPool(it){if(it.kind==='waystone')return WMODS.filter(a=>!it.mods.some(m=>m.k===a.k));const sl=it.slot;return AFF.filter(a=>(!a.sl||a.sl.includes(sl))&&!it.mods.some(m=>m.k===a.k));}
function addRandMod(it){const pool=affPool(it);if(!pool.length)return false;const a=wpick(pool,x=>x.w||5);
 const v=it.kind==='waystone'?RI(a.a,a.b):rollAff(a,it.il);it.mods.push({k:a.k,v});return true;}
function setDefs(it){const b=baseOf(it.km222?.from||it.base);it.def={};if(!b||!b.d)return;const m=(DEFM[it.slot]||0)*(1+(b.t||0)*.18),il=it.il;
 const arm=Math.round((12+il*4)*m*R(.85,1.15)),eva=Math.round((12+il*4)*m*R(.85,1.15)),es=Math.round((6+il*1.7)*m*R(.85,1.15));
 if(b.d==='arm')it.def.armor=arm;else if(b.d==='eva')it.def.eva=eva;else if(b.d==='es')it.def.es=es;else if(b.d==='armes'){it.def.armor=Math.round(arm*.6);it.def.es=Math.round(es*.6);}}
function nameItem(it){if(it.kind!=='gear'||it.rar===4)return;
 if(it.rar===0)it.name=it.base;else if(it.rar===1){const a=it.mods[0]&&AFFK[it.mods[0].k];it.name=(a?a.adj+' ':'')+it.base;}
 else if(!it.rname){it.rname=pick(RN1)+' '+pick(RN2);it.name=it.rname;}else it.name=it.rname;}
function makeGear(il,rar,slot){
 if(!slot)slot=wpick(GSLOTS,s=>s==='weapon'?1.4:s==='ring'?1.3:1);
 if(rar===4)return makeUnique(il,slot);
 let pool=BASES[slot];if(slot==='weapon'&&P&&P.cls&&chance(.75))pool=pool.filter(b=>b.cls===P.cls);const tmx=Math.min(4,Math.floor(il/10));const tp=pool.filter(b=>(b.t||0)<=tmx);if(tp.length)pool=tp;const B=wpick(pool,b=>(b.t||0)===tmx?3:(b.t||0)===tmx-1?2:1);
 const it={id:UID++,kind:'gear',slot,base:B.n,m:B.m,cls:B.cls,rar,il,q:0,imp:{},mods:[],unid:rar>=2,cor:false,asp:null,name:''};
 if(B.imp)for(const k in B.imp){const[a,b]=B.imp[k];let v=a===b?a:R(a,b);if(FLATK.has(k))v*=tierM(il);v*=1+(B.t||0)*.1;it.imp[k]=k==='charm'?a:(k==='crit'?Math.round(v*10)/10:Math.round(v));}it.bt=B.t||0;
 setDefs(it);
 const n=rar===0?0:rar===1?RI(1,2):RI(3,5);for(let i=0;i<n;i++)addRandMod(it);
 if(rar===3){const k=pick(Object.keys(ASP)),a=ASP[k];let v=R(a.a,a.b)*(1+Math.min(.3,il*.006));it.asp={k,v:a.i?Math.round(v):Math.round(v*10)/10};}
 nameItem(it);return it;
}
function makeUnique(il,slot,forceId){
 let pool=forceId?BUNI.filter(u=>u.id===forceId):UNI.filter(u=>!slot||u.slot===slot);if(!pool.length)pool=UNI;if(P&&P.cls){const cp=pool.filter(u=>u.slot!=='weapon'||(baseOf(u.base)||{}).cls===P.cls);if(cp.length&&chance(.8))pool=cp;}const u=pick(pool);const t=tierM(il)*(forceId?1.25:1);
 const b=baseOf(u.base);const it={id:UID++,kind:'gear',slot:u.slot,base:u.base,m:b&&b.m,cls:b&&b.cls,rar:4,il,q:0,imp:{},mods:[],uid:u.id,unid:true,cor:false,asp:null,name:u.name,fl:u.fl};
 if(b&&b.imp)for(const k in b.imp){const[a,c]=b.imp[k];it.imp[k]=k==='charm'?a:Math.round(FLATK.has(k)?R(a,c)*t:R(a,c));}
 setDefs(it);for(const k in u.mods){let v=u.mods[k];if(FLATK.has(k))v=Math.round(v*(.6+.4*t)*10)/10;it.mods.push({k,v,fx:1});}return it;
}
function makeCharm(il){const ck=pick(Object.keys(CHARMS));return{id:UID++,kind:'charm',ck,rar:0,il,name:CHARMS[ck].n,uses:chance(.25)?2:1,dur:RI(0,30)};}
function makeSupport(sk){sk=sk||pick(Object.keys(SUPP));return{id:UID++,kind:'support',sk,rar:1,il:1,name:SUPP[sk].n+' Desteği'};}
function makeWaystone(tier,rar){const it={id:UID++,kind:'waystone',tier,rar:rar||0,il:20+tier*2,mods:[],unid:false,cor:false,name:'Geçit Taşı · Kademe '+tier};const n=rar===1?RI(1,2):rar===2?RI(3,4):0;for(let i=0;i<n;i++)addRandMod(it);return it;}
function modText(k,v){const a=AFFK[k];if(a){const t=a.t;if(typeof v==='string')return t.replace('{v}',v);/* tezgâh listeleri '#' yollar */return v<0?t.replace('artırılmış','azaltılmış').replace('{v}',fmt(-v)):t.replace('{v}',fmt(v));}
 if(SPT[k])return SPT[k].replace('{v}',fmt(v));const w=WMODS.find(x=>x.k===k);if(w)return w.t.replace('{v}',fmt(v));return k+' '+v;}
function itemValue(it){if(it.kind==='support')return 25;if(it.kind==='charm')return 15;if(it.kind==='waystone')return 30*it.tier;return Math.round([1,4,10,22,30,400][it.rar]*(1+it.il*.25));}
/* İşçilik, eşya seviyesinden okunur. Kayda, zar havuzuna ve satış değerine yazılmaz. */
const finish424=[10,25,40,60,80,100];
function rank424(it){
 if(!it||it.kind!=='gear'||it.unid||!Number.isFinite(it.il))return 0;
 let i=0;while(i<finish424.length&&it.il>=finish424[i])i++;
 return i;
}
function bonus424(it){
 if(!rank424(it))return 0;
 return Math.round(Math.min(100,it.il)**2/100);
}
function trait424(it){
 switch(it.slot){
  case 'weapon':return it.cls==='cadi'||it.m==='wand'||it.m==='staff'?'spellBase424':'weaponBase424';
  case 'helm':case 'armor':case 'gloves':case 'boots':
   return it.def?.armor?'armor':it.def?.eva?'eva':it.def?.es?'es':'life';
  case 'belt':case 'amulet':case 'ring':case 'ring1':case 'ring2':return 'life';
  default:return '';
 }
}
function tip424(it){
 const rank=rank424(it),key=rank&&trait424(it);if(!key)return '';
 const title=T16(['Dövme','Su verilmiş','İşlemeli','Mühürlü','Taçlı','Ustalık'][rank-1],
                 ['Forged','Tempered','Engraved','Sealed','Crowned','Masterwork'][rank-1]);
 const names={armor:['Zırh','Armour'],eva:['Kaçınma','Evasion'],es:['Enerji kalkanı','Energy shield'],
  life:['Can','Life'],weaponBase424:['Temel saldırı','Base attack'],spellBase424:['Temel büyü','Base spell']};
 return '<div class="work424 w'+rank+'"><span>'+title+'</span><i aria-hidden="true">'+
  '<b></b>'.repeat(rank)+'</i><strong>+'+bonus424(it)+' '+T16(...names[key])+'</strong></div>';
}
function tipHTML(it){
 if(!it)return'';let h=`<div class="tih" style="--rc:${itemCol(it)}"><div class="tic">${iconSVG(it)}</div><h3 class="${rarCls(it)}">${esc(it.unid?(it.rar===4?'Tanımlanmamış Eşsiz':it.base):it.name)}</h3></div>`;
 if(it.kind==='support'){const s=SUPP[it.sk];return h+`<div class="bs">Destek Taşı · ${s.req.length?s.req.map(t=>({projectile:'mermi',area:'alan',chain:'zincir',spell:'büyü'})[t]).join('/')+' becerileri':'tüm beceriler'}</div><div class="md">${esc(s.d)}</div><div class="fl">Beceriler panelinden bir beceriye yerleştir.</div>`;}
 if(it.kind==='charm'){const c=CHARMS[it.ck];return h+`<div class="bs">Tılsım · ${it.uses} kullanım</div><div class="md">${esc(c.d)}</div>${it.dur?`<div class="md">%${it.dur} daha uzun etki</div>`:''}<div class="fl">Öldürdükçe dolar, koşul oluşunca kendiliğinden tetiklenir.</div>`;}
 if(it.kind==='waystone'){const q=wayQuant(it);return h+`<div class="bs">${RARN[it.rar]} · Alan seviyesi ${it.il}</div>${it.mods.length?`<div class="md">${it.mods.map(m=>esc(modText(m.k,m.v))).join('<br>')}</div>`:''}<div class="im">Eşya miktarı +%${q}</div>${it.cor?'<div class="cor">Bozulmuş</div>':''}<div class="fl">Kasabadaki Harita Cihazına yerleştir.</div>`;}
 h+=`<div class="bs">${it.rar>=2&&!it.unid?esc(it.base)+' · ':''}${SLN[it.slot]}${it.bt?' · Kademe '+['I','II','III','IV','V'][it.bt]:''} · Eşya sv ${it.il}${it.q?` · Kalite %${it.q}`:''}</div>`;
 h+=tip424(it);
 if(it.cls)h+=`<div class="bs" style="color:${it.cls===P.cls?'#9fe07a':'#ff6a5a'}">${CLASSES[it.cls].n} silahı</div>`;if(it.bound)h+=`<div class="bs" style="color:#7fe0ff">◆ Sana bağlı ganimet</div>`;
 const im=[];if(it.def){if(it.def.armor)im.push(`Zırh: ${Math.round(it.def.armor*(1+(it.q||0)/100)*upMul160(it))}`);if(it.def.eva)im.push(`Kaçınma: ${Math.round(it.def.eva*(1+(it.q||0)/100)*upMul160(it))}`);if(it.def.es)im.push(`Enerji Kalkanı: ${Math.round(it.def.es*(1+(it.q||0)/100)*upMul160(it))}`);}
 for(const k in it.imp)if(k==='charm')im.push(`+${it.imp[k]} tılsım yuvası`);else im.push(modText(k,k==='physFlat'&&it.slot==='weapon'?Math.round(it.imp[k]*(1+(it.q||0)/100)*upMul160(it)):it.imp[k]));
 if(im.length)h+=`<div class="im">${im.map(esc).join('<br>')}</div>`;
 if(it.vi)h+=`<div class="vi">${esc(modText(it.vi.k,it.vi.v))}</div>`;
 if(it.unid)return h+`<div class="cor" style="color:#f88">Tanımlanmamış</div>`;{const ue=uEffOf(it);if(ue&&UEFF[ue])h+=`<div class="ueff">✦ ${esc(UEFF[ue].d)}</div>`;const mf=myFxOf(it);if(mf)h+=`<div class="myfx"><b>✦ ${esc(mf.n)} ✦</b>${esc(mf.d)}</div><div class="mytag">MİTİK · ${esc((CLASSES[it.mcls]||{}).n||'')}</div>`;}
 if(it.mods.length)h+=`<div class="md">${it.mods.map(m=>esc(modText(m.k,m.v))).join('<br>')}</div>`;
 if(it.asp){const a=ASP[it.asp.k];h+=`<div class="asp"><b>${esc(a.n)}:</b> ${esc(a.t.replace('{v}',fmt(it.asp.v)))}</div>`;}
 if(it.tmp)h+=`<div class="tmp">Tavlama: ${esc(modText(it.tmp.k,it.tmp.v))}</div>`;
 if(it.fl)h+=`<div class="fl">${esc(it.fl)}</div>`;
 if(it.cor)h+=`<div class="cor">Bozulmuş</div>`;return h;
}
function wayQuant(it){let q=0;for(const m of it.mods){const w=WMODS.find(x=>x.k===m.k);if(w)q+=w.q;}return q+(it.cor?10:0);}
const isCraftable=it=>!it.unid&&!it.cor&&((it.kind==='gear'&&it.rar<4)||it.kind==='waystone');
const maxMods=it=>it.kind==='waystone'?5:6;
const VAALI=[{k:'critM',v:25},{k:'lifeP',v:8},{k:'allRes',v:12},{k:'luck',v:20},{k:'cdr',v:8},{k:'spirit',v:10},{k:'areaP',v:15}];
const CRAFT={
 wis:{ok:it=>it.unid,do:it=>{it.unid=false;}},
 trans:{ok:it=>isCraftable(it)&&it.rar===0,do:it=>{it.rar=1;it.mods=[];const n=RI(1,2);for(let i=0;i<n;i++)addRandMod(it);}},
 aug:{ok:it=>isCraftable(it)&&it.rar===1&&it.mods.length<2,do:it=>addRandMod(it)},
 alch:{ok:it=>isCraftable(it)&&it.rar===0,do:it=>{it.rar=2;it.mods=[];const n=it.kind==='waystone'?3:RI(4,5);for(let i=0;i<n;i++)addRandMod(it);}},
 regal:{ok:it=>isCraftable(it)&&it.rar===1,do:it=>{it.rar=2;addRandMod(it);}},
 exalt:{ok:it=>isCraftable(it)&&it.rar>=2&&it.mods.length<maxMods(it),do:it=>addRandMod(it)},
 chaos:{ok:it=>isCraftable(it)&&it.rar>=2&&it.mods.length>0,do:it=>{it.mods.splice(RI(0,it.mods.length-1),1);addRandMod(it);}},
 divine:{ok:it=>!it.unid&&!it.cor&&it.kind==='gear'&&it.mods.length>0,do:it=>{for(const m of it.mods){const a=AFFK[m.k];if(m.fx||!a){if(typeof m.v==='number'&&m.v>1)m.v=Math.round(m.v*R(.85,1.15)*10)/10;}else m.v=rollAff(a,it.il);}}},
 vaal:{ok:it=>!it.unid&&!it.cor&&(it.kind==='gear'||it.kind==='waystone'),do:it=>{const r=Math.random();it.cor=true;
  if(it.kind==='waystone'){if(r<.5){it.tier++;it.il+=2;it.name='Geçit Taşı · Kademe '+it.tier;}else{addRandMod(it);addRandMod(it);}return'Bozuldu';}
  if(r<.3)return'Bozuldu: değişiklik yok';
  if(r<.6){it.vi=pick(VAALI);return'Bozuldu: yeni örtük özellik';}
  if(r<.8){if(it.rar===4){it.mods.forEach(m=>{if(typeof m.v==='number'&&m.v>1)m.v=Math.round(m.v*1.2*10)/10;});return'Bozuldu: değerler yükseldi';}
   it.rar=Math.max(2,it.rar);it.mods=[];const n=RI(4,6);for(let i=0;i<n;i++)addRandMod(it);nameItem(it);return'Bozuldu: yeniden doğdu';}
  const m=it.mods.length?pick(it.mods):null;if(m&&typeof m.v==='number')m.v=Math.round(m.v*1.3*10)/10;return'Bozuldu: bir özellik güçlendi';}},
 whet:{ok:it=>it.kind==='gear'&&it.slot==='weapon'&&(it.q||0)<20&&!it.cor&&!it.unid,do:it=>{it.q=Math.min(20,(it.q||0)+5);}},
 scrap:{ok:it=>it.kind==='gear'&&DEFM[it.slot]&&(it.q||0)<20&&!it.cor&&!it.unid,do:it=>{it.q=Math.min(20,(it.q||0)+5);}}
};
function applyCurrency(k,it){if(!P.cur[k]||!CRAFT[k].ok(it))return false;P.cur[k]--;const res=CRAFT[k].do(it);if(it.kind==='gear')nameItem(it);sfx(/vaal|divine|exalt|chaos|annul/.test(k)?'curr_x':'curr');
 if(k==='wis'&&it.rar===4){sfx('unique');}msg(`<span class="rc">${CURR[k].s}</span> · ${typeof res==='string'?res:esc(it.name)}`);return true;}
function rollRarity(bonus){const b=1+bonus;const r=Math.random();if(r<.01*b)return 4;if(r<.035*b)return 3;if(r<.13*b)return 2;if(r<.45*Math.min(b,1.8))return 1;return 0;}
function rollCurrency(){const ks=Object.keys(CURR).filter(k=>CURR[k].w>0);return wpick(ks,k=>CURR[k].w);}

/* ================= STATS ================= */
function gatherStats(){const s={},add=(k,v)=>{s[k]=(s[k]||0)+v;};s.wPhys=0;
 for(const sl of EQS){const it=P.eq[sl];if(!it||it.unid)continue;const q=(1+(it.q||0)/100)*upMul160(it);
  const bonus=bonus424(it);if(bonus){const key=trait424(it);if(key)add(key,bonus);}
  if(it.def){if(it.def.armor)add('armor',it.def.armor*q);if(it.def.eva)add('eva',it.def.eva*q);if(it.def.es)add('es',it.def.es*q);}
  for(const k in it.imp){if(sl==='weapon'&&k==='physFlat')add('wPhys',it.imp[k]*q);else add(k,it.imp[k]);}
  for(const m of it.mods){if(sl==='weapon'&&m.k==='physFlat')add('wPhys',m.v*q);else add(m.k,m.v);}
  if(it.vi)add(it.vi.k,it.vi.v);if(it.tmp)add(it.tmp.k,it.tmp.v);if(it.asp)add('asp_'+it.asp.k,it.asp.v);}
 for(const id of P.tree){const n=TREE[id];if(n)for(const k in n.st)add(k,n.st[k]);}
 if(P.asc)P.ascN.forEach(i=>{const n=ASC[P.asc].nodes[i];for(const k in n.st)add(k,n.st[k]);});
 if(typeof uStats==='function')uStats(add);if(typeof ilahStats==='function')ilahStats(add);
 s.spiritTot=30+15*Math.min(P.acts,4)+(s.spirit||0);let used=0;
 for(const a of P.auras){const A=AURAS[a];if(!A)continue;if(used+A.sp>s.spiritTot)continue;used+=A.sp;for(const k in A.st)add(k,A.st[k]);}
 s.spiritUsed=used;
 const B=P.buff;if(B.hiz){add('aspd',50);add('cspd',50);add('move',50);}if(B.kac)add('move',30);if(B.kor)add('fireRes',40);
 return s;}
function calcStats(){const s=gatherStats(),L=P.lvl,g=k=>s[k]||0;
 const CB=CLASSES[P.cls]?CLASSES[P.cls].base:{};for(const k in CB)s[k]=(s[k]||0)+CB[k];
 let maxHp=(80+L*12+g('life'))*(1+g('lifeP')/100);if(g('glass'))maxHp*=.7;
 const rage=CLASSES[P.cls]&&CLASSES[P.cls].rage;const maxMp=g('bloodMagic')?0:rage?100+g('mana')*.25:(40+L*5+g('mana'))*(1+g('manaP')/100);
 let es=g('es')*(1+g('esP')/100);if(g('soulShield'))es+=maxHp*.4;
 const tp=(TIERS[P.tier]||TIERS[1]).res+(Z&&Z.mods&&Z.mods.eleRes?-Z.mods.eleRes:0);
 const res={fire:clamp(g('fireRes')+g('allRes')+tp,-100,75),cold:clamp(g('coldRes')+g('allRes')+tp,-100,75),light:clamp(g('lightRes')+g('allRes')+tp,-100,75)};
 const charm=Math.min(3,(g('charm')||0)+g('charmPlus'));
 ST={maxHp:Math.round(maxHp),maxMp:Math.round(maxMp),maxEs:Math.round(es),armor:(g('armor')+L*2)*(1+(g('armP')+(P.buff.nara?25:0))/100),eva:(g('eva')+L*3)*(1+g('evaP')/100),res,
  rage,regen:g('soulShield')?0:(1+L*.15+g('regen'))*(Z&&Z.mods&&Z.mods.lessRegen?1-Z.mods.lessRegen/100:1),mregen:rage?0:(2.4+maxMp*.018)*(1+g('manaRegen')/100),
  aspd:Math.max(.3,1+(g('aspd')+(P.buff.barut?35:0))/100),cspd:Math.max(.3,1+g('cspd')/100),move:4.2*Math.max(.4,1+g('move')/100),
  crit:g('crit'),critM:1.5+g('critM')/100,leech:(g('leech')+g('asp_vampir'))/100,
  atkBase:Math.max(3,g('wPhys'))+L*1.3+g('physFlat')+g('weaponBase424'),spBase:6+L*2.4+g('spellBase424'),
  flat:{fire:g('fireFlat'),cold:g('coldFlat'),light:g('lightFlat')},
  inc:{phys:g('physP'),fire:g('fireP'),cold:g('coldP'),light:g('lightP'),spell:g('spellP')},
  more:{phys:1+g('physMore')/100,fire:1+(g('fireMore')+(P.buff.barut?20:0))/100,cold:1+g('coldMore')/100,light:1+g('lightMore')/100,all:(1+g('allMore')/100)*(g('glass')?1.4:1)*(1-g('selfLess')/100)*(P.buff.nara?1.3:1)*(P.buff.avatar?1.4:1)},minionP:g('minionP'),minionLife:g('minionLife'),minionMax:g('minionMax'),
  ign:g('ignite')/100,shk:g('shock')/100,frz:1+g('freezeP')/100,stun:1+(g('stunP')+g('asp_ezici'))/100,igniteDur:g('igniteDur'),
  luck:g('luck'),luckMana:g('luckMana'),luckVuln:g('luckVuln'),luckyChain:g('luckyChain')+g('asp_firtina'),
  spiritTot:s.spiritTot,spiritUsed:s.spiritUsed,charm,flask:1+g('flaskP')/100,costMul:Math.max(.3,1-g('manaCost')/100),cdr:Math.min(50,g('cdr')),area:1+g('areaP')/100,
  extraProj:g('extraProj'),killNova:g('killNova')/100,chillAura:g('chillAura'),igniteSpread:g('igniteSpread'),rollDmg:g('rollDmg')+g('asp_golge'),rollDist:1+g('rollDist')/100,
  manaOrb:g('manaOrb')/100,explAll:g('explAll'),pierceAll:g('pierceAll'),stunExplode:g('stunExplode'),bloodMagic:g('bloodMagic'),chainsPlus:g('chainsPlus')+g('asp_yildirim'),physRed:(g('physRed')+(P.buff.demir?40:0))/100,
  vsIgnited:g('vsIgnited'),vsFrozen:g('vsFrozen')+g('asp_buzul'),vsStun:g('vsStun'),vsVuln:g('asp_avci')+g('vsVuln'),asp:{kivilcim:g('asp_kivilcim'),kemik:g('asp_kemik'),kanayin:g('asp_kanayin'),alevizi:g('asp_alevizi'),cig:g('asp_cig')}};
 if(P.hp>ST.maxHp)P.hp=ST.maxHp;if(P.mp>ST.maxMp)P.mp=ST.maxMp;if(P.es>ST.maxEs)P.es=ST.maxEs;
 if(P.rig&&!NORIG){const w=P.eq.weapon;const m=w?(w.m||(baseOf(w.base)||{}).m||'sword'):(CLASSES[P.cls]?CLASSES[P.cls].wpn[0]:'sword');const col=w?[0xa8a8b0,0x9a9aff,0xffe060,0xff8a24,0xd4a35a,0x3dffd0][w.rar]:0xa8a8b0;if(P.rig.wkey!==m+col){setWeapon(P.rig,m,col);P.rig.wkey=m+col;}}
}
const ARCH_COEF={arc:.5,line:1,circle:.4,proj:.5,chain:.4,ground:1,wall:.15,leap:1,dash:.7,whirl:.25,rain:.2,orbit:.3,totem:.3,trap:1,cone:.5,corpse:.5};
const ARCH_RANGE={arc:3,line:5,proj:14,chain:11,ground:11,wall:9,leap:8,dash:7,whirl:3,rain:12,cone:5,curse:10,corpse:10,totem:6,trap:6};
function skillInst(key){const sk=SKILLS[key];const atk=sk.tags.includes('attack'),p=sk.p||{};
 const s={key,sk,a:sk.a,p,atk,more:ST.more.all,proj:(p.n||1)+(sk.tags.includes('projectile')?ST.extraProj:0),pierce:(p.pierce||0)+(sk.tags.includes('projectile')?ST.pierceAll||0:0),bounce:0,area:ST.area,chains:(p.chains||0)+ST.chainsPlus,
  speed:1,cost:(sk.cost||0)*ST.costMul,extra:{phys:0,fire:0,cold:0,light:0},ign:(sk.ign||0)+ST.ign,frz:(sk.frz||1)*ST.frz,stun:(sk.stun||1)*ST.stun*(sk.tags.includes('melee')?1.5:1),shk:(sk.shk||0)+ST.shk,
  leech:ST.leech+(sk.leech||0),vuln:sk.vuln||0,echo:0,critHalf:0,coef:sk.coef||ARCH_COEF[sk.a]||.5,dur:1,minMax:0,range:ARCH_RANGE[sk.a]||10};
 if(sk.a==='circle'&&ST.asp.cig)s.area*=1+ST.asp.cig/100;
 for(const it of (P.sup[key]||[]).slice(0,supN155(key))){if(!it)continue;const sp=SUPP[it.sk];if(sp&&(!sp.req.length||sp.req.some(t=>sk.tags.includes(t))))sp.f(s);}
 if(P.buff.kanal)s.cost=0;
 if(typeof skPre==='function')skPre(s,sk);
 const base=(atk?ST.atkBase:ST.spBase)*(sk.mult||0);const pk={phys:0,fire:0,cold:0,light:0};pk[sk.el]+=base;
 for(const e of ['fire','cold','light'])pk[e]+=ST.flat[e]*(sk.mult||0)*(atk?1:.6);
 for(const e of ELS)pk[e]+=base*s.extra[e];
 const typeInc=atk?0:ST.inc.spell;
 for(const e of ELS){pk[e]*=(1+(ST.inc[e]+typeInc)/100)*ST.more[e]*s.more;}
 if(P.buff.golge)for(const e of ELS)pk[e]*=1+ST.rollDmg/100;if(P.buff.kanayin)for(const e of ELS)pk[e]*=1+ST.asp.kanayin/100;if(P.dismountBonus)for(const e of ELS)pk[e]*=1.5;
 s.pk=pk;s.crit=(atk?5:6)+(sk.crit||0)+ST.crit;if(s.critHalf)s.crit/=2;if(typeof skPost==='function')skPost(s,sk);s.total=pk.phys+pk.fire+pk.cold+pk.light;
 const castT=sk.anim==='slam'?.6:sk.anim==='shoot'?.4:.5;/* denge-15 · 3: önce .42 */
 s.rate=atk?ST.aspd*(sk.rate||1)*s.speed:ST.cspd*s.speed/castT;
 return s;}
function minionInst(kind){const s=skillInst(kind==='skelM'?'r_buyucu':kind==='golem'?'r_golem':'r_iskelet');const b=ST.spBase*(1+(ST.minionP+ST.inc.spell*.3)/100)*ST.more.all*(ST.minMore164||1);
 const m={skelW:.55,skelM:.5,golem:1.3}[kind]||.5;s.pk={phys:0,fire:0,cold:0,light:0};s.pk[kind==='skelM'?'cold':'phys']=b*m;s.atk=true;s.coef=.2;s.crit=5;s.ign=0;s.stun=ST.stun;return s;}
