/* ================= Paket 1 · Dövüş, düşman ve zindan oynanışı (dov16) =================
   Tüm katmanlar mevcut fonksiyonları SARMALAR (en dış katman). Kare başına new yok; ek çizim çağrısı yalnız elitte rün halkası (elit başına 1).
   (R2 ile örtüşen F7/I39/F10/I34/I33/F18/Y8/Y10/D55 katmanları main'deki 99zzzzzz_r2.js'te; burada yalnız aşağıdakiler kalır)
   F3 düşman tonu + elit rün halkası · F5 kırılabilir parça havuzu + ödül tavanı · F13 risk sunağı · F16 kafes tüccarı · F11 üç unique etki */

/* ---------- F3 · Düşman tonu (kalıcı beyazlık) + elit rün halkası ---------- */
const TONE16={phys:0xb4a68c,fire:0x9a7c68,cold:0xa6b4c2,light:0xb2a8c4,poison:0x98a882,chaos:0xa08cac};
{const _em=enemyModel;enemyModel=function(e){const r=_em.apply(this,arguments);try{const G=e&&e.rig&&e.rig.gm;if(!G||G.t16)return r;G.t16=1;
 const plain=!(e.d.col&&e.d.col!==0xcfc3a8);const c=new THREE.Color(TONE16[e.d.el]||TONE16.phys);
 for(const m of G.mats){if(plain)m.color.multiply(c);if(m.roughness!=null)m.roughness=Math.max(m.roughness,.82);if(m.metalness!=null)m.metalness=Math.min(m.metalness,.15);}
 /* elitte tüm gövde parlaması yerine yalnız göz/çizgi tonu: kalıcı parlak siluet kalkar, hit-flash (0xffffff, .8) aynen kalır */
 if(G.eb){G.eb16=G.eb;for(const m of G.mats){if(m.emissive)m.emissive.setHex(G.eb);m.emissiveIntensity=.08;}G.lf=null;}}catch(x){}return r;};}
{const _gf=gmFlash;gmFlash=function(r,c){const G=r&&r.gm;const res=_gf.apply(this,arguments);try{if(G&&G.eb16&&c==null&&G.l16!==G.lf){G.l16=G.lf;for(const m of G.mats)m.emissiveIntensity=.08;}else if(G&&G.eb16&&c!=null)G.l16=null;}catch(x){}return res;};}
const RUNE16={geo:null};
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(e&&e.rar===2&&!e.boss&&typeof fxt13==='function'&&FX13.on){
 if(!RUNE16.geo)RUNE16.geo=new THREE.PlaneGeometry(1,1);const a=e.aff&&e.aff[0]&&ELITE[e.aff[0]];const col=a&&a.c?new THREE.Color(a.c):new THREE.Color(0xffd84a);
 const m=new THREE.Mesh(RUNE16.geo,new THREE.MeshBasicMaterial({map:fxt13('rune',0),color:col,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));
 m.rotation.x=-Math.PI/2;m.position.y=.04;const sc=1.9*(e.d.sc||1);m.scale.set(sc,sc,1);m.renderOrder=5;e.rig.root.add(m);e.rune16=m;}}catch(x){}return e;};}
XTICK.push(dt=>{if(!Z||!Z.enemies||!inDungeon())return;for(const e of Z.enemies){if(e.rune16){if(e.dead){if(e.rune16.visible){e.rune16.visible=false;}continue;}e.rune16.rotation.z+=dt*.6;}}});

