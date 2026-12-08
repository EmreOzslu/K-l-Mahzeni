/* ================= ALFA 1.0 · Faz 2: Dikey ekran, tek el modu, mobil HUD düzeni, başparmak yayı ================= */
if(SET.ori10==null)SET.ori10='auto';if(SET.oneHand10==null)SET.oneHand10=false;
const PT10={port:false,last:0,asT:0,skT:0};
function isPort10(){return innerHeight>innerWidth*1.05;}
/* --- yön: sınıflar, kilit, döndürme uyarısı yok --- */
function oriApply10(){const m=SET.ori10||'auto';try{if(window.KMAndroid&&KMAndroid.setOrientation)KMAndroid.setOrientation(m);}catch(e){}
 try{if(screen.orientation&&screen.orientation.lock){if(m==='auto')screen.orientation.unlock&&screen.orientation.unlock();else screen.orientation.lock(m==='land'?'landscape':'portrait').catch(()=>{});}}catch(e){}}
function oriClass10(){const p=isPort10();PT10.port=p;document.body.classList.toggle('port',p);document.body.classList.toggle('land',!p);document.body.classList.toggle('oh10',!!(SET.oneHand10&&p&&document.body.classList.contains('mob')));}
addEventListener('resize',()=>{oriClass10();reflowHud(90);});
addEventListener('orientationchange',()=>{try{if(typeof relAll9==='function')relAll9();}catch(e){}setTimeout(()=>{oriClass10();try{resize();}catch(e){}reflowHud(0);},260);});
oriClass10();setTimeout(oriApply10,1500);
/* --- kamera: dikeyde karakter ortanın biraz üstünde (alttaki başparmak alanı boş kalır), kamera yatay moda göre ~%49 daha uzak --- */
{const _uc=updateCamera;updateCamera=function(dt,snap){const r=_uc.apply(this,arguments);try{if(PT10.port&&MODE==='play'){const K=1.24*1.2;/* dikey: 1.0.6'da %24, 1.0.7'de +%20 daha uzak */const off=2.6*.45*K*cam.zoom/* karakter ortaya %55 daha yakın */*(document.body.classList.contains('mob')?-.2:1)/* testçi 2026-12-08: .81 karakteri ekranın %31'ine itiyordu, HUD altında kalıyordu; -.2 ≈ %54 */;const tx=cam.x+cam.px*.6,tz=cam.z+off+cam.pz*.6;camera.position.x=tx+(camera.position.x-tx)*K;camera.position.y*=K;camera.position.z=tz+(camera.position.z+off-tz)*K;camera.lookAt(tx,0,tz);}}catch(e){}return r;};}
/* --- dokunmatik HUD: tek otorite. Başparmak yayı + iksirler + harita koridoru --- */
function layoutMobileHud10(){try{if(HMODE!=='touch'||!document.body.classList.contains('mob'))return;const vw=innerWidth,vh=innerHeight,cs=getComputedStyle(document.documentElement);
 const sr=parseFloat(cs.getPropertyValue('--sr'))||0,sb=Math.max(parseFloat(cs.getPropertyValue('--sbp'))||0,0);const port=isPort10();const u=Math.max(.82,Math.min(1.15,Math.min(vw,vh)/400));
 const big=Math.round(72*u),sm=Math.round(52*u),util=Math.round(44*u);const bx=vw-big/2-14-sr,by=vh-big/2-(port?22:14)-sb;const R1=big/2+sm/2+12*u,R2=R1+sm/2+util/2+8*u;
 const P2=(r,a)=>[Math.cos(a*Math.PI/180)*r,-Math.sin(a*Math.PI/180)*r];const A=[183,151,119,88];/* 95° yay */
 const pos={s0:[0,0,big],s1:[...P2(R1,A[0]),sm],s2:[...P2(R1,A[1]),sm],s3:[...P2(R1,A[2]),sm],s4:[...P2(R1,A[3]),sm],sR:[...P2(R2,172),util]};
 for(const id in pos){const b=$('#'+id);if(!b)continue;const[dx,dy,z]=pos[id];const st=b.style;st.setProperty('left',(bx+dx-z/2).toFixed(1)+'px','important');st.setProperty('top',(by+dy-z/2).toFixed(1)+'px','important');st.setProperty('width',z+'px','important');st.setProperty('height',z+'px','important');}
 /* iksirler: yayın sol-iç kenarında, haritadan ayrı, ikisi birlikte */const pz=Math.round(36*u);const px0=bx-R2-util/2-pz-14,py0=vh-pz-16-sb;
 [['mpot',px0,py0],['mpot2',px0-pz-10,py0]].forEach(([id,x,y])=>{const b=$('#'+id);if(!b)return;if(b.parentNode!==document.body&&b.closest('#mmw,[style*="transform"]'))document.body.appendChild(b);const st=b.style;st.setProperty('display','flex','important');st.setProperty('left',x+'px','important');st.setProperty('top',y+'px','important');st.setProperty('right','auto','important');st.setProperty('bottom','auto','important');st.setProperty('width',pz+'px','important');st.setProperty('height',pz+'px','important');});
 /* harita ile yay arasında en az 16 px koridor */const mm=$('#mmw');if(mm){const r=mm.getBoundingClientRect();const top=by-R2-util/2;if(r.bottom>top-16){const k=Math.max(.4,(top-16-r.top)/Math.max(1,r.height));const cur=parseFloat((mm.style.transform.match(/scale\(([\d.]+)/)||[])[1]||1),t=`scale(${Math.max(cur*k,(mm._bs||cur)*.4).toFixed(3)})`;if(mm.style.transform!==t)mm.style.transform=t;}}
 HTH={bx,by,R1,R2,big,sm,util,u};PT10.last=performance.now();}catch(e){console.warn('hud10',e);}}
{const _hl=hudLayout;hudLayout=function(){const r=_hl.apply(this,arguments);oriClass10();layoutMobileHud10();return r;};}
XTICK.push(()=>{if(performance.now()-PT10.last>500)layoutMobileHud10();});
/* --- bekleme süresi: son 3 sn ondalıklı; kaynak yetmiyorsa koyulaş --- */
XTICK.push(()=>{if(!P||!P.load||HMODE!=='touch')return;for(let i=0;i<5;i++){const k=P.load[i],b=$('#s'+i);if(!b||!k)continue;const cd=P.cds[k]||0;const t=b.querySelector('.ct');if(t&&cd>0&&cd<3){const v=cd.toFixed(1);if(t.textContent!==v)t.textContent=v;}
 let c=0;try{c=skillInst(k).cost||0;}catch(e){}const lack=c>0&&!ST.bloodMagic&&P.mp<c;if(b._lk10!==lack){b._lk10=lack;b.classList.toggle('lack10',lack);}}});
/* yetersiz kaynağa basınca mikro titreşim */
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#slots .lack10');if(b){try{rumble(.2,.1,18);}catch(x){}}},true);
/* --- TEK EL MODU (dikey): hareket sende, saldırı akıllı --- */
function oneHandOn10(){return !!(SET.oneHand10&&PT10.port&&document.body.classList.contains('mob')&&MODE==='play');}
XTICK.push(dt=>{if(!oneHandOn10()||!P||P.dead||!Z||Z.kind==='town')return;PT10.asT-=dt;PT10.skT-=dt;if(PT10.asT>0)return;PT10.asT=.12;if(P.busy>0||P.roll>0||P.whirl)return;
 const k0=P.load&&P.load[0];if(!k0)return;let rng=2.5;try{rng=Math.max(2.2,skillInst(k0).range||2.5);}catch(e){}const t=aimTarget(Math.min(14,rng+1.5));if(!t||!t.e||t.e.dead)return;
 /* hazır beceri: en uzun bekleme süreli olanı önce, mana %35 üstündeyse */if(PT10.skT<=0&&P.mp>ST.maxMp*.35){let best=-1,bc=-1;for(let i=1;i<5;i++){const k=P.load[i];if(!k||(P.cds[k]||0)>0)continue;const sk=SKILLS[k];if(!sk||sk.buff||sk.tags&&sk.tags.includes('move'))continue;const c=sk.cd||0;if(c>bc){bc=c;best=i;}}
  if(best>0){if(useSkill(best)!==false){PT10.skT=1.1;return;}}}
 useSkill(0);});
/* tek el modunda yalnız 3 acil buton: takla + 2 iksir */
function ohStrip10(){let s=$('#oh10');if(!s){s=document.createElement('button');s.id='oh10';s.className='dia';s.setAttribute('aria-label','Tek el modu');s.innerHTML='<b>1✕</b>';s.onclick=()=>{SET.oneHand10=!SET.oneHand10;saveSet();oriClass10();llPush(SET.oneHand10?'✕ Tek el modu: hareket sende, saldırı akıllı':'Tek el modu kapalı');};const mm=$('#mmw');if(mm)mm.appendChild(s);}s.classList.toggle('on9',!!SET.oneHand10);}
XTICK.push(()=>{if(document.body.classList.contains('mob'))ohStrip10();});
/* --- ayarlar: ekran yönü + tek el --- */
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Ekran yönü ${[['auto','Otomatik'],['land','Yatay kilitle'],['port','Dikey kilitle']].map(([v,n])=>`<button class="btn sm${(SET.ori10||'auto')===v?' pri':''}" data-ori10="${v}">${n}</button>`).join('')}</div>
 <div class="row">Dikeyde tek el modu <button class="btn sm${SET.oneHand10?' pri':''}" data-oh10="1">${SET.oneHand10?'Açık':'Kapalı'}</button><small style="opacity:.7">Beceri yayı gizlenir; hareket ettikçe en yakın düşmana otomatik saldırır, hazır beceriyi akıllıca kullanır. Takla ve iksirler kalır.</small></div></div>`;};}
document.addEventListener('click',e=>{const o=e.target.closest&&e.target.closest('[data-ori10]');if(o){SET.ori10=o.dataset.ori10;saveSet();oriApply10();renderPanel();return;}const h=e.target.closest&&e.target.closest('[data-oh10]');if(h){SET.oneHand10=!SET.oneHand10;saveSet();oriClass10();renderPanel();}});
/* --- sanal klavye açılınca giriş kutusu görünür kalsın --- */
document.addEventListener('focusin',e=>{const t=e.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA')&&document.body.classList.contains('mob'))setTimeout(()=>{try{t.scrollIntoView({block:'center',behavior:'smooth'});}catch(x){}},320);});
/* --- yön değişince yeniden kur: tuval, composer, HUD tek karede --- */
addEventListener('resize',()=>{try{resize();}catch(e){}});

/* Sol üstteki karakter kartına dokununca karakter (statlar + envanter) paneli açılır */
{const pl=document.getElementById('plate');if(pl)pl.addEventListener('click',e=>{if(e.target.closest('button,a,#s1btn'))return;if(typeof MODE!=='undefined'&&MODE!=='play')return;togglePanel('inv');});}
