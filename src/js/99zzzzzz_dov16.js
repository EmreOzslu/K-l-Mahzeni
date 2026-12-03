/* ================= Paket 1 · Dövüş, düşman ve zindan oynanışı (dov16) =================
   Tüm katmanlar mevcut fonksiyonları SARMALAR (en dış katman). Kare başına new yok; ek çizim çağrısı yalnız elitte rün halkası (elit başına 1).
   F7 kusursuz kaçış · I39 iptal penceresi · F10 okunabilirlik · I34 tehlike alanı patlaması · I33 patron faz çubuğu/telgrafı · F18 imza sesler
   Y8 sınıf duruşları · Y10 2H'de kalkan gizli · D55 silaha özel saldırı eğrileri · F6/C41 sürü rolleri, kite, ezici kilidi
   F3 düşman tonu + elit rün halkası · F5 kırılabilir parça havuzu + ödül tavanı · F13 risk sunağı · F16 kafes tüccarı · F11 üç unique etki */
const DOV16={pdw:[.18,.25,.33],cap:150,capLow:90,can:.4};
if(SET.pdw16==null)SET.pdw16=1;
function pdw16(){return DOV16.pdw[SET.pdw16|0]||.25;}

/* ---------- F18 · İmza sesler (WebAudio sentezi, dosya yok) ---------- */
SYN10.legend16=function(){/* efsanevi düşüş: parlak çan + yükselen beşli + kuyruk yankısı */
 [784,1175,1568].forEach((f,i)=>tone(f,1.1-i*.2,'sine',.09-i*.02,null,i*.07,1));tone(392,1.4,'triangle',.05,null,0,1);nz(.5,6000,.04,6,9000,'highpass',.05);};
SYN10.unique16=function(){/* eşsiz düşüş: alçak gong + çan */tone(98,1.6,'sine',.12,92,0,1);[1046,1318,1568,2093].forEach((f,i)=>tone(f,.9,'triangle',.05,null,.12+i*.06,1));};
SYN10.crit16=function(){/* kritik: metalik "şing" (kısa) */tone(2637,.18,'square',.025,1760);tone(3520,.12,'sine',.04,null,.01);nz(.08,7000,.05,8,null,'highpass');};
SYN10.pdodge16=function(){/* kusursuz kaçış: zaman yavaşlar — aşağı süpürme + parıltı */tone(880,.3,'sine',.07,440);tone(1760,.22,'triangle',.04,null,.05,1);nz(.25,3000,.05,2,600,'bandpass');};
{const _sf=sfx;sfx=function(k){const r=_sf.apply(this,arguments);if(k==='crit')try{sfx('crit16');}catch(e){}return r;};}
{const _di=dropItem;dropItem=function(it,x,z){const r=_di.apply(this,arguments);try{if(it&&it.kind==='gear'&&inDungeon()){if(it.rar===4)sfx('unique16');else if(it.rar===3)sfx('legend16');}}catch(e){}return r;};}

/* ---------- F7 · Kusursuz kaçış: telgrafın son penceresinde takla → ≤60 ms duraksama + sonraki vuruş garantili kritik ---------- */
function perfect16(){PDC=1.2;P.pdCrit16=1;P.pdBuff=2.5;/* pdBuff: mevcut aura, karşı saldırı (66) ve altın halka (61) bunu okur */hitstop(.06);try{flashFx(P.x,1,P.z,0xbfefff,2,.18);ringFx(P.x,P.z,0xbfefff,.3,2.6,.4);bigMsg('KUSURSUZ KAÇIŞ','#bfefff');sfx('pdodge16');if(typeof styAdd==='function')styAdd(35);if(typeof stat==='function')stat('pdodge');}catch(e){}}
{const _dr=doRoll;doRoll=function(){const was=P.roll>0,x0=P.x,z0=P.z;const r=_dr.apply(this,arguments);
 try{if(!was&&P.roll>0){P.rollT16=performance.now();if(inDungeon()&&PDC<=0&&!NET.tg&&Z.tele){const w=pdw16();for(const o of Z.tele){if(o.own!=='e'||!(o.dmg>0))continue;const left=o.delay-o.t;if(left>=0&&left<=w&&teleHits(o,x0,z0,.3)){perfect16();break;}}}}}catch(e){}return r;};}
{const _ep=enemyHitPlayer;enemyHitPlayer=function(src,d,el,k){
 if(d===0&&k==='aoe')return;/* görsel telgraflar (hasarsız) */
 if(!NET.tg&&P.roll>0&&P.ifr>0&&!P.dead){if(inDungeon()&&PDC<=0&&(performance.now()-(P.rollT16||0))/1000<=pdw16())perfect16();return;}
 return _ep.apply(this,arguments);};}
