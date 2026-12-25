/* ================= v1.5 · KÜL VE ÖFKE · 20 yönerge ================= */
try{LAYER.cackle=[['el_cackle',.85]];}catch(e){}
PERSIST.push('nem','ach5','title5','daily','rec5');
const V5={sprites:[],txc:{}};
function v5Spr(txt,col,sz){const k=txt+col;let tx=V5.txc[k];if(!tx){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.font='900 50px serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=6;g.strokeStyle='#000';g.strokeText(txt,32,34);g.fillStyle=col;g.fillText(txt,32,34);tx=V5.txc[k]=new THREE.CanvasTexture(c);}
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthTest:false}));s.scale.setScalar(sz||.9);s.renderOrder=999;return s;}
function v5Float(x,z,txt,col){try{const n0=DNS.length,l0=DNS[n0-1];DNC.v5f=col;/* renk WebGL sprite çizilmeden önce bilinsin (sonradan verilen renk sprite'a geçmiyordu) */dmgNum(x,z,txt,'v5f',false,1.2);const L=DNS[DNS.length-1];/* mobilde yazı süzülürse son hasar sayısının üstüne yazmasın */if(L&&L!==l0&&L.el){L.el.textContent=txt;L.el.style.color=col;L.el.style.fontWeight='900';L.el.style.letterSpacing='.06em';}}catch(e){}}
const ST5={exec:0,react:0,gob:0,nem:0,amb:0,chest:0,bounty:0,curse:0};
function v5c(k,n){ST5[k]=(ST5[k]||0)+(n||1);P.ach5=P.ach5||{d:{},c:{}};P.ach5.c[k]=(P.ach5.c[k]||0)+(n||1);}
function mobs(){return(ACTS[Z.act]&&ACTS[Z.act].mobs)||['ghoul'];}
function realDun(){return Z&&Z.kind==='dungeon'&&!Z.boss&&!Z.sefer&&!Z.kuyu;}
/* ---------- 1) Element reaksiyonları + 2) İnfaz ---------- */
{const _dh=dealHit;dealHit=function(e,s,m,o){if(!e||e.dead)return _dh.apply(this,arguments);const el=s&&s.sk&&s.sk.el;const A=e.ail||{};const now=performance.now();let rx=null;
 if(el&&P.lvl>=20&&!(e.rxT>now)){if(el==='fire'&&(A.frozen>0||A.frz>.2))rx='steam';else if(el==='cold'&&A.shock>0)rx='shard';else if(el==='light'&&A.ign>0)rx='plasma';}
 if(rx==='shard')m=(m||1)*1.8;const h0=e.hp;const r=_dh.call(this,e,s,m,o);
 try{if(rx){e.rxT=now+1000;v5c('react');STY5.add(20);
  if(rx==='steam'){v5Float(e.x,e.z,'BUHAR PATLAMASI','#fff2e0');flashFx(e.x,1,e.z,0xffffff,2.2,.35);smoke(e.x,.5,e.z,10,0xeeeeee,1.4,1);for(const f of Z.enemies)if(f!==e&&!f.dead&&dist(f.x,f.z,e.x,e.z)<3)_dh.call(this,f,s,.6,{fx:e.x,fz:e.z,kb:3,noLuck:1});sfx('boom');}
  if(rx==='shard'){v5Float(e.x,e.z,'KRİSTAL KIRILMA','#9fe8ff');sparks(e.x,1,e.z,[[.7,.9,1],[1,1,1]],18,5,.5,.08);sfx('shatter');}
  if(rx==='plasma'){v5Float(e.x,e.z,'PLAZMA ZİNCİRİ','#d0a0ff');let n=0,from=e;for(const f of Z.enemies.slice().sort((a,b)=>dist(a.x,a.z,e.x,e.z)-dist(b.x,b.z,e.x,e.z))){if(n>=3)break;if(f===e||f.dead||dist(f.x,f.z,e.x,e.z)>7)continue;n++;try{zapFx&&zapFx(from.x,1,from.z,f.x,1,f.z);}catch(_){}flashFx(f.x,1,f.z,0xc080ff,1,.2);_dh.call(this,f,s,.5,{noLuck:1});from=f;}sfx('zap');}}
  if(false&&!e.dead&&e.hp>0&&e.hp<e.max*.12&&e.rar<2&&!e.boss&&!e.lord&&!e.gob&&h0>e.hp){killEnemy(e,s,{dx:e.x-P.x,dz:e.z-P.z,big:1,over:1,el:el||'phys'});v5c('exec');STY5.add(25);hitstop(.04);shake(.18);
   sparks(e.x,1.1,e.z,[[1,.95,.8],[1,.6,.3]],12,6,.3,.07);v5Float(e.x,e.z,'İNFAZ','#ffd070');if(chance(.25))dropOrb(e.x,e.z,'life');}}catch(x){}return r;};}
