/* ================= İÇERİK PAKETİ: 10 büyük geliştirme ================= */
PERSIST.push('runes','town','qd','ach','stt','cos','kuyuBest','lbid','seenAct','kuyuMax');
function X0(){P.runes=P.runes||{};P.town=P.town||{dem:0,sim:0,kis:0,haz:0};P.stt=P.stt||{};P.ach=P.ach||{};P.cos=P.cos||{title:'',glow:0,trail:0,tint:0,un:{}};P.cos.un=P.cos.un||{};P.seenAct=P.seenAct||{};P.kuyuBest=P.kuyuBest||{};if(!P.lbid)P.lbid=Math.random().toString(36).slice(2,8);}
function stat(k,n){X0();P.stt[k]=(P.stt[k]||0)+(n||1);}
const XTICK=[];{const _mU=mUpdate;mUpdate=function(dt){_mU(dt);if(MODE!=='play'||!P)return;X0();for(const f of XTICK)try{f(dt);}catch(e){xtickErr13(f,e);}};}
/* Optimizasyon: her karede hata atan bir kare işi konsolu saniyede 60 yığın izleriyle dolduruyordu (Android WebView'da kare başına ms'ler).
   İlk hata aynen yazılır; aynı işin sonraki hataları sayılır ve 10 sn'de bir özet geçilir. Oyun akışı değişmez. */
function xtickErr13(f,e){const n=(f.err13=(f.err13||0)+1),now=performance.now();if(n===1){f.errT13=now;console.error(e);return;}
 if(now-f.errT13>=10000){f.errT13=now;console.error('XTICK işi '+n+' kez hata verdi:',e);}}
const XSTAT=[];{const _uS=uStats;uStats=function(add){_uS(add);if(!P)return;X0();for(const f of XSTAT)try{f(add);}catch(e){}};}
function guestNet(){return NET.on&&!NET.host;}
function inDungeon(){return Z&&Z.kind==='dungeon';}
function freeSpot(z,x,y){for(let r=0;r<6;r+=.5)for(let a=0;a<6.28;a+=.6){const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;if(cellAt(z,Math.floor(px),Math.floor(py))===0)return{x:px,z:py};}return{x,z:y};}
/* ---- özel panel kaydı ---- */
const XP={};let XK=null;
function openX(k,tab){XK=k;PTAB=tab||null;SEL=null;if(PANEL==='x')renderPanel();else openPanel('x');}
/* ---- diyalog kutusu ---- */
const DLG={q:[],t:0,on:false};
function say(name,lines,col){for(const l of lines)DLG.q.push({n:name,l,c:col||'#ffb060'});if(!DLG.on)dlgNext();}
function dlgNext(){let el=$('#dlg');if(!el){el=document.createElement('div');el.id='dlg';document.body.appendChild(el);el.onclick=()=>dlgNext();}
 const d=DLG.q.shift();if(!d){DLG.on=false;el.classList.remove('on');return;}DLG.on=true;DLG.t=Math.max(3.2,d.l.length*.055);el.innerHTML=`<b style="color:${d.c}">${esc(d.n)}</b><p>${esc(d.l)}</p><i>dokun ›</i>`;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');sfx('ui_tab');}
XTICK.push(dt=>{if(DLG.on){DLG.t-=dt;if(DLG.t<=0)dlgNext();}});
function townStation(key,x,y,col,title,sub,act){const z=TOWN;const M=propMats();const p=freeSpot(z,x,y);const g=new THREE.Group();g.position.set(p.x,0,p.z);
 mesh(new THREE.CylinderGeometry(.32,.5,1.9,6),M.stoneD,g,0,.95,0);const cr=mesh(RG.oct,mkMat(col,{e:col,ei:1.6,nomap:1}),g,0,2.25,0,.26,.4,.26);z.anim.push({t:'spin',o:cr});
 const rn=new THREE.Mesh(FXG.plane,M.rune.clone());rn.material.color.setHex(col);rn.material.opacity=.5;rn.rotation.x=-Math.PI/2;rn.position.y=.04;rn.scale.setScalar(2.2);g.add(rn);z.anim.push({t:'rot',o:rn});z.group.add(g);
 const stationLight={x:p.x,y:2.2,z:p.z,c:col,i:1.2,r:5},stationLabel={x:p.x,y:2.9,z:p.z,t:title,sub};
 z.lights.push(stationLight);z.inter.push({kind:'xs_'+key,x:p.x,z:p.z,r:2,label:title,act,stationVisual:g,stationLight,stationLabel});z.labels.push(stationLabel);}

/* ===================== 1) BÖLGE KİMLİĞİ ===================== */
const ACTRULE=[
 {n:'Kül Yağmuru',d:'Tavandan kor düşer — kırmızı halkalardan uzak dur.'},
 {n:'Zifiri Karanlık',d:'Görüş daralır; öldürdüğün her düşman kısa süre ışık saçar.'},
 {n:'Zehirli Sis',d:'Yerinde durursan zehirlenirsin — hareket et.'},
 {n:'Kızgın Zemin',d:'Yerden lav fışkırır; dökümhane affetmez.'},
 {n:'Lanetli Çanlar',d:'Çan çaldığında düşmanlar 5 sn çıldırır (+%35 hasar, +%30 hız).'}];
const ACTLORE=[
 [['Kalekâhya Maren','Mahzenin ağzı yine nefes alıyor. Kül, aşağıdan yukarı yağıyor bu sefer.'],['Kalekâhya Maren','İnenler geri dönmüyor. Sen dön.']],
 [['Kalekâhya Maren','Katakomblarda ışık taşımayan, kendi gölgesine yem olur.'],['Boğulmuş Rahibe','...su hatırlar. Su seni de hatırlayacak.']],
 [['Kalekâhya Maren','Orman bir zamanlar yeşildi. Şimdi solgun ve aç.'],['Kök Bekçisi','Köklerim senin kemiklerini de sarar, yolcu.']],
 [['Kalekâhya Maren','Dökümhanede kılıç değil, insan dökülüyor artık.'],['Cüruf Ustası','Örs soğumaz. Ben soğumam.']],
 [['Kalekâhya Maren','Katedralin çanları kimse çekmeden çalıyor.'],['Kemik Piskopos','Dua et. Kimse duymasa da.']]];
const BOSSLINE=[['Kül Kralı','Tahtım küldendir; sen de olacaksın.'],['Boğulmuş Rahibe','Derinlere hoş geldin. Nefesini bırak.'],['Kök Bekçisi','Orman seni bekliyordu.'],['Cüruf Ustası','Seni yeniden dökeceğim — daha uysal.'],['Kemik Piskopos','Son ayin senin için okunuyor.']];
const RULE={t:0,still:0,poison:0,bell:0,belled:0};
{const _ef=enterFloor;enterFloor=function(f,seed){const before=Z;_ef(f,seed);if(Z===before||!inDungeon())return;const a=Z.act;X0();stat('floors');
  if(!Z.kuyu){after(2.2,()=>msg(`<b style="color:#ffb060">${ACTRULE[a].n}</b> · ${ACTRULE[a].d}`));
   if(!P.seenAct[a]){P.seenAct[a]=1;after(1.2,()=>say(ACTLORE[a][0][0],[ACTLORE[a][0][1]]));after(5.5,()=>say(ACTLORE[a][1][0],[ACTLORE[a][1][1]],'#ff6a5a'));}
   if(Z.boss)after(1.6,()=>say(BOSSLINE[a][0],[BOSSLINE[a][1]],'#ff5a3a'));}
  RULE.t=4;RULE.bell=0;darkClass();evRoll();};}
function darkClass(){document.body.classList.toggle('dark1',!!(inDungeon()&&Z.act===1));document.body.classList.toggle('pois',false);}
XTICK.push(dt=>{if(!inDungeon()||P.dead){document.body.classList.remove('dark1','pois');return;}const a=Z.act;RULE.t-=dt;
 const envHit=(x,z,r,dl,pct,el,col)=>tele({shape:'circle',x,z,r,delay:dl,dmg:ST.maxHp*pct,el,own:'e',src:null,net:1,col,onRes:()=>{smoke(x,.1,z,5);sfx('boom');}});
 if(a===0&&RULE.t<=0){RULE.t=R(6,9);for(let i=0;i<3;i++){const an=R(0,6.28),d=R(1.5,6);const x=P.x+Math.cos(an)*d,z=P.z+Math.sin(an)*d;if(!blocked(x,z,.2))after(i*.25,()=>{envHit(x,z,1.4,1.1,.07,'fire',0xff6a20);flashFx(x,6,z,0xff8a30,.8,.6);});}}
 if(a===1)document.body.classList.toggle('dark1',!(P.lightT>0));if(P.lightT>0)P.lightT-=dt;
 if(a===2){const mv=(P.moving||0)>.2||P.roll>0;RULE.still=mv?Math.max(0,RULE.still-dt*2):RULE.still+dt;
  const pz=RULE.still>2;document.body.classList.toggle('pois',pz);if(pz){RULE.poison+=dt;if(RULE.poison>.5){RULE.poison=0;P.hp=Math.max(1,P.hp-ST.maxHp*.012);if(chance(.5))PA.emit(P.x,1,P.z,R(-.5,.5),R(.5,1.2),R(-.5,.5),.8,.2,[[.4,.9,.2]],-.2,1,0);}}}
 if(a===3&&RULE.t<=0){RULE.t=R(4.5,7);const an=R(0,6.28),d=R(0,4);const x=P.x+Math.cos(an)*d,z=P.z+Math.sin(an)*d;if(!blocked(x,z,.2))envHit(x,z,2,1.3,.11,'fire',0xffa020);}
 if(a===4){RULE.bell-=dt;if(RULE.bell<=-15){RULE.bell=5;sfx('bell');shake(.3);banner('Çan çaldı','Düşmanlar çıldırdı · 5 sn');for(const e of Z.enemies)if(!e.dead){e.frenzy=5;}}
  for(const e of Z.enemies)if(e.frenzy>0){e.frenzy-=dt;if(chance(dt*3))PA.emit(e.x,1.2,e.z,0,1,0,.4,.15,[[.75,.45,1]],0,1,0);}}});
{const _kE=killEnemy;killEnemy=function(e,s,info){const was=e&&e.dead;_kE(e,s,info);if(!e||was)return;if(inDungeon()&&Z.act===1){P.lightT=2.5;}
  stat('kills');if(e.rar>=2)stat('elites');if(e.boss)stat('bosses');if(e.rar>=1)stat('magicKills');qProg('kill',1,e);xOnKill(e);};}
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){if(src&&src.frenzy>0)dmg*=1.35;return _eh(src,dmg,el,kind);};}

