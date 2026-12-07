/* ===== INIS63 · Kapalı Beta 1 · İniş sözleşmesi + Sigvald'ın izi =====
   A) İniş sözleşmesi: kalede (Sv 8+ ya da 5. kat) "Sözleşme" düğmesiyle seçilir, kaleden zindana her inişte geçerli olur.
      Mevcut "Derinleş ya da çık" kesesinin (78_r3 DV8) üstüne kurulu; keseyi ve riski büyütür:
        Serbest iniş   · bugünkü kurallar
        Konsey senedi  · kese ×1,5 · ganimet +%25 · düşman canı +%25
        Kapakçı mührü  · kese ×2,2 · ganimet +%60 · düşman canı +%40, hasarı +%30 · ölürsen bu inişte bulduğun
                         eşyaların yarısı küle döner (kuşandığın eşya güvende)
      Sözleşme, inişten sonra kaleye ilk dönüşte (kafes, portal, ölüm) kapanır. Partide yalnız oda sahibi düşmanı güçlendirir.
   B) Sigvald'ın izi: 5…35. katlarda (5'in katları) duvara kazınmış işaretler; yaklaşınca okunur (günlük satırı + küçük ödül).
      37. katta son kampı (dört satır + efsanevi eşya). İlk kez 38. kata inince kale bunu konuşur (halk replikleri).
      İşaret: tek taş levha + paylaşılan 3 kanvas doku (ok/çarpı/daire), bölgeyle birlikte silinir; ışık yok.
   Kare başına iş yok: yakınlık ve sözleşme durumu 4 Hz. Kayıt: P.ct63 (seçim), P.ctr63 (etkin iniş), P.sig63 (iz). */
PERSIST.push('ct63','ctr63','sig63');
const CT63={
 yok:{n:'Serbest iniş',ic:'⛓',d:'Bugünkü kurallar. Kese her zamanki gibi: ölürsen yanar.',kese:1,wq:0,hp:1,dmg:1},
 konsey:{n:'Konsey senedi',ic:'⚖',d:'Konsey payını yarıya indirir, karşılığında aşağıdakileri kızdırır.',kese:1.5,wq:25,hp:1.25,dmg:1},
 kapak:{n:'Kapakçı mührü',ic:'⛨',d:'Kapakçılar inişi lanetler: aşağısı sertleşir, ödülü büyür. Ölürsen bu inişte bulduğun eşyaların yarısı küle döner.',kese:2.2,wq:60,hp:1.4,dmg:1.3}};
const IN63={t:0,tw:0,z:null,zt:0,btn:null,sh:null,tx:{}};
function ct63(){if(!P.ct63||!CT63[P.ct63.k])P.ct63={k:'yok'};return P.ct63;}
function ctOn63(){return P&&P.ctr63&&CT63[P.ctr63.k]&&P.ctr63.k!=='yok'?CT63[P.ctr63.k]:null;}
function ctOpen63(){return P&&(P.lvl>=8||(P.maxFloor||0)>=5);}
function ctModal63(){const cur=ct63().k;
 modal(`<div class="ct63"><h3>İniş sözleşmesi</h3><p class="ctl63">Kafes kalkmadan imzalanır; kaleye dönünce kapanır. Kese kasabaya dönünce ödenir.</p><div class="ctg63">${Object.entries(CT63).map(([k,c])=>`<button type="button" class="ctc63${k===cur?' on':''}" data-ct63="${k}"><i>${c.ic}</i><b>${c.n}</b><small>${c.d}</small><em>${k==='yok'?'Değiştirici yok':`Kese ×${c.kese} · ganimet +%${c.wq} · düşman canı +%${Math.round((c.hp-1)*100)}${c.dmg>1?` · hasarı +%${Math.round((c.dmg-1)*100)}`:''}`}</em></button>`).join('')}</div></div>`);
 setTimeout(()=>{document.querySelectorAll('[data-ct63]').forEach(b=>b.onclick=()=>{ct63().k=b.dataset.ct63;try{save();}catch(e){}modalClose();ctBtn63(true);
  const c=CT63[P.ct63.k];msg(`<b style="color:#ffd890">${c.ic} ${c.n}</b>${P.ct63.k==='yok'?' · sözleşme yok':' imzalandı · bir sonraki inişte geçerli'}`);sfx('ui_tab');});},0);}
