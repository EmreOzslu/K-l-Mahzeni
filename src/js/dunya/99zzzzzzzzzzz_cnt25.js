/* ================= CNT25 · Part 4 (içerik, endgame, dünya) =================
   C9  İlk 5 dakika: hareket → saldırı → takla → iksir → ganimet; her adım bir kez, küçük şerit, atlanabilir (yalnız Sv ≤ 5 yeni karakter).
   C10 + #63 Oturum: özet (altın, öldürme, seviye, eşya, süre) + oturum başına 3 kısa hedef (ödüllü) + "yarın için 1 hedef".
   Meydan Okumalar paneli (openX('ch25'), 🜄 düğmesi): G7 Kâbus mührü · G8 Çukur (süreli kademe) · G9 Dalga modu + anlaşma ·
   G10 İn patronu (kor ile çağır) · G34/G35 Sınav (3 kat, nimet/lanet; ölüm = başarısız; Kaos: rastgele lanet) · G12 Şöhret ·
   G31 Haraç dükkânı · G6 Kül Seli (her yarım saatin ilk 10 dk'sı; kırık topla, sandık aç) · G30 Yarık eli · G28 Atlas pasifi.
   Zindan nesneleri (kat girişinde, kat tohumundan belirlenir → online misafirde aynı): G11 heykel (hesap geneli kalıcı stat) ·
   G31 ritüel sunağı · G32 sefer kalıntısı · #76 lanetli sandık dalgası · G20 yol kampı (demirci/simyacı).
   #77 Patron fazları (%50 yardımcı + öfke, %22 son nefes) · #78 dinamik müzik (8+ saldırgan düşmanda savaş teması, histerezisli).
   Kare başına iş: tek zamanlayıcı (0,25 sn adım); DOM yalnız değişince. Yeni ışık yok; kat başına en çok 3 küçük nesne. */
PERSIST.push('ch25');
function ch25(){if(!P.ch25)P.ch25={nm:false,pit:1,trib:0,ks:0,bh:0,ren:{},trial:null,lair:0};return P.ch25;}
const N25={t:0,tick:0,z:null};
function rng25(seed){let s=(seed>>>0)||1;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return((s>>>0)%100000)/100000;};}
function ringNear25(x,z,n,r0,r1,keys,rar){const ks=keys||Object.keys(ENEMY).filter(k=>!ENEMY[k].boss&&(!ENEMY[k].act||ENEMY[k].act===Z.act)).slice(0,8);const out=[];
 for(let i=0;i<n;i++){const a=Math.random()*6.283,r=r0+Math.random()*(r1-r0);let x2=x+Math.cos(a)*r,z2=z+Math.sin(a)*r;try{if(blocked(x2,z2,.4)){x2=x;z2=z;}}catch(e){}const e=spawnEnemy(Z,ks[i%ks.length],x2,z2,rar!=null?rar:(Math.random()<.12?1:0));if(e){out.push(e);try{aggro(e);}catch(x){}}}return out;}
function reward25(x,z,n,rar){for(let i=0;i<n;i++)try{dropLoot(x+R(-1,1),z+R(-1,1),rar==null?2:rar,false);}catch(e){}}
/* ---------- C9 öğretici ---------- */
const TUT25={el:null,i:-1,mv:0,x:0,z:0,sk:0,rl:0,fl:0,inv:-1,steps:[['Hareket et','Sol çubuk ya da WASD',()=>TUT25.mv>4,'Sol alttaki halkayı sürükle','Move','Left stick or WASD','Drag the ring at bottom-left'],['Saldır','Sağdaki beceri düğmeleri ya da Boşluk/1–4',()=>TUT25.sk>0,'Sağ alttaki beceri düğmelerine dokun','Attack','Skill buttons or Space/1–4','Tap the skill buttons at bottom-right'],['Takla at','⟫ düğmesi ya da Shift',()=>TUT25.rl>0,'⟫ düğmesine dokun — saldırılardan sıyrıl','Dodge roll','⟫ button or Shift','Tap ⟫ to slip past attacks'],['İksir iç','Kırmızı şişe ya da Q',()=>TUT25.fl>0,'Kırmızı şişeye dokun','Drink a potion','Red flask or Q','Tap the red flask'],['Ganimet topla','Yerdeki eşyanın üstünden geç ya da dokun',()=>P.inv&&TUT25.inv>=0&&P.inv.length>TUT25.inv,'Yerdeki eşyanın üstünden geç ya da ona dokun','Pick up loot','Walk over the item or click it','Walk over the item or tap it']]};
function tutOn25(){try{return localStorage.getItem('km_tut25')!=='1'&&P&&P.lvl<=5&&SET.tut25!==false;}catch(e){return false;}}
function tutDraw25(){if(!TUT25.el){TUT25.el=document.createElement('div');TUT25.el.id='tut25';TUT25.el.addEventListener('click',e=>{if(e.target.closest('[data-tx25]')){try{localStorage.setItem('km_tut25','1');}catch(x){}TUT25.el.remove();TUT25.el=null;TUT25.i=99;}});document.body.appendChild(TUT25.el);}
 const S=TUT25.steps[TUT25.i],mb=document.body.classList.contains('mob'),en=typeof LANG12!=='undefined'&&LANG12==='en';TUT25.el.innerHTML=`<small>${en?'FIRST STEPS':'İLK ADIMLAR'} ${TUT25.i+1}/${TUT25.steps.length}</small><b>${en?S[4]:S[0]}</b><span>${en?(mb?S[6]:S[5]):(mb?S[3]:S[1])}</span><button type="button" data-tx25="1">${en?'Skip':'Geç'}</button>`;}
{const _us=useSkill;useSkill=function(){const r=_us.apply(this,arguments);if(r!==false)TUT25.sk++;return r;};}
{const _dr=doRoll;doRoll=function(){const r=_dr.apply(this,arguments);if(P&&P.roll>0)TUT25.rl++;return r;};}
{const _f=flask;flask=function(){const n=P&&P.fl?P.fl[0]+P.fl[1]:0;const r=_f.apply(this,arguments);if(P&&P.fl&&P.fl[0]+P.fl[1]<n)TUT25.fl++;return r;};}
function tutTick25(){if(TUT25.i>=99||MODE!=='play'||!P)return;if(TUT25.i<0){if(!tutOn25()){TUT25.i=99;return;}TUT25.i=0;TUT25.x=P.x;TUT25.z=P.z;TUT25.inv=P.inv.length;tutDraw25();return;}
 TUT25.mv+=Math.hypot(P.x-TUT25.x,P.z-TUT25.z);TUT25.x=P.x;TUT25.z=P.z;const S=TUT25.steps[TUT25.i];
 if(S&&S[2]()){TUT25.i++;sfx('ui_tick');if(TUT25.i>=TUT25.steps.length){try{localStorage.setItem('km_tut25','1');}catch(e){}if(TUT25.el){TUT25.el.remove();TUT25.el=null;}TUT25.i=99;msg('✔ Temel adımlar tamam. İyi avlar!');return;}if(TUT25.i===4)TUT25.inv=P.inv.length;tutDraw25();}}
