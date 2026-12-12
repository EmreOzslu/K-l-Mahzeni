/* ================= DI4 · zindan/etkinlik akışı (docs/arsiv/fikir/DI50.md) =================
   #25 günlük pano: mevcut 3 günlük görev (P.qd) bitince tek tıkla pano ödülü · #28 Lanetli Sandık (61_v15) kademesi Bronz/Gümüş/Altın + Altın bonusu
   #29 ışık izi: yön çipine dokununca 15 sn hedefe (çıkış portalı / Geçit Taşı) zeminde iz · #30 patron ölünce "Kasabaya Dön / Katı Tekrarla"
   #41 Kodex: tek ilerleme paneli (Çanta → Kodex) · #43 hedef uzaktayken ayak çevresinde ok + metre; 6 m kala söner.
   60 FPS: yeni ışık yok; ok 1 mesh, iz 1 Points; DOM yalnız metre değişince yazılır; taramalar 200 ms. */
const DI15D={chest:[[0,'Bronz','#c88a50'],[8,'Gümüş','#d8dce8'],[16,'Altın','#ffd070']],chestGold:1.5,
 board:{gold:150,xp:.06,mats:{demir:6,ruh:3}},arrowMin:6,arrowMax:90,trailS:15,trailN:16,repHide:14000};
/* --- #25 günlük pano ödülü --- */
function brdDone15(){return !!(P&&P.qd&&P.qd.day===today()&&P.qd.L&&P.qd.L.length&&P.qd.L.every(q=>q.done));}
function brdReady15(){return brdDone15()&&!P.qd.b15;}
function brdClaim15(){if(!brdReady15())return;P.qd.b15=1;const B=DI15D.board,g=Math.round(B.gold*(1+P.lvl*.2));P.gold+=g;const xp=Math.round(xpNeed(P.lvl)*B.xp);gainXp(xp);
 for(const k in B.mats)P.mats[k]=(P.mats[k]||0)+B.mats[k];sfx('chest');banner('Günlük Pano','+'+g+' altın · +'+xp+' tecrübe · malzeme');try{save();}catch(e){}}
/* --- #28 lanetli sandık kademesi (#cch5 HUD'u izlenir, 61_v15 akışı değişmez) --- */
const CC15={on:false,k0:0,t:0,el:null,tier:-1};
function ccTier15(n){let t=0;DI15D.chest.forEach((c,i)=>{if(n>=c[0])t=i;});return t;}
XTICK.push(()=>{const now=performance.now();if(now<CC15.t)return;CC15.t=now+250;const h=document.getElementById('cch5');
 if(h&&!CC15.on){CC15.on=true;CC15.k0=FST.kills;CC15.tier=-1;CC15.z=Z;CC15.x=P.x;CC15.zz=P.z;}
 if(CC15.on){const n=FST.kills-CC15.k0,t=ccTier15(n);
  if(h&&t!==CC15.tier){CC15.tier=t;if(!CC15.el){CC15.el=document.createElement('div');CC15.el.id='cct15';document.body.appendChild(CC15.el);}const c=DI15D.chest[t],nx=DI15D.chest[t+1];
   CC15.el.innerHTML=`<b style="color:${c[2]}">${c[1]} kademe</b>${nx?` · ${nx[1]} için ${nx[0]} öldürme`:' · en yüksek'}`;CC15.el.style.display='block';if(t>0)try{sfx('ui_tab');}catch(e){}}
  if(!h){CC15.on=false;if(CC15.el)CC15.el.style.display='none';if(CC15.tier>=2&&Z===CC15.z&&!P.dead){const g=Math.round(120*(1+(Z.alvl||1)*.3)*(DI15D.chestGold-1));dropGold(g,CC15.x,CC15.zz);msg(`<b style="color:#ffd070">Altın kademe</b> · +${g} altın`);}}}});