function ctBtn63(force){const show=MODE==='play'&&Z===TOWN&&ctOpen63()&&!(typeof IN27!=='undefined'&&IN27.on);let b=IN63.btn;
 if(!show){if(b&&b.style.display!=='none')b.style.display='none';return;}
 if(!b){b=document.createElement('button');b.id='ct63';b.type='button';b.onclick=e=>{e.stopPropagation();ctModal63();};document.body.appendChild(b);IN63.btn=b;force=1;}
 if(b.style.display==='none'){b.style.display='';force=1;}
 if(force){const c=CT63[ct63().k];b.innerHTML=`<i>${c.ic}</i><span>${c.n}</span>`;b.classList.toggle('arm',ct63().k!=='yok');
  let m=document.getElementById('bMenu26');if(!m||!m.offsetWidth)m=document.getElementById('drwb10');if(m){const r=m.getBoundingClientRect();if(r.width>0){b.style.left=Math.round(r.right+8)+'px';b.style.top=Math.round(r.top+(r.height-(b.offsetHeight||30))/2)+'px';}}}}
/* sözleşme kaleden inişte başlar (popülasyon üretiminden önce: düşman çarpanları ilk dalgaya da işler) */
{const _ef=enterFloor;enterFloor=function(f){try{if(Z===TOWN&&P&&!P.ctr63&&ct63().k!=='yok')P.ctr63={k:ct63().k,t0:Date.now(),inD:0};}catch(e){}return _ef.apply(this,arguments);};}
/* kat geçişi kafes animasyonuyla gecikebilir: zamanlayıcı değil bölge değişimi */
function ctZone63(){const c=ctOn63();if(!c||!realFloor(Z)||Z.ct63z)return;Z.ct63z=1;const first=!P.ctr63.inD;P.ctr63.inD=1;Z.wq=(Z.wq||0)+c.wq;
 if(first)banner(c.ic+' '+c.n,P.ctr63.k==='kapak'?'Mühür kırıldı · aşağısı seni tanıyor':'Senet imzalandı · Konsey seni izliyor');}
/* derinleşme kesesi büyürken sözleşme çarpanı eklenir */
if(typeof dvCard8==='function'){const _dc=dvCard8;dvCard8=function(add){try{const c=ctOn63();if(c&&c.kese>1&&add>0){const x=Math.round(add*(c.kese-1));DV8().kese+=x;add+=x;}}catch(e){}return _dc.call(this,add);};}
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{const c=e&&ctOn63();
 if(c&&(c.hp>1||c.dmg>1)&&realFloor(z)&&!(o&&(o.ally||o.summon))&&!e.ally&&!e.summon&&e.pvp==null&&!(typeof guestNet==='function'&&guestNet())){e.max*=c.hp;e.hp=e.max;e.dmg*=c.dmg;e.ct63=1;}}catch(x){}return e;};}
/* Kapakçı mührü: bu inişte alınan eşya etiketlenir */
{const _pu=pickup;pickup=function(o,m){const n=P&&P.inv?P.inv.length:0;const r=_pu.apply(this,arguments);try{if(P.ctr63&&P.ctr63.k==='kapak'&&P.inv.length>n)for(let i=n;i<P.inv.length;i++)if(P.inv[i])P.inv[i].ct63=1;}catch(e){}return r;};}
function ctBurn63(){const L=P.inv.filter(it=>it&&it.ct63);if(!L.length)return 0;let k=Math.floor(L.length/2);if(L.length%2&&Math.random()<.5)k++;
 for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]];}const burn=new Set(L.slice(0,k));
 P.inv=P.inv.filter(it=>!burn.has(it));return k;}
function ctEnd63(why){const c=ctOn63();for(const it of P.inv||[])if(it&&it.ct63)delete it.ct63;P.ctr63=null;
 if(c&&why==='safe')msg(`<b style="color:#ffd890">${c.ic} ${c.n}</b> kapandı · kaleye sağ döndün`);}
{const _pd=playerDie;playerDie=function(){const was=P&&P.dead;const r=_pd.apply(this,arguments);try{if(!was&&P.dead&&P.ctr63&&P.ctr63.inD){
  const k=P.ctr63.k==='kapak'?ctBurn63():0;const c=ctOn63();ctEnd63('dead');if(k>0)setTimeout(()=>{try{llPush(`♨ Kapakçı mührü · ${k} eşya küle döndü`);}catch(e){msg(`♨ ${k} eşya küle döndü`);}},1600);
  else if(c)setTimeout(()=>msg(`${c.ic} ${c.n} bozuldu`),1600);}}catch(e){}return r;};}