/* ---------- C10 + #63 oturum ---------- */
const SS25={t0:Date.now(),g0:null,k0:0,l0:0,i0:0,fl:0,rare:0,shown:0,goals:null};
const GOALP25=[['k',60,'60 düşman öldür'],['k',150,'150 düşman öldür'],['f',2,'2 kat in'],['f',4,'4 kat in'],['r',1,'1 nadir ya da üstü eşya bul'],['e',5,'5 elit öldür'],['g',3000,'3.000 altın kazan']];
function ssInit25(){if(SS25.g0!=null||!P)return;SS25.g0=P.gold;SS25.k0=P.kills||0;SS25.l0=P.lvl;SS25.i0=P.inv.length;const pool=shuffle(GOALP25.slice());const out=[],ty=new Set();for(const g of pool){if(ty.has(g[0]))continue;ty.add(g[0]);out.push({t:g[0],n:g[1],d:g[2],done:false});if(out.length>=3)break;}SS25.goals=out;}
function ssVal25(t){return t==='k'?(P.kills||0)-SS25.k0:t==='f'?SS25.fl:t==='r'?SS25.rare:t==='e'?(SS25.el||0):t==='g'?Math.max(0,P.gold-SS25.g0+(SS25.sp||0)):0;}
{const _ef=enterFloor;enterFloor=function(){const z0=Z;const r=_ef.apply(this,arguments);try{if(z0&&z0.kind!=='town')SS25.fl++;}catch(e){}return r;};}
{const _di=dropItem;dropItem=function(it){try{if(it&&it.kind==='gear'&&it.rar>=2)SS25.rare++;}catch(e){}return _di.apply(this,arguments);};}
{const _pay=typeof pay==='function'?pay:null;if(_pay)pay=function(c){const g=P.gold;const r=_pay.apply(this,arguments);if(P.gold<g)SS25.sp=(SS25.sp||0)+(g-P.gold);return r;};}
function ssTick25(){if(!SS25.goals)return;for(const g of SS25.goals){if(g.done)continue;if(ssVal25(g.t)>=g.n){g.done=true;const rw=Math.round(200+P.lvl*60);P.gold+=rw;msg('◎ Oturum hedefi: '+g.d+' · +'+fmtN(rw)+' altın');sfx('quest');}}}
function tomorrow25(){const p=ch25();if(P.lvl<60)return'Seviye '+(Math.ceil((P.lvl+1)/10)*10)+'\'a ulaş (Derinlik paneli 60\'ta açılır).';if(typeof parPts25==='function'&&parPts25()-parUsed25()>0)return'Paragon puanlarını harca (Derinlik → Paragon).';return'Çukur '+(p.pit+1)+'. kademeyi geç.';}
function ssHTML25(){ssInit25();const m=Math.max(1,Math.round((Date.now()-SS25.t0)/60000));return `<div class="ss25"><div><b>${m} dk</b><small>süre</small></div><div><b>${fmtN(Math.max(0,(P.kills||0)-SS25.k0))}</b><small>öldürme</small></div><div><b>${(P.gold-SS25.g0>=0?'+':'')+fmtN(P.gold-SS25.g0)}</b><small>altın</small></div><div><b>+${P.lvl-SS25.l0}</b><small>seviye</small></div><div><b>${SS25.rare}</b><small>nadir+ eşya</small></div><div><b>${SS25.fl}</b><small>kat</small></div></div>
 <h4 class="xh4">Bu oturumun hedefleri</h4>${SS25.goals.map(g=>`<div class="gl25${g.done?' on':''}"><i>${g.done?'✔':'○'}</i><span>${g.d}</span><small>${Math.min(g.n,ssVal25(g.t))}/${g.n}</small></div>`).join('')}<h4 class="xh4">Yarın için</h4><p>${tomorrow25()}</p>`;}