/* ---------- 5) Stil sayacı ---------- */
const STY5={p:0,idle:0,best:0,rk:-1,el:null,add(n){
 this.p=Math.min(700,this.p+n);this.idle=0;
 // The recap measures the peak even if the meter is hidden or the player
 // leaves the floor before another frame has had a chance to draw.
 this.best=Math.max(this.best,styRank());
}};
const RKS=[['D',0,'#8a8a8a'],['C',60,'#7fe0ff'],['B',150,'#5fef6a'],['A',300,'#ffb040'],['S',500,'#ff4a6a']];
function styRank(){let r=0;for(let i=0;i<RKS.length;i++)if(STY5.p>=RKS[i][1])r=i;return r;}
XTICK.push(dt=>{if(!P||MODE!=='play')return;STY5.idle+=dt;if(STY5.idle>2)STY5.p=Math.max(0,STY5.p-dt*(18+STY5.p*.05));
 if(!STY5.el){STY5.el=document.createElement('div');STY5.el.id='sty5';STY5.el.innerHTML='<b></b><i><u></u></i><small></small>';document.body.appendChild(STY5.el);}
 const show=false,dv=show?'flex':'none';if(STY5.el.style.display!==dv)STY5.el.style.display=dv;/* her kare aynı değeri yazmasın */if(!show){STY5.rk=-1;return;}
 const r=styRank(),R0=RKS[r],nx=RKS[r+1];STY5.el.style.setProperty('--c',R0[2]);STY5.el.querySelector('b').textContent=R0[0];STY5.el.querySelector('u').style.width=(nx?(STY5.p-R0[1])/(nx[1]-R0[1])*100:100)+'%';STY5.el.querySelector('small').textContent='ganimet +%'+Math.round(r*6.25);
 if(r>STY5.rk&&STY5.rk>=0){STY5.el.classList.remove('up');void STY5.el.offsetWidth;STY5.el.classList.add('up');if(r===4){sfx('streak');document.body.classList.add('srank');setTimeout(()=>document.body.classList.remove('srank'),600);}}STY5.rk=r;});
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,d,el,k){const h0=P.hp;const r=_eh.apply(this,arguments);try{if(P.hp<h0)STY5.p*=.6;if(src&&src.t)P.lastKT={t:src.t,n:src.name||''};}catch(e){}return r;};}
{const _bm=bigMsg;bigMsg=function(t){try{if(/KUSURSUZ/.test(t))STY5.add(40);}catch(e){}return _bm.apply(this,arguments);};}
/* ---------- ortak öldürme kancası: stil, ganimet bonusu, hırsız, intikam, ödül, son vuruş ---------- */
const FST={t0:performance.now(),kills:0,maxHit:0,g0:0,best:null,f:0};
{const _ke=killEnemy;killEnemy=function(e,s,info){const was=e&&!e.dead;const r=_ke.apply(this,arguments);if(!was||!Z)return r;try{
 if(!e.summon){STY5.add(10);FST.kills++;}const bonus=(Z.curse?.4:0);if(Z.kind!=='town'&&!e.summon&&chance(bonus*.25))dropItem(makeGear(Math.max(1,Z.alvl||1),rollRarity(.4+(Z.curse?.4:0))),e.x+R(-.6,.6),e.z+R(-.6,.6));
 if(e.gob){v5c('gob');for(let i=0;i<8;i++)after(i*.06,()=>dropGold(R(20,40)*(1+Z.alvl*.4),e.x+R(-1.5,1.5),e.z+R(-1.5,1.5)));if(chance(.6))dropItem(makeGear(Z.alvl+1,3),e.x,e.z);if(chance(.25))dropItem(makeGear(Z.alvl+1,3),e.x+1,e.z);try{const k=S1();k.kr+=15;k.krT+=15;}catch(_){}bigMsg('KESE HIRSIZI DÜŞTÜ','#ffd070');sfx('coins');}
 if(e.nem){v5c('nem');dropItem(makeGear(Z.alvl+2,3),e.x,e.z);gainXp(Math.round(xpNeed(P.lvl)*.25));P.nem=null;bigMsg('İNTİKAM ALINDI','#ff4a3a');sfx('elitekill');}
 if(e.bounty){v5c('bounty');const left=Math.max(.3,1-Math.max(0,(performance.now()-e.bounty-90000)/90000));dropGold(Math.round(300*(1+Z.alvl*.3)*left),e.x,e.z);dropItem(makeGear(Z.alvl+1,chance(.3)?3:2),e.x+.6,e.z);try{const k=S1();k.kr+=Math.round(10*left);}catch(_){}bigMsg('ÖDÜL ALINDI','#ffd070');}
 const alive=Z.enemies.some(x=>!x.dead&&!x.summon);if(Z.kind!=='town'&&!P.dead&&((!alive&&Z.kind==='dungeon')||e.boss||e.lord)){SLOW=Math.max(SLOW||0,.6);try{cam.zoomT=.86;setTimeout(()=>{cam.zoomT=1;},700);}catch(_){}sfx('slam');document.body.classList.add('lastk');setTimeout(()=>document.body.classList.remove('lastk'),700);if(!alive&&Z.kind==='dungeon')setTimeout(()=>w1Title('KAT TEMİZLENDİ',Z.name||''),650);}
 }catch(x){}return r;};}
