/* ================= DI4 · zindan/etkinlik akışı (docs/arsiv/fikir/DI50.md) =================
   #25 günlük pano: mevcut 3 günlük görev (P.qd) bitince tek tıkla pano ödülü · #28 Lanetli Sandık (61_v15) kademesi Bronz/Gümüş/Altın + Altın bonusu
   #29 ışık izi: yön çipine dokununca 15 sn hedefe (çıkış portalı / Geçit Taşı) zeminde iz · #30 patron ölünce "Kasabaya Dön / Katı Tekrarla"
   #41 Kodex: tek ilerleme paneli (Çanta → Kodex) · #43 hedef uzaktayken ayak çevresinde ok + metre; 6 m kala söner.
   60 FPS: yeni ışık yok; ok 1 mesh, iz 1 Points; DOM yalnız metre değişince yazılır; taramalar 200 ms. */
const DI15D={chest:[[0,'Bronz','#c88a50'],[8,'Gümüş','#d8dce8'],[16,'Altın','#ffd070']],chestGold:1.5,
 board:{gold:150,xp:.06,mats:{demir:6,ruh:3}},arrowMin:6,arrowMax:90,trailS:15,trailN:16};
/* --- #25 günlük pano ödülü --- */
function brdDone15(){return !!(P&&P.qd&&P.qd.day===today()&&Array.isArray(P.qd.L)&&P.qd.L.length&&P.qd.L.every(q=>q?.done));}
function brdReady15(){return brdDone15()&&!P.qd.b15;}
function brdClaim15(){if(!brdReady15())return;P.qd.b15=1;const B=DI15D.board,g=Math.round(B.gold*(1+P.lvl*.2));P.gold+=g;const xp=Math.round(xpNeed(P.lvl)*B.xp);gainXp(xp);
 for(const k in B.mats)P.mats[k]=(P.mats[k]||0)+B.mats[k];sfx('chest');banner(T16('Günlük Pano','Daily Board'),T16('+'+g+' altın · +'+xp+' tecrübe · malzeme','+'+g+' gold · +'+xp+' XP · materials'));try{save();}catch(e){}}
/* --- #28 lanetli sandık kademesi (#cch5 HUD'u izlenir, 61_v15 akışı değişmez) --- */
const CC15={on:false,k0:0,t:0,el:null,tier:-1,n:-1,lang:''};
function ccTier15(n){let t=0;DI15D.chest.forEach((c,i)=>{if(n>=c[0])t=i;});return t;}
XTICK.push(()=>{const now=performance.now();if(now<CC15.t)return;CC15.t=now+250;const h=document.getElementById('cch5');
 if(h&&!CC15.on){CC15.on=true;CC15.k0=FST.kills;CC15.tier=-1;CC15.n=-1;CC15.lang='';CC15.z=Z;CC15.x=P.x;CC15.zz=P.z;}
 if(CC15.on){const n=FST.kills-CC15.k0,t=ccTier15(n);
  const lang=T16('tr','en');if(h&&(t!==CC15.tier||t<2&&n!==CC15.n||lang!==CC15.lang)){const advanced=t!==CC15.tier;CC15.tier=t;CC15.n=n;CC15.lang=lang;if(!CC15.el){CC15.el=document.createElement('div');CC15.el.id='cct15';document.body.appendChild(CC15.el);}const c=DI15D.chest[t],nx=DI15D.chest[t+1],names=['Bronze','Silver','Gold'],left=nx?Math.max(0,nx[0]-n):0;
   CC15.el.innerHTML=`<b style="color:${c[2]}">${T16(c[1]+' kademe',names[t]+' tier')}</b>${nx?T16(` · ${nx[1]} için ${left} öldürme kaldı`,` · ${left} ${left===1?'kill':'kills'} to ${names[t+1]}`):T16(' · en yüksek',' · highest')}`;CC15.el.style.display='block';if(advanced&&t>0)try{sfx('ui_tab');}catch(e){}}
  if(!h){CC15.on=false;if(CC15.el)CC15.el.style.display='none';if(CC15.tier>=2&&Z===CC15.z&&!P.dead){const g=Math.round(120*(1+(Z.alvl||1)*.3)*(DI15D.chestGold-1));dropGold(g,CC15.x,CC15.zz);msg(`<b style="color:#ffd070">Altın kademe</b> · +${g} altın`);}}}});