/* ---------- Kül Seli (G6) ---------- */
function seli25(){return (Math.floor(Date.now()/60000)%30)<10;}
/* ---------- Şöhret (G12) ---------- */
const REN25=[[50,'+20 can',{life:20}],[150,'+%5 altın bulma',{luck:5}],[300,'+%4 tüm direnç',{allRes:4}],[600,'+1 iksir dozu',null]];
function renOf25(a){return (ch25().ren[a]||0)|0;}
{const _g=gatherStats;gatherStats=function(){const s=_g.apply(this,arguments);try{if(!P||!P.ch25)return s;for(const a in P.ch25.ren){const v=P.ch25.ren[a];for(const [n,,m] of REN25)if(v>=n&&m)for(const k in m)s[k]=(s[k]||0)+m[k];}
 const st=statues25();for(const k in st)s[k]=(s[k]||0)+st[k];}catch(e){}return s;};}
{const _cs=calcStats;calcStats=function(){const r=_cs.apply(this,arguments);try{if(P&&P.ch25){let b=0;for(const a in P.ch25.ren)if(P.ch25.ren[a]>=600)b=1;if(b&&!P.ren600_25){P.ren600_25=1;P.flMax=(P.flMax||3)+1;}}}catch(e){}return r;};}
PERSIST.push('ren600_25');
/* ---------- G11 heykeller (hesap geneli) ---------- */
const STT25=[['Kan Heykeli','life',6],['Kor Heykeli','fireP',2],['Buz Heykeli','coldP',2],['Fırtına Heykeli','lightP',2],['Demir Heykeli','armor',15],['Gölge Heykeli','eva',15],['Altın Heykeli','luck',1]];
function statues25(){try{return JSON.parse(localStorage.getItem('km_stat25')||'{}');}catch(e){return{};}}
function statAdd25(k,v){const s=statues25();s[k]=(s[k]||0)+v;try{localStorage.setItem('km_stat25',JSON.stringify(s));}catch(e){}const c=+(localStorage.getItem('km_statn25')||0)+1;try{localStorage.setItem('km_statn25',String(c));}catch(e){}}
/* ---------- zindan nesneleri ---------- */
const OB25={geo:null,mat:{}};
function obMesh25(kind,col){if(!OB25.geo){OB25.geo={pil:new THREE.CylinderGeometry(.28,.42,1.6,6),box:new THREE.BoxGeometry(.9,.6,.6),cone:new THREE.ConeGeometry(.5,1.1,6)};}
 const k=kind+col;if(!OB25.mat[k])OB25.mat[k]=new THREE.MeshLambertMaterial({color:col,emissive:col,emissiveIntensity:.25});
 const m=new THREE.Mesh(kind==='statue'?OB25.geo.pil:kind==='chest'||kind==='relic'?OB25.geo.box:OB25.geo.cone,OB25.mat[k]);m.position.y=kind==='statue'?.8:kind==='camp'?.55:.3;const g=new THREE.Group();g.add(m);return g;}