/* ---------- 3) Kül Hırsızı · 4) İntikamcı · 6) Lanet Sunağı · 7) Lanetli Sandık · 16) Kan Avı ---------- */
function nearFree(d0,d1){for(let i=0;i<20;i++){const a=R(0,6.28),d=R(d0,d1);const x=P.x+Math.cos(a)*d,z=P.z+Math.sin(a)*d;if(!blocked(x,z,.4))return{x,z};}return null;}
function v5Floor(z){if(!realDun())return;FST.t0=performance.now();FST.kills=0;FST.maxHit=0;FST.g0=P.gold;FST.best=null;FST.f=z.floor;STY5.p=STY5.idle=STY5.best=0;STY5.rk=-1;AMB5.n=0;AMB5.calm=0;
 setTimeout(()=>{if(Z!==z)return;
  if(false){const r=pick(z.rooms.slice(2))||z.rooms[1];const p=r&&randIn(z,r);if(p){const e=spawnEnemy(z,pick(mobs()),p.x,p.z,1,{});if(e){e.gob=performance.now();e.dmg=0;e.name='Kese Hırsızı';e.max*=2.2;e.hp=e.max;e.spd*=1.5;try{e.rig.root.traverse(m=>{if(m.material&&m.material.emissive){m.material=m.material.clone();m.material.emissive.setHex(0xffc040);m.material.emissiveIntensity=.6;}});}catch(_){}
   const sp=v5Spr('$','#ffd040',.9);sp.position.y=2.4;e.rig.root.add(sp);banner('Kese Hırsızı!','Altın torbalı bir hırsız katta · kaçmadan yakala');sfx('cackle');}}}
  if(P.nem&&z.floor>=P.nem.f){const p=pick(z.rooms.slice(2));const q=p&&randIn(z,p);if(q){const e=spawnEnemy(z,P.nem.t,q.x,q.z,2,{});if(e){e.nem=1;e.max*=1.6;e.hp=e.max;e.dmg*=1.25;e.name='İntikamcı '+(P.nem.n||'');e.champ=e.name;const sp=v5Spr('☠','#ff3a2a',1.1);sp.position.y=2.6;e.rig.root.add(sp);
   banner('Bir intikamcı seni arıyor',`Seni ${P.nem.f}. katta deviren ${P.nem.n} geri döndü`);sfx('bgrowl');}}}
  const el=z.enemies.filter(e=>!e.dead&&e.rar>=1&&!e.gob&&!e.nem&&!e.boss);if(el.length&&!ilkGece1093()){const b=pick(el);b.bounty=performance.now();const sp=v5Spr('☠','#ffd040',.9);sp.position.y=2.4;b.rig.root.add(sp);msg('<b style="color:#ffd070">☠ Kan Avı</b> · '+esc(b.name)+' ödüllü · 90 sn içinde tam ödül');}
  if(chance(.3)&&!isHand557(z)&&!ilkGece1093()&&(typeof KSF950==='undefined'||KSF950.yer(z,'curse5'))){/* elle kurulmuş ilk iki kata rastgele sunak düşmez */const s=z.start;const p=freeSpot(z,s.x+2,s.z+1);const g=new THREE.Group();const M=propMats();mesh(RG.box,M.stoneD||new THREE.MeshStandardMaterial({color:0x2a2030}),g,0,.5,0,1.1,1,1.1);const f=new THREE.Mesh(FXG.sph,new THREE.MeshBasicMaterial({color:0xb050ff}));f.scale.setScalar(.25);f.position.y=1.3;g.add(f);g.position.set(p.x,0,p.z);z.group.add(g);z.lights.push({x:p.x,y:1.6,z:p.z,c:0xb050ff,i:1,r:4});
   const C=pick([['Düşman canı +%35','hp'],['Düşman hızı +%20','spd'],['Düşman hasarı +%25','dmg']]);const it={kind:'curse5',x:p.x,z:p.z,r:1.8,label:'Lanet Sunağı · '+C[0]+' → ganimet +%40',g,act(){if(z.curse)return;z.curse=C[1];v5c('curse');for(const e of z.enemies){if(e.dead)continue;if(C[1]==='hp'){e.max*=1.35;e.hp*=1.35;}if(C[1]==='spd')e.spd*=1.2;if(C[1]==='dmg')e.dmg*=1.25;}f.material.color.setHex(0xff3050);sfx('phase');banner('Lanet kabul edildi',C[0]+' · bu kat ganimet +%40');z.inter.splice(z.inter.indexOf(it),1);}};z.inter.push(it);z.labels.push({x:p.x,y:2.2,z:p.z,t:'Lanet Sunağı',sub:C[0]});}
  if(false){const r=pick(z.rooms.slice(1));const p=r&&randIn(z,r);if(p){const g=new THREE.Group();mesh(RG.box,new THREE.MeshStandardMaterial({color:0x140c08,emissive:0x400a04,emissiveIntensity:.6}),g,0,.45,0,1.1,.9,.75);g.position.set(p.x,0,p.z);z.group.add(g);
   const it={kind:'cchest5',x:p.x,z:p.z,r:1.6,label:'Lanetli Sandık · 20 sn hayatta kal',g,act(){z.inter.splice(z.inter.indexOf(it),1);cchestRun(z,p,g);}};z.inter.push(it);z.labels.push({x:p.x,y:1.8,z:p.z,t:'Lanetli Sandık',sub:'dalga etkinliği'});}}
 },1800);}
{const _ef=enterFloor;enterFloor=function(){const pz=Z;try{if(pz&&pz.kind==='dungeon'&&FST.f===pz.floor&&!P.dead)recordFloor5();}catch(e){}const r=_ef.apply(this,arguments);try{if(Z!==pz)v5Floor(Z);}catch(e){console.warn(e);}return r;};}
XTICK.push(dt=>{if(!Z||!Z.enemies||!P)return;const now=performance.now();for(const e of Z.enemies){if(!e.gob||e.dead)continue;const d=dist(e.x,e.z,P.x,P.z);if(d<10){if(!e.seen)e.seen=now;const ax=d>.001?(e.x-P.x)/d:1,az=d>.001?(e.z-P.z)/d:0;moveEnt(e,ax*e.spd*1.25*dt,az*e.spd*1.25*dt,e.r);e.rig.root.position.set(e.x,0,e.z);e.face=Math.atan2(ax,az);if(chance(dt*3))dropGold(R(3,8),e.x,e.z);}
 if(e.seen&&now-e.seen>14000){e.dead=.001;e.gone=true;e.gob=0;smoke(e.x,.4,e.z,20,null,1.4,1.2);sfx('tele');msg('Kese Hırsızı kaçtı…');}}});
{const _pd=playerDie;playerDie=function(){const was=P.dead;const r=_pd.apply(this,arguments);try{if(!was&&P.dead&&P.lastKT&&Z&&Z.kind==='dungeon'){P.nem={t:P.lastKT.t,n:P.lastKT.n,f:Z.floor};if(typeof HASIM677!=='undefined')HASIM677.died();}}catch(e){}return r;};}
function cchestRun(z,p,g){let t=20,k0=FST.kills,dead=false;v5c('chest');sfx('b_seal');banner('Lanetli Sandık','20 saniye hayatta kal');const hud=document.createElement('div');hud.id='cch5';document.body.appendChild(hud);
 const iv=setInterval(()=>{if(Z!==z){clearInterval(iv);hud.remove();return;}if(P.dead)dead=true;t-=.5;hud.innerHTML=`<b>LANETLİ SANDIK</b> ${Math.ceil(t)} sn · öldürme ${FST.kills-k0}`;
  if(Math.round(t*2)%5===0&&t>1){for(let i=0;i<3;i++){const q=nearFree(4,7);if(q){const e=spawnEnemy(z,pick(mobs()),q.x,q.z,chance(.15)?1:0,{aggro:1});if(e)smoke(q.x,.3,q.z,6);}}}
  if(t<=0){clearInterval(iv);hud.remove();const n=FST.kills-k0;const m=dead?.5:1;z.group.remove(g);flashFx(p.x,1,p.z,0xffd070,3,.5);sfx('chest');shake(.4);
   const ni=Math.max(1,Math.round((2+n/4)*m));for(let i=0;i<ni;i++)after(i*.12,()=>dropItem(makeGear(z.alvl+1,rollRarity(.8)),p.x+R(-1.5,1.5),p.z+R(-1.5,1.5)));dropGold(Math.round(120*(1+z.alvl*.3)*m),p.x,p.z);try{S1().kr+=Math.round(n*m);}catch(_){}banner('Sandık patladı',n+' öldürme · '+ni+' eşya');}},500);}