/* ödül yalnız garantili kritik: eski katmanın (17_gfx) ×2 hasarı devre dışı, pdBuff aurası korunur */
{const _dh=dealHit;dealHit=function(e,s,m,o){let pb=P.pdBuff;if(!(pb>0))return _dh.apply(this,arguments);P.pdBuff=0;let b,forced=false;
 if(P.pdCrit16&&s&&!s.cosm&&e&&!e.dead&&!(o&&o.noLuck)){P.pdCrit16=0;pb=0;forced=true;b=P.buff.olum;P.buff.olum=1;}
 try{return _dh.apply(this,arguments);}finally{P.pdBuff=pb;if(forced){if(b===undefined)delete P.buff.olum;else P.buff.olum=b;}}};}
XTICK.push(()=>{if(P.pdCrit16&&!(P.pdBuff>0))P.pdCrit16=0;});
{const _sh=setHTML;setHTML=function(){const v=SET.pdw16|0;return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Vuruş · kusursuz kaçış penceresi ${['Dar','Normal','Geniş'].map((n,i)=>`<button class="btn sm${v===i?' pri':''}" data-pdw16="${i}">${n}</button>`).join('')}</div><small style="opacity:.7">Telgrafın son ${Math.round(pdw16()*1000)} ms'sinde takla atarsan sonraki vuruşun kritik olur.</small></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-pdw16]');if(!b)return;SET.pdw16=+b.dataset.pdw16;saveSet();b.parentNode.querySelectorAll('[data-pdw16]').forEach(x=>x.classList.toggle('pri',x===b));});

/* ---------- I39 · İptal penceresi: vuruş çıktıktan sonra toparlanmanın son %40'ında BAŞKA beceri anında başlar ---------- */
{const _us=useSkill;useSkill=function(i){
 try{const key=P.load&&P.load[i];if(key&&P.busy>0&&!P.pend&&P.busyMax16>0&&key!==P.lastSk16&&P.busy<=P.busyMax16*DOV16.can&&!P.dead&&!(P.roll>0)&&!P.whirl&&!P.leap&&!P.dashS&&!(typeof CHG10!=='undefined'&&CHG10.on)){
  const b=P.busy;P.busy=0;const r=_us.apply(this,arguments);if(r===false){P.busy=b;return r;}P.busyMax16=P.busy;P.lastSk16=key;return r;}}catch(e){}
 const r=_us.apply(this,arguments);if(r!==false&&P.busy>0){P.busyMax16=P.busy;P.lastSk16=P.load&&P.load[i];}return r;};}