function place25(z,kind,col,label,sub,act,room){const x=room.cx+.5,y=room.cy+.5;const g=obMesh25(kind,col);g.position.set(x,0,y);z.group.add(g);const it={kind:kind+'25',x,z:y,r:1.9,label,act:()=>act(it,g)};z.inter.push(it);z.labels.push({x,y:kind==='statue'?2:1.4,z:y,t:label,sub});return it;}
function unInter25(it,g){const i=Z.inter.indexOf(it);if(i>=0)Z.inter.splice(i,1);const L=Z.labels.findIndex(l=>l.x===it.x&&l.z===it.z&&l.t===it.label);if(L>=0){const o=Z.labels[L];if(o&&o.el)o.el.remove();Z.labels.splice(L,1);}if(g&&g.parent)g.parent.remove(g);}
function popObjs25(z){if(!z||z.kind==='town'||z.boss||!z.rooms||z.rooms.length<4||z.pop25)return;z.pop25=1;const r=rng25((z.seed||1)*31+(z.floor||1)*7919+(z.act||0)*131);const rooms=z.rooms.filter(o=>!(z.exitRoom&&o===z.exitRoom)&&Math.hypot(o.cx-z.start.x,o.cy-z.start.z)>8);if(!rooms.length)return;let used=0;const take=()=>rooms.splice(Math.floor(r()*rooms.length),1)[0];
 if(r()<.12&&rooms.length){const S=STT25[Math.floor(r()*STT25.length)];place25(z,'statue',0xb8a070,S[0],'Dokun: kalıcı +'+S[2]+' '+(SNN&&SNN[S[1]]||S[1]),(it,g)=>{statAdd25(S[1],S[2]);unInter25(it,g);calcStats();ren25(3);banner(S[0],'Hesap geneli kalıcı güç · '+(+localStorage.getItem('km_statn25')||1)+' heykel');sfx('myth');},take());used++;}
 if(r()<.15&&rooms.length&&used<3){place25(z,'altar',0x9a2030,'Ritüel Sunağı','Dokun: 3 dalga, haraç kazan',(it,g)=>{unInter25(it,g);ritual25(it.x,it.z);},take());used++;}
 if(r()<.10&&rooms.length&&used<3){place25(z,'relic',0x7a6040,'Sefer Kalıntısı','Dokun: fitili ateşle',(it,g)=>{unInter25(it,g);relic25(it.x,it.z);},take());used++;}
 if(r()<.12&&rooms.length&&used<3){place25(z,'chest',0x5a2a6a,'Lanetli Sandık','Dokun: dalgalara dayan, sandık senin',(it,g)=>{unInter25(it,g);cursed25(it.x,it.z);},take());used++;}
 if((z.floor||0)>=3&&r()<.10&&rooms.length&&used<3){const smith=r()<.5;place25(z,'camp',0x9a6a30,smith?'Gezgin Demirci':'Gezgin Simyacı','Yol kampı · tamir ve satış',()=>openNpc(smith?'smith':'alch'),take());used++;}}
{const _ef=enterFloor;enterFloor=function(){const r=_ef.apply(this,arguments);try{popObjs25(Z);floorStart25();}catch(e){console.warn('cnt25',e);}return r;};}
const EV25={rit:null,cur:null};
function ritual25(x,z){if(EV25.rit)return;EV25.rit={x,z,w:0,t:0,live:[],fail:false};banner('Ritüel başladı','Sunağın yakınında kal · 3 dalga');sfx('boss_in');ringFx(x,z,0x9a2030,.5,9,.8);}
function relic25(x,z){banner('Fitil yanıyor','3 sn · uzaklaş!');sfx('ui_tick');after(3,()=>{try{flashFx(x,1,z,0xffa040,4,.4);sfx('boom');shake(.5);if(Math.hypot(P.x-x,P.z-z)<2.5)enemyHitPlayer(null,ST.maxHp*.15,'fire');ringNear25(x,z,4,1.5,3.5);reward25(x,z,2,2);P.gold+=Math.round(150+P.lvl*30);msg('Kalıntı açığa çıktı');}catch(e){}});}
function cursed25(x,z){if(EV25.cur)return;EV25.cur={x,z,w:0,live:[]};banner('Lanetli sandık','Dalgalar geliyor');ringFx(x,z,0xc060ff,.4,6,.6);}
function evTick25(){const E=EV25.rit;if(E){if(!inDungeon()){EV25.rit=null;}else{E.live=E.live.filter(e=>!e.dead);E.t-=.25;
  if(!E.live.length&&E.t<=0){if(E.w>=3){const p=ch25(),g=10+(Z.floor||1)*2+(Z.tier||0)*5;p.trib+=g;banner('Ritüel tamam','+'+g+' haraç · toplam '+p.trib);reward25(E.x,E.z,1,2);EV25.rit=null;save();}
   else{E.w++;E.t=1.2;E.live=ringNear25(E.x,E.z,4+E.w*2,3,6);}}if(EV25.rit&&Math.hypot(P.x-E.x,P.z-E.z)>14){EV25.rit=null;msg('Ritüel bozuldu: sunaktan uzaklaştın');}}}
 const C=EV25.cur;if(C){if(!inDungeon()){EV25.cur=null;return;}C.live=C.live.filter(e=>!e.dead);if(!C.live.length){if(C.w>=3){reward25(C.x,C.z,3,2);banner('Sandık açıldı','');EV25.cur=null;}else{C.w++;C.live=ringNear25(C.x,C.z,3+C.w*2,2,5,null,C.w===3?2:null);}}}}