/* ---------- 8) Kül Ruhu ---------- */
let WISP=null;SET.wisp=false;
XTICK.push(dt=>{if(!P||!Z||MODE!=='play'||!SET.wisp){if(WISP&&WISP.parent)WISP.parent.remove(WISP);return;}
 if(!WISP){WISP=new THREE.Group();const c=new THREE.Mesh(FXG.sph,new THREE.MeshBasicMaterial({color:0xffb060}));c.scale.setScalar(.13);const h=new THREE.Mesh(FXG.sph,new THREE.MeshBasicMaterial({color:0xff8030,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}));h.scale.setScalar(.32);WISP.add(c,h);WISP.userData={c,h,x:P.x,z:P.z,t:0,sc:0};}
 if(WISP.parent!==Z.group)Z.group.add(WISP);const U=WISP.userData;U.t+=dt;const tx=P.x-Math.sin(P.face||0)*.7+.5,tz=P.z-Math.cos(P.face||0)*.7;U.x=lerp(U.x,tx,1-Math.exp(-dt*5));U.z=lerp(U.z,tz,1-Math.exp(-dt*5));
 const low=P.hp<ST.maxHp*.3;const pulse=1+Math.sin(U.t*(low?12:3))*.15;WISP.position.set(U.x,1.9+Math.sin(U.t*2)*.15,U.z);U.h.scale.setScalar(.32*pulse);U.c.material.color.setHex(low?0xff3030:0xffb060);U.h.material.color.setHex(low?0xff2020:0xff8030);
 U.sc-=dt;if(U.sc<=0&&Z.ground){U.sc=.25;for(const o of Z.ground){if(o.kind==='item'||o.vy!=null)continue;if(dist(o.x,o.z,P.x,P.z)<7){o.x=lerp(o.x,P.x,.35);o.z=lerp(o.z,P.z,.35);if(o.g)o.g.position.set(o.x,o.g.position.y,o.z);}}}});