/* ---------- F10 · Okunabilirlik: telgraf her şeyin üstünde; kalabalıkta efekt tavanı; minyon efektleri saydam ---------- */
let MINI16=0;
{const _tl=tele;tele=function(o){const r=_tl.apply(this,arguments);try{const ord=o.own==='e'?960:940;o.g.renderOrder=ord;o.g.traverse(m=>{if(m.material){m.material.depthTest=false;m.material.depthWrite=false;}m.renderOrder=ord;});
 if(o.own==='e'&&o.dmg>0&&!o.vis16){const prev=o.onRes;o.onRes=function(){if(prev)prev.apply(this,arguments);teleBurst16(o);};}}catch(e){}return r;};}
{const _af=addFx;addFx=function(mesh,life,upd){
 if(MINI16&&mesh){if(upd){const u=upd;upd=function(m,k,dt){u(m,k,dt);m.traverse(x=>{const t=x.material;if(t&&t.opacity!=null&&t.opacity!==t.userData.o16){t.opacity*=.45;t.userData.o16=t.opacity;}});};}else mesh.traverse(x=>{if(x.material&&x.material.opacity!=null){x.material.transparent=true;x.material.opacity*=.45;}});}
 const cap=(LOW||(typeof FGOV!=='undefined'&&FGOV.lv>=3))?DOV16.capLow:DOV16.cap;
 if(fxl.length>=cap){for(let i=0;i<fxl.length;i++){const f=fxl[i];if(f.life>0&&f.mesh&&f.mesh.material){f.life=0;break;}}}/* yalnız görsel efekt; Object3D zamanlayıcıları (kapak açma vb.) dokunulmaz */
 return _af.call(this,mesh,life,upd);};}
{const _ua=updateAllies;updateAllies=function(){MINI16=1;try{return _ua.apply(this,arguments);}finally{MINI16=0;}};}

/* ---------- I34 · Tehlike alanı: dolan kırmızı çember biter bitmez patlar (sınırlı) ---------- */
const TB16={n:0,t:0};
function teleBurst16(o){const now=performance.now();if(now-TB16.t>500){TB16.t=now;TB16.n=0;}if(TB16.n++>=6)return;
 const col=o.col||0xff3020,r=o.shape==='circle'?o.r:o.shape==='ring'?o.r:Math.min(3,(o.r||o.len||2)*.6);
 try{ringFx(o.x,o.z,col,r*.4,r*1.15,.32,.07,.8);if(o.shape==='circle'&&!LOW)flashFx(o.x,.25,o.z,col,Math.min(2.4,r*.8),.16);}catch(e){}}

/* ---------- I33 · Patron: faz çubuğu (eşikler %50 ve %22) + faz geçişindeki itmeye telgraf ---------- */
(function(){const st=document.createElement('style');st.textContent='#bb .hb{position:relative}#bb .ph16{position:absolute;top:-2px;bottom:-2px;width:2px;background:#ffe0a8;box-shadow:0 0 4px #000;opacity:.85;display:none}#bb.boss .ph16{display:block}#bb .pl16{font:700 11px Cinzel,serif;color:#ffe0a8;letter-spacing:.12em;text-shadow:0 1px 2px #000;display:none;margin-top:2px}#bb.boss .pl16{display:block}#bb .ph16.done{background:#5a3a2a;opacity:.6}';document.head.appendChild(st);})();
const BB16={k:'',e:null};
XTICK.push(()=>{const bb=document.getElementById('bb');if(!bb||!bb.classList.contains('boss'))return;const e=Z&&Z.bossE;if(!e)return;
 const hb=bb.querySelector('.hb');if(hb&&!hb.querySelector('.ph16')){hb.insertAdjacentHTML('beforeend','<i class="ph16" style="left:50%"></i><i class="ph16" style="left:22%"></i>');bb.insertAdjacentHTML('beforeend','<div class="pl16"></div>');}
 const k=(e.ph3?3:e.ph2?2:1)+'';if(k===BB16.k&&BB16.e===e)return;BB16.k=k;BB16.e=e;const pl=bb.querySelector('.pl16');if(pl)pl.textContent='FAZ '+['I','II','III'][+k-1];
 const ts=bb.querySelectorAll('.ph16');if(ts[0])ts[0].classList.toggle('done',!!e.ph2);if(ts[1])ts[1].classList.toggle('done',!!e.ph3);});
{const _bp=bossPhase;bossPhase=function(e,n){try{const t=tele({shape:'circle',x:e.x,z:e.z,r:6,delay:1.1,dmg:0,el:'phys',own:'e',src:null,col:n===3?0xff2010:0xff8030});if(t)t.vis16=1;}catch(x){}return _bp.apply(this,arguments);};}