/* ---------- F6 + C41 · Sürü rolleri: ön saf yuvaları, menzilli/destek mesafe, ezici ağır vuruş sonrası 1,2 sn kilit ---------- */
const SWARM16={t:0,slots:8};
XTICK.push(dt=>{SWARM16.t-=dt;if(SWARM16.t>0||!Z||!Z.enemies||!inDungeon()||P.dead)return;SWARM16.t=.2;
 const list=[];for(const e of Z.enemies){if(e.dead||!e.aggro||e.boss||isPuppet(e))continue;const ai=e.d.ai;e.sl16=null;if(ai==='ranged'||ai==='summoner'||ai==='exploder'||ai==='blink'||ai==='leaper'||ai==='charger')continue;
  const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<8)list.push([e,d,ai==='slammer'?0:ai==='flank'?2:1]);}
 if(list.length<3)return;list.sort((a,b)=>a[2]-b[2]||a[1]-b[1]);const used=new Array(SWARM16.slots).fill(0),N=SWARM16.slots,face=P.face||0;
 for(const[e]of list){let a=Math.atan2(e.x-P.x,e.z-P.z);/* ezici (kalkanlı ön saf) oyuncunun önüne yakın yuvayı tercih eder */
  if(e.d.ai==='slammer')a=lerp(a,face,.5);let s=((Math.round(a/(6.2832/N))%N)+N)%N;for(let k=0;k<N&&used[s];k++)s=(s+(k%2?k:-k)+N*2)%N;if(used[s])continue;used[s]=1;e.sl16=s*6.2832/N;}});
{const _ba=basicAI;basicAI=function(e,dt,d,dx,dz,slow){
 if(e.lock16>0){e.lock16-=dt;e.act=null;if(chance(dt*4))PA.emit(e.x+R(-.3,.3),1.9*(e.d.sc||1),e.z+R(-.3,.3),0,.3,0,.4,.08,[1,1,.6],0,0,0);return 0;}
 if(typeof ALT16!=='undefined'&&ALT16.fast>0)slow*=1.3;
 const ai=e.d.ai,wasSlam=e.act==='slam';const reach=e.d.reach*(e.d.sc||1)*(e.rar===2?1.1:1)+.3;let res;
 if(e.sl16!=null&&!e.act&&d>reach+.5&&d<8){const rr=reach*.85,sx=P.x+Math.sin(e.sl16)*rr,sz=P.z+Math.cos(e.sl16)*rr,gx=sx-e.x,gz=sz-e.z,gd=Math.hypot(gx,gz)||.001;
  res=_ba.call(this,e,dt,Math.max(gd,reach+.05),gx,gz,slow);e.face=Math.atan2(dx,dz);}
 else res=_ba.apply(this,arguments);
 /* C41: ezici telgraflı ağır vuruştan sonra 1,2 sn kilit (cezalandırma penceresi) */
 if(wasSlam&&!e.act&&ai==='slammer'&&!e.boss){e.lock16=1.2;}
 /* menzilli ve destek mesafeyi korur: yakına gelinince geri çekil + yana kay (kite) */
 if(!e.act&&(ai==='ranged'||ai==='summoner')&&!e.boss){const band=ai==='summoner'?7:4.6;if(d<band&&d>.01){const st=e.spd*slow*dt*.85;const sd=(e.t.charCodeAt(0)%2?1:-1);
  moveEnt(e,(-dx/d+dz/d*.45*sd)*st,(-dz/d-dx/d*.45*sd)*st,e.r);res=Math.max(res||0,e.spd);}}
 return res;};}

/* ---------- F5 · Kırılabilir: havuzlu parçalar (tek InstancedMesh, 1 çizim) + kat başına ödül tavanı ---------- */
const BRK16={n:24,im:null,p:[],cap:{gold:14,orb:4,cur:2,item:1},z:null,c:null};
function brkPool16(){if(BRK16.im&&BRK16.im.parent===scene)return BRK16.im;const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.12,.08,.1),new THREE.MeshStandardMaterial({color:0x6a4a2a,roughness:.9}),BRK16.n);
 im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);im.frustumCulled=false;const M=new THREE.Matrix4().makeScale(0,0,0);for(let i=0;i<BRK16.n;i++){im.setMatrixAt(i,M);BRK16.p[i]={t:0};}im.count=BRK16.n;scene.add(im);return BRK16.im=im;}