/* ---------- 9) Takla gölgeleri ---------- */
{let rt=0;XTICK.push(dt=>{if(!P||!(P.roll>0))return;rt-=dt;if(rt>0)return;rt=.04;const gold=P.pdBuff>0;try{ringFx(P.x,P.z,gold?0xffd070:0xbfe8ff,.25,.6,.3,.05,.6);if(PBUD>.5)flashFx(P.x,.7,P.z,gold?0xffe0a0:0xcfefff,.35,.22);}catch(e){}});}
/* ---------- 11) Saldırı uyarı ikonu ---------- */
let WARN5=0;{const _tl=tele;tele=function(o){const r=_tl.apply(this,arguments);try{if(o&&o.own==='e'&&o.src&&o.src.rig&&!o.src.dead&&WARN5<6&&dist(o.src.x,o.src.z,P.x,P.z)<16){const big=o.src.boss||o.src.lord;if(big&&o.src.w5>performance.now())return r;/* patronda tek ünlem, başının üstünde */if(big)o.src.w5=performance.now()+(o.delay||1)*1000;const sp=v5Spr('!',big?'#ff2a1a':'#ffd040',big?.95:.95);sp.position.y=big?2.05*(o.src.d&&o.src.d.sc||1.7)+.5:2.5;o.src.rig.root.add(sp);WARN5++;
 const t0=performance.now(),dl=(o.delay||1)*1000;const tick=()=>{const k=(performance.now()-t0)/dl;if(k>=1||o.src.dead){o.src.rig.root.remove(sp);WARN5--;return;}sp.scale.setScalar(.95*(1+.15*Math.sin(k*30)));requestAnimationFrame(tick);};tick();}}catch(e){}return r;};}