/* ---------- Y8 · Sınıf duruşları · Y10 · 2H'de kalkan gizli · D55 · silaha özel saldırı eğrileri ---------- */
const POSE16={on:true,
 /* göğüs-yerel hedefler: R sağ el, L sol el, d silah yönü, ln öne eğilme. c=savaş, r=rahat */
 cadi:{wand:{c:{R:[.2,.27,.3],L:[-.22,.3,.3],d:[.05,.45,1],ln:.08},r:{R:[.2,.04,.12],d:[0,-.55,1],ln:.02}},
       staff:{c:{R:[.27,.1,.16],L:[-.22,.3,.32],d:[0,1,.12],ln:.08},r:{R:[.27,.04,.1],d:[0,1,.06],ln:.02}},
       orb:{c:{L:[-.16,.3,.32],R:[.21,.28,.3],ln:.08},r:{L:[-.18,.12,.2],ln:.02}}},
 rahip:{wand:{c:{R:[.1,.34,.28],L:[-.14,.26,.28],d:[-.45,.7,.55],ln:.05},r:{R:[.18,.1,.14],L:[-.16,.2,.22],d:[0,-.4,1],ln:.02}},
        staff:{c:{R:[.08,.32,.3],L:[-.14,.26,.28],d:[-.35,.85,.4],ln:.05},r:{R:[.24,.06,.12],L:[-.16,.2,.22],d:[0,1,.08],ln:.02}}},
 arbalet:{xbow:{r:{R:[.16,.22,.26],L:[-.12,.42,.3],d:[-.55,.55,.6],ln:0}}},
 two:{great:1,axe:1,hammer:1,scythe:1},q:new THREE.Quaternion(),q2:new THREE.Quaternion()};
function bookOf16(r){if(r.book16)return r.book16;const g=new THREE.Group();const cov=new THREE.MeshStandardMaterial({color:0x4a0a12,roughness:.85});const pg=new THREE.MeshStandardMaterial({color:0xd8ccb0,roughness:.95});
 const b=new THREE.Mesh(new THREE.BoxGeometry(.13,.03,.17),cov);const p=new THREE.Mesh(new THREE.BoxGeometry(.12,.024,.16),pg);p.position.x=.006;g.add(b,p);g.rotation.set(-.6,0,1.25);g.position.set(-.02,-.06,.04);r.handL.add(g);return r.book16=g;}
function ikMix16(r,arm,elb,T,w){const x=arm.rotation.x,y=arm.rotation.y,z=arm.rotation.z,e=elb.rotation.x;ik10(r,arm,elb,T);
 arm.rotation.set(x+(arm.rotation.x-x)*w,y+(arm.rotation.y-y)*w,z+(arm.rotation.z-z)*w);elb.rotation.x=e+(elb.rotation.x-e)*w;}
