/* ================= Alfa 1.2 · ÜS (Ocak) · 1. aşama — yalnız açık dünyada, zindanda yok
   Arsa + Ocak · 4 kademeli sur (kapı boşluklu halka, çarpışmalı) · düzenli üs deposu (sıralama, değer analizi, öneri, set vitrini)
   Hizmetkâr: çanta dolunca en değersiz eşyaları eve taşır · Muhafız: üsse yaklaşanı keser, eksikleri raporlar · İşçi: gerçek zamanlı (çevrimdışı dahil) odun/taş üretir
   Toplanabilir kaynak (ağaç, kaya) · hafif hayatta kalma: gece ocak başında ısınma/yenilenme
   Görünürlük: üs ağları yalnız sahibinin istemcisinde kurulur ve hiçbir ağ paketine yazılmaz → başkaları görmez.
   Sur dayanımı "Sv30 oyuncunun kırma süresi" ile tanımlı; baskın (çok oyunculu) 2. aşamada sunucu ile gelir. ================= */
PERSIST.push('base11');
MATS.odun={n:'Kül Odunu',c:'#b08850'};MATS.tas={n:'Yontma Taş',c:'#b8b0a4'};
/* sur kademeleri: s = Sv30 referans oyuncunun kırma süresi (sn). T3 = 400 saat; mitik setli Sv100 = 24000× güç → T3'ü 60 sn'de kırar */
const BT11=[
 {n:'Kazık Çit',c:0x6a4a2a,h:1.5,s:600,cost:null},
 {n:'Taş Sur',c:0x8a8276,h:2.1,s:5400,cost:{odun:60,tas:80,g:5000}},
 {n:'Demir Kaplı Sur',c:0x4e565e,h:2.5,s:1.44e6,cost:{tas:200,demir:60,odun:80,g:30000}},
 {n:'Kül Kalesi Suru',c:0x2e2238,h:2.9,s:1.44e7,cost:{tas:500,kor:30,ruh:60,demir:150,g:150000}}];
const DPS30_11=420;/* Sv30 referans oyuncunun sur hasarı/sn → sur canı = s × DPS30 */
function wallHp11(t){return Math.round(BT11[t].s*DPS30_11);}
/* güç katsayısı: f(Sv30, nadir ort. 2) = 1 · f(Sv100, mitik ort. 5) = (100/30)^3.36 × 7.5^3 ≈ 24000 */
function avgRar11(){let s=0;for(const k of DOLL){const it=P.eq[k];if(it)s+=Math.min(5,it.rar||0);}return s/DOLL.length;}
function pow11(lv,ar){return Math.pow(Math.max(1,lv)/30,3.36)*Math.pow(7.5,ar-2);}
function brk11(sec){if(!isFinite(sec))return'∞';if(sec<90)return Math.max(1,Math.round(sec))+' sn';if(sec<5400)return Math.round(sec/60)+' dk';if(sec<86400*3)return(Math.round(sec/360)/10)+' saat';return Math.round(sec/86400)+' gün';}
const B11={R:7,g:null,z:null,nodes:[],guards:[],workers:[],rep:0,inT:0,warm:0,t:0};
function bkey11(z){z=z||Z;return z&&z.world?(z.dir10||'bozkir'):null;}
function bget11(){return P&&P.base11&&P.base11.k===bkey11()?P.base11:null;}
function bcap11(b){return 120+40*(b.t||0);}
function hasM11(c){for(const k in c){if(k==='g'){if((P.gold||0)<c.g)return false;}else if((P.mats[k]||0)<c[k])return false;}return true;}
function payM11(c){for(const k in c){if(k==='g')P.gold-=c.g;else P.mats[k]-=c[k];}}
function costT11(c){return Object.keys(c).map(k=>k==='g'?`<b>${c.g}</b> altın`:`<b>${c[k]}</b> ${MATS[k].n}`).join(' · ');}
const HIRE11={srv:{n:'Hizmetkâr',max:3,g:n=>3000*(n+1),d:'Çanta dolunca en değersiz eşyaları üs deposuna taşır'},
 gd:{n:'Muhafız',max:6,g:n=>2000*(n+1),d:'Sur içine giren canavarı keser, eksikleri sana raporlar'},
 wk:{n:'İşçi',max:6,g:n=>1500*(n+1),d:'Saatte 8 odun + 6 taş üretir (çevrimdışı 24 saate kadar)'}};