/* ---------- kat başlangıcı: kâbus, çukur, sınav ---------- */
const RUN25={pit:null,trial:null,wave:null};
function floorStart25(){const p=ch25();if(!inDungeon())return;
 if(p.nm&&!Z.nm25){Z.nm25=1;banner('Kâbus mührü','Düşmanlar +%60 can, +%40 hasar · ödül ×1,8');}
 const T=RUN25.trial;if(T){T.f++;if(T.f>3){const rw=Math.round(2000+P.lvl*200);P.gold+=rw;reward25(P.x,P.z,4,2);banner('Sınav kazanıldı','+'+fmtN(rw)+' altın, ödül sandığı');RUN25.trial=null;}else trialPick25();}}
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(e&&z&&z.nm25){e.max*=1.6;e.hp=e.max;e.nm25=1;}if(e&&RUN25.trial&&RUN25.trial.hp){e.max*=RUN25.trial.hp;e.hp=e.max;}}catch(x){}return e;};}
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){try{if(Z&&Z.nm25)dmg*=1.4;if(RUN25.trial&&RUN25.trial.dm)dmg*=RUN25.trial.dm;}catch(e){}return _eh.call(this,src,dmg,el,kind);};}
{const _pd=playerDie;playerDie=function(){const was=P&&P.dead;const r=_pd.apply(this,arguments);try{if(P.dead&&!was){if(RUN25.trial){RUN25.trial=null;banner('Sınav başarısız','Onurun tükendi');}if(RUN25.pit){RUN25.pit=null;}if(RUN25.wave)RUN25.wave=null;}}catch(e){}return r;};}
const BOONS25=[['Kan Nimeti','+%30 hasar, düşmanlar +%20 can',{all:1.3,hp:1.2}],['Demir Nimeti','−%25 alınan hasar, −%10 hasar',{all:.9,dm:.75}],['Hız Lanet-Nimeti','+%20 saldırı hızı, +%25 alınan hasar',{asp:1.2,dm:1.25}],['Cimri Lanet','düşmanlar +%40 can, ödül +1 sandık',{hp:1.4,box:1}],['Kor Nimeti','+%25 hasar',{all:1.25}],['Kırılgan Lanet','+%40 alınan hasar, +%40 hasar',{all:1.4,dm:1.4}]];
function trialPick25(){const T=RUN25.trial;const o=shuffle(BOONS25.slice()).slice(0,3);if(T.chaos){const c=o[0];T.all=(T.all||1)*(c[2].all||1);T.hp=(T.hp||1)*(c[2].hp||1);T.dm=(T.dm||1)*(c[2].dm||1);T.asp=(T.asp||1)*(c[2].asp||1);calcStats();banner('Kaos · '+c[0],c[1]+' · kat '+T.f+'/3');return;}
 modal(`<div class="rcw"><small>SINAV · KAT ${T.f}/3</small><h3>Bir nimet ya da lanet seç</h3><div class="xpc">${o.map((b,i)=>`<button class="btn" data-tb25="${i}"><b>${b[0]}</b><small>${b[1]}</small></button>`).join('')}</div></div>`,M=>{M.querySelectorAll('[data-tb25]').forEach(b=>b.onclick=()=>{const c=o[+b.dataset.tb25][2];T.all=(T.all||1)*(c.all||1);T.hp=(T.hp||1)*(c.hp||1);T.dm=(T.dm||1)*(c.dm||1);T.asp=(T.asp||1)*(c.asp||1);if(c.box)T.box=(T.box||0)+1;calcStats();modalClose();});});}
{const _cs=calcStats;calcStats=function(){const r=_cs.apply(this,arguments);try{const T=RUN25.trial;if(T){if(T.all)ST.more.all*=T.all;if(T.asp)ST.aspd*=T.asp;}}catch(e){}return r;};}
/* ---------- killEnemy: kâbus ödülü, şöhret, kül seli, yarık, çukur, patron fazı temizliği ---------- */
{const _kE=killEnemy;killEnemy=function(e,s,info){const was=e&&e.dead;_kE.apply(this,arguments);try{if(!e||was||!inDungeon())return;const p=ch25();
 if(e.rar>=1||e.elite||e.boss)SS25.el=(SS25.el||0)+1;
 if(e.nm25){P.gold+=Math.round((5+P.lvl)*.8);if(Math.random()<.04)reward25(e.x,e.z,1,1);}
 N25.kc=(N25.kc||0)+1;if(N25.kc%10===0){p.ren[Z.act]=(p.ren[Z.act]||0)+1;renChk25();}
 if(seli25()){N25.sk=(N25.sk||0)+1;const g=(e.rar>=1||e.boss)?3:N25.sk%4===0?1:0;if(g){p.ks+=g;if(!N25.seliSeen){N25.seliSeen=1;banner('Kül Seli','Öldürdüklerin Kül Kırığı bırakıyor · Meydan Okumalar → Kül Seli');}}}
 if(e.breach)p.bh++;
 if(RUN25.pit&&Z===RUN25.pit.z)RUN25.pit.k++;
 if(e.lair25){reward25(e.x,e.z,4,3);P.mats.kor=(P.mats.kor||0);banner('İn patronu düştü','Hedefli ganimet');}
 }catch(x){}};}
function ren25(n){const p=ch25();p.ren[Z.act]=(p.ren[Z.act]||0)+n;renChk25();}
function renChk25(){const p=ch25(),v=p.ren[Z.act]||0;for(const [n,d] of REN25)if(v===n){banner('Şöhret · '+(ACTS[Z.act]?ACTS[Z.act].n:'Diyar'),n+' puan: '+d);calcStats();}}
{const _ds=descend;descend=function(){try{if(inDungeon())ren25(5);}catch(e){}return _ds.apply(this,arguments);};}
/* ---------- #77 patron fazları ---------- */
{const _dh=dealHit;dealHit=function(e,s,m,o){const h0=e&&e.boss&&!e.dead?e.hp/e.max:1;const r=_dh.apply(this,arguments);try{if(!e||!e.boss||e.dead)return r;const h1=e.hp/e.max;
 if(h0>.5&&h1<=.5&&!e.ph25a){e.ph25a=1;bigMsg('PATRON ÖFKELENDİ','#ff5040');e.spd=(e.spd||1)*1.2;ringNear25(e.x,e.z,LOW?2:3,2,4);ringFx(e.x,e.z,0xff3020,.5,5,.6);shake(.4);}
 if(h0>.22&&h1<=.22&&!e.ph25b){e.ph25b=1;bigMsg('SON NEFES','#ffd060');e.dmgM25=1.25;e.spd=(e.spd||1)*1.1;flashFx(e.x,1.5,e.z,0xffd060,4,.4);}}catch(x){}return r;};}
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){if(src&&src.dmgM25)dmg*=src.dmgM25;return _eh.call(this,src,dmg,el,kind);};}
/* ---------- #78 dinamik müzik ---------- */
const MU25={on:false,q:0,base:null};
function musTick25(){if(!inDungeon()||(Z.boss&&Z.bossOn)||SET.dm25===false){if(MU25.on){MU25.on=false;}return;}let n=0;for(const e of Z.enemies){if(e.dead||!e.ag&&!e.aggro)continue;if(Math.abs(e.x-P.x)<12&&Math.abs(e.z-P.z)<12)n++;}
 if(!MU25.on&&n>=8){MU25.q+=.25;if(MU25.q>=1){MU25.on=true;MU25.q=0;try{setAmbience('boss');}catch(e){}}}else if(MU25.on&&n<3){MU25.q+=.25;if(MU25.q>=6){MU25.on=false;MU25.q=0;try{setAmbience(ACTS[Z.act].amb);}catch(e){}}}else MU25.q=0;}