/* --- #43 yön oku + #29 ışık izi --- */
const AR15={t:0,mesh:null,el:null,m:-1,g:null,trail:0,pts:null,pos:null,ph:0,z:null,owner:null};
function arMesh15(){if(AR15.mesh)return;const s=new THREE.Shape();s.moveTo(0,.32);s.lineTo(.2,0);s.lineTo(.07,.03);s.lineTo(.07,-.18);s.lineTo(-.07,-.18);s.lineTo(-.07,.03);s.lineTo(-.2,0);s.closePath();
 const m=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshBasicMaterial({color:0xffe2a0,transparent:true,opacity:.6,depthWrite:false,fog:false}));m.rotation.order='YXZ';m.visible=false;scene.add(m);AR15.mesh=m;
 const N=DI15D.trailN;AR15.pos=new Float32Array(N*3);const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(AR15.pos,3));
 AR15.pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0x8fe8d8,size:.4,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));AR15.pts.frustumCulled=false;AR15.pts.visible=false;scene.add(AR15.pts);}
function arChip15(){if(AR15.el)return AR15.el;const e=document.createElement('button');e.id='ar15';e.type='button';e.title=T16('Yol göster','Show the way');e.setAttribute('aria-label',e.title);document.body.appendChild(e);
 e.addEventListener('click',ev=>{ev.stopPropagation();AR15.trail=AR15.trail>0?0:DI15D.trailS;sfx('ui_tab');});return AR15.el=e;}
XTICK.push(dt=>{if(!P||!Z||MODE!=='play'){
 if(AR15.mesh){AR15.mesh.visible=false;AR15.pts.visible=false;}
 if(AR15.el&&AR15.m!==-1){AR15.m=-1;AR15.el.style.display='none';}
 AR15.g=null;AR15.z=null;AR15.owner=null;AR15.trail=0;AR15.t=0;return;
 }
 // Re-evaluate on identity/zone change immediately: never paint the old
 // crypt's route on a newly entered floor while waiting for the 200ms poll.
 if(AR15.z!==Z||AR15.owner!==P){AR15.z=Z;AR15.owner=P;AR15.trail=0;AR15.g=null;AR15.t=0;}
 const now=performance.now(),poll=now>=AR15.t;if(poll){AR15.t=now+200;let g=null;try{g=navGoal11(Z);}catch(e){}if(g&&g.guide96)g=null;AR15.g=g;}
 const g=AR15.g,gz=g?.z??g?.y,d=g?Math.hypot(g.x-P.x,gz-P.z):0;
 const on=!!(g&&!g.hidden&&!g.used&&!P.dead&&d>DI15D.arrowMin&&d<DI15D.arrowMax);
 const m=on?Math.round(d):-1;
 if((poll||m<0)&&m!==AR15.m){AR15.m=m;if(m<0){if(AR15.el)AR15.el.style.display='none';}
  else{const e=arChip15();e.style.display='block';e.textContent=`➤ ${m} m`;}}
 if(!on||AR15.m<0){if(AR15.mesh){AR15.mesh.visible=false;AR15.pts.visible=false;}if(AR15.trail>0)AR15.trail-=dt;return;}
 arMesh15();AR15.mesh.visible=true;
 const a=Math.atan2(g.x-P.x,gz-P.z),r=1.15;AR15.mesh.position.set(P.x+Math.sin(a)*r,.07,P.z+Math.cos(a)*r);AR15.mesh.rotation.set(-Math.PI/2,0,0);AR15.mesh.rotateZ(a+Math.PI);AR15.mesh.material.opacity=Math.max(0,Math.min(.6,(d-DI15D.arrowMin)/6));
 if(AR15.trail>0)AR15.trail-=dt;const tv=AR15.trail>0;AR15.pts.visible=tv;
 if(tv){AR15.ph+=dt;const ux=(g.x-P.x)/d,uz=(gz-P.z)/d,L=Math.min(d-1,26),p=AR15.pos,N=DI15D.trailN,t0=AR15.ph*.3;
  for(let i=0;i<N;i++){const f=((i/N)+t0)%1,mm=f*L;const bend=Math.sin(f*Math.PI)*.8;p[i*3]=P.x+ux*mm-uz*bend;p[i*3+1]=.15+.08*Math.sin(f*Math.PI);p[i*3+2]=P.z+uz*mm+ux*bend;}
  AR15.pts.geometry.attributes.position.needsUpdate=true;}});