/* ---------- işçi üretimi (gerçek zaman) ---------- */
function bWork11(b){const now=Date.now();if(!b.wt){b.wt=now;return;}const h=Math.min(24,(now-b.wt)/3.6e6);if(h<.01)return;b.wt=now;const w=b.wk||0;if(!w)return;
 const m=1+.15*(b.t||0);b.ms=b.ms||{};b.ms.odun=(b.ms.odun||0)+w*8*m*h;b.ms.tas=(b.ms.tas||0)+w*6*m*h;const cap=400+200*(b.t||0);b.ms.odun=Math.min(cap,b.ms.odun);b.ms.tas=Math.min(cap,b.ms.tas);}
function bCollect11(b,quiet){bWork11(b);const o=Math.floor(b.ms&&b.ms.odun||0),t=Math.floor(b.ms&&b.ms.tas||0);if(o+t<=0)return 0;P.mats.odun=(P.mats.odun||0)+o;P.mats.tas=(P.mats.tas||0)+t;b.ms.odun-=o;b.ms.tas-=t;
 if(!quiet)msg(`<span style="color:#d8b070">İşçiler ambara koydu: +${o} odun · +${t} taş</span>`);return o+t;}
/* ---------- depo: değer, düzen, öneri ---------- */
function iv11(it){return(itemValue(it)||0)*(it.ilahi?5:1);}
function junk11(it){return it&&!it.lock&&it.kind==='gear'&&(it.rar||0)<=1&&!it.set&&!(isUpgrade(it)>0);}
const SLN11={weapon:'Silah',helm:'Miğfer',armor:'Zırh',gloves:'Eldiven',boots:'Çizme',belt:'Kemer',amulet:'Kolye',ring:'Yüzük'};
function bSort11(b){b.st.sort((a,c)=>{const sa=GSLOTS.indexOf(a.slot),sc=GSLOTS.indexOf(c.slot);return(sa<0?99:sa)-(sc<0?99:sc)||(c.rar||0)-(a.rar||0)||iv11(c)-iv11(a);});}
function bAdvice11(b){const out=[];const st=b.st;const up=st.filter(it=>it.kind==='gear'&&isUpgrade(it)>0);if(up.length)out.push(`▲ <b>${up.length}</b> eşya kuşandığından iyi: ${up.slice(0,3).map(it=>esc(it.name||'')).join(', ')}`);
 const jk=st.filter(junk11);if(jk.length)out.push(`⚖ <b>${jk.length}</b> değersiz eşya yer kaplıyor (toplam <b>${jk.reduce((a,i)=>a+iv11(i),0)}</b> altın) → "Çöpü sat"`);
 const sets={};for(const it of st.concat(DOLL.map(k=>P.eq[k]).filter(Boolean)))if(it.set&&SETS[it.set]){(sets[it.set]=sets[it.set]||new Set()).add(it.slot);}
 for(const k in sets){const S=SETS[k],miss=S.sl.filter(s=>!sets[k].has(s));out.push(miss.length?`◆ ${S.n}: ${sets[k].size}/${S.sl.length} · eksik: ${miss.map(s=>SLN11[s]||s).join(', ')}`:`◆ ${S.n} tamam — vitrinde, tek dokunuşla kuşan`);}
 const top=st.slice().sort((a,c)=>iv11(c)-iv11(a))[0];if(top)out.push(`★ En değerli: <span class="${rarCls(top)}">${esc(top.name||'')}</span> (${iv11(top)} altın)`);
 if(st.length>=bcap11(b)*.85)out.push(`⚠ Depo %${Math.round(st.length/bcap11(b)*100)} dolu — suru yükseltmek kapasiteyi artırır`);return out;}
/* ---------- muhafız raporu ---------- */
function bReport11(b){const r=[];const nt=(b.t||0)+1;
 if(nt<BT11.length){const c=BT11[nt].cost;r.push(hasM11(c)?`Sur ${BT11[nt].n} kademesine yükseltilebilir — malzeme hazır.`:`${BT11[nt].n} için eksik: `+Object.keys(c).filter(k=>k==='g'?P.gold<c.g:(P.mats[k]||0)<c[k]).map(k=>k==='g'?`${c.g-P.gold} altın`:`${c[k]-(P.mats[k]||0)} ${MATS[k].n}`).join(', '));}
 if(!(b.srv>0))r.push('Hizmetkâr yok: çantan dolunca ganimet yerde kalıyor.');
 if((b.gd||0)<nt)r.push(`Nöbet zayıf: bu sur için en az ${nt} muhafız gerek (şu an ${b.gd||0}).`);
 if(!(b.wk>0))r.push('İşçi yok: odun ve taşı elle topluyorsun.');
 if(b.st.length>=bcap11(b)*.85)r.push('Depo dolmak üzere.');if(b.st.some(junk11))r.push('Depoda satılacak çöp var.');
 if(b.st.some(it=>it.kind==='gear'&&isUpgrade(it)>0))r.push('Depoda kuşandığından iyi eşya bekliyor.');
 bWork11(b);const cap=400+200*(b.t||0);if(b.ms&&(b.ms.odun>=cap*.95||b.ms.tas>=cap*.95))r.push('Ambar dolu, işçiler boş bekliyor.');
 return r.length?r:['Her şey yolunda, efendim. Surlar sağlam, nöbet tutuluyor.'];}