/* ---------- B) Sigvald'ın izi ---------- */
const SIG63={
 5:['ok',"Beşinci mahzen. Duvarlar hâlâ sondajcıların matkap izini taşıyor. Ok bıraktım: aşağı. Dönerken bulayım diye. — S."],
 10:['ok',"Onuncu. Kül burada yağmıyor, yükseliyor. Kafesin ipini düşündüm; yukarıdan bakınca ne kadar ince görünür. Ok: aşağı."],
 15:['ok',"On beş. Kaç gün oldu bilmiyorum. Cebimdeki eser saat kendi kendine kuruluyor, ileri değil geri. Ok: aşağı."],
 20:['ok',"Yirmi. Benden önce biri buraya işaret bırakmış. Benim okum, benim elim. Ben bırakmadım."],
 25:['ok',"Yirmi beş. Okun ucunu silip yeniden kazıdım. Aşağı mı yukarı mı, artık emin değilim. Yanına çentik attım: dönüş yolu sağda."],
 30:['carpi',"Otuz. Çarpı. Buradan sonrası için 'gelme' diyorum. Kendime değilse bile arkamdan gelene."],
 35:['carpi',"Otuz beş. Yine çarpı. Saçlarım ağarmış, suyun yüzünde gördüm. Hâlâ inmek istiyorum. İsteyen ben miyim, bilmiyorum."]};
const SIG63_KAMP=["Otuz yedi. Buraya daire çizdim: kuyunun ağzı. Aşağıdaki her şey ona dönüyor.",
 "Kırk gündür bir ses adımı söylüyor. Benim sesim. Aşağıdan.",
 "Kimse bana dur demedi. Ben durdum. Bir adım daha atarsam yukarı çıkan ben olmayacağım.",
 "Kılıcımı yanıma alıyorum ama bir daha çekmeyeceğim. Bunu okuyan: ya dön, ya benden iyi ol. — Sigvald"];
function sig63(){if(!P.sig63||typeof P.sig63!=='object')P.sig63={m:{},kamp:0,gec:0};if(!P.sig63.m)P.sig63.m={};return P.sig63;}
function sigTex63(k){if(IN63.tx[k])return IN63.tx[k];const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');
 g.fillStyle='#2a2622';g.fillRect(0,0,128,128);g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;for(let i=0;i<9;i++){g.beginPath();g.moveTo(Math.random()*128,Math.random()*128);g.lineTo(Math.random()*128,Math.random()*128);g.stroke();}
 g.strokeStyle='#7fe0ff';g.shadowColor='#7fe0ff';g.shadowBlur=10;g.lineWidth=9;g.lineCap='round';g.beginPath();
 if(k==='ok'){g.moveTo(64,22);g.lineTo(64,100);g.moveTo(38,74);g.lineTo(64,102);g.lineTo(90,74);}
 else if(k==='carpi'){g.moveTo(32,32);g.lineTo(96,96);g.moveTo(96,32);g.lineTo(32,96);}
 else{g.arc(64,64,36,0,Math.PI*2);}
 g.stroke();const t=new THREE.CanvasTexture(c);IN63.tx[k]=t;return t;}
function sigPlace63(z,f,kind){try{const rooms=z.rooms||[];const rm=rooms.length>2?rooms[Math.floor(rooms.length/2)]:rooms[rooms.length-1];
 const bx=rm?rm.cx+.5:z.start.x+3,bz=rm?rm.cy+.5:z.start.z+3;const s=freeSpot(z,bx,bz);if(!s)return;
 const g=new THREE.Group();const stone=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.6,.22),new THREE.MeshLambertMaterial({color:0x3a342c}));stone.position.y=.8;g.add(stone);
 const face=new THREE.Mesh(new THREE.PlaneGeometry(.9,.9),new THREE.MeshBasicMaterial({map:sigTex63(kind),transparent:false}));face.position.set(0,.95,.115);g.add(face);
 const back=face.clone();back.rotation.y=Math.PI;back.position.z=-.115;g.add(back);
 if(kind==='daire'){const bed=new THREE.Mesh(new THREE.BoxGeometry(1.6,.12,.7),new THREE.MeshLambertMaterial({color:0x4a3a2a}));bed.position.set(1.3,.06,.6);g.add(bed);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.45,.08,5,10),new THREE.MeshLambertMaterial({color:0x222018}));ring.rotation.x=-Math.PI/2;ring.position.set(-1.2,.06,.8);g.add(ring);}
 g.position.set(s.x,0,s.z);g.rotation.y=Math.random()*6.28;z.group.add(g);z.sig63={x:s.x,z:s.z,f,kind,g};}catch(e){console.warn('sig63',e);}}