const BRKM16={m:new THREE.Matrix4(),q:new THREE.Quaternion(),e:new THREE.Euler(),v:new THREE.Vector3(),s:new THREE.Vector3()};
{const _bp=breakProp;breakProp=function(b){
 if(BRK16.z!==Z){BRK16.z=Z;BRK16.c={gold:0,orb:0,cur:0,item:0};}const C=BRK16.c,cap=BRK16.cap;
 /* ödül tavanı: aşan ödül türleri bu kırılmada geçici olarak kapatılır */
 const g0=dropGold,o0=dropOrb,c0=dropCur,i0=dropItem;
 dropGold=function(){if(C.gold>=cap.gold)return;C.gold++;return g0.apply(this,arguments);};dropOrb=function(){if(C.orb>=cap.orb)return;C.orb++;return o0.apply(this,arguments);};
 dropCur=function(){if(C.cur>=cap.cur)return;C.cur++;return c0.apply(this,arguments);};dropItem=function(){if(C.item>=cap.item)return;C.item++;return i0.apply(this,arguments);};
 try{_bp.apply(this,arguments);}finally{dropGold=g0;dropOrb=o0;dropCur=c0;dropItem=i0;}
 try{if(!LOW){brkPool16();BRK16.im.visible=true;let k=0;for(let i=0;i<BRK16.n&&k<6;i++){const p=BRK16.p[i];if(p.t>0)continue;k++;p.t=1.1;p.x=b.x;p.y=.4;p.z=b.z;p.vx=R(-2.5,2.5);p.vy=R(2,4.5);p.vz=R(-2.5,2.5);p.r=R(0,6);p.w=R(-9,9);}}}catch(x){}};}
XTICK.push(dt=>{const im=BRK16.im;if(!im)return;let any=0;const B=BRKM16;for(let i=0;i<BRK16.n;i++){const p=BRK16.p[i];if(!(p.t>0))continue;any=1;p.t-=dt;
 p.vy-=14*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;if(p.y<.04){p.y=.04;p.vy*=-.3;p.vx*=.6;p.vz*=.6;}p.r+=p.w*dt;
 const s=p.t>0?Math.min(1,p.t/.3):0;B.q.setFromEuler(B.e.set(p.r,p.r*.7,0));B.m.compose(B.v.set(p.x,p.y,p.z),B.q,B.s.set(s,s,s));im.setMatrixAt(i,B.m);}
 if(any||BRK16.dirty){im.instanceMatrix.needsUpdate=true;BRK16.dirty=any;}else if(im.visible)im.visible=false;});

/* ---------- F13 · Risk-ödül sunağı (kat başına en çok bir; koşu içinde bir kez seçilir) ---------- */
const ALT16={fast:0,luck:0,amb:0,ax:0,az:0,sp:0};
function altarOpen16(it){if(it.used)return;modal(`<div class="panel" style="max-width:420px;margin:auto;padding:16px;text-align:center"><h3 style="font-family:Cinzel,serif;color:#ffe0a8;margin:0 0 6px">Kanlı Sunak</h3>
 <p style="opacity:.85;margin:0 0 12px">Bir bedel öde, bir ödül al. Seçim bir kez yapılır.</p>
 <button class="btn" data-alt16="hiz" style="display:block;width:100%;margin:6px 0">ϟ <b>Hız Sunağı</b><br><small>60 sn: düşmanlar %30 hızlı · efsanevi şansın iki katı</small></button>
 <button class="btn" data-alt16="pusu" style="display:block;width:100%;margin:6px 0">⚔ <b>Pusu Sunağı</b><br><small>30 sn dalga dalga pusu · sonunda mühür sandığı</small></button>
 <button class="btn sm" data-alt16="no" style="margin-top:8px">Vazgeç</button></div>`,o=>{o.querySelectorAll('[data-alt16]').forEach(b=>b.onclick=()=>{const k=b.dataset.alt16;modalClose();if(k==='no')return;altarPick16(it,k);});});}
function altarPick16(it,k){if(it.used||Z!==it.zn16)return;it.used=true;it.label='Sunak sönmüş';try{if(it.g)it.g.traverse(m=>{if(m.material&&m.material.emissive)m.material.emissiveIntensity=.1;});}catch(e){}
 sfx('phase');shake(.3);ringFx(it.x,it.z,0xff3020,.3,4,.6);
 if(k==='hiz'){ALT16.fast=60;ALT16.luck=60;banner('Hız Sunağı','60 sn · düşmanlar hızlı, ganimet parlak');}
 else{ALT16.amb=30;ALT16.ax=it.x;ALT16.az=it.z;ALT16.sp=0;ALT16.z=Z;banner('Pusu Sunağı','30 sn dayan · mühür sandığı seni bekliyor');}}