/* ---------- dünya: kaynaklar ---------- */
function nodesBuild11(z){const g=new THREE.Group();z.group.add(g);const M=propMats();const sd=(z.seed|0)+311;let n=0;
 const trunk=new THREE.MeshStandardMaterial({color:0x4a3220,roughness:.95}),leaf=new THREE.MeshStandardMaterial({color:0x3a3a26,roughness:1}),rock=new THREE.MeshStandardMaterial({color:0x8a8478,roughness:.9,flatShading:true});
 for(let i=0;i<600&&n<34;i++){const x=Math.floor(hash2(i,1,sd)*(z.W-8))+4,y=Math.floor(hash2(i,2,sd)*(z.H-8))+4;if(cellAt(z,x,y)!==0)continue;if(Math.hypot(x-z.start.x,y-z.start.z)<6)continue;
  const tree=hash2(i,3,sd)<.55,o=new THREE.Group();o.position.set(x+.5,0,y+.5);
  if(tree){mesh(RG.cyl||RG.box,trunk,o,0,.7,0,.22,1.4,.22);mesh(RG.cone||RG.box,leaf,o,0,1.8,0,1,1.4,1);}else{const m=new THREE.Mesh(new THREE.DodecahedronGeometry(.55,0),rock);m.position.y=.35;m.scale.set(1.2,.75,1);m.castShadow=true;o.add(m);}
  g.add(o);const nd={x:x+.5,z:y+.5,k:tree?'odun':'tas',o,cd:0};B11.nodes.push(nd);
  z.inter.push({kind:'npc3',x:nd.x,z:nd.z,r:1.6,label:tree?'Ağaç · odun kes':'Kaya · taş yont',g:o,act(){gather11(nd);}});n++;}}
function gather11(nd){if(nd.cd>0){msg('Henüz yeniden büyümedi');return;}const b=P.base11;const n=RI(3,6)+((b&&b.wk)||0);P.mats[nd.k]=(P.mats[nd.k]||0)+n;nd.cd=120;nd.o.scale.setScalar(.45);
 try{sfx(nd.k==='odun'?'hit':'break');sparks(nd.x,.8,nd.z,nd.k==='odun'?[[.7,.5,.3]]:[[.7,.7,.7]],8,2,.4,.06);}catch(e){}msg(`<span style="color:${MATS[nd.k].c}">+${n} ${MATS[nd.k].n}</span>`);}
/* ---------- üs ağları (yalnız sahibinde) ---------- */
function figure11(col,acc){const o=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:col,roughness:.8}),a=new THREE.MeshStandardMaterial({color:acc,roughness:.6,metalness:.3});
 mesh(RG.box,m,o,0,.75,0,.42,.8,.26);mesh(RG.sph||RG.box,new THREE.MeshStandardMaterial({color:0xc8a080,roughness:.9}),o,0,1.32,0,.24,.26,.24);mesh(RG.box,m,o,-.11,.2,0,.14,.4,.14);mesh(RG.box,m,o,.11,.2,0,.14,.4,.14);mesh(RG.box,a,o,0,1.5,0,.3,.12,.3);return o;}
function colAdd11(z,x,y,r){colZ10(z);const c={x,z:y,r,b11:1};z.col10.push(c);const x0=Math.floor(x-r),x1=Math.floor(x+r),y0=Math.floor(y-r),y1=Math.floor(y+r);
 for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){const k=gy*4096+gx;let L=z.colG10.get(k);if(!L)z.colG10.set(k,L=[]);L.push(c);}}
function baseClear11(z){if(B11.g&&B11.g.parent)B11.g.parent.remove(B11.g);B11.g=null;if(!z)return;const nb=o=>!(o&&o.b11);
 if(z.col10){z.col10=z.col10.filter(nb);if(z.colG10)for(const[k,L]of z.colG10)z.colG10.set(k,L.filter(nb));}z.lights=z.lights.filter(nb);for(const L of z.labels)if(L.b11&&L.el)L.el.remove();z.labels=z.labels.filter(nb);z.inter=z.inter.filter(nb);}