/* ---------- tek zamanlayıcı ---------- */
XTICK.push(dt=>{N25.t-=dt;if(N25.t>0)return;N25.t=.25;try{tutTick25();}catch(e){}try{ssInit25();ssTick25();}catch(e){}try{evTick25();}catch(e){}try{musTick25();}catch(e){}try{pitTick25();}catch(e){}try{waveTick25();}catch(e){}try{hudTick25();}catch(e){}});
/* ---------- Çukur (G8) ---------- */
function pitStart25(){const p=ch25();if(RUN25.pit)return;const tier=p.pit;modalClose&&modalClose();closePanel();enterFloor(Math.min(MAXFLOOR,2+tier));after(.6,()=>{RUN25.pit={z:Z,t:240,k:0,need:60+tier*12,tier};Z.nm25=tier>=5?1:Z.nm25;banner('Çukur · Kademe '+tier,'4 dk içinde '+RUN25.pit.need+' öldürme');});}
function pitTick25(){const R0=RUN25.pit;if(!R0)return;if(Z!==R0.z){RUN25.pit=null;return;}R0.t-=.25;if(R0.k>=R0.need){const p=ch25();p.pit=Math.max(p.pit,R0.tier+1);const d=2+Math.floor(R0.tier/2);P.mats.demir=(P.mats.demir||0)+d;reward25(P.x,P.z,2,2);banner('Çukur geçildi','Kademe '+p.pit+' açıldı · +'+d+' demir');RUN25.pit=null;save();}else if(R0.t<=0){banner('Çukur: süre doldu',R0.k+'/'+R0.need);RUN25.pit=null;}}
/* ---------- Dalga modu (G9) ---------- */
function waveStart25(){if(RUN25.wave||!inDungeon()){msg('Dalga modu zindanda başlar');return;}closePanel();RUN25.wave={w:0,live:[],t:1.5,mul:1,rw:1};banner('Cehennem Sürüleri','5 dalga · aralarda anlaşma');}
function waveTick25(){const W=RUN25.wave;if(!W||W.pause)return;if(!inDungeon()){RUN25.wave=null;return;}W.live=W.live.filter(e=>!e.dead);if(W.live.length)return;W.t-=.25;if(W.t>0)return;
 if(W.w>=5){reward25(P.x,P.z,Math.round(3*W.rw),2);P.gold+=Math.round((500+P.lvl*80)*W.rw);banner('Sürüler püskürtüldü','Ödül ×'+W.rw.toFixed(1));RUN25.wave=null;return;}
 if(W.w>0&&W.w<5&&!W.asked){W.asked=1;W.pause=1;modal(`<div class="rcw"><small>DALGA ${W.w}/5 BİTTİ</small><h3>Anlaşma</h3><div class="xpc"><button class="btn" data-wv25="0"><b>Olduğu gibi</b><small>değişiklik yok</small></button><button class="btn" data-wv25="1"><b>Kalabalık</b><small>+%50 düşman · ödül +0,5</small></button><button class="btn" data-wv25="2"><b>Seçkinler</b><small>elitler gelir · ödül +0,8</small></button></div></div>`,M=>M.querySelectorAll('[data-wv25]').forEach(b=>b.onclick=()=>{const k=+b.dataset.wv25;if(k===1){W.mul*=1.5;W.rw+=.5;}if(k===2){W.el=1;W.rw+=.8;}W.pause=0;modalClose();}));return;}
 W.asked=0;W.w++;W.t=1.5;W.live=ringNear25(P.x,P.z,Math.round((5+W.w*2)*W.mul*(LOW?.7:1)),5,9,null,W.el?1:null);banner('Dalga '+W.w+'/5','');}