/* --- #41 Kodex --- */
function kdxRows15(){const R=[];try{qEnsure();}catch(e){}
 if(Array.isArray(P.qd?.L)){const L=P.qd.L.filter(q=>q&&typeof q==='object'),d=L.filter(q=>q.done).length;
 const bonus=brdReady15()?T16('Günlük pano ödülü alınabilir.','Daily board reward ready.'):P.qd.b15?T16('Günlük pano ödülü alındı.','Daily board reward claimed.'):T16('Tüm görevleri bitirince ek pano ödülü açılır.','Complete every quest to unlock the extra board reward.');
 R.push([T16('Günlük görevler','Daily quests'),`${d}/${L.length}`,L.map(q=>`${q.done?'✔':'·'} ${esc(questTitle13(q))} (${questProgress13(q).count})`).concat(esc(bonus)).join('<br>'),brdReady15()?'claim':null,'']);}
 try{const n=Object.keys(P.ach||{}).length;R.push([T16('Başarımlar','Achievements'),''+n,T16('Kazanılan başarımlar','Achievements earned'),null,'']);}catch(e){}
 try{if(typeof BST15!=='undefined')R.push([T16('Bestiyer','Bestiary'),BST15.done()+T16(' sayfa',' pages'),T16('Canavar özü topla, kalede sunağa getir','Collect monster essence and bring it to the keep altar'),null,'']);}catch(e){}
 try{if(typeof SEA15!=='undefined')R.push([T16('Sezon Yolculuğu','Season journey'),T16(`Kademe ${SEA15.lv()}/40`,`Rank ${SEA15.lv()}/40`),T16('Kodex puanıyla ilerler','Advance with Codex points'),SEA15.ready()?'season':null,'']);}catch(e){}
 R.push([T16('Pasif puan','Passive points'),''+(P.treePts||0),T16('Harcanmamış pasif puan','Unspent passive points'),P.treePts>0?'pas':null,'']);
 R.push([T16('En derin kat','Deepest floor'),''+(P.maxFloor||1),T16('Zindan ilerlemesi','Dungeon progress'),null,'']);return R;}
function kdxDot15(){return brdReady15()||(typeof SEA15!=='undefined'&&SEA15.ready());}
function kdxOpen15(){let e=document.getElementById('kdx15');if(!e){e=document.createElement('div');e.id='kdx15';document.body.appendChild(e);
  e.addEventListener('click',ev=>{const b=ev.target.closest('[data-kdx15]');if(!b)return;ev.stopPropagation();const v=b.dataset.kdx15;
   if(v==='x'){e.classList.remove('on');return;}if(v==='claim')brdClaim15();else if(v==='pas'){e.classList.remove('on');openPanel('pas');return;}else if(v==='season'&&typeof SEA15!=='undefined')SEA15.claim();kdxOpen15();});}
 e.innerHTML=`<div class="kh">${T16('KODEX · ilerleme','CODEX · progress')}<button class="btn" data-kdx15="x" aria-label="${T16('Kapat','Close')}">✕</button></div>`+kdxRows15().map(r=>`<div class="kr"><div><b>${r[0]}</b> <span>${r[1]}</span><small>${r[2]}</small></div>${r[3]?`<button class="btn on" data-kdx15="${r[3]}">${r[3]==='claim'||r[3]==='season'?T16('Ödülü Al','Claim reward'):r[3]==='climb'?T16('Başlat','Start'):T16('Git','Go')}</button>`:''}</div>`).join('');e.classList.add('on');}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kdxo15]');if(!b)return;e.stopPropagation();closePanel&&closePanel();kdxOpen15();},true);
const BRD15={t:0,n:0,owner:null,day:null};XTICK.push(()=>{const now=performance.now();if(!P||MODE!=='play'){BRD15.owner=null;BRD15.day=null;BRD15.n=0;BRD15.t=0;return;}
 if(BRD15.owner!==P||BRD15.day!==P.qd?.day){BRD15.owner=P;BRD15.day=P.qd?.day;BRD15.n=0;BRD15.t=0;}
 if(now<BRD15.t)return;BRD15.t=now+2000;if(brdReady15()&&!BRD15.n){BRD15.n=1;msg(T16('<b style="color:#ffd070">Günlük görevler tamam</b> · Çanta → Cephanelik → Kodex → Ödülü Al','<b style="color:#ffd070">Daily quests complete</b> · Inventory → Armoury → Codex → Claim reward'));}else if(!brdReady15())BRD15.n=0;});