function baseBuild11(z,b){baseClear11(z);const g=new THREE.Group();g.position.set(b.x,0,b.z);z.group.add(g);B11.g=g;B11.z=z;B11.guards=[];B11.workers=[];
 const M=propMats(),T=BT11[b.t||0],R=B11.R,wm=new THREE.MeshStandardMaterial({color:T.c,roughness:.85,metalness:b.t>=2?.35:0});
 /* ocak */mesh(RG.cyl||RG.box,M.stoneD,g,0,.2,0,1.3,.4,1.3);const fire=new THREE.Mesh(new THREE.ConeGeometry(.35,.8,7),new THREE.MeshBasicMaterial({color:0xff8a30,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));fire.position.y=.75;g.add(fire);B11.fire=fire;
 z.lights.push({x:b.x,y:1.4,z:b.z,c:0xff9a40,i:2,r:9,fl:1,b11:1});z.labels.push({x:b.x,y:2.2,z:b.z,t:'Ocak',sub:T.n,b11:1});
 z.inter.push({kind:'npc3',x:b.x,z:b.z,r:2,label:'Ocak · üs',g,b11:1,act(){baseOpen11();}});
 /* depo sandığı + set vitrini (zırh askıları) */mesh(RG.box,M.woodD,g,2.2,.35,-1.6,1.2,.7,.7);mesh(RG.box,M.metal,g,2.2,.72,-1.6,1.24,.08,.74);
 const sets=new Set(b.st.filter(i=>i.set).map(i=>i.set));let si=0;for(const k of Object.keys(SETS)){if(si>=4)break;const st=new THREE.Group();st.position.set(-3+si*1.1,0,-2.6);mesh(RG.box,M.woodD,st,0,.7,0,.12,1.4,.12);mesh(RG.box,M.woodD,st,0,1.25,0,.7,.1,.1);if(sets.has(k))mesh(RG.box,new THREE.MeshStandardMaterial({color:0xb08a40,metalness:.6,roughness:.4}),st,0,1.0,0,.5,.6,.25);g.add(st);si++;}
 /* sur halkası: kapı boşluğu kasabaya / başlangıca bakar */const da=Math.atan2(z.start.x-b.x,z.start.z-b.z),N=26;
 for(let i=0;i<N;i++){const a=i/N*Math.PI*2;let d=Math.abs(((a-da+Math.PI*3)%(Math.PI*2))-Math.PI);if(d<.3)continue;const x=Math.sin(a)*R,y=Math.cos(a)*R;
  const s=mesh(RG.box,wm,g,x,T.h/2,y,2*Math.PI*R/N+.08,T.h,b.t>=2?.55:.35);s.rotation.y=a;if(b.t>=1&&i%2===0)mesh(RG.box,wm,g,x,T.h+.2,y,.5,.4,.5);
  if(b.t===0){mesh(RG.cone||RG.box,M.woodD,g,x,T.h+.15,y,.2,.35,.2);}
  try{colAdd11(z,b.x+x,b.z+y,.62);}catch(e){}}
 if(b.t>=1)for(const sgn of[-1,1]){const a=da+sgn*.34;const t=mesh(RG.box,wm,g,Math.sin(a)*R,T.h*.7,Math.cos(a)*R,.9,T.h*1.4,.9);z.lights.push({x:b.x+Math.sin(a)*R,y:T.h*1.4,z:b.z+Math.cos(a)*R,c:0xffb060,i:1,r:5,fl:1,b11:1});}
 /* halk */for(let i=0;i<(b.gd||0);i++){const f=figure11(0x5a4a3a,0x9aa0a8);const a=da+(i%2?1:-1)*(.5+Math.floor(i/2)*.9);f.position.set(Math.sin(a)*(R-1.3),0,Math.cos(a)*(R-1.3));f.rotation.y=a;mesh(RG.box,M.metal,f,.28,1.1,0,.05,1.9,.05);g.add(f);B11.guards.push({o:f,a,cd:0});}
 for(let i=0;i<(b.wk||0);i++){const f=figure11(0x6a5030,0x4a3a2a);g.add(f);B11.workers.push({o:f,p:i*1.7});}
 for(let i=0;i<(b.srv||0);i++){const f=figure11(0x3a3040,0x6a5a80);f.position.set(1.4+i*.6,0,-1.2);f.scale.setScalar(.9);g.add(f);}
}
/* ---------- tik: tasarruf, muhafız, işçi animasyonu, ısınma, rapor ---------- */
XTICK.push(dt=>{if(!P||MODE!=='play')return;const z=Z;
 if(z&&z.world&&!z.b11){z.b11=1;B11.nodes=[];try{nodesBuild11(z);}catch(e){console.warn('b11n',e);}const b=bget11();if(b){b.st=b.st||[];try{baseBuild11(z,b);}catch(e){console.warn('b11',e);}}}
 for(const nd of B11.nodes)if(nd.cd>0){nd.cd-=dt;if(nd.cd<=0)nd.o.scale.setScalar(1);}
 const b=bget11();if(!b||!B11.g||B11.z!==z)return;B11.t+=dt;const d=Math.hypot(P.x-b.x,P.z-b.z),inside=d<B11.R-.3;
 if(B11.fire){B11.fire.scale.set(1+Math.sin(B11.t*13)*.08,1+Math.sin(B11.t*9)*.15,1);}
 for(const w of B11.workers){const a=B11.t*.35+w.p,r=2.5+Math.sin(B11.t*.5+w.p)*2;w.o.position.set(Math.sin(a)*r,Math.abs(Math.sin(B11.t*6+w.p))*.05,Math.cos(a)*r);w.o.rotation.y=a+Math.PI/2;}
 /* muhafızlar sur içine/yakınına gelen düşmanı keser */
 for(const gd of B11.guards){gd.cd-=dt;if(gd.cd>0)continue;gd.cd=.9;let best=null,bd=B11.R+2.5;for(const e of z.enemies){if(e.dead)continue;const ed=Math.hypot(e.x-b.x,e.z-b.z);if(ed<bd){bd=ed;best=e;}}
  if(best){gd.o.rotation.y=Math.atan2(best.x-b.x-gd.o.position.x,best.z-b.z-gd.o.position.z);const dm=Math.max(30,(best.max||best.hp||100)*(.16+.04*(b.t||0)));best.hp-=dm;try{dmgNum(best.x,best.z,Math.round(dm),'phys',false,1);sparks(best.x,1,best.z,[[1,.8,.5]],5,2,.3,.05);}catch(e){}if(best.hp<=0&&!best.dead)try{killEnemy(best);}catch(e){}}}
 /* ısınma: ocak başında (özellikle gece) can yenilenir */
 if(inside&&!P.dead){const k=(typeof WT!=='undefined'&&WT.night?.035:.015)*(1+.25*(b.t||0));P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*k*dt);}
 /* girince: ambarı topla, baş muhafız eksikleri söyler (ziyaret başına bir kez) */
 if(inside&&!B11.inT){B11.inT=1;bCollect11(b);if(b.gd>0){const r=bReport11(b);try{say('Baş Muhafız',r.slice(0,3),'#c8b090');}catch(e){}}}else if(d>B11.R+3)B11.inT=0;});
