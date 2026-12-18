// Compress large opening hits, leaving small hits intact. The knee rises
// continuously with experience and weapon quality. No scaling of incoming damage.
export function ashOpeningRatio(damage,life,basic,level,weapon,crit){
 const age=Math.min(1,Math.max(0,(level-1)/14));
 const gear=Math.min(1,(weapon?.il||0)/12)*Math.min(1,(weapon?.rar||0)/2);
 const progress=Math.min(1,age**3*(.45+.55*gear)+Math.max(0,level-15)/6);
 if(progress>=1||!(life>0))return 1;
 const knee=life*((basic?.235:.39)+(crit?.095:0)+.32*progress);
 if(damage<=knee)return 1;
 const excess=damage-knee;
 return (knee+excess/(1+excess*(1-progress)/(life*(basic?.13:.23))))/damage;
}
export function ashCardWeight(f,r,lucky){
 if(f<=3)return [90,10,0][r];
 if(f<=5)return [80,19,1][r];
 if(f<=10)return [71,26,3][r];
 return [63,30,lucky?10:7][r];
}
export function ashCardAllowed(b,f){
 if(b.req)return f>=6;
 if(['b4','b10','b13','b16','b18','b19'].includes(b.k))return f>=9;
 return f>=5||!['b3','b6','b7','b9','b21','b23','b24'].includes(b.k);
}
export function patchEarlyBalance(s){
 function edit(a,b){
  const i=s.indexOf(a);
  if(i<0||s.indexOf(a,i+1)>=0)throw Error('balance anchor '+a);
  s=s.slice(0,i)+b+s.slice(i+a.length);
 }
 function change(re,fn){
  const a=s.match(re)?.[0];
  if(!a||fn(a)===a)throw Error('balance pattern '+re);
  edit(a,fn(a));
 }
 const head='function dealHit(e,s,mult,o){';
 edit(head,[ashOpeningRatio,ashCardWeight,ashCardAllowed].join('\n')+'\n'+head);
 edit('tot=Math.max(1,Math.round(tot*R(.93,1.07)));e.hp-=tot;',`
 const ordinary=s.key==='c_kivilcim'||s.key==='s_yarma';
 tot*=R(.93,1.07);
 if(P.lvl<21&&realFloor(Z)&&!Z.prolog10&&!Z.trial&&!Z.wave&&!Z.drill416&&!e.dummy&&!e.dummy10&&e.pvp==null){
  const scale=ashOpeningRatio(tot,e.max,ordinary,P.lvl,P.eq?.weapon,crit);
  if(scale<1){tot*=scale;for(const el of ELS)p[el]*=scale;}
 }
 tot=Math.max(1,Math.round(tot));e.hp-=tot;`);
 edit('const kd=o.kb||(s.atk?2.5:1.2);','const kd=ordinary?(s.atk?.9:.35):(o.kb||(s.atk?2.5:1.2));');
 edit('*(e.boss?1.4:.55))*s.stun;', '*(e.boss?1.4:.55))*s.stun*(ordinary?.38:1);');
 edit('*(e.boss?1.3:.4))*s.frz;', '*(e.boss?1.3:.4))*s.frz*(ordinary?.35:1);');
 edit('Math.hypot(gx,gz)||1,e.spd*slow*dt,los)','Math.hypot(gx,gz)||1,e.spd*slow*dt*(gd>3&&!e.boss&&(ai==="melee"||ai==="flank")?1.09:1),los)');
 edit('ST.cspd*s.speed/castT;', "ST.cspd*s.speed/castT;if(key==='s_yarma'||key==='c_kivilcim')s.rate*=.91;");
 // Keep Blood Magic's life prices unchanged.
 for(const [key,cost,cd] of [['c_atestopu',14,1.15],['c_buzhalka',18,4],['c_zincir',17,2.2],['c_buzmizrak',16,1.55],['c_alevduvar',21,5],['c_isin',16,4.5],['c_ejder',21,1.8],['s_ezici',16,1.35],['s_alev',16,1.6],['s_kanli',12,1.25]]){
  change(new RegExp(' '+key+':\\{n:[^\\n]+?cost:\\d+,(?:cd:[.\\d]+,)?'),a=>a.slice(0,a.indexOf('cost:'))+'lifeCost:'+a.match(/cost:(\d+)/)[1]+',cost:'+cost+',cd:'+cd+',');
 }
 edit('cost:(sk.cost||0)*ST.costMul','cost:((ST.bloodMagic?sk.lifeCost??sk.cost:sk.cost)||0)*ST.costMul');
 edit('cost:0,gen:3,mult:.95','cost:0,gen:2,mult:.95');
 edit('mregen:rage?0:(2.4+maxMp*.018)',"mregen:rage?0:(P.cls==='cadi'?1.65+maxMp*.012:2.4+maxMp*.018)");
 edit("o.ot==='mana')P.mp=Math.min(ST.maxMp,P.mp+ST.maxMp*.25)","o.ot==='mana')P.mp=Math.min(ST.maxMp,P.mp+ST.maxMp*(P.cls==='cadi'?.14:.25))");
 edit("P.treePts++;calcStats();P.hp=ST.maxHp;P.mp=ST.maxMp;","P.treePts++;calcStats();P.hp=ST.maxHp;P.mp=P.cls==='cadi'?Math.min(ST.maxMp,P.mp+ST.maxMp*.25):ST.maxMp;");
 edit('s.pk[el]*=2.3;s.pierce+=3;', "s.pk[el]*=key==='c_kivilcim'&&!s.wt498?1.3:2.3;if(key!=='c_kivilcim'||s.wt498)s.pierce+=3;");
 edit("if(hitE){p.hit.add(hitE);if(p.expl", "if(hitE){p.hit.add(hitE);if(p.s?.key==='c_kivilcim'){p.expl=0;p.pierce=0;p.bounce=0;}if(p.expl");
 edit("if(p.own==='p'&&ST.explAll","if(p.s?.key==='c_kivilcim'){killProj(i);continue;}if(p.own==='p'&&ST.explAll");
 // Charged staff echo is deliberately armed only for a fully charged shot.
 edit('const rs=13*ST.rollDist',"const rs=(P.cls==='cadi'?10.5:13)*ST.rollDist");
 edit('let RCH2=2,RCHT2=0;', "let RCH2=2,RCHT2=0;function ashRollTime(){return P?.cls==='cadi'?1.85:1.2;}");
 change(/RCH2--;RCHT2=1\.2;after.*?\}\}\);/,()=> 'RCH2--;RCHT2=ashRollTime();');
 edit('RCH2++;RCHT2=1.2;', 'RCH2++;RCHT2=ashRollTime();');
 edit('(RCHT2||0)/1.2','(RCHT2||0)/ashRollTime()');
 edit("if(base==='Fırtına Asası'){","if(base==='Fırtına Asası'&&P.lvl>=15&&w.rar>=2){");
 edit('Delen oklar, sonunda hızlı mızrak','Tek hedefe oklar, son vuruş hızlı mızrak');
 edit('Piercing bolts, then a fast lance','Single-target bolts, then a fast lance');
 edit("d:2.4,s:.77,c:'asa',pierce:4","d:1.55,s:.86,c:'asa',pierce:0");
 edit("if(mode||h.nova)s.w498={mode,nova:h.nova||0,r:h.strike||0};",`
   if(s.key==='c_kivilcim'){
    p.expl=0;s.bounce=0;s.pierce=local&&c===2?-3:0;
    if(mode&&mode!=='chain')s.w498={mode,nova:0,r:h.strike||0};
   }else if(mode||h.nova)s.w498={mode,nova:h.nova||0,r:h.strike||0};`);
 edit("s.proj===1&&o.pierce===1&&!o.expl","s.proj===1&&!o.pierce&&!o.expl");
 edit('İki ağır, uzağa giden patlayan ok','İki ağır, uzun menzilli ok');
 edit('Two heavy long-range exploding bolts','Two heavy long-range bolts');
 edit('Yavaş, her şeyi delen küreler; mana yağdırır','Yavaş küreler, ek mana');
 edit('Slow orbs that pierce all; rich in mana','Slow orbs, extra mana');
 edit('Üçlü yelpaze, sonunda zincir şimşek','Üçlü yelpaze, sonunda ağır vuruş');
 edit('Three-bolt fans, then chain lightning','Three-bolt fans, then a heavy hit');
 // One trail per roll. Each target can take a single non-critical burn.
 change(/alevizi:\{d:.*?\}\},\n/,()=>`alevizi:{d:'Atılma izi 1,2 sn yanar. Hedef başına tek yanık.',roll(){
  if(ashTrailBusy)return;ashTrailBusy=true;const s=uS(),z=Z,player=P,seen=new Set();if(!s)return;
  const power=Math.min(s.total||0,Math.max(ST.spBase,ST.atkBase)*2);
  const ember={...s,key:null,call:1,atk:false,crit:0,ign:0,shk:0,vuln:0,pk:{phys:0,cold:0,light:0,fire:power}};
  for(let i=0;i<4;i++)after(i*.07,()=>{if(P===player&&!P.dead&&Z===z)hazard({x:P.x,z:P.z,r:.72,t:1.2,s:ember,mult:Math.max(.4,Math.min(.7,(ST.asp.alevizi||0)*.01)),own:'p',kind:'fire',seen});});
 }},\n`);
 edit("dealHit(e,h.s,h.mult*.25,{noLuck:chance(.8)});",`{
    if(h.seen){if(h.seen.has(e))continue;h.seen.add(e);}
    dealHit(e,h.s,h.mult*.25*(h.seen&&e.boss?.25:1),{noLuck:!!h.seen||chance(.8)});
   }`);
 edit('const UKEYS=Object.keys(UEFF);',`const UKEYS=Object.keys(UEFF);let ashTrailBusy=false;const ashRecent=new WeakMap();
 UEFF.ashLast={busy(){return P.hp<ST.maxHp*.35?1/1.12:1;}};`);
 edit("Düşük canda %40 hızlı saldırı',fx:'umutsuz'","Can %35 altındayken %12 hızlı saldırı',fx:'ashLast'");
 edit('Taklan yanan iz bırakır','1,2 sn yanan iz · hedef başına tek yanık');
 change(/const BRAR=\[.*?\];/,a=>a.replace('m:1,','m:.5,').replace('m:1.5,','m:.75,').replace('m:2.2,','m:1,'));
 edit('add(k,b.st[k]*b.m);',"add(k,k==='leech'?b.st[k]*b.m:Math.round(b.st[k]*b.m));");
 edit("function offerBoons(){if(!Z||Z.kind!=='dungeon')return;",`function offerBoons(shop=false){
 if(!Z||Z.kind!=='dungeon'||BOON_OPEN)return false;`);
 edit("const key=act+':'+Z.floor;P.boonF=P.boonF||[];if(P.boonF.includes(key))return;P.boonF.push(key);",`
 const key=act+':'+Z.floor,depth=Z.ff||Z.floor||1;
 P.boonF=P.boonF||[];
 if(shop?Z.ashSold:P.boonF.includes(key))return false;`);
 edit("const duo=shuffle(BOONS.filter(b=>b.req", "const cards=BOONS.filter(b=>ashCardAllowed(b,depth));const duo=shuffle(cards.filter(b=>b.req");
 edit('concat(shuffle(BOONS.filter(b=>!b.req','concat(shuffle(cards.filter(b=>!b.req');
 change(/BOONC=pool\.slice.*?;\n/,()=>`if(!pool.length)return false;
 BOONC=pool.slice(0,hasI(4)?4:3).map(b=>({b,r:wpick([0,1,2],i=>ashCardWeight(depth,i,hasI(4)))}));
 if(shop)Z.ashSold=true;else P.boonF.push(key);\n`);
 edit('b.onclick=()=>pickBoon(+b.dataset.bc));}', 'b.onclick=()=>pickBoon(+b.dataset.bc));return true;}');
 edit('const c=BOONC[i];if(!c)return;P.boons=', 'const c=BOONC[i];if(!c||!BOON_OPEN)return;BOONC=[];P.boons=');
 change(/'✦ Ruh kartı seçimi'.*?offerBoons\(\);\}/,()=> "Z.ashSold?'✓ Ruh alındı':'✦ Ruh seç · katta bir kez',Math.round(300*m),()=>offerBoons(true)");
 edit("P.gold>=o[1]?'':'disabled'}><b>","P.gold>=o[1]&&(i!==0||!Z.ashSold)?'':'disabled'}><b>");
 edit("if(P.gold<of[1])return;P.gold-=of[1];modalClose();sfx('coins');of[2]();save();",`if(P.gold<of[1])return;
 const card=of===offers[0];if(card&&!of[2]()){msg('Bu katta alınabilecek ruh kalmadı.');return;}
 P.gold-=of[1];modalClose();sfx('coins');if(!card)of[2]();save();`);

 edit('max-width:440px;margin:auto;padding:16px"><h3 style="font-family:Cinzel,serif;color:#ffe0a8;margin:0 0 4px">Kafes', 'width:min(460px,94vw);max-height:84dvh;overflow:auto;touch-action:pan-y;margin:auto;padding:14px"><h3 style="font-family:Cinzel,serif;color:#ffe0a8;margin:0 0 4px">Kafes');
 change(/<div class="row"[^\n]*?<button class="btn sm" data-mc16=.*?<\/button><\/div>/,()=>`<details style="border-top:1px solid #846442;padding:5px">
 <summary style="cursor:pointer;padding:13px 3px;min-height:44px"><span class="\${rarCls(it)}">\${esc(it.name||it.base)}</span> · Sv. \${it.il} · \${pr(it)} altın</summary>
 <div class="tipbody">\${tipHTML(it)}\${it.unid?'':compareHTML(it,slotFor(it))}</div>
 <button class="btn sm" style="min-height:44px;width:100%" data-mc16="\${i}" \${P.gold<pr(it)?'disabled':''}>Satın al · \${pr(it)} altın</button></details>`);
 edit("const army=[];const n=12+RI(0,6);","const army=[],group={left:0,active:false};const n=12+RI(0,6);");
 edit("e.legion=1;e.aggro=false;army.push(e);","e.legion=1;e.ashGroup=group;group.left++;e.aggro=false;army.push(e);");
 edit("z.inter.push({kind:'legion',x,z:y,r:2,label:'Lejyon Monoliti · dokun',g,act:function(){this.used=true;",`
 const mark={x,y:3.5,z:y,t:'❄ Mühürlü ordu · Temizle → Nadir eşya'};z.labels.push(mark);
 z.inter.push({kind:'legion',x,z:y,r:2.6,label:'Mührü kır · 8 sn çift hasar · Nadir eşya',g,act:function(){
 if(this.used)return;this.used=true;group.active=true;mark.t='Lejyon · '+group.left;if(mark.el)mark.el.textContent=mark.t;`);
 edit('bu katta donmuş bekliyor','mühürlü. İsteğe bağlı · Taşa dokun, orduyu temizle, nadir eşya al.');
 edit('z.labels.push(mark);\n z.inter.push({kind:\'legion\'', "group.mark=mark;z.labels.push(mark);\n z.inter.push({kind:'legion'");
 edit('if(e.legion&&!e.dead){e.ail.frozen=0;', 'if(e.legion&&!e.dead&&e.ashGroup?.active){e.ail.frozen=0;');
 edit('if(e&&e.legion&&Z.legionT>0)m=(m||1)*2;', 'if(e?.ashGroup&&!e.ashGroup.active)return 0;if(e&&e.legion&&Z.legionT>0)m=(m||1)*2;');
 edit('if(!e.legion||guestNet())return;if(chance(.35))',`if(!e.legion||guestNet())return;
 const g=e.ashGroup;if(g&&g.active&&!e.ashCounted){
  e.ashCounted=true;g.left--;g.mark.t=g.left?'Lejyon · '+g.left:'✓ Lejyon temizlendi';
  if(g.mark.el)g.mark.el.textContent=g.mark.t;if(!g.left){dropItem(makeGear(Z.alvl+1,2),e.x,e.z);banner('Lejyon temizlendi','Nadir eşya düştü');}
 }
 if(chance(.35))`);
 edit("T('Dünya Kademesi Seç','Choose World Tier')","T('Kademe ','Tier ')+(i+1)+T(' · Değiştir',' · Change')");
 edit("TIERS.length+' '+T('kademe ▾','tiers ▾')","T('Seç ▾','Select ▾')");
 edit('#panel.well626 .w626tiers summary::-webkit-details-marker',`
 #panel.well626 .w626tier .w626tiers summary{
  box-sizing:border-box;min-height:46px!important;font-size:13px!important;
  border:1px solid #d39a60!important;border-left:4px solid #ffce8d!important;
  background:linear-gradient(105deg,#643620,#392122 78%)!important;color:#fff0ca!important;
  padding:7px 11px!important;touch-action:manipulation
 }
 #panel.well626 .w626tier .w626tiers[open] summary small{transform:rotateX(180deg);font-size:0}
 #panel.well626 .w626tiers[open] summary small:after{content:"▾";font-size:15px}
 #panel.well626 .w626tier .w626pile [data-tier].w626choice{box-shadow:inset 0 0 0 2px #efb568;opacity:1!important}
 #panel.well626 .w626tiers summary::-webkit-details-marker`);
 // Early passive damage needs an active attack, not just moving past a pack.
 edit("const fire=()=>{if(melee&&", "const fire=()=>{if(!s.call&&sk.mult>0){ashRecent.set(P,{z:Z,t:T});}if(melee&&");
 edit("function lpS(){const s=uS();","function lpS(){const last=ashRecent.get(P);if(P.lvl<15&&(!last||last.z!==Z||T-last.t>2||T<last.t))return null;const s=uS();");
 edit("LD_LP[id]=.12;const s=lpS();", "LD_LP[id]=.65;const s=lpS();");
 edit("1.4,s,.35*m,{kb:1}", "1.4,s,.09*m,{kb:1}");
 edit("const x0=P&&P.x,z0=P&&P.z;const r=_dr.apply(this,arguments);try{const lz=lgLv15('zehir');if(lz&&Z&&Z.kind!=='town')", "const x0=P&&P.x,z0=P&&P.z,was=P?.roll>0,z=Z,player=P;const r=_dr.apply(this,arguments);try{const lz=lgLv15('zehir');if(lz&&!was&&P.roll>0&&Z&&Z.kind!=='town')");
 edit("if(!Z)return;LG15.sk=1;", "if(Z!==z||P!==player||player.dead)return;LG15.sk=1;");
 edit('dealHit(o,s,.15+lz*.05,{})','dealHit(o,s,.04+Math.min(lz,6)*.01,{noLuck:true})');
 edit('f.soul>=10){f.soul=0;', 'f.soul>=10){f.soul=0;if(P.lvl<15)return;');
 edit('if(info&&info.cr&&chance(.3))','if(P.lvl>=15&&info&&info.cr&&chance(.3))');
 edit("if(!e||w||!ign||!inDungeon())return;", "if(!e||w||!ign||!inDungeon()||P.lvl<15)return;");
 edit('if(d<1.8&&!e.fuse){e.fuse=1;', "if(d<1.8&&!e.fuse){dmgNum(e.x,e.z,'Patlıyor!','fire',false,2);e.fuse=1;");
 edit('if(o!==ex&&!o.dead&&dist(o.x,o.z,ex.x,ex.z)<2.3){o.hp-=ex.dmg;', 'if(o!==ex&&!o.dead&&!o.legion&&dist(o.x,o.z,ex.x,ex.z)<2.3){o.hp-=Math.min(ex.dmg,o.max*.15);');
 edit("if(e.bug){after(.1,()=>{fireBurst", "if(e.bug){const zone=Z;after(.1,()=>{if(Z!==zone)return;fireBurst");
 edit("2.8,Object.assign({},s,{call:1}),1.5,{kb:5});sfx('boom');for(const o", "2.8,Object.assign({},s,{call:1}),P.lvl<15?.25:1.5,{kb:5});sfx('boom');if(P.lvl<15)return;for(const o");
 // This aspect previously rolled for a new hazard on every rendered frame.
 change(/if\(ST\.asp\.alevizi&&chance\(\.4\)\)hazard\(.*?\);/,()=> '');
 edit('mOnRoll();uRoll();ilahRoll();', 'mOnRoll();ashTrailBusy=false;uRoll();if(ST.asp.alevizi&&!ashTrailBusy)UEFF.alevizi.roll();ilahRoll();');
 change(/alevizi:\{n:'Alev İzi'.*?i:1\}/,()=> "alevizi:{n:'Alev İzi',t:'Atılma izi hedef başına bir kez yakar (güç {v}, en fazla %17,5)',a:30,b:70,i:1}");
 edit("if(ST.killNova&&chance(ST.killNova))novaAt(e.x,e.z,skillInst('c_buzhalka'),.7);",`if(ST.killNova&&s&&!s.call&&!s.ashNova&&
   (P.lvl>=15||(s.key!=='c_kivilcim'&&s.key!=='s_yarma'))&&
   T>=(ashNovaReady.get(P)||0)&&chance(ST.killNova)){
   ashNovaReady.set(P,T+(P.lvl<15?3:.8));
   novaAt(e.x,e.z,{...skillInst('c_buzhalka'),ashNova:true,call:1},P.lvl<15?.25:.7);
  }`);
 edit('const ashRecent=new WeakMap();','const ashRecent=new WeakMap(),ashNovaReady=new WeakMap();');
 edit('function ailTick(e,dt){const A=e.ail;', 'function ailTick(e,dt){const A=e.ail;if(e.ashGroup&&!e.ashGroup.active){A.frozen=9999;A.ign=0;return;}');
 edit('if(!o.dead&&o!==e&&dist(o.x,o.z,e.x,e.z)<2.8){o.hp-=dmg;', 'if(!o.dead&&o!==e&&(!o.ashGroup||o.ashGroup.active)&&dist(o.x,o.z,e.x,e.z)<2.8){o.hp-=dmg;');
 return s;
}