function lockW16(r,W,d,w){if(!W||!d||w<=.01)return;dirQ15(d,POSE16.q2);if(chainQ15(r,W.parent,POSE16.q)){POSE16.q.invert().multiply(POSE16.q2);W.quaternion.slerp(POSE16.q,w);}}
/* D55: hazırlık–darbe–takip eğrisi (t 0..1). Ağır silah ağırlığı kalçadan aktarır. */
const SW16={heavy:{a:.32,s:.46,amp:1},one:{a:.2,s:.34,amp:.6},dagger:{a:.14,s:.26,amp:.45},mace:{a:.26,s:.4,amp:.8}};
function swCurve16(t,c){if(t<c.a)return -smooth(t/c.a);if(t<c.s){const k=(t-c.a)/(c.s-c.a);return -1+2.1*(1-Math.pow(1-k,3));}return 1.1*(1-smooth((t-c.s)/(1-c.s)));}
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);if(!POSE16.on||!r||!r.knee10||!dt)return;try{
 const m=r.wm10,two=!!POSE16.two[m];
 /* Y10: iki elli silahta (ve yay/arbalette) şövalye kalkanı görünmez */
 if(r.shield){const hide=two||m==='bow'||m==='xbow';if(r.shield.visible===hide)r.shield.visible=!hide;}
 /* D55: yakın dövüş saldırısında silah türüne göre gövde eğrisi */
 if(s&&s.act&&s.actDur>0&&m&&!r.roll10&&!/^(shoot|xfire|cast)$/.test(s.act)&&m!=='bow'&&m!=='xbow'&&m!=='wand'&&m!=='staff'&&m!=='orb'){
  const c=two?SW16.heavy:m==='dagger'?SW16.dagger:m==='mace'?SW16.mace:SW16.one;const t=clamp(s.actT/s.actDur,0,1);const v=swCurve16(t,c)*c.amp,env=Math.min(1,t/.06,(1-t)/.12);const k=v*env;
  r.chest.rotation.x+=k*.16;r.chest.rotation.y+=-k*.22;r.hips.rotation.y+=-k*.1;
  if(two||m==='mace'){const p=Math.max(0,k);r.body.position.y-=p*.035;r.kneeL.rotation.x+=p*.32;r.kneeR.rotation.x+=p*.18;r.legL.rotation.x-=p*.18;}}
 /* Y8: sınıf duruşu (yalnız yerel kahraman) */
 const local=typeof P!=='undefined'&&P&&r===P.rig;if(!local||!r.weapon||P.roll>0||r.roll10)return;
 const set=POSE16[P.cls]&&POSE16[P.cls][m];const st=r.p16||(r.p16={cb:0,act:0});
 const cbT=typeof combat15==='function'?combat15(r,dt):0,act=s&&s.act?1:0;const chg=typeof CHG10!=='undefined'&&CHG10.on;
 st.cb+=(cbT-st.cb)*(1-Math.exp(-dt/.13));st.act+=(act-st.act)*(1-Math.exp(-dt/.05));
 const spd=clamp((s&&s.spd||0)/2.4,0,1),still=1-spd;
 if(P.cls==='rahip'&&(m==='wand'||m==='staff')){const b=bookOf16(r);if(!b.visible)b.visible=true;}else if(r.book16&&r.book16.visible)r.book16.visible=false;
 /* avcı: savaşta yay sol elde aşağıda, hafif çömelik (durunca) */
 if(P.cls==='avci'&&m==='bow'){const w=st.cb*(1-st.act)*still;if(w>.01){r.legL.rotation.x-=.22*w;r.legR.rotation.x-=.16*w;r.kneeL.rotation.x+=.42*w;r.kneeR.rotation.x+=.34*w;r.body.position.y-=.035*w;r.chest.rotation.x+=.12*w;}return;}
 if(!set||chg)return;
 const wC=st.cb*(1-st.act),wR=(1-st.cb)*(1-st.act);
 for(const[pp,w]of[[set.c,wC],[set.r,wR]]){if(!pp||w<=.01)continue;const ww=w*(m==='xbow'?1:(.55+.45*still));
  if(pp.R)ikMix16(r,r.armR,r.elbowR,pp.R,ww);if(pp.L)ikMix16(r,r.armL,r.elbowL,pp.L,ww);if(pp.ln)r.chest.rotation.x+=pp.ln*w;
  if(pp.d&&r.weapon.parent===r.handR)lockW16(r,r.weapon,pp.d,ww);
}
 /* boş el: yarı açık büyü jesti (parmak yok; bilek hafif yukarı) */
 if(P.cls==='cadi'&&r.handL&&m!=='orb')r.handL.rotation.x=-.5*wC;
 }catch(e){if(!r.err16){r.err16=1;console.warn('pose16',e);}}};}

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
 <button class="btn" data-alt16="hiz" style="display:block;width:100%;margin:6px 0">⚡ <b>Hız Sunağı</b><br><small>60 sn: düşmanlar %30 hızlı · efsanevi şansın iki katı</small></button>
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
 inter(z,p.x,p.z,'alt16','Kanlı Sunak · bedel öde, ödül al',0xff3020,function(){this.zn16=z;altarOpen16(this);});});}catch(e){}return r;};}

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