/* hizmetkâr: çanta dolunca en değersiz eşyaları eve taşır (her yerde, arena hariç) */
setInterval(()=>{try{if(!P||MODE!=='play'||!P.base11||!(P.base11.srv>0)||(Z&&Z.pvp))return;const b=P.base11;b.st=b.st||[];if(invCnt()<INV_MAX-1)return;
 const room=bcap11(b)-b.st.length;if(room<=0){if(!B11.fw){B11.fw=1;msg('<span style="color:#ffb060">Hizmetkâr: üs deposu dolu!</span>');}return;}B11.fw=0;
 const cand=P.inv.filter(it=>it&&it.kind==='gear'&&!it.lock&&!(isUpgrade(it)>0)).sort((a,c)=>iv11(a)-iv11(c)).slice(0,Math.min(room,b.srv*4));if(!cand.length)return;
 for(const it of cand){P.inv.splice(P.inv.indexOf(it),1);b.st.push(it);}bSort11(b);msg(`<span style="color:#b8a0e0">⌂ Hizmetkâr ${cand.length} eşyayı üs deposuna taşıdı</span>`);try{sfx('pick');}catch(e){}}catch(e){}},2500);
/* ---------- arsa kurma + HUD düğmesi ---------- */
function claimOk11(z,x,y){if(Math.hypot(x-z.start.x,y-z.start.z)<12)return'Kale yoluna çok yakın (12 adım uzaklaş)';let fl=0,all=0;
 for(let j=-8;j<=8;j++)for(let i=-8;i<=8;i++){if(i*i+j*j>64)continue;all++;if(cellAt(z,Math.floor(x)+i,Math.floor(y)+j)===0)fl++;}return fl/all<.8?'Zemin uygun değil: açık, düz bir alan bul':null;}