function sigRead63(){const z=Z,S=z&&z.sig63;if(!S||S.read)return;S.read=1;const st=sig63();
 if(S.kind==='daire'){if(st.kamp)return;st.kamp=1;say("Sigvald'ın son kampı",SIG63_KAMP,'#7fe0ff');
  try{const it=makeGear(Math.max(2,z.alvl||P.lvl),3);it.sig63=1;P.inv.push(it);P.gold+=1500+P.lvl*40;setTimeout(()=>msg('<b style="color:#7fe0ff">Sigvald\'ın kampı</b> · efsanevi eşya ve altın çantanda'),800);}catch(e){}}
 else{if(st.m[S.f])return;st.m[S.f]=1;say("Sigvald'ın işareti",[SIG63[S.f][1]],'#7fe0ff');try{const g=Math.round(60*S.f*(1+P.lvl*.05));P.gold+=g;}catch(e){}
  const n=Object.keys(st.m).length;setTimeout(()=>msg(`<b style="color:#7fe0ff">Sigvald'ın izi</b> · ${n}/7 işaret`),900);}
 try{sfx('bell');ringFx(S.x,S.z,0x7fe0ff,.4,2.2,.5);save();}catch(e){}}
function sigPass63(){const st=sig63();if(st.gec)return;st.gec=1;banner('OTUZ SEKİZ',"Sigvald'ın durduğu yerin ötesindesin");
 try{sfx('lvl');shake(.4);}catch(e){}sigHalk63();try{save();}catch(e){}}
function sigHalk63(){try{if(!sig63().gec||IN63.halk||typeof TOP29==='undefined'||!TOP29.efs)return;IN63.halk=1;
 TOP29.efs.L.push(['*',"Otuz Yedi'yi geçen biri çıkmış diyorlar. Adını henüz duvara yazmadılar; dönenin adı yazılmaz."],
  ['kork',"Otuz sekize inen dönmüş. Gözlerine bakın; saçları hâlâ siyah mı?"],
  ['kazanc',"Sigvald'ı geçenin rehberliği altın eder. Fiyatı ben koyarım, sen in yeter."]);}catch(e){}}
function sigZone63(){if(!realFloor(Z)||!Z.floor||Z.sig63!==undefined)return;const fl=Z.floor,st=sig63();Z.sig63=null;
 if(fl>=38)sigPass63();
 if(fl===37&&!st.kamp)sigPlace63(Z,fl,'daire');else if(SIG63[fl]&&!st.m[fl])sigPlace63(Z,fl,SIG63[fl][0]);}
XTICK.push(dt=>{IN63.t-=dt;if(IN63.t>0)return;IN63.t=.25;if(!P||MODE!=='play')return;
 if(Z!==IN63.z){IN63.z=Z;IN63.zt=1;}if(IN63.zt>0&&Z){IN63.zt-=.25;if(IN63.zt<=0){try{ctZone63();}catch(e){}try{sigZone63();}catch(e){console.warn('sig63',e);}}}
 /* sözleşme yaşam döngüsü: inişten sonra kaleye ilk dönüş kapatır; hiç inilmediyse 12 sn sonra sessizce düşer */
 if(P.ctr63&&Z===TOWN){if(P.ctr63.inD)ctEnd63('safe');else{IN63.tw+=.25;if(IN63.tw>12){P.ctr63=null;IN63.tw=0;}}}else IN63.tw=0;
 ctBtn63(false);if(IN63.halk!==1&&P.sig63&&P.sig63.gec)sigHalk63();
 const S=Z&&Z.sig63;if(S&&!S.read&&!P.dead){const dx=P.x-S.x,dz=P.z-S.z;if(dx*dx+dz*dz<5.3)sigRead63();}});
addEventListener('resize',()=>{try{ctBtn63(true);}catch(e){}},{passive:true});
/* Menü (Macera) → Sigvald'ın izi: bulunan işaretler ve kamp */
XP.sig63={t:"Sigvald'ın izi",html(){const st=sig63();const fl=Object.keys(SIG63).map(Number);
 return `<div class="sigp63"><p>Otuz Yedi Sigvald on dördüncü yıl indi, kırk gün sonra döndü. İnerken duvarlara işaret bıraktı.</p>${fl.map(f=>st.m[f]?`<div class="sgi63"><b>${f}. kat · ${SIG63[f][0]==='ok'?'↓ ok':'✕ çarpı'}</b><span>${esc(SIG63[f][1])}</span></div>`:`<div class="sgi63 no"><b>${f}. kat</b><span>Henüz bulunmadı.</span></div>`).join('')}
 ${st.kamp?`<div class="sgi63"><b>37. kat · ◯ kamp</b>${SIG63_KAMP.map(l=>`<span>${esc(l)}</span>`).join('')}</div>`:`<div class="sgi63 no"><b>37. kat</b><span>Kimse bulamadı.</span></div>`}
 ${st.gec?'<div class="sgi63 gec"><b>38 · Sigvald\'ı geçtin</b></div>':''}</div>`;}};
try{for(const c of HUB26)if(c[0]==='mac'){if(!c[2].some(it=>it[0]==='x:sig63'))c[2].push(['x:sig63','◯',"Sigvald'ın izi",'Duvarlardaki işaretler ve son kamp']);}}catch(e){}