XTICK.push(dt=>{if(ALT16.fast>0)ALT16.fast-=dt;if(ALT16.luck>0)ALT16.luck-=dt;
 if(ALT16.amb>0){if(Z!==ALT16.z||!inDungeon()){ALT16.amb=0;return;}ALT16.amb-=dt;ALT16.sp-=dt;const A=ACTS[Z.act];
  if(ALT16.amb>0&&ALT16.sp<=0&&Z.enemies.filter(e=>e.amb16&&!e.dead).length<10){ALT16.sp=3;const n=RI(2,3);for(let i=0;i<n;i++){const a=R(0,6.28),r=R(4,7),x=P.x+Math.sin(a)*r,z=P.z+Math.cos(a)*r;if(blocked(x,z,.4))continue;
   ringFx(x,z,0xff3030,.2,1.2,.5);after(.4,()=>{if(Z!==ALT16.z)return;const e=spawnEnemy(Z,pick(A.mobs),x,z,chance(.15)?1:0,{aggro:1});if(e)e.amb16=1;});}}
  if(ALT16.amb<=0){const z=ALT16.z;banner('Pusu bitti','Mühür sandığı açıldı');sfx('unique');try{addGuardChest(z,ALT16.ax,ALT16.az+1);}catch(e){}}}});
{const _rr=rollRarity;rollRarity=function(b){return _rr.call(this,(b||0)+(ALT16.luck>0&&inDungeon()?1:0));};}
{const _ev=evRoll;evRoll=function(){const r=_ev.apply(this,arguments);try{if(!inDungeon()||guestNet()||Z.boss)return r;const z=Z;after(1.6,()=>{if(Z!==z||z.alt16||!chance(.4))return;z.alt16=1;const rooms=z.rooms.slice(1);if(!rooms.length)return;const rm=pick(rooms);const p=randIn(z,rm,1.5);if(!p)return;
 inter(z,p.x,p.z,'alt16','Kanlı Sunak · bedel öde, ödül al',0x8a4936,function(){this.zn16=z;altarOpen16(this);},g=>legacyProp533(g,'altar'));});}catch(e){}return r;};}

/* ---------- F16 · Kafes olayı: kurtarılan bazen gezgin tüccardır (3 eşya, indirimli) ---------- */
{const _cg=EV.cage;EV.cage=function(z,x,y){const n0=z.inter.length;const r=_cg.apply(this,arguments);try{const it=z.inter.slice(n0).find(o=>o.kind==='cage');if(it&&chance(.5)){const a0=it.act;
 Object.defineProperty(it,'label',{get(){return this.used?'':'Kafes Tüccarı · bekçileri öldür, sonra aç';},configurable:true});
 it.act=function(){const was=this.used;const res=a0.apply(this,arguments);if(!was&&this.used)after(.8,()=>merchant16(x,y));return res;};}}catch(e){}return r;};}
function merchant16(x,y){const L=[];for(let i=0;i<3;i++){const it=makeGear(Z.alvl+1,i===0?3:2);L.push(it);}const pr=it=>Math.max(20,Math.round(itemValue(it)*2.5));
 const draw=()=>modal(`<div class="panel" style="max-width:440px;margin:auto;padding:16px"><h3 style="font-family:Cinzel,serif;color:#ffe0a8;margin:0 0 4px">Kafes Tüccarı</h3><p style="opacity:.8;margin:0 0 10px">“Kurtardın beni. Sana özel fiyat.” · Altın: ${P.gold}</p>
  ${L.map((it,i)=>it?`<div class="row" style="justify-content:space-between;gap:8px;margin:6px 0"><span class="${rarCls(it)}">${esc(it.name||it.base)}</span><button class="btn sm" data-mc16="${i}">${pr(it)} altın</button></div>`:'').join('')}
  <button class="btn sm" data-mc16="x" style="margin-top:8px">Kapat</button></div>`,o=>{o.querySelectorAll('[data-mc16]').forEach(b=>b.onclick=()=>{const k=b.dataset.mc16;if(k==='x'){modalClose();return;}const it=L[+k];if(!it)return;const c=pr(it);if(P.gold<c){msg('Altın yetmiyor');return;}
   P.gold-=c;L[+k]=null;dropItem(it,P.x+R(-.6,.6),P.z+R(-.6,.6));sfx('gold');draw();});});
 say('Kafes Tüccarı',['Kurtardın beni! Mallarıma bir bak — sana özel fiyat.'],'#ffe0a8');draw();}

