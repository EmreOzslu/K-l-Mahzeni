/* 1093 · İlk yarım saat: "Önündeki" (sunum evresi). Ana hikâye 12. katta açılır (722); bu ip 1–5. katları ve ilk kale dönüşünü tek çizgide taşır.
   Dün inen dönmedi: halatçı Solveig. Yolu kırmızı düğümlerle işaretli. Düğümlerin anlamı yalnız 1. kattaki cetveli okuyana söylenir.
     1  tek düğüm, cetvel   2  iki düğüm, kesik ip → Njal seni yukarı çeker   kale  Aldrek'in kancası → kuyu   3  ateşi ılık kamp, "Fazla"   4  yarım düğüm
     5  Solveig ve karar: ipi kes (o döner; Fazlalar aşağıda kalır ve bazen peşine düşer) ya da bırak (o kalır; her katta bir düğümün altına erzak koyar)
   Kasaba dedikodusundaki "fazla çıkanlar" (74_rv_c) aynı iptir. Yalnız yeni karakter, tek kişi. Seslendirme yok. Kayıt: P.ip1093. Kapatma: ?c1093ip=0 */
/* ilk gece kapanana kadar yan sistemler (hedef kartı, kasa, ödüllü av, sunak) bekler */
function ilkGece1093(){try{return IPL1093.AK&&!!P&&!!P.ip1093&&!P.ip1093.son&&(P.maxFloor||1)<=5&&!NET.on;}catch(e){return false;}}
const IPL1093=(()=>{
 const T=(a,b)=>T16(a,b),AK=!/[?&]c1093ip=0(?:&|$)/.test(location.search);PERSIST.push('ip1093');
 const N={i:T('Kırmızı ip','Red rope'),s:T('Halatçı Solveig','Solveig the Roper'),j:T('Kafesçi Njal','Njal the Cage-man'),a:T('Demirci Aldrek','Aldrek the Smith'),f:T('Fazla','One Too Many')},
  RK={i:'#d9806a',s:'#e8b8a0',j:'#c9b48a',a:'#ffb060',f:'#a9b6ae'};
 const R0=()=>P&&P.ip1093,tek=()=>!NET.on&&!guestNet();
 const uygun=z=>AK&&P&&z&&tek()&&(z.act||0)===0&&!z.boss&&!z.prolog10&&realFloor(z);
 /* ---------- altyazı: okunur boy, sırayla; F ya da dokunuş geçer. Zindandaki ince konuşma şeridi 13 px ve rehberin altında kalıyordu ---------- */
 const SZ={q:[],t:0,el:null};
 const de=(k,...L)=>{for(const l of L)SZ.q.push([k,l]);if(!(SZ.t>0))gec();};
 const konusuyor=()=>SZ.t>0||SZ.q.length>0;
 const dlgAcik=()=>DLG.on&&!(typeof dlgPassive146==='function'&&dlgPassive146());/* zindandaki ince şerit oyunu durdurmaz, beklenmez */
 const pencere=()=>{const o=document.getElementById('rcO');return BOON_OPEN||!!o&&!o.classList.contains('hide')||!!document.querySelector('.modal');};/* modal() ortak #rcO yuvasını kullanır: açıkken üstüne yazma */
 function gec(){const h=SZ.q.shift();if(!h){SZ.t=0;if(SZ.el)SZ.el.classList.remove('on');return;}
  if(!SZ.el){SZ.el=document.createElement('div');SZ.el.id='ip93c';SZ.el.setAttribute('role','status');SZ.el.innerHTML='<b></b><p></p>';SZ.el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();gec();});document.body.appendChild(SZ.el);}
  SZ.el.firstChild.textContent=N[h[0]];SZ.el.firstChild.style.color=RK[h[0]];SZ.el.lastChild.textContent=h[1];SZ.el.classList.add('on');SZ.t=1.9+h[1].length*.052;}
 addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat&&SZ.t>0&&MODE==='play'&&!PANEL&&!nearestInter()){gec();}});
 /* ---------- nesneler: tek birleşik ağ, ışık yok ---------- */
 const KIZIL=0xb8341e,SOL={m:'cultist',col:0x8a7458,sc:.97},FAZ={m:'necro',col:0x59615b,sc:1};
 let ipM=null;const ip=()=>ipM||(ipM=new THREE.MeshBasicMaterial({vertexColors:true}));/* ip karanlıkta da kırmızı okunur: ışık istemeyen ayrı ağ */
 const koy=(z,x,y,L,ry=0,I=null)=>{const g=new THREE.Group();g.position.set(x,0,y);g.rotation.y=ry;const cz=L=>{const c=new THREE.Color();return L.map(p=>[...p.slice(0,7),c.setHex(p[7]).convertSRGBToLinear().getHex()]);};const m=new THREE.Mesh(KIR718.paint(cz(L)),KIR718.mt());m.castShadow=!LOW;g.add(m);if(I)g.add(new THREE.Mesh(KIR718.paint(cz(I)),ip()));z.group.add(g);return g;};
 const dugumL=()=>{const b=RG.box;return[[b,0,.95,0,.13,1.9,.13,0x4a443d],[b,0,.07,0,.5,.14,.5,0x57514a],[b,.2,1.8,0,.5,.08,.08,0x6a635a]];};
 const dugumI=(n,yarim)=>{const b=RG.box,o=RG.oct,A=0xb8341e,K=0x7c2012,L=[];for(let i=0;i<4;i++)L.push([b,0,1.5+i*.075,0,.2,.05,.2,i%2?A:K]);/* direğe dolanmış kol */
  L.push([b,.38,1.24,.02,.075,1.08,.075,A]);for(let i=0;i<n;i++){const y=1.5-i*.36;L.push([o,.38,y,.02,.19,yarim?.1:.17,.19,0xd2452a],[b,.38,y-.01,.02,.3,.06,.09,K]);}L.push([b,.33,.62,.03,.06,.26,.06,K],[b,.44,.58,.03,.06,.32,.06,A]);return L;};
 const cetvelL=()=>{const b=RG.box,L=[[b,0,.6,0,1.1,.08,.7,0x4a3826],[b,-.45,.3,0,.08,.6,.6,0x3a2a1c],[b,.45,.3,0,.08,.6,.6,0x3a2a1c],[b,.02,.66,0,.7,.02,.46,0xcfc2a2]];
  return L;},
  cetvelI=()=>{const b=RG.box,o=RG.oct,L=[];for(let r=0;r<3;r++){L.push([b,-.02,.7,-.15+r*.15,.6,.03,.04,0xb8341e]);for(let i=0;i<=r;i++)L.push([o,-.2+i*.17,.72,-.15+r*.15,.06,.055,.06,0xd2452a]);}return L;};
 const kesikL=()=>{const b=RG.box,L=[[b,-.9,1.3,0,.16,2.6,.16,0x3e3a35],[b,.9,1.3,0,.16,2.6,.16,0x3e3a35],[b,0,2.55,0,2.1,.18,.22,0x4a453f]];
  for(let i=0;i<4;i++){const x=-.36+i*.24,s=i===3?1:.36+i*.09;L.push([b,x,2.45-s*1.15,0,.09,s*2.3,.09,i===3?0xa08458:0x8a7048]);if(i<3)L.push([b,x+.03,.12+i*.03,.18+i*.1,.34,.08,.08,0x8a7048],[b,x,2.4-s*2.3,0,.13,.05,.13,0xd8c090]);}return L;};
 const kampL=()=>{const b=RG.box,L=[];for(let i=0;i<7;i++){const a=i*.9;L.push([b,Math.sin(a)*.5,.1,Math.cos(a)*.5,.26,.2,.2,0x4c4843]);}L.push([b,0,.08,0,.5,.12,.14,0x1b1614],[b,.05,.12,.05,.14,.1,.46,0x231a16],[b,0,.13,0,.2,.05,.2,0x9a3a18]);
  for(let i=0;i<5;i++)L.push([b,1.35,.07+i*.1,.2,.62-i*.05,.09,.62-i*.05,i%2?0x8a7048:0x7c6440]);L.push([b,-1.3,.12,.1,1.5,.16,.62,0x4a4238],[b,-1.86,.22,.1,.34,.16,.5,0x7a2c1c]);
  L.push([b,.2,.02,1.25,.56,.02,.4,0xcfc2a2]);return L;};
 /* beden bestiyarın kendi modeli: kasabalı kutu gövdesi yakından oyuncak duruyor. Düşman listesine girmez, yalnız görünüş */
 const kisi=(z,x,y,o,yon)=>{let r=null;try{r=buildRig({rig:'robe',skin:0xb98f72,eye:0x1c1c1c,col:o.col});BESTIARY635.apply({t:o.m,rig:r,d:ENEMY[o.m]},o.m);if(o.ton)r.root.traverse(m=>{if(!m.isMesh||!m.visible||!m.material||Array.isArray(m.material)||!m.material.color)return;const c=m.material=m.material.clone(),h=c.color.getHSL({h:0,s:0,l:0});if(h.l<.5||h.s>.3)c.color.lerp(new THREE.Color(o.ton),.8);});
  r.root.scale.setScalar(o.sc||1);r.root.position.set(x,0,y);r.yaw.rotation.y=yon||0;z.group.add(r.root);z.anim.push({t:'npc',r,ip93:1});}catch(e){console.warn('1093',e);}return r;};
 const sil=(z,r,sessiz)=>{if(r&&r.root.parent){z.anim=z.anim.filter(a=>a.r!==r);sessiz||smoke(r.root.position.x,.7,r.root.position.z,7,[.34,.33,.31]);r.root.parent.remove(r.root);}};
 /* ---------- durak: yaklaşınca bir kez çalışır ---------- */
 let D=[],dz=null;
 const durak=(z,x,y,r,f)=>{if(dz!==z){D=[];dz=z;}const d={x,z:y,r,f};D.push(d);return d;};
 const okuma=(z,x,y,label,f)=>z.inter.push({kind:'ip1093',x,z:y,r:1.9,label,act(){if(this.used)return;this.used=true;sfx('ui_tab');f();}});
 const DUG=()=>R0().o?[0,T('Bir düğüm: buradan geçti.','One knot: she passed here.'),T('İki düğüm: dur, bak, öyle geç.','Two knots: stop, look, then go.'),T('Üç düğüm: burada.','Three knots: she is here.')]
  :[0,T('Bir çiviye kırmızı ip bağlanmış. Tek düğüm. Üstünde kül yok; dün bağlanmış.','A red rope tied to a spike. One knot. No ash on it; tied yesterday.'),T('Yine o ip. Bu kez iki düğüm.','That rope again. Two knots this time.'),T('Aynı ip. Üç düğüm.','The same rope. Three knots.')];
 const dugum=(z,x,y,n,ek,yarim)=>{const p=freeSpot(z,x,y);koy(z,p.x,p.z,dugumL(),R(-.3,.3),dugumI(n,yarim));durak(z,p.x,p.z,3.4,()=>de('i',ek||DUG()[n]));return p;};
 /* ---------- katlar ---------- */
 /* yolun ortasına yakın, başka sahne ve sandıktan en az 6 m uzak yer */
 const bosYer=z=>{const a=z.start,e=z.exitIt||z.exitRoom||a,mx=(a.x+e.x)/2,my=(a.z+e.z)/2,I=(z.inter||[]).filter(i=>Number.isFinite(i.x));let b=null,bd=1e9;
  for(const r of z.rooms||[]){if(r===z.exitRoom||Math.hypot(r.cx-a.x,r.cy-a.z)<12)continue;for(let i=0;i<14;i++){const p=randIn(z,r,1.6);if(!p)break;let d=Math.hypot(p.x-mx,p.z-my);for(const o of I){const q=Math.hypot(o.x-p.x,o.z-p.z);if(q<6)d+=(6-q)*30;}if(d<bd){bd=d;b=p;}}}return b;};
 const KAT={
  1(z){dugum(z,z.start.x+2.6,z.start.z-3.4,1);const p=freeSpot(z,13.5,62.5);koy(z,p.x,p.z,cetvelL(),.5,cetvelI());
   okuma(z,p.x,p.z,T('Halatçının düğüm cetveli','The roper’s knot chart'),()=>{R0().o=1;de('i',T('“Bir düğüm: geçtim. İki: dur. Üç: buradayım. Sırayı bozan ipten düşer.” Altında bir ad: Solveig.','“One knot: I passed. Two: stop. Three: I am here. Break the order and you fall.” A name below: Solveig.'));save();});},
  2(z){dugum(z,42.6,60.8,2);const p=freeSpot(z,22.8,6.2);koy(z,p.x,p.z,kesikL(),.35);
   durak(z,p.x,p.z,4.6,()=>{const s=R0();if(s.a>=2)return;s.a=2;sfx('ui_err');de('i',T('Kafes ipi dört koldan örülmüş. Üçü kesik. Dördüncü seni taşımış.','The cage rope is braided from four strands. Three are cut. The fourth carried you.'),T('Kesik düzgün. Acele etmemiş, ipi tanıyan biri.','A clean cut. No hurry; someone who knows rope.'));if(z.exitIt)z.exitIt.label=T('Zili çal · yukarı çeksinler','Ring the bell · be hauled up');save();});},
  3(z){const p=bosYer(z);if(!p)return;z.kamp1093=p;koy(z,p.x,p.z,kampL());const q=freeSpot(z,p.x-1.9,p.z-1.7);koy(z,q.x,q.z,dugumL(),.2,dugumI(3));
   const w=freeSpot(z,p.x+2.6,p.z-2.6),F=kisi(z,w.x,w.z,FAZ,Math.PI);
   durak(z,p.x,p.z,4.4,()=>{const s=R0();if(s.a<5)s.a=5;de('i',DUG()[3],T('Ateş ılık, yatak boş. Kâğıtta iki sütun var: inen, çıkan. Çıkan sütunu daha uzun.','The fire is warm, the bed empty. Two columns on the paper: down, up. The second is longer.'));save();
    if(F)after(2.2,()=>{if(Z!==z)return;F.yaw.rotation.y=Math.atan2(P.x-w.x,P.z-w.z);sfx('evade');de('f',T('Beni yazmana gerek yok.','You need not write me down.'));after(2.6,()=>{if(Z===z)sil(z,F);});});});},
  4(z){dugum(z,z.start.x-2.4,z.start.z-3.6,1,T('Yarım bağlanmış. Bu kez acelesi varmış.','Half tied. She was in a hurry this time.'),1);},
  5(z){const rm=z.exitRoom||z.rooms[z.rooms.length-1],e=z.exitIt||{x:rm.cx,z:rm.cy},p=freeSpot(z,e.x+2.6,e.z+1.4),F=kisi(z,p.x,p.z,SOL,.4);z.sol1093={x:p.x,z:p.z,F};
   const q=freeSpot(z,p.x+1.5,p.z-.4);koy(z,q.x,q.z,dugumL(),-.2,dugumI(3));
   z.inter.push({kind:'ip1093',x:p.x,z:p.z,r:2.3,label:N.s,act(){if(this.used)return;if(z.enemies.some(o=>!o.dead&&o.aggro&&dist(o.x,o.z,p.x,p.z)<9)){msg(T('Önce etrafını temizle.','Clear the area first.'));sfx('ui_err');return;}this.used=true;bulus(z,F);}});}
 };
 function bulus(z,F){const s=R0();s.a=6;P.ifr=Math.max(P.ifr||0,1);if(F)F.yaw.rotation.y=Math.atan2(P.x-F.root.position.x,P.z-F.root.position.z);sfx('bell');
  de('s',s.o?T('Üç düğümü okuyup gelmişsin. Njal okuyamazdı, o yalnız çeker.','You read three knots and came. Njal could not; he only hauls.'):T('Düğümleri okumadan buraya kadar… Şanslıymışsın.','All this way without reading the knots… You were lucky.'),
   T('İpi ben kestim. Üç kolunu. Kalan kol bir kişiyi taşır, bir kalabalığı taşımaz.','I cut the rope. Three strands. The last one bears a person; it will not bear a crowd.'),
   T('Gece makara kendi dönüyor. Aşağıdan biniyorlar. Dün gece dokuzdular ve hepsi bana teşekkür etti.','At night the winch turns by itself. They board from below. Nine last night, and every one of them thanked me.'),
   T('Njal onu onarmıştır. Şimdi yanımdaki sensin: kesersem seninle çıkarım, kalırlar. Kesmezsem ben burada kalıp sayarım.','Njal will have mended it. You are the one beside me now: if I cut it, I go up with you and they stay. If not, I stay here and count.'));save();
  let t=0;const w=()=>{if(Z!==z||P.dead)return;t+=.4;if((konusuyor()||dlgAcik()||pencere())&&t<240){after(.4,w);return;}sor(z);};after(.8,w);}
 const E={
  kes:{n:T('İpi kes','Cut the rope'),d:T('Solveig seninle kaleye döner. Aşağıdakiler aşağıda kalır.','Solveig returns to the keep with you. Those below stay below.'),e:T('Bazı katlarda bir Fazla peşine düşer. Kesesi doludur.','On some floors One Too Many hunts you. Its purse is full.')},
  birak:{n:T('İpi bırak','Leave the rope'),d:T('Solveig burada kalır ve sayar. Gece çıkmaya devam ederler.','Solveig stays and counts. They keep going up at night.'),e:T('Her yeni katta bir düğümün altına sana erzak bırakır.','On every floor she leaves supplies for you under a knot.')}};
 function sor(z){const s=R0();if(!s||s.k)return;BOON_OPEN=true;
  modal(`<div class="rcw iki719 ip1093" data-dur><small>${T('Önündeki · 5. kat','The one before you · floor 5')}</small><h3>${T('Tek kol kaldı. Bıçak sende.','One strand left. You hold the knife.')}</h3><div class="iki719s">${Object.keys(E).map(k=>`<button class="iki719o" data-ip93="${k}"><b>${E[k].n}</b><small>${E[k].d}</small><small style="color:#d9b9a0">${E[k].e}</small></button>`).join('')}</div></div>`,
   o=>o.querySelectorAll('[data-ip93]').forEach(b=>b.onclick=()=>{BOON_OPEN=false;modalClose();karar(z,b.dataset.ip93);}));}
 function karar(z,k){const s=R0();if(s.k)return;s.k=k;s.gun=P.kills||0;const F=z.sol1093&&z.sol1093.F;
  if(k==='kes'){sfx('unlock');shake(.35);de('s',T('Duyuyor musun? İlk kez dönmüyor.','Do you hear it? For once it isn’t turning.'));after(3,()=>{if(F)sil(z,F);});}
  else{sfx('ui_tab');de('s',T('Düğümlere bak. Üç düğüm görürsen aşağı gelme, yukarı koş.','Mind the knots. If you see three, don’t come down. Run up.'));}
  save();let t=0;const w=()=>{t+=.5;if(!P||P.dead)return;if((konusuyor()||dlgAcik()||pencere())&&t<600){after(.5,w);return;}kapanis();};after(3.6,w);}
 /* ilk gecenin kapanışı: tek sayfalık defter kaydı ve sıradaki durak */
 function kapanis(){const s=R0();if(!s||s.son)return;s.son=1;save();const sa=(a,b)=>`<li><span>${a}</span><b>${b}</b></li>`;
  modal(`<div class="rcw ip1093 gece93"><small>${T('Kafesçi Loncası · iniş kaydı','Cage-men’s Guild · descent record')}</small><h3>${T('Birinci gece kapandı','The first night is closed')}</h3><ul>${sa(T('İnen','Descended'),esc(P.name||''))}${sa(T('En derin','Deepest'),T(P.maxFloor+'. kat','Floor '+P.maxFloor))}${sa(T('Seviye','Level'),P.lvl)}${sa(T('Devrilen','Slain'),P.kills||0)}${sa(T('Önündeki','The one before you'),s.k==='kes'?T('Solveig · döndü','Solveig · returned'):T('Solveig · aşağıda','Solveig · below'))}</ul><p>${T('Kâtip çıkan sütununu bu kez kapatmadı. Masası 12. katta.','The scribe left the second column open this time. His desk is on floor 12.')}</p><button class="btn pri" data-kap93>${T('Devam','Continue')}</button></div>`,
   o=>{const b=o.querySelector('[data-kap93]');b.onclick=()=>modalClose();b.focus&&b.focus();});}
 /* ---------- karardan sonra ---------- */
 function sonra(z){const s=R0();if(z.floor<=5)return;
  if(s.k==='kes'){if(!chance(.16))return;after(18,()=>{if(Z!==z||P.dead||MODE!=='play')return;const p=freeSpot(z,P.x+Math.sin(P.face+2.6)*9,P.z+Math.cos(P.face+2.6)*9);smoke(p.x,.5,p.z,8,[.34,.33,.31]);
    const e=spawnEnemy(z,pick(ACTS[z.act].mobs),p.x,p.z,2,{aggro:1});if(!e)return;e.name=N.f;e.fazla93=1;sfx('evade');de('f',T('İp nerede?','Where is the rope?'));});return;}
  if(s.k==='birak'){const L=(z.rooms||[]).filter(r=>r!==z.exitRoom&&Math.hypot(r.cx-z.start.x,r.cy-z.start.z)>10),r=L.length&&pick(L),p=r&&randIn(z,r);if(!p)return;const g=koy(z,p.x,p.z,dugumL().concat([[RG.box,.05,.17,.6,.6,.34,.42,0x7a6040]]),0,dugumI(1).concat([[RG.box,.05,.355,.6,.64,.04,.09,0xb8341e],[RG.box,.05,.355,.6,.09,.045,.46,0xb8341e]]));
   okuma(z,p.x,p.z,T('Solveig’in erzağı','Solveig’s supplies'),()=>{P.fl[0]=Math.min((ST.flMax&&ST.flMax[0])||Math.max(3,P.fl[0]),P.fl[0]+1);P.hot=Math.max(P.hot||0,3);P.hotA=ST.maxHp*.35/3;dropGold(Math.round(25*(1+P.lvl*.3)),p.x+1,p.z);g.children[0].scale.setScalar(.96);msg(`<b style="color:${RK.s}">${N.s}</b> · ${T('can ve bir yudum iksir','health and a sip of potion')}`);});}}
 /* denge (oto.py): 3–6. katlarda şövalye kat başına 1,9 can havuzu, cadı 0,5 hasar yiyordu; çoğu dibine girene kadar aldığı ok ve alan hasarı.
    1. bölgede şövalye bütün düşman hasarını %18 az alır, 10–15. katlar arasında sıfıra iner. Kapatma: ?c1093ip=0 */
 ON.add('hurt',(d,src)=>AK&&P&&P.cls==='sovalye'&&Z&&Z.kind==='dungeon'&&(Z.act||0)===0&&Z.floor<15&&src?d*(1-.18*Math.min(1,(15-Z.floor)/5)):undefined,40,'denge1093');
 ON.add('kill',e=>{if(e&&e.fazla93)dropGold(Math.round(90*(1+P.lvl*.35)),e.x,e.z);},0,'ip1093');
 ON.add('floor',()=>{const z=Z;try{
  if(!uygun(z))return;if(!P.ip1093&&z.floor===1&&(P.maxFloor||1)<=1)P.ip1093={a:1};const s=R0();if(!s)return;
  if(z.floor===3&&s.a<4)s.a=4;gor=0;
  if(s.k)return sonra(z);if(KAT[z.floor]&&!z.ip1093){z.ip1093=1;KAT[z.floor](z);}
 }catch(e){console.warn('1093',e);}},-95,'ip1093');
 /* ---------- kesik ip: 2. kattan aşağı değil yukarı ---------- */
 let yuk=0;
 {const _d=descend;descend=function(){const s=R0();if(AK&&s&&s.a===2&&Z&&Z.floor===2&&uygun(Z)&&!(Z.mid&&!Z.mid.dead)){s.a=3;P.maxFloor=Math.max(P.maxFloor||1,3);yuk=1;sfx('bell');goTown();return;}return _d.apply(this,arguments);};}
 function kasaba(){const s=R0(),z=TOWN;
  if(yuk){yuk=0;P.ret=null;save();after(1.4,()=>{if(Z===TOWN)de('j',T('Dördüncü kol seni zor çıkardı. Kaleden kimse o ipi kesmez.','The fourth strand barely held. No one from the keep would cut that rope.'),T('Onu ören aşağıda. Solveig. Dün indi, zili hiç çalmadı.','The one who braided it is down there. Solveig. Went down yesterday, never rang.'),T('Ben ipi yenilerken Aldrek’e uğra, sana bir kanca versin.','See Aldrek for a hook while I mend the rope.'));});}
  const w=z.wellEntry21;if(w&&!w.ip93){const a=w.act;w.ip93=1;w.act=function(){const s=R0();if(AK&&s&&(s.a===3||s.a===4)&&!s.k&&tek()&&(P.maxFloor||1)<=3){s.a=4;enterFloor(3);return;}return a.apply(this,arguments);};}
  if(z.sol93){const q=z.sol93;z.anim=z.anim.filter(a=>a.r!==q);z.group.remove(q.root);z.inter=z.inter.filter(i=>i.kind!=='sol93');z.labels=z.labels.filter(l=>!l.sol93);z.sol93=null;}
  if(!s||!s.k)return;
  if(s.k==='kes'){const p=freeSpot(z,23.4,28.6);z.sol93=kisi(z,p.x,p.z,SOL,Math.atan2(30-p.x,26-p.z));if(z.sol93)z.inter.push({kind:'sol93',x:p.x,z:p.z,r:2,label:N.s,act(){const L=[T('Yeni ipi beş koldan ördüm. Beşincisini kimseye söylemedim.','I braided the new rope from five strands. I told no one about the fifth.'),T('Gece makarayı dinliyorum. Dönmüyor. Uyuyamıyorum.','I listen for the winch at night. It doesn’t turn. I can’t sleep.'),T('Aşağıda ipi soran olursa yanlış kuyuyu göster.','If anyone below asks for the rope, point them to the wrong well.')];s.sz=((s.sz||0)+1)%3;de('s',L[s.sz]);}});}
  else if(chance(.4)){const p=freeSpot(z,34.6,31.4);const F=kisi(z,p.x,p.z,FAZ,Math.PI);if(F){z.sol93=F;durak(z,p.x,p.z,4.2,()=>{de('f',T('Yukarısı daha soğukmuş.','It is colder up here.'));after(1.8,()=>sil(z,F));});}}}
 /* ---------- tek hedef satırı: 96'nın kutusu ve oku ---------- */
 let gor=0,gk='';
 function hedef(){const s=R0();if(!AK||!s||s.k||!tek()||SET.tut25===false||MODE!=='play'||P.dead||!Z)return null;
  if(Z===TOWN){const w=Z.wellEntry21;if(s.a===3){const o=Z.inter.find(i=>i.npc==='smith');return o?['demir',o,T('Aldrek’e uğra','See Aldrek'),T('Yeni ip için bir kanca verecek.','He has a hook for the new rope.'),T('Atla','Skip'),()=>{s.a=4;REH96.next=0;}]:null;}
   return s.a===4&&w&&(P.maxFloor||1)<=3?['kuyu',w,T('3. kata in','Descend to floor 3'),T('Njal ipi yeniledi.','Njal has mended the rope.')]:null;}
  if(!uygun(Z))return null;const f=Z.floor,e=Z.exitIt;
  if(f===2&&s.a===2&&e&&!e.hidden)return['zil',e,T('Zili çal','Ring the bell'),T('Bu iple aşağı inilmez. Yukarı çeksinler.','You can’t go down on this rope. Have them haul you up.')];
  if(f===3&&s.a===4&&Z.kamp1093)return['kamp',Z.kamp1093,T('Kırmızı ipi izle','Follow the red rope'),T('Solveig bu kattan geçmiş.','Solveig came through this floor.'),null,null,14];
  if(f===5&&s.a<6&&Z.sol1093&&e&&!e.hidden&&!lordStopsDescent46(Z))return['sol',Z.sol1093,T('Çıkışta biri var','Someone at the exit'),T('Kırmızı pelerinli.','In a red cloak.')];
  return null;}
 {const _t=rehTick96;rehTick96=function(){const h=hedef();if(!h){if(gk){gk='';rehGoal96(null);rehShow96(false);}return _t.apply(this,arguments);}
  if(REH96.owner!==P){rehClear96();REH96.owner=P;REH96.voiced.clear();REH96.tour=-1;}
  if(PANEL||pencere()||document.hidden||konusuyor()||dlgAcik()||IN27.on||HAZIR297.is()||document.querySelector('#w4intro.on')){rehShow96(false);return;}
  const n=performance.now();if(gk!==h[0]){gk=h[0];gor=n;}REH96.on=true;rehGoal96(h[1],h[2],1.6);if(h[6]&&n-gor>h[6]*1000){rehShow96(false);return;}
  rehBox96('ip1093:'+h[0],h[2]+'.',h[3],null,h[4]||'',h[5]||null);};}
 /* Aldrek: panel açıkken XTICK durur, o yüzden kanca openNpc'nin kendisinde verilir (soğuk işlev) */
 {const _o=openNpc;openNpc=function(k){const out=_o.apply(this,arguments);const s=R0();if(AK&&k==='smith'&&s&&s.a===3&&Z===TOWN&&PANEL==='npc'){s.a=4;try{const it=makeGear(Math.max(2,P.lvl+1),2,'belt');it.unid=false;it.name=T('Kafesçi kancası','Cage-man’s hook');dropItem(it,P.x+.8,P.z+.4);}catch(e){}msg(`<b style="color:${RK.a}">${N.a}</b> · ${T('“Bu kanca ipten kalın. Birini kesseler ötekine tutunursun.”','“This hook is thicker than the rope. If they cut one, you hang on the other.”')}`);save();}return out;};}
 let tt=0,lz=null,sorT=0;
 XTICK.push(dt=>{if(!AK)return;if(SZ.t>0){const kap=!!PANEL||BOON_OPEN||MODE!=='play'||!!P&&P.dead;if(P&&P.dead){SZ.q.length=0;SZ.t=0;SZ.el.classList.remove('on');}else{if(SZ.kap!==kap){SZ.kap=kap;SZ.el.classList.toggle('kap',kap);}if(!kap&&(SZ.t-=dt)<=0)gec();}}
  if((tt-=dt)>0)return;tt=.2;if(MODE!=='play'||!P||!Z||P.dead)return;
  if(Z!==lz){lz=Z;SZ.q.length=0;if(SZ.t>0)gec();if(dz!==Z)D=[];if(Z===TOWN)try{kasaba();}catch(e){console.warn('1093',e);}}
  const s=R0();if(!s)return;
  if(s.a===3&&Z===TOWN&&P.ret)P.ret=null;/* ip kesik: 2. kata dönüş yok */
  /* Android geri tuşu pencereyi seçim yapılmadan kapatabilir: karar yeniden sorulur */
  if(s.a===6&&!s.k&&Z.sol1093&&!konusuyor()&&!dlgAcik()&&!pencere()){if((sorT+=.2)>1.6){sorT=0;sor(Z);}}else sorT=0;
  if(dz===Z&&!konusuyor()&&!dlgAcik()&&!HAZIR297.is())for(let i=0;i<D.length;i++){const d=D[i];if(Math.hypot(P.x-d.x,P.z-d.z)<d.r){D.splice(i,1);d.f();break;}}});
 return{AK,kisi,sil,R0,KAT,E,SZ,gec,hedef,karar,kapanis,sor,D:()=>D};
})();