/* ===================== 2) KÜL KUYUSU (endgame) ===================== */
function weekNo(){return Math.floor((Date.now()/864e5+3)/7);}
const KMODS=()=>WMODS.filter(w=>['mlife','mdmg','mspd','rares','packs','eleRes','lessRegen','fireAdd','shrines'].includes(w.k));
function kuyuOpen(){return P.maxFloor>=50||P.lvl>=45||(P.ilah||0)>0;}
function enterKuyu(d){if(guestNet()&&!NET.lock){msg('Partide kuyuya lider indirir');return;}if(NET.on&&NET.host&&!NET.rcGo&&NET.peers.some(p=>p.open)){msg('Online iken kuyu tek başına oynanır (yakında parti)');return;}
 const wk=weekNo(),seed=wk*1000+d,act=(d-1)%5,alvl=Math.min(130,45+Math.floor(d*1.25));const mods={};const pool=KMODS();const nm=Math.min(6,1+Math.floor(d/4));
 seeded(seed+7,()=>{for(let i=0;i<nm&&pool.length;i++){const w=pool.splice(Math.floor(Math.random()*pool.length),1)[0];const a=w.a!=null?w.a:10,b=w.b!=null?w.b:30;mods[w.k]=Math.round(a+(b-a)*Math.min(1,d/40));}});
 const z=newZone('dungeon',{act,alvl,floor:act*50+Math.min(49,d),mods});z.kuyu=d;z.seed=seed;z.ff=Math.min(49,d);z.depth=Math.pow(1.03,d);seeded(seed,()=>genDungeon(z));seeded(seed+1,()=>decorate(z));buildTiles(z);seeded(seed+2,()=>spawnZone(z));z.netReady=1;z.name=`Kül Kuyusu · ${d}. derinlik`;
 if(DZ)disposeZone(DZ);DZ=z;P.ret=null;switchZone(z,z.start);X0();const k='w'+wk;if(!(P.kuyuBest[k]>=d)){P.kuyuBest[k]=d;lbPush(d);}P.kuyuMax=Math.max(P.kuyuMax||0,d);stat('kuyu');qProg('kuyu',1);
 banner('Kül Kuyusu',`${d}. derinlik · Alan seviyesi ${alvl}<br><small>${Object.keys(mods).map(k=>esc(modText(k,mods[k]))).join(' · ')}</small>`);sfx('portal');RULE.t=4;darkClass();evRoll();save();}
{const _d=descend;descend=function(){if(Z&&Z.kuyu){enterKuyu(Z.kuyu+1);return;}_d();};}
const LB={rows:[],t:0,busy:false};
function lbTopic(){return'kulmahzeni/v1/lb/'+weekNo()+'/';}
async function lbPush(d){if(NET.room||typeof mqConnect!=='function')return;try{await mqConnect();MQ.onmsg=()=>{};const t=lbTopic()+P.lbid,pl=JSON.stringify({n:P.name,c:P.cls,d,l:P.lvl});const tb=mqStr(t),pb=_te.encode(pl);const body=new Uint8Array(tb.length+pb.length);body.set(tb,0);body.set(pb,tb.length);mqSend(mqPkt(0x31,body));setTimeout(mqClose,800);}catch(e){}}
async function lbFetch(){if(LB.busy)return;if(NET.room){msg('Odadayken tablo yenilenmez');return;}LB.busy=true;renderPanelIf('x');const rows={};try{await mqConnect();MQ.onmsg=(t,pl)=>{try{const o=JSON.parse(pl);rows[t]=o;}catch(e){}};mqSub(lbTopic()+'+');await new Promise(r=>setTimeout(r,2200));mqClose();LB.rows=Object.values(rows).sort((a,b)=>b.d-a.d).slice(0,20);LB.t=Date.now();}catch(e){LB.err=e.message;}LB.busy=false;renderPanelIf('x');}
XP.kuyu={t:'Kül Kuyusu',html(){X0();const wk='w'+weekNo(),best=P.kuyuBest[wk]||0;const op=kuyuOpen();
 return `<div class="xk"><div class="xkh"><b>Sonsuz iniş</b><p>Her derinlik daha zor; her hafta aynı tohum herkese. Rastgele kat kuralları (harita modifiyeleri) derinlikle artar. Alt kata inmek için kat bekçisini kes, sandığı aç.</p></div>
 ${op?`<div class="row" style="flex-wrap:wrap;gap:8px"><button class="btn pri" data-k="1">Derinlik 1'den başla</button>${best>=5?`<button class="btn" data-k="${best-best%5||1}">Derinlik ${best-best%5||1}'den devam</button>`:''}</div>`:'<div class="nerr">Kuyu, ilk bölge patronunu (50. kat) yendiğinde ya da 45. seviyede açılır.</div>'}
 <div class="xkst"><span>Bu hafta en derin: <b>${best}</b></span><span>Tüm zamanlar: <b>${P.kuyuMax||0}</b></span><span>Hafta #${weekNo()}</span></div>
 <h4>Haftalık liderlik tablosu <button class="btn sm" data-lb="1">${LB.busy?'Yükleniyor…':'Yenile'}</button></h4>
 <div class="xlb">${LB.rows.length?LB.rows.map((r,i)=>`<div${r.n===P.name?' class="me"':''}><i>${i+1}</i><b>${esc(r.n||'?')}</b><small>${(CLASSES[r.c]||{}).n||''} · Sv ${r.l||'?'}</small><u>${r.d}</u></div>`).join(''):'<small>Henüz kayıt yok ya da yenilenmedi.</small>'}</div></div>`;},
 bind(B){B.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{closePanel();enterKuyu(+b.dataset.k);});const l=B.querySelector('[data-lb]');if(l)l.onclick=()=>lbFetch();}};

/* ===================== 3) BUILD TANIMLAYAN EŞSİZLER ===================== */
const BFX={
 bolunen:{n:'Bölünen Yıldız',sl:'amulet',d:'Mermi becerileri +2 mermi atar ama %30 daha az hasar verir.',f(s,sk){if(sk.tags.includes('projectile')){s.proj+=2;s.more*=.7;}}},
 dev:{n:'Dev\'in Gölgesi',sl:'helm',d:'Alan becerileri %70 daha geniş, %25 daha yavaş.',f(s,sk){if(sk.tags.includes('area')){s.area*=1.7;s.speed*=.75;}}},
 kanbag:{n:'Kan Bağı Mührü',sl:'ring',d:'Beceriler kaynak harcamaz; her kullanım canının %3\'ünü yakar. %40 daha fazla hasar.',f(s){s.cost=0;s.more*=1.4;s.lifeCost=.03;}},
 yanki:{n:'Yankı Taşı',sl:'ring',d:'Her beceri 0.4 sn sonra %70 güçle bir kez daha çalışır; %15 daha az hasar.',f(s){s.echo=1;s.more*=.85;}},
 sabir:{n:'Sabır Kemeri',sl:'belt',d:'Bekleme süreli becerilerin süresi 2 katına çıkar, hasarları 2.4 katına.',f(s,sk){if(sk.cd){s.cdM=(s.cdM||1)*2;s.more*=2.4;}}},
 zincir:{n:'Zincir Ustasının Eli',sl:'gloves',d:'Zincirleme +3, delme +2. Mermi becerileri %15 daha az hasar.',f(s,sk){s.chains+=3;s.pierce+=2;if(sk.tags.includes('projectile'))s.more*=.85;}},
 buzkalp:{n:'Buz Kalbi',sl:'armor',d:'Tüm hasarının %70\'i soğuğa döner; donma etkisi 2 kat.',post(s){conv(s,'cold',.7);s.frz*=2;}},
 firtina:{n:'Fırtına Gözü',sl:'helm',d:'Tüm hasarının %70\'i şimşeğe döner; şok şansı +%30.',post(s){conv(s,'light',.7);s.shk+=30;}},
 kor:{n:'Kor Yürek',sl:'armor',d:'Tüm hasarının %70\'i ateşe döner; tutuşma şansı +%35.',post(s){conv(s,'fire',.7);s.ign+=35;}},
 dev2:{n:'Dev Yumruğu',sl:'gloves',d:'Yakın dövüş becerileri %80 daha fazla hasar, %30 daha yavaş.',f(s,sk){if(sk.tags.includes('melee')){s.more*=1.8;s.speed*=.7;}}},
 kristal:{n:'Kristal Bakış',sl:'amulet',d:'Kritik vuruş şansın 2 katına çıkar.',post(s){s.crit*=2;}},
 korYay:{n:'Kor Yay Kirişi',sl:'boots',d:'Mermi becerileri 6 düşmanı deler ve büyür.',f(s,sk){if(sk.tags.includes('projectile')){s.pierce+=6;s.big=1;}}}};
function conv(s,to,k){let m=0;for(const e of ELS)if(e!==to){const v=s.pk[e]*k;s.pk[e]-=v;m+=v;}s.pk[to]+=m*1.1;}
(function(){for(const k in BFX){const b=BFX[k];const base=(BASES[b.sl]||BASES.ring||[])[Math.min(3,(BASES[b.sl]||[]).length-1)];if(!base)continue;UNI.push({id:'b_'+k,name:b.n,slot:b.sl,base:base.n,mods:{lifeP:10,allRes:12},bfx:k});}})();
function bfxActive(){const out=[];for(const sl in P.eq){const it=P.eq[sl];if(it&&it.rar===4&&it.uid&&it.uid.startsWith&&it.uid.startsWith('b_'))out.push(BFX[it.uid.slice(2)]);}return out.filter(Boolean);}
{const _ud=uEffOf;uEffOf=function(it){if(it&&it.uid&&it.uid.startsWith&&it.uid.startsWith('b_'))return null;return _ud(it);};}
{const _tip=tipHTML;tipHTML=function(it){let h=_tip(it);if(it&&it.uid&&it.uid.startsWith&&it.uid.startsWith('b_')&&!it.unid){const b=BFX[it.uid.slice(2)];if(b)h+=`<div class="ueff bfx">⚙ ${esc(b.d)}</div>`;}return h;};}
function skPre(s,sk){X0();for(const b of bfxActive())if(b.f)b.f(s,sk);const r=RUNES_OF(sk.key||s.key);if(r&&r.f)r.f(s,sk);}
function skPost(s,sk){for(const b of bfxActive())if(b.post)b.post(s,sk);const r=RUNES_OF(s.key);if(r&&r.post)r.post(s,sk);}
{const _uc=uCast;uCast=function(s){_uc(s);if(s&&s.lifeCost)P.hp=Math.max(1,P.hp-ST.maxHp*s.lifeCost);stat('casts');qProg('cast',1);};}

/* ===================== 4) SKILL RÜNLERİ ===================== */
const RUNE_LV=[8,22,40];const ELNEXT={phys:'fire',fire:'cold',cold:'light',light:'fire'};const ELNAME={phys:'Fiziksel',fire:'Ateş',cold:'Buz',light:'Şimşek'};
function runeSet(sk){const tg=sk.tags||[];const el=ELNEXT[sk.el]||'fire';
 const elR={n:ELNAME[el]+' Rünü',d:`Hasarın tamamı ${ELNAME[el].toLowerCase()} olur, %15 daha fazla, ${el==='fire'?'tutuşturur':el==='cold'?'dondurur':'şoklar'}.`,post(s){conv(s,el,1);for(const e of ELS)s.pk[e]*=1.15;if(el==='fire')s.ign+=30;if(el==='cold')s.frz*=1.8;if(el==='light')s.shk+=25;}};
 if(tg.includes('projectile'))return[{n:'Çatal Rünü',d:'+2 mermi, %25 daha az hasar.',f(s){s.proj+=2;s.more*=.75;}},{n:'Delici Rün',d:'+3 delme, %20 daha fazla hasar.',f(s){s.pierce+=3;s.more*=1.2;}},elR];
 if(tg.includes('area')||tg.includes('melee'))return[{n:'Geniş Rün',d:'%50 daha geniş alan, %15 daha az hasar.',f(s){s.area*=1.5;s.more*=.85;}},{n:'Yoğun Rün',d:'%30 daha dar alan, %45 daha fazla hasar.',f(s){s.area*=.7;s.more*=1.45;}},elR];
 return[{n:'Çabuk Rün',d:'%35 daha kısa bekleme, %25 daha hızlı.',f(s){s.cdM=(s.cdM||1)*.65;s.speed*=1.25;}},{n:'Güç Rünü',d:'%35 daha fazla hasar, %20 daha pahalı.',f(s){s.more*=1.35;s.cost*=1.2;}},elR];}
function RUNES_OF(key){if(!key||!P||!P.runes)return null;const i=P.runes[key];if(i==null||i<0)return null;const sk=SKILLS[key];if(!sk)return null;if(P.lvl<(sk.lvl||1)+RUNE_LV[i]-1&&P.lvl<RUNE_LV[i])return null;return runeSet(sk)[i];}
function runeLvReq(sk,i){return Math.max(RUNE_LV[i],(sk.lvl||1)+RUNE_LV[i]-6);}
function runesHTML(){X0();const ks=P.load.filter(Boolean);if(!ks.length)return'';
 return `<div class="xrun"><h4>Rünler <small>Her beceriye seviyeyle açılan 3 varyant · birini seç</small></h4>${ks.map(k=>{const sk=SKILLS[k];const rs=runeSet(sk);const cur=P.runes[k];
  return `<div class="xrr"><span class="xrs"><svg viewBox="0 0 24 24" style="color:${ELC[sk.el]}">${ICON[sk.ic]||''}</svg>${esc(sk.n)}</span><div class="xrb">${rs.map((r,i)=>{const lv=runeLvReq(sk,i),ok=P.lvl>=lv;return `<button class="xrn${cur===i?' on':''}${ok?'':' lk'}" data-rune="${k}|${i}" ${ok?'':'disabled'} title="${esc(r.d)}"><b>${esc(r.n)}</b><small>${ok?esc(r.d):'Sv '+lv+"'de açılır"}</small></button>`;}).join('')}</div></div>`;}).join('')}</div>`;}
{const _sh=skillsHTML;skillsHTML=function(){return _sh()+runesHTML();};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rune]');if(!b)return;const[k,i]=b.dataset.rune.split('|');X0();P.runes[k]=P.runes[k]===+i?-1:+i;sfx('curr');renderPanel();save();});

/* ===================== 5) PATRON MEKANİKLERİ ===================== */
ENEMY.kulsutun=Object.assign({},ENEMY.golem,{n:'Mühür Sütunu',spd:0,dmg:0,xp:10,ai:'slammer',reach:0,sc:1.3,col:0x2a2a34,eye:0x7fe0ff});
function bossMech(dt){if(!inDungeon()||guestNet())return;for(const e of Z.enemies){if(!e.boss||e.dead)continue;const r=e.hp/e.max;e.bm=e.bm||{};
  if(r<.7&&!e.bm.p){e.bm.p=1;e.bm.pil=[];banner('Mühür Kalkanı','Sütunları yık — patron korunuyor');sfx('phase');for(let i=0;i<3;i++){const a=i/3*6.28+R(0,1),d=6;let x=e.x+Math.cos(a)*d,z=e.z+Math.sin(a)*d;const fp=freeSpot(Z,x,z);const p=spawnEnemy(Z,'kulsutun',fp.x,fp.z,1,{aggro:1});if(p){p.max=p.hp=e.max*.06;e.bm.pil.push(p);}}
   if(!e.bm.sh){const m=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),fadeMat(0x7fe0ff,.22));m.userData.own=1;m.scale.setScalar(1.8*(e.d.sc||1.4));e.rig.root.add(m);m.position.y=1.2;e.bm.sh=m;}}
  if(e.bm.pil){const alive=e.bm.pil.filter(p=>!p.dead).length;e.shieldT=alive?9:0;if(e.bm.sh){e.bm.sh.visible=!!alive;e.bm.sh.material.opacity=.15+Math.sin(T*6)*.07;}
   if(!alive&&!e.bm.pd){e.bm.pd=1;banner('Kalkan kırıldı','Saldır!');sfx('shatter');shake(.4);for(const p of e.bm.pil)boltFx([[p.x,2,p.z],[e.x,1.5,e.z]],0x7fe0ff,3);}}
  if(r<.4&&!e.mid){e.bm.mk=(e.bm.mk||0)-dt;if(e.bm.mk<=0){e.bm.mk=3.2;const tg=[{x:P.x,z:P.z,d:P.dead}];for(const k in NET.remote){const q=NET.remote[k];if(q.zk===zoneKey()&&q.alive)tg.push({x:q.x,z:q.z});}
   for(const t of tg)if(!t.d)tele({shape:'circle',x:t.x,z:t.z,r:2.1,delay:1.25,dmg:e.dmg*2.2,el:e.d.el||'fire',own:'e',src:e,col:0xff2a60,onRes:()=>{fireBurst(t.x,.4,t.z,1.2);shake(.2);sfx('boom');}});}}
  if(r<.2&&!e.mid){if(!e.bm.en){e.bm.en=1;banner('Öfke','Patron çıldırdı');sfx('roar');e.spd*=1.3;}e.bm.rg=(e.bm.rg||0)-dt;if(e.bm.rg<=0){e.bm.rg=5;tele({shape:'ring',x:e.x,z:e.z,r:9,r2:4.5,delay:1.5,dmg:e.dmg*1.8,el:e.d.el||'fire',own:'e',src:e,col:0xff6a20});}}}}
{const _ue=updateEnemies;updateEnemies=function(dt){_ue(dt);try{if(dt>0)bossMech(dt);}catch(e){console.error(e);}};}

/* ===================== 6) RASTGELE OLAYLAR ===================== */
ENEMY.goblin=Object.assign({},ENEMY.imp||ENEMY.zombie,{n:'Hazine Goblini',spd:0,dmg:0,xp:60,col:0xc8a020,eye:0xffe060,sc:.9});
function evRoll(){if(!inDungeon()||guestNet()||Z.boss)return;const z=Z;after(1.5,()=>{if(Z!==z)return;const rooms=z.rooms.slice(1);if(!rooms.length)return;const n=chance(.55)?1:0;for(let i=0;i<n+(chance(.15)?1:0);i++){const r=pick(rooms);const p=randIn(z,r,1.5);if(!p)continue;const ev=pick(['goblin','cage','pact','goblin','cage','legion','storm','charon','chaos','legion']);if((ev==='charon'||ev==='legion')&&typeof KSF950!=='undefined'&&!KSF950.yer(z,ev))continue;EV[ev](z,p.x,p.z);}});}
const EV={
 goblin(z,x,y){const e=spawnEnemy(z,'goblin',x,y,2,{});if(!e)return;e.max=e.hp=e.max*6;e.gob=22;e.gobLoot=1;msg('<b style="color:#ffd040">Hazine Goblini</b> bu katta! Kaçmadan yakala.');sfx('coin');},
 cage(z,x,y){const g=new THREE.Group();g.position.set(x,0,y);for(let i=0;i<8;i++){const a=i/8*6.28;mesh(RG.cyl,propMats().metal,g,Math.cos(a)*.7,.9,Math.sin(a)*.7,.06,1.8,.06);}mesh(RG.cyl,propMats().metal,g,0,1.8,0,.8,.08,.8);
  const rig=buildRig({rig:'hum',col:0x5a4a3a,skin:0xc89a78,eye:0x222222,hood:0x3a2a1a});rig.root.position.set(0,0,0);rig.root.scale.setScalar(.9);g.add(rig.root);z.anim.push({t:'npc',r:rig});z.group.add(g);
  const guards=[];for(let i=0;i<4;i++){const fp=freeSpot(z,x+R(-3,3),y+R(-3,3));const t=pick(ACTS[z.act].mobs);const e=spawnEnemy(z,t,fp.x,fp.z,i===0?2:1,{});if(e)guards.push(e);}
  z.inter.push({kind:'cage',x,z:y,r:1.8,get label(){return guards.some(e=>!e.dead)?'Kayıp Maceracı · bekçileri öldür':'Kafesi aç';},g,act:function(){if(guards.some(e=>!e.dead)){msg('Önce bekçileri öldür');return;}this.used=true;g.children.slice(0,9).forEach(c=>c.visible=false);
   say('Kayıp Maceracı',[pick(['Sağ ol, yabancı. Aşağıda daha kötüleri var.','Kurtardın beni! Al, bunu bulmuştum.','Kül her şeyi yutar... ama seni değil, belli.'])],'#9fe07a');sfx('unlock');stat('rescues');qProg('rescue',1);
   gainXp(Math.round(40*(1+Z.alvl*1.2)));dropGold(Math.round(R(40,80)*(1+Z.alvl*.5)),x,y+1);after(.3,()=>dropItem(makeGear(Z.alvl+1,Math.max(2,rollRarity(1.2))),x+.8,y+.8));if(chance(.4))after(.5,()=>dropCur(rollCurrency(),x-.8,y+.8));save();}});},
 pact(z,x,y){const g=new THREE.Group();g.position.set(x,0,y);mesh(RG.box,propMats().stoneD,g,0,.5,0,1.2,1,.8);const f=mesh(RG.sph,mkMat(0x8a0a2a,{e:0xff1040,ei:1.6,nomap:1}),g,0,1.3,0,.25,.25,.25);z.anim.push({t:'spin',o:f});z.group.add(g);z.lights.push({x,y:1.4,z:y,c:0xff1040,i:1.4,r:5});
  z.inter.push({kind:'shrine',pactAltar13:true,x,z:y,r:1.8,label:'Şeytan Sunağı',g,act:function(){pactOpen(this);}});}};
XTICK.push(dt=>{if(!inDungeon()||guestNet())return;for(const e of Z.enemies){if(!e.gob||e.dead)continue;e.gob-=dt;const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz)||1;
  if(d<11){const sp=(d<5?5.2:3.6)*dt;moveEnt(e,dx/d*sp,dz/d*sp,e.r||.4);e.face=Math.atan2(dx,dz);if(chance(dt*6))dropGold(2,e.x,e.z);}
  if(e.gob<=0){flashFx(e.x,1,e.z,0xffd040,2,.3);sfx('portal');msg('Goblin kaçtı!');e.dead=3.9;e.hp=0;if(e.rig)e.rig.root.visible=false;}}});
function xOnKill(e){if(e.gobLoot&&inDungeon()){for(let i=0;i<10;i++)after(i*.05,()=>dropGold(Math.round(R(15,35)*(1+Z.alvl*.4)),e.x+R(-1.2,1.2),e.z+R(-1.2,1.2)));for(let i=0;i<3;i++)after(.2+i*.15,()=>dropItem(makeGear(Z.alvl+1,Math.max(2,rollRarity(1.5))),e.x+R(-1,1),e.z+R(-1,1)));after(.6,()=>dropCur(rollCurrency(),e.x,e.z));sfx('coins');banner('Goblin yakalandı','Ganimet yağmuru!');stat('goblins');}}
const PACTS=[{n:'Kan Anlaşması',d:'Bu katta %60 daha fazla hasar; canın %30 daha az.',st:{allMore:60,lifeP:-30}},{n:'Açgözlü Anlaşma',d:'Bu katta 2 kat ganimet; düşmanlar %60 daha güçlü.',loot:2,emul:1.6},{n:'Hız Anlaşması',d:'Bu katta %40 hız ve saldırı hızı; dirençlerin -%30.',st:{move:40,aspd:40,cspd:40,allRes:-30}},{n:'Kader Anlaşması',d:'Bu katta kritik şansı +%15; her darbe sana %50 fazla vurur.',st:{crit:15},hurt:1.5}];
let PACT=null;
function pactOpen(it){if(it.used)return;
// Read the same offer again after declining; roll only for a new altar.
 const opts=it.pactOffers13??=([...PACTS].sort(()=>Math.random()-.5).slice(0,2));let o=$('#rcO');if(!o){o=document.createElement('div');o.id='rcO';document.body.appendChild(o);}o.classList.remove('hide');
 o.innerHTML=`<div class="rcw" style="border-color:#ff1040aa;box-shadow:0 0 30px #ff104044"><small style="color:#ff5a7a">ŞEYTAN SUNAĞI</small><h3>Bir anlaşma seç — ya da yürü git</h3><div class="xpc">${opts.map((p,i)=>`<button class="btn" data-pc="${i}"><b>${p.n}</b><small>${p.d}</small></button>`).join('')}</div><button class="btn sm" data-pc="x">Reddet</button></div>`;
 o.querySelectorAll('[data-pc]').forEach(b=>b.onclick=()=>{o.classList.add('hide');if(b.dataset.pc==='x')return;const p=opts[+b.dataset.pc];it.used=true;PACT={z:Z,...p};if(p.emul)for(const e of Z.enemies)if(!e.dead){e.dmg*=p.emul;e.max*=p.emul;e.hp*=p.emul;}calcStats();sfx('myth');flashFx(P.x,1,P.z,0xff1040,3,.4);banner(p.n,'Anlaşma bu kat boyunca geçerli');stat('pacts');});}
XSTAT.push(add=>{if(PACT&&PACT.z===Z&&PACT.st)for(const k in PACT.st)add(k,PACT.st[k]);});
{const _eh2=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){if(PACT&&PACT.z===Z&&PACT.hurt)dmg*=PACT.hurt;return _eh2(src,dmg,el,kind);};}
{const _dl=dropLoot;dropLoot=function(x,z,rar,boss){_dl(x,z,rar,boss);if(PACT&&PACT.z===Z&&PACT.loot)_dl(x,z,rar,boss);};}
{const _sz=switchZone;switchZone=function(z,pos){_sz(z,pos);if(PACT&&PACT.z!==z){PACT=null;calcStats();}darkClass();};}

/* ===================== 7) KASABA GELİŞİMİ ===================== */
const TOWNB={dem:{n:'Demirci Ocağı',d:'Seviye başına +%8 eşya nadirliği',ic:'⚒'},sim:{n:'Simyacı Kulesi',d:'Seviye başına +%12 iksir etkisi',ic:'⚗'},kis:{n:'Kışla',d:'Seviye başına +%3 can ve +%3 hasar',ic:'⛨'},haz:{n:'Hazine Odası',d:'Seviye başına +%12 altın bulma',ic:'⛃'}};
function tbCost(l){return{gold:Math.round(400*Math.pow(l+1,2.2)),demir:6*(l+1),ruh:3*(l+1),kor:l>=2?2*(l-1):0,sir:l>=4?l-2:0};}
XSTAT.push(add=>{const t=P.town;add('rares',t.dem*8);add('flaskP',t.sim*12);add('lifeP',t.kis*3);add('allMore',t.kis*3);});
{const _dg=dropGold;dropGold=function(n,x,z){X0();return _dg(n*(1+P.town.haz*.12),x,z);};}
XP.town={t:'Kale Ustası · Kasaba Gelişimi',html(){X0();return `<div class="xtb">${Object.keys(TOWNB).map(k=>{const B=TOWNB[k],l=P.town[k],c=tbCost(l),max=l>=5;const can=!max&&P.gold>=c.gold&&['demir','ruh','kor','sir'].every(m=>(P.mats[m]||0)>=c[m]);
 return `<div class="xtc"><div class="xti">${B.ic}</div><b>${B.n}</b><div class="xtl">${[0,1,2,3,4].map(i=>`<i class="${i<l?'on':''}"></i>`).join('')}</div><small>${B.d}</small><span class="xtn">Şu an: ${k==='dem'?'+%'+l*8+' nadirlik':k==='sim'?'+%'+l*12+' iksir':k==='kis'?'+%'+l*3+' can/hasar':'+%'+l*12+' altın'}</span>
 ${max?'<div class="xtm">EN ÜST SEVİYE</div>':`<div class="xtc2">${c.gold} altın · ${['demir','ruh','kor','sir'].filter(m=>c[m]).map(m=>`<span class="${(P.mats[m]||0)>=c[m]?'':'no'}">${c[m]} ${m}</span>`).join(' · ')}</div><button class="btn${can?' pri':''}" data-tb="${k}" ${can?'':'disabled'}>Yükselt → ${l+1}</button>`}</div>`;}).join('')}</div><p class="xnote">Malzemeleri demircide eşya sökerek kazanırsın. Bonuslar kalıcıdır ve tüm katlarda geçerlidir.</p>`;},
 bind(B){B.querySelectorAll('[data-tb]').forEach(b=>b.onclick=()=>{const k=b.dataset.tb,l=P.town[k],c=tbCost(l);if(P.gold<c.gold)return;for(const m of['demir','ruh','kor','sir'])if((P.mats[m]||0)<c[m])return;P.gold-=c.gold;for(const m of['demir','ruh','kor','sir'])P.mats[m]-=c[m];P.town[k]++;calcStats();sfx('craft');sfx('lvl');banner(TOWNB[k].n,'Seviye '+P.town[k]);stat('townUp');renderPanel();save();});}};

/* ===================== 8) ONLINE'A ÖZEL ===================== */
const REV={t:0,who:null};
XTICK.push(dt=>{if(!NET.on||P.dead){REV.t=0;return;}const zk=zoneKey();let tgt=null;for(const k in NET.remote){const r=NET.remote[k];if(r.zk===zk&&!r.alive&&Math.hypot(r.x-P.x,r.z-P.z)<2.2){tgt=r;break;}}
 let el=$('#revB');if(!tgt){REV.t=0;if(el)el.classList.add('hide');return;}if(!el){el=document.createElement('div');el.id='revB';document.body.appendChild(el);}el.classList.remove('hide');
 const still=(P.moving||0)<.2;REV.t=still?REV.t+dt:Math.max(0,REV.t-dt*2);el.innerHTML=`<b>${esc(tgt.name||'Oyuncu')} dirilt</b><i style="width:${Math.min(100,REV.t/3*100)}%"></i><small>yanında hareketsiz dur</small>`;
 if(chance(dt*8))PA.emit(tgt.x+R(-.4,.4),.2,tgt.z+R(-.4,.4),0,R(1,2),0,.7,.15,[[.5,.9,1]],0,1,0);
 if(REV.t>=3){REV.t=0;const m={k:'rev',to:tgt.i,by:P.name,y:REV.y||1};if(NET.host)toPid(tgt.i,m);else sendP(NET.peers[0],m);msg(`<b style="color:#7fe0ff">${esc(tgt.name)}</b> dirilttin!`);sfx('vo_lvl');ringFx(tgt.x,tgt.z,0x7fe0ff,.3,3,.6);stat('revives');}});
function netRevived(by){if(!P.dead)return;P.dead=false;P.rig.root.visible=true;calcStats();P.hp=ST.maxHp*.4;P.ifr=2;$('#deadO').classList.add('hide');banner('Dirildin',esc(by||'Bir dost')+' seni geri getirdi');ringFx(P.x,P.z,0x7fe0ff,.3,4,.8);sfx('lvl');}
function giftSend(it,pid){const i=P.inv.indexOf(it);if(i<0)return;const m={k:'gift',to:pid,it:JSON.parse(JSON.stringify(it)),from:P.name};if(NET.host)toPid(pid,m);else{m.to=pid;sendP(NET.peers[0],m);}P.inv.splice(i,1);SEL=null;msg('Gönderildi: '+esc(it.name||it.base));sfx('pick');renderPanel();save();stat('gifts');}
{const _rr=rcRecv;rcRecv=function(p,m){if(m.k==='rev'){if(NET.host&&m.to!==0){toPid(m.to,m);return true;}if(m.to===NET.pid||(NET.host&&m.to===0))netRevived(m.by);return true;}
  if(m.k==='gift'){if(NET.host&&m.to!==0){toPid(m.to,m);return true;}const it=m.it;it.id=UID++;it.nw=1;P.inv.push(it);msg(`<b style="color:#7fe0ff">${esc(m.from||'Dost')}</b> sana bir eşya gönderdi: <span class="${rarCls(it)}">${esc(it.name||it.base)}</span>`);sfx('drop3');save();return true;}
  return _rr(p,m);};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-gift]');if(!b||!SEL||!SEL.it)return;giftSend(SEL.it,+b.dataset.gift);});
{const _tf=tipFull;tipFull=function(sel){let h=_tf(sel);if(NET.on&&sel&&sel.src==='inv'&&sel.it&&Object.keys(NET.remote).length){h+=`<div class="xgift">${Object.values(NET.remote).map(r=>`<button class="btn sm" data-gift="${r.i}">❖ ${esc(r.name||'Oyuncu')}'a gönder</button>`).join('')}</div>`;}return h;};}
let BONDN=0;XTICK.push(dt=>{let n=0;if(NET.on){const zk=zoneKey();for(const k in NET.remote){const r=NET.remote[k];if(r.zk===zk&&r.alive&&Math.hypot(r.x-P.x,r.z-P.z)<10)n++;}}if(n!==BONDN){BONDN=n;calcStats();if(n)msg(`<span style="color:#7fe0ff">Parti bağı</span> · yakındaki ${n} dost: +%${n*8} hasar, +%${n*5} direnç`);}});
XSTAT.push(add=>{if(BONDN){add('allMore',BONDN*8);add('allRes',BONDN*5);}});

/* ===================== 9) GÖREV VE BAŞARIMLAR ===================== */
const QPOOL=[{k:'kill',n:'{x} düşman öldür',a:80,b:160},{k:'elite',n:'{x} nadir/elit düşman öldür',a:8,b:16},{k:'floor',n:'{x} kat in',a:4,b:8},{k:'chest',n:'{x} kat bekçisi sandığı aç',a:2,b:4},{k:'cast',n:'{x} beceri kullan',a:150,b:300},{k:'rescue',n:'{x} kayıp maceracı kurtar',a:1,b:2},{k:'kuyu',n:'Kül Kuyusu\'nda {x} derinlik in',a:2,b:5}];
function today(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function qEnsure(){X0();if(P.qd&&P.qd.day===today())return;const rnd=mulberry((Date.now()/864e5|0)*31+7);const pool=QPOOL.filter(q=>q.k!=='kuyu'||kuyuOpen());const L=[];while(L.length<3&&pool.length){const q=pool.splice(Math.floor(rnd()*pool.length),1)[0];L.push({k:q.k,n:q.n,x:Math.round(q.a+(q.b-q.a)*rnd()),p:0,done:0});}P.qd={day:today(),L};}
function qProg(k,n,e){if(!P||MODE!=='play')return;qEnsure();for(const q of P.qd.L){if(q.done)continue;if(q.k===k||(q.k==='elite'&&k==='kill'&&e&&e.rar>=2)){if(q.k==='kill'&&k!=='kill')continue;q.p+=(q.k==='elite'?1:n);if(q.p>=q.x){q.p=q.x;q.done=1;qReward(q);}}}}
function qReward(q){const g=Math.round(150*(1+P.lvl*.6));P.gold+=g;gainXp(Math.round(xpNeed(Math.min(99,P.lvl))*.12));for(let i=0;i<2;i++)dropCur(rollCurrency(),P.x+R(-1,1),P.z+R(-1,1));banner(T16('Görev tamamlandı','Quest complete'),esc(questTitle13(q))+T16(` · +${g} altın`,` · +${g} gold`));sfx('vo_win');stat('quests');}
{const _og=openGuardChest;openGuardChest=function(it){_og(it);qProg('chest',1);stat('chests');};}
{const _ef2=enterFloor;enterFloor=function(f,s){const b=Z;_ef2(f,s);if(Z!==b&&inDungeon())qProg('floor',1);};}
const ACHS=[
 ['k100','İlk Kan','100 düşman öldür',()=>P.stt.kills>=100,{title:'Kasap'}],['k1k','Kuyu Hasadı','1.000 düşman öldür',()=>P.stt.kills>=1000,{trail:1}],['k10k','Katliam','10.000 düşman öldür',()=>P.stt.kills>=1e4,{title:'Katliamcı'}],
 ['e50','Avcı','50 elit öldür',()=>P.stt.elites>=50,{glow:1}],['e500','Elit Avcısı','500 elit öldür',()=>P.stt.elites>=500,{title:'Elit Avcısı'}],
 ['b1','Taç Düştü','Bir bölge patronunu yen',()=>P.stt.bosses>=1,{title:'Kral Katili'}],['b5','Beş Taç','5 patron yen',()=>P.stt.bosses>=5,{cloak:5}],
 ['f50','Elli Basamak','50. kata ulaş',()=>P.maxFloor>=50,{tint:1}],['f150','Derinlerde','150. kata ulaş',()=>P.maxFloor>=150,{cloak:6}],['f250','Dibin Dibi','250. kata ulaş',()=>P.maxFloor>=250,{title:'Dipteki',glow:4}],
 ['l20','Çırak','20. seviye',()=>P.lvl>=20,{cloak:7}],['l50','Usta','50. seviye',()=>P.lvl>=50,{trail:2}],['l100','Efsane','100. seviye',()=>P.lvl>=100,{title:'Efsane',glow:2}],['il1','Tanrılaşan','İlah 1',()=>(P.ilah||0)>=1,{trail:3,title:'İlah'}],
 ['ku10','Kuyuya Bakan','Kül Kuyusu 10. derinlik',()=>(P.kuyuMax||0)>=10,{cloak:8}],['ku30','Kuyunun Sesi','Kül Kuyusu 30. derinlik',()=>(P.kuyuMax||0)>=30,{title:'Kuyu Yürüyücüsü',trail:4}],
 ['g1','Goblin Kovalayan','Bir hazine goblini yakala',()=>P.stt.goblins>=1,{title:'Hazine Avcısı'}],['r3','Kurtarıcı','3 maceracı kurtar',()=>P.stt.rescues>=3,{cloak:9}],['p3','Şeytanla Dans','3 anlaşma yap',()=>P.stt.pacts>=3,{tint:2,title:'Anlaşmacı'}],
 ['t5','Mimar','Kasabada 5 yükseltme yap',()=>P.stt.townUp>=5,{title:'Mimar'}],['t20','Kale Lordu','Tüm binaları en üst seviyeye çıkar',()=>Object.values(P.town).every(v=>v>=5),{title:'Kale Lordu',glow:3}],
 ['q10','Görev Adamı','10 günlük görev tamamla',()=>P.stt.quests>=10,{trail:5}],['rv1','Kardeşlik','Bir parti arkadaşını dirilt',()=>P.stt.revives>=1,{title:'Can Yoldaşı'}],['gf1','Cömert','Parti arkadaşına eşya gönder',()=>P.stt.gifts>=1,{cloak:10}],
 ['my1','Mitik','Bir mitik eşya bul',()=>(P.stt.mythic||0)>=1||Object.values(P.eq).some(i=>i&&i.rar===5),{tint:3,title:'Mitik Taşıyıcı'}],['c500','Büyücü Eli','500 beceri kullan',()=>P.stt.casts>=500,{glow:5}]];
const COS={title:['—'],glow:['Yok','Kor','Buz','Mor Ruh','Fosfor','Altın'],trail:['Yok','Kül izi','Kor izi','Buz izi','Fosfor izi','Yıldız tozu'],tint:['Yok','Kara Demir','Kan Kırmızısı','Mitik Fosfor']};
const GLOWC=[0,0xff7a20,0x7fd8ff,0xb070ff,0x3dffd0,0xffd060],TINTC=[0,0x2a2a30,0x6a0a10,0x1fbf9a],TRAILC=[null,[[.4,.38,.35]],[[1,.5,.15],[1,.75,.3]],[[.6,.85,1],[.9,.95,1]],C_MY,[[1,.95,.6],[.8,.7,1]]];
[0x8a1a1a,0x2a6a3a,0x0e4a40,0x6a4a10,0x2a2a7a,0xd0d0d0].forEach(c=>CLOAKS.push(c));
function achCheck(){X0();for(const a of ACHS){if(P.ach[a[0]])continue;let ok=false;try{ok=a[3]();}catch(e){}if(!ok)continue;P.ach[a[0]]=Date.now();const rw=a[4];for(const k in rw){if(k==='title')P.cos.un['t:'+rw[k]]=1;else P.cos.un[k+':'+rw[k]]=1;}
  const el=document.createElement('div');el.className='achT';el.innerHTML=`<small>BAŞARIM</small><b>${esc(a[1])}</b><span>${esc(a[2])}</span><i>Ödül: ${Object.entries(rw).map(([k,v])=>k==='title'?'Unvan "'+v+'"':k==='cloak'?'Pelerin rengi':k==='glow'?'Silah parıltısı: '+COS.glow[v]:k==='trail'?'Ayak izi: '+COS.trail[v]:'Zırh rengi: '+COS.tint[v]).join(', ')}</i>`;document.body.appendChild(el);setTimeout(()=>el.remove(),5200);sfx('myth');save();}}
let ACHT=0;XTICK.push(dt=>{ACHT-=dt;if(ACHT<=0){ACHT=2;achCheck();qEnsure();}});
{const _di=dropItem;dropItem=function(it,x,z){if(it&&it.rar===5)stat('mythic');return _di(it,x,z);};}
/* Görev Panosu: hedef ve ilerleme ilk bakışta; ödülün işleyişi isteğe bağlı. */
const QEN13={kill:'Defeat {x} enemies',elite:'Defeat {x} rare or elite enemies',floor:'Descend {x} floors',chest:'Open {x} floor guardian chests',cast:'Use {x} skills',rescue:'Rescue {x} lost adventurers',kuyu:'Descend {x} depths in the Ash Well'};
function questTitle13(q){
 const raw=String(q?.n??'');if(!raw)return T16('Bilinmeyen görev','Unknown quest');const canon=QPOOL.some(x=>x.k===q?.k&&x.n===raw);
 const en=canon?(q.k==='rescue'&&Number(q.x)===1?'Rescue 1 lost adventurer':QEN13[q.k]||raw):raw;
 return T16(raw,en).replace('{x}',q?.x??'—');
}
// Presentation only: never rewrite saved quest counts or award eligibility.
function questProgress13(q){
 const max=Number(q?.x),p=Number(q?.p),valid=q?.x!=null&&q?.p!=null&&Number.isFinite(max)&&max>0&&Number.isFinite(p);
 const progress=valid?Math.max(0,Math.min(max,p)):0;
 return{valid,max,progress,count:valid?progress+' / '+max:'—',pct:valid?Math.round(progress/max*100):0};
}
function dailyQuestBoard13(){
 const done=T16('Tamamlandı','Completed');
 const L=Array.isArray(P?.qd?.L)?P.qd.L.filter(q=>q&&typeof q==='object'):[];
 const rows=L.map((q,i)=>{
  const title=esc(questTitle13(q)),id='quest13-title-'+i,{valid,max,progress,count,pct}=questProgress13(q);
  const val=valid?` aria-valuemax="${max}" aria-valuenow="${progress}"`:'';
  return `<div class="xqi${q.done?' done':''}"><b id="${id}">${title}</b><span class="quest13count" aria-hidden="true">${q.done?done:count}</span><div class="xqb" role="progressbar" aria-labelledby="${id}" aria-valuemin="0"${val} aria-valuetext="${q.done?done+' · ':''}${count}"><i style="width:${pct}%"></i></div></div>`;
 }).join('')||`<p class="xnote">${T16('Günlük görev bilgisi şu anda gösterilemiyor.','Daily quest information is unavailable right now.')}</p>`;
 return `<div class="xq quest13"><section class="quest13list" aria-label="${T16('Günlük görevler','Daily quests')}">${rows}</section><div class="quest13info"><button type="button" aria-expanded="false" aria-controls="quest13-rules">${T16('Ödüller ve yenilenme','Rewards and reset')}</button><p class="xnote" id="quest13-rules" hidden>${T16('Görevler her gün yenilenir. Tamamlayınca altın ve tecrübe otomatik eklenir; iki para birimi yere düşer. Tüm günlük görevleri bitirince Çanta → Cephanelik → Kodex üzerinden ayrıca günlük pano ödülünü alabilirsin.','Quests reset daily. When you finish one, gold and experience are added automatically; two currency items drop at your feet. Finish all daily quests to claim the extra board reward from Inventory → Armoury → Codex.')}</p></div></div>`;
}
XP.board={t:'Görev Panosu',get tabs(){return [['q',T16('Günlük Görevler','Daily Quests')],['a',T16('Başarımlar','Achievements')]];},html(){X0();qEnsure();if((PTAB||'q')==='q')return dailyQuestBoard13();
 const n=ACHS.filter(a=>P.ach[a[0]]).length;return `<div class="xa"><p class="xnote">${n} / ${ACHS.length} başarım · ödüller Gardırop'ta</p>${ACHS.map(a=>{const ok=P.ach[a[0]];return `<div class="xai${ok?' ok':''}"><i>${ok?'★':'☆'}</i><b>${esc(a[1])}</b><small>${esc(a[2])}</small></div>`;}).join('')}</div>`;},
 bind(body){const b=body.querySelector('.quest13info button'),note=body.querySelector('#quest13-rules');if(!b||!note)return;
  b.onclick=()=>{note.hidden=!note.hidden;b.setAttribute('aria-expanded',String(!note.hidden));};
 }};