/* ---------- İn patronu (G10) ---------- */
function lair25(){if(!inDungeon()){msg('İn patronu zindanda çağrılır');return;}if((P.mats.kor||0)<3){msg('3 kor gerekli');return;}P.mats.kor-=3;closePanel();const ks=Object.keys(BOSS||{});if(!ks.length)return;const k=ks[(ch25().lair++)%ks.length];
 let e=null;try{e=spawnEnemy(Z,k,P.x+3,P.z+3,2,{boss:1});}catch(x){}if(e){e.lair25=1;banner('İn patronu çağrıldı',(BOSS[k]&&BOSS[k].n)||'');}save();}
/* ---------- HUD şeridi (xhud içinde, yalnız değişince) ---------- */
function hudTick25(){const el=document.getElementById('xhud');let t='';if(RUN25.pit)t=`⛏ Çukur ${RUN25.pit.k}/${RUN25.pit.need} · ${Math.ceil(RUN25.pit.t)} sn`;else if(RUN25.wave)t=`🜄 Dalga ${RUN25.wave.w}/5`;else if(RUN25.trial)t=`⚖ Sınav ${Math.min(3,RUN25.trial.f)}/3`;else if(EV25.rit)t=`☩ Ritüel ${EV25.rit.w}/3`;else if(Z&&Z.nm25&&inDungeon())t='☠ Kâbus';else if(seli25()&&inDungeon())t='♨ Kül Seli';
 if(!el)return;let c=document.getElementById('c25');if(!t){if(c)c.remove();return;}if(!c){c=document.createElement('span');c.id='c25';c.className='xc';el.appendChild(c);}if(c.textContent!==t)c.textContent=t;}