/* --- #43 yön oku + #29 ışık izi --- */
const AR15={t:0,mesh:null,el:null,m:-1,g:null,trail:0,pts:null,pos:null,ph:0,z:null};
function arMesh15(){if(AR15.mesh)return;const s=new THREE.Shape();s.moveTo(0,.32);s.lineTo(.2,0);s.lineTo(.07,.03);s.lineTo(.07,-.18);s.lineTo(-.07,-.18);s.lineTo(-.07,.03);s.lineTo(-.2,0);s.closePath();
 const m=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshBasicMaterial({color:0xffe2a0,transparent:true,opacity:.6,depthWrite:false,fog:false}));m.rotation.order='YXZ';m.visible=false;scene.add(m);AR15.mesh=m;
 const N=DI15D.trailN;AR15.pos=new Float32Array(N*3);const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(AR15.pos,3));
 AR15.pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0x8fe8d8,size:.4,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));AR15.pts.frustumCulled=false;AR15.pts.visible=false;scene.add(AR15.pts);}
function arChip15(){if(AR15.el)return AR15.el;const e=document.createElement('button');e.id='ar15';e.type='button';e.title='Yol göster';document.body.appendChild(e);
 e.addEventListener('click',ev=>{ev.stopPropagation();AR15.trail=AR15.trail>0?0:DI15D.trailS;sfx('ui_tab');});return AR15.el=e;}
XTICK.push(dt=>{if(!P||!Z||MODE!=='play'){if(AR15.mesh){AR15.mesh.visible=false;AR15.pts.visible=false;}if(AR15.el&&AR15.m!==-1){AR15.m=-1;AR15.el.style.display='none';}return;}
 const now=performance.now();if(now>=AR15.t){AR15.t=now+200;let g=null;try{g=navGoal11(Z);}catch(e){}if(g&&g.guide96)g=null;AR15.g=g;if(AR15.z!==Z){AR15.z=Z;AR15.trail=0;}
  const d=g?Math.hypot(g.x-P.x,g.z-P.z):0,on=g&&d>DI15D.arrowMin&&d<DI15D.arrowMax&&!P.dead,m=on?Math.round(d):-1;
  if(m!==AR15.m){AR15.m=m;const e=arChip15();if(m<0)e.style.display='none';else{e.style.display='block';e.textContent=`➤ ${m} m`;}}}
 const g=AR15.g;arMesh15();const d=g?Math.hypot(g.x-P.x,g.z-P.z):0,on=AR15.m>=0;AR15.mesh.visible=on;
 if(on){const a=Math.atan2(g.x-P.x,g.z-P.z),r=1.15;AR15.mesh.position.set(P.x+Math.sin(a)*r,.07,P.z+Math.cos(a)*r);AR15.mesh.rotation.set(-Math.PI/2,0,0);AR15.mesh.rotateZ(a+Math.PI);AR15.mesh.material.opacity=Math.min(.6,(d-DI15D.arrowMin)/6);}
 if(AR15.trail>0)AR15.trail-=dt;const tv=on&&AR15.trail>0;AR15.pts.visible=tv;
 if(tv){AR15.ph+=dt;const ux=(g.x-P.x)/d,uz=(g.z-P.z)/d,L=Math.min(d-1,26),p=AR15.pos,N=DI15D.trailN,t0=AR15.ph*.3;
  for(let i=0;i<N;i++){const f=((i/N)+t0)%1,mm=f*L;const bend=Math.sin(f*Math.PI)*.8;p[i*3]=P.x+ux*mm-uz*bend;p[i*3+1]=.15+.08*Math.sin(AR15.ph*4+i);p[i*3+2]=P.z+uz*mm+ux*bend;}
  AR15.pts.geometry.attributes.position.needsUpdate=true;}});