/* ===================== 10) KOZMETİK / GARDIROP ===================== */
function cosUn(k,v){return v===0||P.cos.un[k+':'+v];}
XP.ward={t:'Gardırop',html(){X0();const titles=['',...ACHS.map(a=>a[4].title).filter(Boolean)].filter((v,i,a)=>a.indexOf(v)===i);
 const row=(lbl,key,arr,sw)=>`<div class="xw"><h4>${lbl}</h4><div class="xwr">${arr.map((n,i)=>{const ok=cosUn(key,i);return `<button class="xwo${P.cos[key]===i?' on':''}${ok?'':' lk'}" data-cos="${key}|${i}" ${ok?'':'disabled'}>${sw?sw(i):''}<span>${ok?esc(n):'⚿'}</span></button>`;}).join('')}</div></div>`;
 return `<div class="xwd">${`<div class="xw"><h4>Unvan</h4><div class="xwr">${titles.map(t=>{const ok=!t||P.cos.un['t:'+t];return `<button class="xwo${(P.cos.title||'')===t?' on':''}${ok?'':' lk'}" data-cost="${esc(t)}" ${ok?'':'disabled'}><span>${ok?(t?esc(t):'Yok'):'⚿ '+esc(t)}</span></button>`;}).join('')}</div></div>`}
 ${row('Silah parıltısı','glow',COS.glow,i=>i?`<em style="background:#${GLOWC[i].toString(16).padStart(6,'0')}"></em>`:'')}${row('Ayak izi','trail',COS.trail)}${row('Zırh rengi (transmog)','tint',COS.tint,i=>i?`<em style="background:#${TINTC[i].toString(16).padStart(6,'0')}"></em>`:'')}
 <div class="xw"><h4>Pelerin</h4><div class="xwr">${CLOAKS.map((c,i)=>{const ok=i<5||P.cos.un['cloak:'+i];return `<button class="xwo${P.cloak===i?' on':''}${ok?'':' lk'}" data-clk="${i}" ${ok?'':'disabled'}><em style="background:#${(c||CLASSES[P.cls].look.cloak).toString(16).padStart(6,'0')}"></em><span>${ok?'':'⚿'}</span></button>`;}).join('')}</div></div>
 <p class="xnote">Kilitli olanlar başarımlarla açılır (Görev Panosu → Başarımlar).</p></div>`;},
 bind(B){B.querySelectorAll('[data-cos]').forEach(b=>b.onclick=()=>{const[k,i]=b.dataset.cos.split('|');P.cos[k]=+i;cosApply();});B.querySelectorAll('[data-cost]').forEach(b=>b.onclick=()=>{P.cos.title=b.dataset.cost;cosApply();});B.querySelectorAll('[data-clk]').forEach(b=>b.onclick=()=>{P.cloak=+b.dataset.clk;cosApply();});}};