/* ---------- 12) Başarımlar ve unvanlar ---------- */
const ACH5=[['ilk','İlk Kan','100 düşman öldür',()=>P.kills>=100,'Çaylak'],['kasap','Kasap','2000 düşman öldür',()=>P.kills>=2000,'Kasap'],['infaz','Celladın Eli','50 infaz',()=>ac('exec')>=50,'Cellat'],['reak','Simyacı Savaşçı','30 element reaksiyonu',()=>ac('react')>=30,'Simyacı'],
 ['hirsiz','Hırsız Avcısı','Bir Kese Hırsızı yakala',()=>ac('gob')>=1,'Avcı'],['intikam','Kan Davası','Bir intikamcıyı öldür',()=>ac('nem')>=1,'Kinci'],['lord1','Taç Kıran','İlk Kat Lordu',()=>Object.keys(P.lords||{}).length>=1,'Taç Kıran'],['lord8','Lordların Kâbusu','8 Kat Lordu',()=>Object.keys(P.lords||{}).length>=8,'Kâbus'],
 ['kat10','Derinlere','10. kat',()=>(P.maxFloor||1)>=10,'Gezgin'],['kat30','Uçurum','30. kat',()=>(P.maxFloor||1)>=30,'Uçurum Yürüyüşçüsü'],['lvl25','Usta','Seviye 25',()=>P.lvl>=25,'Usta'],['lvl50','Efsane','Seviye 50',()=>P.lvl>=50,'Efsane'],
 ['sandik','Lanet Kırıcı','3 Lanetli Sandık',()=>ac('chest')>=3,'Lanet Kırıcı'],['lanet','Kumarbaz','5 lanet kabul et',()=>ac('curse')>=5,'Kumarbaz'],['odul','Ödül Avcısı','10 Kan Avı',()=>ac('bounty')>=10,'Ödül Avcısı'],['srank','Stil Ustası','S rütbesine çık',()=>STY5.best>=4||ac('srank')>=1,'Gösterişçi'],
 ['sezon','Fener Taşıyıcı','Sezon yolculuğunda 5 adım',()=>P.s1&&P.s1.cl&&P.s1.cl.length>=5,'Fener Taşıyıcı'],['sefer','Seferi','Bir Haftalık Sefer bitir',()=>P.sf&&P.sf.runs>=1,'Seferi'],['zengin','Hazine','50.000 altın biriktir',()=>P.gold>=50000,'Hazinedar'],['mitik','Mitik Dokunuş','Mitik eşya kuşan',()=>Object.values(P.eq||{}).some(i=>i&&i.rar>=5),'Mitik']];
function ac(k){return(P.ach5&&P.ach5.c&&P.ach5.c[k])||0;}
/* Otomatik başarım ödülü kapalıdır (eski her 2 sn callback koşulsuz dönüyordu); boş saat kurma. */
function achToast(A){const d=document.createElement('div');d.className='ach5';d.innerHTML=`<i>♛</i><div><small>BAŞARIM</small><b>${esc(A[1])}</b><span>${esc(A[2])} · unvan: ${esc(A[4])}</span></div>`;document.body.appendChild(d);sfx('myth');setTimeout(()=>d.classList.add('out'),2700);setTimeout(()=>d.remove(),3100);}
XP.ach5={t:'Başarımlar ve Unvanlar',html(){const D=(P.ach5&&P.ach5.d)||{};const n=Object.keys(D).length;return`<div class="oth"><small>${n}/${ACH5.length} başarım · seçili unvan: <b style="color:#ffd070">${esc(P.title5||'yok')}</b></small><div class="achg">${ACH5.map(A=>{const ok=!!D[A[0]];return`<button class="ach${ok?' ok':''}${P.title5===A[4]?' on':''}" ${ok?`data-ttl="${esc(A[4])}"`:'disabled'}><b>${ok?'♛':'⚿'} ${esc(A[1])}</b><small>${esc(A[2])}</small><i>${esc(A[4])}</i></button>`;}).join('')}</div></div>`;},
 bind(B){B.querySelectorAll('[data-ttl]').forEach(b=>b.onclick=()=>{P.title5=P.title5===b.dataset.ttl?null:b.dataset.ttl;save();renderPanel();});}};