function claim11(){const z=Z;if(!z||!z.world){msg('Üs yalnız açık dünyada kurulur');return;}if(typeof NET!=='undefined'&&NET.on&&!NET.host){msg('Partide üs kurulmaz');return;}
 const x=Math.floor(P.x)+.5,y=Math.floor(P.z)+.5,why=claimOk11(z,x,y);if(why){msg(why);return;}const old=P.base11;
 const nb={k:bkey11(z),x,z:y,t:0,st:old?old.st||[]:[],srv:old?old.srv:0,gd:old?old.gd:0,wk:old?old.wk:0,wt:Date.now(),ms:old?old.ms:{}};if(old){nb.t=Math.max(0,(old.t||0)-1);msg('Üs taşındı · sur bir kademe düştü');}
 P.base11=nb;baseBuild11(z,nb);modalClose();banner('OCAK YAKILDI','Bu topraklar artık senin · üs yalnız sana görünür');try{sfx('portal');ringFx(x,y,0xffa040,.5,7,1.4);}catch(e){}try{save();}catch(e){}}
let BTN11=null;setInterval(()=>{try{const show=MODE==='play'&&Z&&Z.world&&!PANEL;if(!BTN11){if(!show)return;const b=document.createElement('button');b.id='b11';b.className='btn sm';b.textContent='⌂ Üs';b.onclick=()=>baseOpen11();document.body.appendChild(b);BTN11=b;}BTN11.style.display=show?'':'none';}catch(e){}},700);
/* ---------- üs paneli ---------- */
let BTAB11='ocak';
let DPG11=0;
function baseOpen11(tab){if(tab)BTAB11=tab;const b=bget11();
 if(!b){const here=P.base11?`<p style="color:#ffb060">Üssün başka bir bölgede (${esc(P.base11.k)}). Buraya taşırsan depo ve halk gelir, sur bir kademe düşer.</p>`:'';
  modal(`<div class="rcw" style="max-width:520px;border-color:#ffa04088"><small>ÜS · OCAK</small><h3>Buraya ocak yak</h3><span>Açık, düz bir alanda ~14 adım çaplı bir üs kurarsın. Yalnız sen görürsün; muhafız, işçi ve hizmetkâr tutabilirsin.</span>${here}
   <div class="row" style="gap:8px;margin-top:12px"><button class="btn pri" data-b11c>Ocak yak (bedava)</button><button class="btn" data-b11x>Vazgeç</button></div></div>`,o=>{o.querySelector('[data-b11c]').onclick=claim11;o.querySelector('[data-b11x]').onclick=modalClose;});return;}
 b.st=b.st||[];bWork11(b);bSort11(b);const T=BT11[b.t||0],nt=(b.t||0)+1,lv=P.lvl,ar=avgRar11(),pw=pow11(lv,ar);
 const tabs=[['ocak','Ocak'],['depo',`Depo ${b.st.length}/${bcap11(b)}`],['halk','Halk'],['rapor','Rapor']].map(([k,n])=>`<button class="btn sm${BTAB11===k?' pri':''}" data-b11t="${k}">${n}</button>`).join('');
 let body='';
 if(BTAB11==='ocak'){body=`<div><b>${T.n}</b> · sur canı <b>${wallHp11(b.t||0).toLocaleString('tr')}</b></div>
  <table style="width:100%;margin:8px 0;font-size:12px;border-collapse:collapse"><tr style="opacity:.7"><td>Kademe</td><td>Sv30 oyuncu</td><td>Sen (Sv${lv})</td><td>Sv100 mitik</td></tr>
  ${BT11.map((x,i)=>`<tr style="${i===(b.t||0)?'color:#ffc070':''}"><td>${i+1}. ${x.n}</td><td>${brk11(x.s)}</td><td>${brk11(x.s/pw)}</td><td>${brk11(x.s/24000)}</td></tr>`).join('')}</table>
  <small style="opacity:.7">Kırma süreleri tek oyuncu, durmadan vurarak. Baskınlar çok oyunculu 2. aşamada açılır.</small>
  <div style="margin-top:10px">${nt<BT11.length?`Sonraki: <b>${BT11[nt].n}</b> · ${costT11(BT11[nt].cost)}<br><button class="btn pri" data-b11u ${hasM11(BT11[nt].cost)?'':'disabled'} style="margin-top:6px">Suru yükselt</button>`:'<b style="color:#c8a0ff">Sur en yüksek kademede.</b>'}</div>
  <div style="margin-top:10px">Ambar: ${Math.floor(b.ms&&b.ms.odun||0)} odun · ${Math.floor(b.ms&&b.ms.tas||0)} taş <button class="btn sm" data-b11col>Topla</button> · Sende: ${P.mats.odun||0} odun · ${P.mats.tas||0} taş</div>
  <div class="row" style="gap:8px;margin-top:10px"><button class="btn sm" data-b11tp>Ocağa ışınlan</button><button class="btn sm" data-b11mv>Üssü buraya taşı</button></div>`;}
 else if(BTAB11==='depo'){const adv=bAdvice11(b);const groups={};b.st.forEach((it,i)=>{const k=SLN11[it.slot]?it.slot:'diger';(groups[k]=groups[k]||[]).push(i);});
  const setIt=b.st.map((it,i)=>[it,i]).filter(([it])=>it.set&&SETS[it.set]);
  body=`<div style="font-size:12px;line-height:1.6;background:#0006;padding:6px 8px;border-radius:6px">${adv.map(a=>`<div>${a}</div>`).join('')||'<div>Depo boş. Çantadan eşya gönder.</div>'}</div>
  ${setIt.length?`<div class="sub" style="margin-top:8px">◆ Set vitrini</div><div class="grid">${setIt.map(([it,i])=>cellHTML(it,`data-b11s="${i}"`)).join('')}</div>`:''}
  ${(()=>{const PS=40,np=Math.max(1,Math.ceil(b.st.length/PS));DPG11=Math.min(DPG11,np-1);let c=0;const lo=DPG11*PS,hi=lo+PS;const out=Object.keys(groups).map(k=>{const ix=groups[k].filter(()=>{c++;return c>lo&&c<=hi;});return ix.length?`<div class="sub" style="margin-top:8px">${SLN11[k]||'Diğer'} · ${groups[k].length}</div><div class="grid">${ix.map(i=>cellHTML(b.st[i],`data-b11s="${i}"`)).join('')}</div>`:'';}).join('');return out+(np>1?`<div class="row" style="justify-content:center;gap:8px;margin:8px 0"><button class="btn sm" data-b11pg="-1" ${DPG11?'':'disabled'}>◀</button><span>Sayfa ${DPG11+1}/${np}</span><button class="btn sm" data-b11pg="1" ${DPG11<np-1?'':'disabled'}>▶</button></div>`:'');})()}
  <div class="sub" style="margin-top:10px">Çanta ${invCnt()}/${INV_MAX} · dokun → depoya</div><div class="grid">${P.inv.map((it,i)=>it&&it.kind!=='charm'?cellHTML(it,`data-b11i="${i}"`):'').join('')}</div>
  <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn sm" data-b11all>Değersizleri depoya</button><button class="btn sm" data-b11junk>Çöpü sat</button><button class="btn sm" data-b11eq>Yükseltmeleri kuşan</button></div>
  <small style="opacity:.7">Depodaki eşyaya dokun → çantaya al.</small>`;}
 else if(BTAB11==='halk'){body=Object.keys(HIRE11).map(k=>{const H=HIRE11[k],n=b[k]||0,c=H.g(n);return`<div style="margin:8px 0;padding:8px;background:#0005;border-radius:6px"><b>${H.n}</b> ${n}/${H.max}<br><small>${H.d}</small><br>${n<H.max?`<button class="btn sm" data-b11h="${k}" ${P.gold>=c?'':'disabled'} style="margin-top:4px">Tut · <b>${c}</b> altın</button>`:'<small style="color:#c8a0ff">Kadro tam</small>'}</div>`;}).join('')
  +`<small style="opacity:.7">Daha çok ve daha iyi halk = daha otomatik üs: muhafızlar sur kademesiyle güçlenir, işçiler kademe başına %15 hızlanır.</small>`;}
 else{body=`<div style="font-size:13px;line-height:1.7">${b.gd>0?bReport11(b).map(r=>`<div>• ${r}</div>`).join(''):'<i>Muhafızın yok. Rapor için en az bir muhafız tut.</i>'}</div>`;}
 modal(`<div class="rcw" style="max-width:640px;width:94vw;max-height:86vh;overflow:auto;text-align:left;border-color:#ffa04088"><small>ÜS · ${esc(Z&&Z.name||'')}</small><h3>Ocak</h3><div class="row" style="gap:6px;flex-wrap:wrap;margin:6px 0 10px">${tabs}<button class="btn sm" data-b11x style="margin-left:auto">Kapat</button></div>${body}</div>`,o=>{
  o.querySelectorAll('[data-b11t]').forEach(x=>x.onclick=()=>baseOpen11(x.dataset.b11t));o.querySelectorAll('[data-b11pg]').forEach(x=>x.onclick=()=>{DPG11=Math.max(0,DPG11+ +x.dataset.b11pg);baseOpen11();});o.querySelector('[data-b11x]').onclick=modalClose;const q=s=>o.querySelector(s);
  if(q('[data-b11u]'))q('[data-b11u]').onclick=()=>{const c=BT11[nt].cost;if(!hasM11(c))return;payM11(c);b.t=nt;baseBuild11(Z,b);banner('SUR YÜKSELDİ',BT11[nt].n);try{sfx('levelup');}catch(e){}save();baseOpen11();};
  if(q('[data-b11col]'))q('[data-b11col]').onclick=()=>{bCollect11(b);baseOpen11();};
  if(q('[data-b11tp]'))q('[data-b11tp]').onclick=()=>{modalClose();const fp=freeSpot(Z,b.x+1.5,b.z+1.5);P.x=fp.x;P.z=fp.z;try{ringFx(P.x,P.z,0xffa040,.3,2,.8);}catch(e){}};
  if(q('[data-b11mv]'))q('[data-b11mv]').onclick=()=>{ask12('Üs buraya taşınsın mı?','Sur bir kademe düşer.','Taşı',()=>{P.base11.k='';baseOpen11();});};
  o.querySelectorAll('[data-b11s]').forEach(x=>x.onclick=()=>{if(invCnt()>=INV_MAX){msg('Çanta dolu');return;}const it=b.st[+x.dataset.b11s];b.st.splice(b.st.indexOf(it),1);P.inv.push(it);baseOpen11();});
  o.querySelectorAll('[data-b11i]').forEach(x=>x.onclick=()=>{if(b.st.length>=bcap11(b)){msg('Depo dolu');return;}const it=P.inv[+x.dataset.b11i];if(!it)return;P.inv.splice(P.inv.indexOf(it),1);b.st.push(it);baseOpen11();});
  if(q('[data-b11all]'))q('[data-b11all]').onclick=()=>{const c=P.inv.filter(it=>it&&it.kind==='gear'&&!it.lock&&!(isUpgrade(it)>0)&&(it.rar||0)<=2).slice(0,bcap11(b)-b.st.length);c.forEach(it=>{P.inv.splice(P.inv.indexOf(it),1);b.st.push(it);});msg(c.length+' eşya depoya');baseOpen11();};
  if(q('[data-b11junk]'))q('[data-b11junk]').onclick=()=>{const c=b.st.filter(junk11);let g=0;c.forEach(it=>{g+=iv11(it);b.st.splice(b.st.indexOf(it),1);});P.gold+=g;if(c.length){msg(`${c.length} eşya satıldı · +${g} altın`);try{sfx('gold');}catch(e){}}baseOpen11();};
  if(q('[data-b11eq]'))q('[data-b11eq]').onclick=()=>{let n=0;for(const it of b.st.slice()){if(it.kind==='gear'&&isUpgrade(it)>0&&invCnt()<INV_MAX){b.st.splice(b.st.indexOf(it),1);if(it.cls&&it.cls!==P.cls){P.inv.push(it);continue;}const sl=it.slot==='ring'?((P.eq.ring1&&(!P.eq.ring2||iv11(P.eq.ring2)<iv11(P.eq.ring1)))?'ring2':'ring1'):it.slot,old=P.eq[sl];P.eq[sl]=it;if(old)b.st.push(old);n++;}}if(n){try{calcStats();}catch(e){}}msg(n?n+' yükseltme kuşanıldı (eskiler depoda)':'Kuşanılacak yükseltme yok');baseOpen11();};
  o.querySelectorAll('[data-b11h]').forEach(x=>x.onclick=()=>{const k=x.dataset.b11h,H=HIRE11[k],n=b[k]||0,c=H.g(n);if(P.gold<c||n>=H.max)return;P.gold-=c;bWork11(b);b[k]=n+1;baseBuild11(Z,b);msg(H.n+' tutuldu');try{sfx('gold');}catch(e){}save();baseOpen11();});});}
/* üs ağları paket akışına girmez: güvence için z.labels/z.inter üs kayıtları yalnız yerel */
/* A12/A13 · tarayıcı confirm/prompt yerine oyun içi onay penceresi (exp verilirse o metin yazılınca Sil açılır) */
function ask12(t,b,ok,fn,exp){modal(`<div class="rcw"><small>ONAY</small><h3>${t}</h3><span>${b}</span>${exp?`<input id="ask12i" autocomplete="off" maxlength="40" placeholder="${esc(exp)}" style="margin:8px 0;width:100%;box-sizing:border-box;padding:8px">`:''}<div style="display:flex;gap:8px;justify-content:center;margin-top:10px"><button class="btn" id="ask12n">Vazgeç</button><button class="btn" id="ask12y" ${exp?'disabled':''} style="background:#5a1a14">${ok}</button></div></div>`,o=>{const y=o.querySelector('#ask12y'),n=o.querySelector('#ask12n'),i=o.querySelector('#ask12i');n.onclick=modalClose;if(i)i.oninput=()=>{y.disabled=i.value.trim()!==exp;};y.onclick=()=>{if(i&&i.value.trim()!==exp)return;modalClose();fn();};});}