function cosApply(){sfx('eq_a');if(P.rig)P.rig.wkey=null;renderPanel();save();}
{const _el=eqLook;eqLook=function(){const o=_el();X0();const t=P.cos.tint;if(t){o.col=mixCol(o.col,TINTC[t],.6);o.pads=TINTC[t];if(o.helm)o.helm=mixCol(o.helm,TINTC[t],.5);}return o;};}
{const _es=eqSig;eqSig=function(){X0();return _es()+'|c'+P.cos.tint+'|'+P.cloak;};}
XTICK.push(dt=>{const c=P.cos;if(!P.rig)return;if(c.glow&&P.rig.wkey&&!String(P.rig.wkey).endsWith('g'+c.glow)){const w=P.eq.weapon;const m=w?(w.m||(baseOf(w.base)||{}).m||'sword'):(CLASSES[P.cls].wpn[0]);setWeapon(P.rig,m,GLOWC[c.glow]);P.rig.wkey=m+'g'+c.glow;}
 if(c.trail&&TRAILC[c.trail]){const mv=(P.moving||0)>.3;if(mv&&chance(dt*16))PA.emit(P.x+R(-.2,.2),.08,P.z+R(-.2,.2),R(-.2,.2),R(.2,.8),R(-.2,.2),R(.5,1),R(.06,.13),TRAILC[c.trail],0,1,0);}
 const pl=$('#lvS');if(pl&&c.title&&pl.dataset.tt!==c.title){pl.dataset.tt=c.title;}});
{const _hud=hud;hud=function(dt){_hud(dt);const el=$('#lvC');if(el&&P&&P.cos&&P.cos.title){const want=CLASSES[P.cls].n+' · «'+P.cos.title+'»';if(el.textContent!==want)el.textContent=want;}};}
{const _ps=netTick;netTick=function(dt){_ps(dt);};}

/* ---- kasaba istasyonları ---- */
townStation('town',9.5,20,0xffb060,'Kale Ustası','Kasaba gelişimi',()=>openX('town'));
townStation('kuyu',35.5,17,0xff4a20,'Kül Kuyusu','Sonsuz iniş · haftalık',()=>openX('kuyu'));
townStation('board',12,31,0xffe080,'Görev Panosu','Görevler · başarımlar',()=>openX('board','q'));
townStation('ward',34,31,0xb070ff,'Gardırop','Kozmetik · unvan',()=>openX('ward'));

window.__x={enterKuyu,openX,EV,say,makeUnique,BFX,runeSet,achCheck,qEnsure,get Z(){return Z},get P(){return P},spawnEnemy,bossMech,skillInst,PACTS,pactOpen,netRevived};

{const _pd=playerDie;playerDie=function(){_pd();try{const b=$('#bCk');if(b&&Z?.kuyu)b.classList.add('hide');}catch(e){}};}