/* --- #30 patron sonrası hızlı tekrar (tek oyunculu) --- */
function repShow15(){if(NET&&NET.on)return;if(!Z||Z.kind!=='dungeon')return;const f=Z.floor;let e=document.getElementById('rp15');
 if(!e){e=document.createElement('div');e.id='rp15';document.body.appendChild(e);e.addEventListener('click',ev=>{const b=ev.target.closest('[data-rp15]');if(!b)return;ev.stopPropagation();e.classList.remove('on');
  const v=b.dataset.rp15;if(v==='t')goTown();else if(v==='r'){const fl=+e.dataset.f||1;enterFloor(fl,(Date.now()&0x7fffffff));}});}
 e.dataset.f=f;e.innerHTML=`<b>Patron düştü</b><button class="btn" data-rp15="t">Kasabaya Dön</button><button class="btn" data-rp15="r">Katı Tekrarla</button><button class="btn" data-rp15="x">✕</button>`;e.classList.add('on');
 clearTimeout(AR15.rpT);AR15.rpT=setTimeout(()=>e.classList.remove('on'),DI15D.repHide);}
{const _bd=bossDefeated;bossDefeated=function(){const r=_bd.apply(this,arguments);try{setTimeout(repShow15,2600);}catch(e){}return r;};}
{const _sz=switchZone;switchZone=function(){const e=document.getElementById('rp15');if(e)e.classList.remove('on');return _sz.apply(this,arguments);};}
/* --- #41 Kodex --- */
function kdxRows15(){const R=[];try{qEnsure();}catch(e){}
 if(P.qd&&P.qd.L){const d=P.qd.L.filter(q=>q.done).length;R.push(['Günlük görevler',`${d}/${P.qd.L.length}`,P.qd.L.map(q=>`${q.done?'✔':'·'} ${esc(String(q.n).replace('{x}',q.x))} (${Math.min(q.p,q.x)}/${q.x})`).join('<br>'),brdReady15()?'claim':null,'~10 dk']);}
 try{const n=Object.keys(P.ach||{}).length;R.push(['Başarımlar',''+n,'Kazanılan başarımlar',null,'']);}catch(e){}
 try{if(typeof BST15!=='undefined')R.push(['Bestiyer',BST15.done()+' sayfa','Canavar özü topla, kalede sunağa getir',null,'']);}catch(e){}
 try{if(typeof SEA15!=='undefined')R.push(['Sezon Yolculuğu',`Kademe ${SEA15.lv()}/40`,'Kodex puanıyla ilerler',SEA15.ready()?'season':null,'']);}catch(e){}
 R.push(['Pasif puan',''+(P.treePts||0),'Harcanmamış pasif puan',P.treePts>0?'pas':null,'']);
 R.push(['En derin kat',''+(P.maxFloor||1),'Zindan ilerlemesi',null,'']);return R;}
function kdxDot15(){return brdReady15()||(typeof SEA15!=='undefined'&&SEA15.ready());}
function kdxOpen15(){let e=document.getElementById('kdx15');if(!e){e=document.createElement('div');e.id='kdx15';document.body.appendChild(e);
  e.addEventListener('click',ev=>{const b=ev.target.closest('[data-kdx15]');if(!b)return;ev.stopPropagation();const v=b.dataset.kdx15;
   if(v==='x'){e.classList.remove('on');return;}if(v==='claim')brdClaim15();else if(v==='pas'){e.classList.remove('on');openPanel('pas');return;}else if(v==='season'&&typeof SEA15!=='undefined')SEA15.claim();kdxOpen15();});}
 e.innerHTML=`<div class="kh">KODEX · ilerleme<button class="btn" data-kdx15="x">✕</button></div>`+kdxRows15().map(r=>`<div class="kr"><div><b>${r[0]}</b> <span>${r[1]}</span><small>${r[2]}</small></div>${r[3]?`<button class="btn on" data-kdx15="${r[3]}">${r[3]==='claim'||r[3]==='season'?'Ödülü Al':r[3]==='climb'?'Başlat':'Git'}</button>`:''}</div>`).join('');e.classList.add('on');}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-kdxo15]');if(!b)return;e.stopPropagation();closePanel&&closePanel();kdxOpen15();},true);
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL==='inv'){const a=document.querySelector('#pBody .arm15');if(a&&!a.querySelector('[data-kdxo15]')){const b=document.createElement('button');b.className='btn'+(kdxDot15()?' dot15':'');b.dataset.kdxo15='1';b.textContent='Kodex';a.appendChild(b);}}}catch(e){}return r;};}
const BRD15={t:0,n:0};XTICK.push(()=>{const now=performance.now();if(now<BRD15.t||!P)return;BRD15.t=now+2000;if(brdReady15()&&!BRD15.n){BRD15.n=1;msg('<b style="color:#ffd070">Günlük görevler tamam</b> · Çanta → Kodex → Ödülü Al');}else if(!brdReady15())BRD15.n=0;});