/* Unvan #lvC'nin kardeşidir; bir saniyede bir yeni kardeş üretme. */
let titleHost5=null;
function titleOwned5(el,host){return el.parentNode===host||el.parentNode?.id==='lvC';}
function titleClear5(host){for(const e of host.querySelectorAll('.ttl5'))if(titleOwned5(e,host))e.remove();}
function titleTick5(){
 const c=document.getElementById('lvC'),host=c&&c.parentNode;
 if(titleHost5&&titleHost5!==host)titleClear5(titleHost5);titleHost5=host;
 if(!host)return;const v=P&&P.title5;let t=null;
 // Eski mükerrer kardeşleri ve artık seçilmeyen/önceki kahramanın unvanını da temizle.
 for(const e of host.querySelectorAll('.ttl5'))if(titleOwned5(e,host)){if(!v||t)e.remove();else t=e;}
 if(!v)return;
 if(!t){t=document.createElement('em');t.className='ttl5';}
 if(t!==c.nextSibling)host.insertBefore(t,c.nextSibling);
 const label='« '+v+' »';if(t.textContent!==label)t.textContent=label;
}
setInterval(titleTick5,1000);
/* ---------- 13) Günlük Mühür ---------- */
function dayKey(t){const d=new Date(t||Date.now());return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
function dailyReward230(){
 P.daily=P.daily||{last:'',st:0};const today=dayKey();
 if(P.daily.last===today)return false;
 const yest=dayKey(Date.now()-864e5);P.daily.st=P.daily.last===yest?P.daily.st+1:1;
 P.daily.last=today;const d=((P.daily.st-1)%7)+1;let rw;
 if(d===7){
  P.mats.keh=(P.mats.keh||0)+6;try{S1().kr+=40;}catch(_){}
  rw=T16('6 Kehanet Parçası + 40 Kül Kristali','6 Prophecy Fragments + 40 Ash Crystals');
 }else if(d===5){
  P.inv.push(makeGear(Math.max(2,P.lvl+1),3));rw=T16('Efsanevi eşya','Legendary item');
 }else if(d===3){
  P.cur.wis=(P.cur.wis||0)+8;P.gold+=400+P.lvl*20;rw=T16('8 parşömen + altın','8 scrolls + gold');
 }else{
  const g=300+P.lvl*25*d;P.gold+=g;rw='+'+g+' '+T16('altın','gold');
 }
 // The reward is already owned; no dismissal button or focus/input layer is needed.
 save();banner(T16('Günlük mühür','Daily seal'),T16(P.daily.st+'. gün','Day '+P.daily.st)+' · '+rw);sfx('chest');
 return true;
}
setTimeout(function dly(){
 if(MODE!=='play'||!P||document.getElementById('kmnew')||document.getElementById('s1intro')||(typeof busy14==='function'&&busy14())){
  setTimeout(dly,3000);return;
 }
 dailyReward230();
},5000);
/* ---------- 14) Kat rekorları (otomatik sonuç kartı yok) ---------- */
function recordFloor5(){const t=(performance.now()-FST.t0)/1000;if(t<8||FST.kills<3)return;
 const rec=P.rec5||(P.rec5={});const g=Math.max(0,P.gold-FST.g0),h=Math.round(FST.maxHit);
 if(FST.kills>(rec.k||0))rec.k=FST.kills;
 if(h>(rec.h||0))rec.h=h;
 if(g>(rec.g||0))rec.g=g;
}
{const _dh=dealHit;dealHit=function(e,s,m,o){const h0=e&&e.hp;const r=_dh.apply(this,arguments);try{if(e&&h0>e.hp){const d=h0-Math.max(0,e.hp);if(d>FST.maxHit&&d<1e9)FST.maxHit=d;}}catch(x){}return r;};}
/* ---------- 15) Seviye aurası ---------- */
// Four tapered arcs and compass studs, one draw with no additive bloom.
function marker384(){
 const v=[];
 function at(a,r){return [Math.cos(a)*r,Math.sin(a)*r,0];}
 for(let k=0;k<4;k++){
  const a=k*Math.PI/2;
  for(let j=0;j<10;j++){
   const x=a+.18+j*.121,y=x+.121;
   const r=.658+.042*Math.sin(j*Math.PI/10),s=.658+.042*Math.sin((j+1)*Math.PI/10);
   v.push(...at(x,.627),...at(x,r),...at(y,s),...at(x,.627),...at(y,s),...at(y,.627));
  }
  v.push(...at(a,.58),...at(a-.075,.66),...at(a,.74),...at(a,.58),...at(a,.74),...at(a+.075,.66));
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));return g;
}
let LVA=null,LVL5=0;const LVC=[0x8a7a6a,0xc87a3a,0xd0d8e0,0xffd060,0xff3a3a,0xe0b0ff,0x7ff0ff];
XTICK.push(dt=>{if(!P||!Z||!P.rig)return;const tier=Math.min(6,Math.floor((P.lvl||1)/10));if(!LVA){LVA=new THREE.Mesh(marker384(),new THREE.MeshBasicMaterial({color:LVC[0],transparent:true,opacity:.63,depthWrite:false}));LVA.rotation.x=-Math.PI/2;}
 if(LVA.parent!==Z.group)Z.group.add(LVA);LVA.material.color.setHex(tier?LVC[tier]:0xe4b980);LVA.position.set(P.x,.05,P.z);LVA.rotation.z=Math.PI/4;LVA.visible=!P.dead;if(tier>=3&&chance(dt*tier*1.5)&&PBUD>.5)sparks(P.x+R(-.5,.5),.1,P.z+R(-.5,.5),[[1,.8,.4]],1,1.2,.5,.05);
 if(LVL5&&P.lvl>LVL5){ringFx(P.x,P.z,LVC[tier],.4,4,.7);flashFx(P.x,1,P.z,LVC[tier],2,.4);}LVL5=P.lvl;});