/* ---------- panel ---------- */
const ATL25=[['qty','+%8 eşya miktarı'],['rare','+%5 nadir bulma'],['xp','+%5 deneyim'],['gold','+%10 altın'],['boss','patronlar +1 eşya'],['pack','+1 elit grup']];
XP.ch25={t:'Meydan Okumalar',tabs:[['ses','Oturum'],['nm','Kâbus'],['pit','Çukur'],['wv','Dalgalar'],['tr','Sınav'],['lair','İn · Yarık'],['ren','Şöhret'],['trib','Haraç · Kül Seli'],['atl','Atlas']],
 html(){const p=ch25(),t=PTAB||'ses';
  if(t==='ses')return ssHTML25();
  if(t==='nm')return `<p class="xnote">Kâbus mührü açıkken girdiğin her kat kâbusa döner: düşmanlar +%60 can, +%40 hasar; öldürme başına ek altın ve %4 ek ganimet.</p><button class="btn ${p.nm?'pri':''}" data-nm25="1">${p.nm?'Mühür açık · kapat':'Mührü aç'}</button>`;
  if(t==='pit')return `<p class="xnote">Süreli tırmanış: 4 dakikada hedef öldürmeye ulaş, bir sonraki kademe açılır. Ödül: demir (Ustalık malzemesi). Kademe 5+ kâbus kuralıyla.</p><p>Açık kademe: <b>${p.pit}</b> · hedef ${60+p.pit*12} öldürme</p><button class="btn pri" data-pit25="1">Kademe ${p.pit} başlat</button>`;
  if(t==='wv')return `<p class="xnote">Bulunduğun katta 5 dalga. Aralarda anlaşma: daha zor ↔ daha çok ödül.</p><button class="btn pri" data-wv25s="1">Dalgaları başlat</button>`;
  if(t==='tr')return `<p class="xnote">3 kat üst üste; her kat başında nimet/lanet seç. Can yerine onur: ölürsen sınav biter. Kaos Sınavı: seçim yok, rastgele kural.</p><div class="row"><button class="btn pri" data-tr25="0">Sekhema Sınavı</button><button class="btn" data-tr25="1">Kaos Sınavı</button></div>${RUN25.trial?'<p>Sınav sürüyor: kat '+RUN25.trial.f+'/3</p>':''}`;
  if(t==='lair')return `<p class="xnote">İn patronu: 3 kor ile bulunduğun kata çağır; hedefli ganimet (4 sandık). Yarık eli: yarık düşmanları sayılır, 100'de yarık lordu.</p><p>Kor: <b>${P.mats.kor||0}</b> · Yarık eli: <b>${p.bh}</b>/100</p><div class="row"><button class="btn pri" data-lair25="1" ${(P.mats.kor||0)>=3?'':'disabled'}>İn patronunu çağır</button><button class="btn" data-bh25="1" ${p.bh>=100?'':'disabled'}>Yarık lordunu çağır</button></div>`;
  if(t==='ren')return `<p class="xnote">Diyar başına şöhret: 10 öldürme = 1, kat inişi = 5, heykel = 3. Eşiklerde kalıcı ödül.</p>${ACTS.map((A,i)=>{const v=p.ren[i]||0;return `<div class="gl25${v>=600?' on':''}"><span><b>${esc(A.n)}</b></span><small>${v} · ${REN25.map(([n,d])=>(v>=n?'✔ ':'○ ')+d).join(' · ')}</small></div>`;}).join('')}<p>Heykeller (hesap): ${+localStorage.getItem('km_statn25')||0}</p>`;
  if(t==='trib')return `<p class="xnote">Ritüel sunaklarından haraç, Kül Seli'nde (her yarım saatin ilk 10 dk'sı) Kül Kırığı toplanır.</p><p>Haraç: <b>${p.trib}</b> · Kül Kırığı: <b>${p.ks}</b> · Kül Seli ${seli25()?'<b style="color:#ff9a50">şu an aktif</b>':'kapalı'}</p><div class="row"><button class="btn" data-tb25s="a" ${p.trib>=40?'':'disabled'}>Nadir sandık (40 haraç)</button><button class="btn" data-tb25s="b" ${p.trib>=60?'':'disabled'}>4 demir (60 haraç)</button><button class="btn" data-tb25s="c" ${p.trib>=60?'':'disabled'}>3 kor (60 haraç)</button><button class="btn pri" data-ks25="1" ${p.ks>=60?'':'disabled'}>Kül sandığı (60 kırık)</button></div>`;
  const pts=Math.floor((P.mapsDone||0)/2),A=p.atl||(p.atl={}),u=Object.keys(A).length;
  return `<p class="xnote">Atlas pasifi: her 2 tamamlanan harita 1 puan. ${P.atlas?'':'(Atlas tüm bölgeler bitince açılır.)'}</p><p>Puan: <b>${pts-u}</b>/${pts}</p>${ATL25.map(([k,d])=>`<button class="btn sm${A[k]?' pri':''}" data-at25="${k}" ${A[k]||pts-u<=0?'disabled':''}>${d}</button>`).join(' ')}`;},
 bind(B){const p=ch25(),on=(s,f)=>B.querySelectorAll(s).forEach(b=>b.onclick=()=>{f(b);if(PANEL)renderPanel();});
  on('[data-nm25]',()=>{p.nm=!p.nm;save();});on('[data-pit25]',()=>pitStart25());on('[data-wv25s]',()=>waveStart25());
  on('[data-tr25]',b=>{if(RUN25.trial)return;closePanel();RUN25.trial={f:0,chaos:b.dataset.tr25==='1'};enterFloor(Math.max(1,(Z&&Z.floor)||1));});
  on('[data-lair25]',()=>lair25());on('[data-bh25]',()=>{if(p.bh<100||!inDungeon()){msg('Zindanda çağrılır');return;}p.bh-=100;closePanel();const e=ringNear25(P.x,P.z,1,3,4,null,2)[0];if(e){e.max*=6;e.hp=e.max;e.lair25=1;e.breach=1;banner('Yarık Lordu','');}});
  on('[data-tb25s]',b=>{const k=b.dataset.tb25s;if(k==='a'&&p.trib>=40){p.trib-=40;reward25(P.x,P.z,1,3);}else if(k==='b'&&p.trib>=60){p.trib-=60;P.mats.demir=(P.mats.demir||0)+4;}else if(k==='c'&&p.trib>=60){p.trib-=60;P.mats.kor=(P.mats.kor||0)+3;}save();});
  on('[data-ks25]',()=>{if(p.ks<60)return;p.ks-=60;reward25(P.x,P.z,2,3);save();});
  on('[data-at25]',b=>{const A=p.atl||(p.atl={});A[b.dataset.at25]=1;save();});}};
{const _dl=dropLoot;dropLoot=function(x,z,rar,boss){const r=_dl.apply(this,arguments);try{const A=P&&P.ch25&&P.ch25.atl;if(A&&Z&&Z.kind==='map'){if(A.qty&&Math.random()<.08)_dl.call(this,x,z,rar,false);if(boss&&A.boss)_dl.call(this,x,z,2,false);}if(T25b())_dl.call(this,x,z,rar,false);}catch(e){}return r;};}
function T25b(){return !!(RUN25.trial&&RUN25.trial.box&&Math.random()<.05);}
(function(){try{const b=document.createElement('button');b.id='bCh25';b.className='xdia';b.textContent='🜄';b.title='Meydan Okumalar: Oturum, Kâbus, Çukur, Dalgalar, Sınav';b.onclick=()=>openX('ch25','ses');const h=$('#hud');if(h)h.appendChild(b);}catch(e){}})();
{const st=document.createElement('style');st.textContent=`#tut25{position:fixed;left:50%;top:64px;transform:translateX(-50%);z-index:30;background:#120c08e6;border:1px solid #c8b09066;border-radius:10px;padding:6px 12px 7px;display:grid;grid-template-columns:1fr auto;gap:0 12px;align-items:center;max-width:min(92vw,380px);pointer-events:auto}
#tut25 small{grid-column:1/-1;font-size:10px;letter-spacing:.12em;color:#c8b090}#tut25 b{font:900 15px Cinzel,serif;color:#ffe0a8}#tut25 span{grid-column:1;font-size:12px;opacity:.85}#tut25 button{grid-row:2/4;grid-column:2;background:none;border:1px solid #c8b09055;color:#c8b090;border-radius:6px;padding:4px 10px;min-height:32px}
.ss25{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0}.ss25>div{background:#0005;border-radius:8px;padding:6px;text-align:center}.ss25 b{display:block;font:900 18px Cinzel,serif;color:#ffe0a8}.ss25 small{opacity:.7}
.gl25{display:flex;gap:8px;align-items:center;padding:5px 0;border-bottom:1px solid #c8b09022}.gl25 span{flex:1}.gl25 small{opacity:.7}.gl25.on i,.gl25.on b{color:#9fe07a}#bCh25{font-size:18px}`;document.head.appendChild(st);}