/* ---------- F11 · Oynanışı değiştiren üç unique etki ---------- */
const U16={split:0,boom:0};
UEFF.ucbolun16={d:'Ateş mermilerin isabet edince üç küçük kora bölünür (bölünme bir kez).',hit(e,s){if(!s||s.split16||!s.sk||s.sk.a!=='proj'||!(s.pk&&s.pk.fire>0))return;const now=performance.now();if(now-U16.split<120||PROJ.length>70)return;U16.split=now;
 const s2=Object.assign({},s,{split16:1,pk:Object.assign({},s.pk)});for(const k in s2.pk)s2.pk[k]*=.35;const a0=Math.atan2(e.x-P.x,e.z-P.z);
 for(let i=-1;i<=1;i++)spawnProj({kind:'ember',x:e.x+Math.sin(a0)*.6,z:e.z+Math.cos(a0)*.6,y:1,ang:a0+i*.7,spd:11,life:.45,own:'p',s:s2,r:.22,pierce:0,bounce:0,mult:1});}};
UEFF.klonpat16={d:'Yardımcıların ölünce ya da süresi dolunca patlar ve etrafa hasar verir.',ally(a){if(!a||a.kind!=='minion')return;const now=performance.now();if(now-U16.boom<150)return;U16.boom=now;const s=uS();if(!s)return;
 fireBurst(a.x,.8,a.z,1.1);sfx('boom');hitArea(a.x,a.z,2.4,s,.9,{kb:4});}};
UEFF.mizrakiz16={d:'Delici (çizgi) saldırıların arkalarında 3 sn yanan bir iz bırakır.',cast(s){if(!s||!s.sk||s.sk.a!=='line'||Z.hazards.length>50)return;const f=P.face,len=(s.p&&s.p.len)||5;
 for(let i=1;i<=3;i++){const d=len*i/3.4,x=P.x+Math.sin(f)*d,z=P.z+Math.cos(f)*d;after(.05*i,()=>hazard({x,z,r:.75,t:3,s,mult:.22,own:'p',kind:'fire'}));}}};
UNI.push(
 {id:'n_bolun',slot:'weapon',base:'Buz Değneği',name:'Üç Kor Asası',mods:{spellP:40,fireP:35,ignite:15},fx:'ucbolun16',fl:'Bir kıvılcım, üç yangın.'},
 {id:'n_klon',slot:'amulet',base:'Kurt Dişi Kolye',name:'Kül Kardeşliği',mods:{minionP:35,life:30},fx:'klonpat16',fl:'Ölümleri bile işe yarar.'},
 {id:'n_mizrak',slot:'gloves',base:'Kuzgun Pençesi',name:'Yanık Yol',mods:{physP:25,fireP:20,aspd:6},fx:'mizrakiz16',fl:'Geçtiğin yol yanar.'});
{const _ka=killAlly;killAlly=function(a){const live=a&&Z&&Z.allies.indexOf(a)>=0;const r=_ka.apply(this,arguments);if(live)try{for(const u of uList())if(u.ally)u.ally(a);}catch(e){}return r;};}

/* ---------- C42 · Denge ayarı (tools/denge.py ölçümüne göre): taban türüne göre aşırı dayanıklı zırhlılar kısıldı, perde ortalamasının çok altındaki tazılar güçlendirildi ---------- */
const BAL16={wingarg12:[.68,1],rustknight12:[.58,1],chained12:[.6,1],whiteroot12:[.8,1],arbalist12:[.8,1],bonebeast12:[.67,1],lavahound12:[1.4,1.4],reaper12:[1.2,1.05],plague12:[1.15,1.1]};
for(const k in BAL16){const d=ENEMY[k];if(!d)continue;const[h,m]=BAL16[k];d.hp=Math.round(d.hp*h);d.dmg=Math.round(d.dmg*m*10)/10;}