/* ---------- 17) Kritik kesik ---------- */
{let lc=0;const _dn=dmgNum;dmgNum=function(x,z,v,type,crit){const r=_dn.apply(this,arguments);try{const now=performance.now();if(crit&&now-lc>330&&(SET.shkM==null||SET.shkM>0)){lc=now;const big=typeof v==='number'&&v>ST.maxHp*.2*3;const d=document.createElement('div');d.className='slash5'+(big?' big':'');d.style.setProperty('--a',(R(-35,35))+'deg');document.body.appendChild(d);setTimeout(()=>d.remove(),180);}}catch(e){}return r;};}
/* ---------- 18) Akıllı iksir ---------- */
if(SET.autoPot==null)SET.autoPot=document.body.classList.contains('mob');
{let c0=0,c1=0;XTICK.push(dt=>{if(!SET.autoPot||!P||P.dead||MODE!=='play'||!Z||Z.kind==='town')return;c0-=dt;c1-=dt;if(c0<=0&&P.hp<ST.maxHp*.25){c0=3;if(P.fl[0]>0)flask(0);else msg('<b style="color:#ff5a5a">Can iksiri bitti!</b>');}if(!ST.rage&&ST.maxMp&&c1<=0&&P.mp<ST.maxMp*.15&&P.fl[1]>0){c1=3;flask(1);}});}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row"><button class="btn sm${SET.autoPot?' pri':''}" data-v5="pot">Akıllı iksir: ${SET.autoPot?'açık':'kapalı'}</button></div></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-v5]');if(!b)return;if(b.dataset.v5==='pot')SET.autoPot=!SET.autoPot;if(b.dataset.v5==='wisp')SET.wisp=!SET.wisp;saveSet();renderPanel();});
/* ---------- 19) Pusu temposu ---------- */
const AMB5={calm:0,n:0,arm:0};
XTICK.push(dt=>{if(!realDun()||!P||P.dead||Z.curse==null&&false)return;if(typeof FLW!=='undefined'&&!FLW.near&&(P.lastHit||0)>3)AMB5.calm+=dt;else AMB5.calm=0;
 if(false&&AMB5.calm>7&&AMB5.n<3&&!AMB5.arm&&Z.enemies.some(e=>!e.dead)){AMB5.arm=1;AMB5.calm=0;shake(.25);sfx('bgrowl');msg('<b style="color:#ff8a5a">Gölgelerde bir şey kıpırdıyor…</b>');
  const z=Z;setTimeout(()=>{AMB5.arm=0;if(Z!==z||P.dead)return;AMB5.n++;const n=RI(3,5);for(let i=0;i<n;i++){const q=nearFree(5,8);if(!q)continue;const e=spawnEnemy(z,pick(mobs()),q.x,q.z,chance(.2)?1:0,{aggro:1,xpm:1.3});if(e){smoke(q.x,.3,q.z,8,0x201010,1.2,.8);}}v5c('amb');},800);}});
/* ---------- 20) Boss faz geçişi ---------- */
XTICK.push(()=>{if(!Z||!Z.enemies)return;for(const e of Z.enemies){if(e.dead||!(e.boss||e.lord)||!e.max)continue;const f=e.hp/e.max;e.ph5=e.ph5||0;const th=e.ph5===0?.66:e.ph5===1?.33:-1;if(th<0||f>th)continue;e.ph5++;
 SLOW=Math.max(SLOW||0,.8);sfx('roar');sfx('phase');shake(.9);ringFx(e.x,e.z,0xff3010,.5,9,.8);flashFx(e.x,1.5,e.z,0xff4020,3,.4);const d=dist(P.x,P.z,e.x,e.z)||1;if(d<7)moveEnt(P,(P.x-e.x)/d*2.6,(P.z-e.z)/d*2.6,.3);
 if(e.ph5===2){e.spd*=1.15;e.dmg*=1.1;}ph142(e.ph5===1?'II. FAZ':'SON FAZ');}});
