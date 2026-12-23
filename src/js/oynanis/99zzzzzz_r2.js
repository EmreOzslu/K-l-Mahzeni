/* ================= R2 · Dövüş hissi =================
   Y8  sınıf duruşları (asa/değnek/yay/arbalet; rahipte kitap): savaşta/dışında iki duruş, ~0,4 sn harman. grip15'in dışında son katman.
   Y10 iki elli silahta kalkan gizlenir.
   Maliyet: yalnız kahraman iskeleti (knee10), yerel kahramanda; kare başına birkaç kuaterniyon çarpımı, yeni nesne yok. */
const R2={on:true,
 q:new THREE.Quaternion(),q2:new THREE.Quaternion(),vv:new THREE.Vector3(),
 /* göğüs-yerel eller [x,y,z] ve namlu yönü d; c=savaşta, r=rahat; L=boş el hedefi (yoksa serbest), lean=göğüs öne eğimi, cr=çömelme (diz) */
 S:{
  'cadi:staff':{c:{R:[.24,.06,.22],d:[.05,1,.12],L:[-.13,.3,.46],lean:.09},r:{R:[.23,.04,.14],d:[.03,1,.04],L:null,lean:0}},
  'cadi:wand':{c:{R:[.16,.26,.36],d:[-.1,.5,.85],L:[-.14,.3,.46],lean:.08},r:{R:[.17,.1,.2],d:[0,-.7,.6],L:null,lean:0}},
  'rahip:staff':{c:{R:[.13,.26,.34],d:[-.12,1,.3],L:[-.12,.36,.34],lean:.04},r:{R:[.2,.08,.2],d:[.02,1,.06],L:null,lean:0}},
  'rahip:wand':{c:{R:[.15,.27,.34],d:[-.1,.55,.8],L:[-.12,.36,.34],lean:.04},r:{R:[.17,.1,.2],d:[0,-.7,.6],L:null,lean:0}},
  'arbalet:xbow':{c:{R:[.12,.3,.26],d:[-.35,.5,.8],L:[-.08,.34,.44],lean:.03},r:{R:[.14,.12,.22],d:[-.2,.15,.95],L:[-.02,.2,.4],lean:0}}},
 cr:{bow:{c:.26,lean:.15},xbow:{c:.08,lean:0}}};
function r2Key(r){const w=r.wm10;if(!w)return null;const c=r.cls10||'';return R2.S[c+':'+w]||null;}
/* rahibe (rahip kadın): aynı duruş */
R2.S['rahibe:staff']=R2.S['rahip:staff'];R2.S['rahibe:wand']=R2.S['rahip:wand'];
/* Rahip kitabı: sol elde küçük kitap (iki kutu; paylaşılan geometri/malzeme) */
let R2BK=null;
function r2Book(r){if(r.book2||LOW||!r.handL)return;if(!R2BK){const cv=new THREE.MeshLambertMaterial({color:0x5a1418}),pg=new THREE.MeshLambertMaterial({color:0xe8dcc0}),g1=new THREE.BoxGeometry(.2,.04,.26),g2=new THREE.BoxGeometry(.18,.034,.24);R2BK={cv,pg,g1,g2};}
 const g=new THREE.Group();const a=new THREE.Mesh(R2BK.g1,R2BK.cv);const b=new THREE.Mesh(R2BK.g2,R2BK.pg);b.position.y=.002;g.add(a,b);g.position.set(0,-.06,.1);g.rotation.set(-.5,0,.15);r.handL.add(g);r.book2=g;}
{const _ar=animRig;animRig=function(r,dt,s){
 if(r&&r.r2&&r.weapon&&r.handR&&r.weapon.parent===r.handR&&r.r2.on)r.weapon.rotation.set(r.weapon.userData.rx10||0,0,0);
 _ar.apply(this,arguments);
 if(!R2.on||!r||!r.knee10||!dt||!r.wm10)return;
 try{
  const wm=r.wm10;
  /* Y10: iki elli silahta kalkan yok */
  if(r.shield)r.shield.visible=!GRIP15.two[wm]&&EPIC266.hand(r)===null;
  const local=typeof P!=='undefined'&&P&&r===P.rig;if(LOW&&!local)return;
  const K=r2Key(r),cw=R2.cr[wm];if(!K&&!cw)return;
  const st=r.r2||(r.r2={cb:0,act:0,on:1});
  if(r.cls10==='rahip'||r.cls10==='rahibe')r2Book(r);
  const cbT=combat15(r,dt),act=s&&s.act&&!r.roll10?1:0;
  st.cb+=(cbT-st.cb)*(1-Math.exp(-dt/.13));st.act+=(act-st.act)*(1-Math.exp(-dt/.05));
  const wa=1-st.act,cb=st.cb;
  if(cw){/* yay/arbalet: savaşta hafif çömelme + gövde eğimi (kol IK'sini 94_grip10 yapıyor) */
   const k=cw.c*cb*wa;if(k>.005){r.kneeL.rotation.x+=k;r.kneeR.rotation.x+=k*.8;r.hips.position.y-=.32*(1-Math.cos(k))*.9;r.chest.rotation.x+=cw.lean*cb*wa;}}
  if(!K||wa<.01||r.weapon.parent!==r.handR)return;
  const G=GRIP15,lerp1=(a,b)=>a+(b-a)*cb;
  const C=K.c,Rl=K.r;
  const R=[lerp1(Rl.R[0],C.R[0]),lerp1(Rl.R[1],C.R[1]),lerp1(Rl.R[2],C.R[2])];
  const sv=[r.armR.rotation.x,r.armR.rotation.y,r.armR.rotation.z,r.elbowR.rotation.x,r.armL.rotation.x,r.armL.rotation.y,r.armL.rotation.z,r.elbowL.rotation.x];
  const sp=clamp((s.spd||0)/2.4,0,1);R[1]+=Math.sin(r.ph||0)*.02*sp;
  ik10(r,r.armR,r.elbowR,R);
  const L=(a,b)=>a+(b-a)*wa;
  r.armR.rotation.set(L(sv[0],r.armR.rotation.x),L(sv[1],r.armR.rotation.y),L(sv[2],r.armR.rotation.z));r.elbowR.rotation.x=L(sv[3],r.elbowR.rotation.x);
  /* boş el: yalnız savaşta hedefe (rahat durumda serbest salınım) */
  const wl=C.L?cb*wa:0;
  if(wl>.01){ik10(r,r.armL,r.elbowL,C.L);const l2=(a,b)=>a+(b-a)*wl;
   r.armL.rotation.set(l2(sv[4],r.armL.rotation.x),l2(sv[5],r.armL.rotation.y),l2(sv[6],r.armL.rotation.z));r.elbowL.rotation.x=l2(sv[7],r.elbowL.rotation.x);}
  const ln=C.lean*cb*wa;if(ln)r.chest.rotation.x+=ln;
  /* namlu yönü */
  const dd=[lerp1(Rl.d[0],C.d[0]),lerp1(Rl.d[1],C.d[1]),lerp1(Rl.d[2],C.d[2])];
  dirQ15(dd,G.q2);if(chainQ15(r,r.weapon.parent,G.q)){G.q.invert().multiply(G.q2);r.weapon.quaternion.slerp(G.q,wa);}
 }catch(e){if(!R2.err){R2.err=1;console.warn('r2',e);}}};}

/* ================= F18 · İmza sesler (jsfxr tarzı, dosya yok: parametre → PCM, ilk çalışta üretilir ve önbelleğe alınır) ================= */
const SX2={buf:{},
 /* w:0 kare 1 testere 2 sinüs 3 gürültü · f:Hz · r:oktav/sn eğim · vd/vs:vibrato derinlik/hız · a/s/d:atak/süre/sönüm sn · lp:alçak geçiren (0..1) · am/at:t sn'de frekans çarpanı · del:gecikme · v:ses */
 P:{
  legend:[{w:2,f:1318,vd:.004,vs:6,a:.004,s:.05,d:1.5,v:.2,del:0},{w:2,f:1976,vd:.003,vs:7,a:.004,s:.04,d:1.3,v:.15,del:.11},{w:2,f:2637,vd:.003,vs:7,a:.004,s:.04,d:1.5,v:.13,del:.22},{w:2,f:659,a:.01,s:.1,d:1.2,v:.13,del:0},{w:2,f:3951,a:.002,s:.01,d:.7,v:.06,del:.22}],
  crit:[{w:1,f:1100,r:-3,a:.001,s:.02,d:.16,v:.18,lp:.8},{w:3,f:0,a:.001,s:.005,d:.07,v:.2,lp:.9},{w:0,duty:.3,f:150,r:-1.5,a:.001,s:.03,d:.12,v:.1,lp:.4},{w:2,f:2400,a:.001,s:.01,d:.35,v:.07,del:.02}],
  thud:[{w:2,f:95,r:-1.4,a:.002,s:.04,d:.28,v:.5},{w:3,f:0,a:.001,s:.01,d:.12,v:.22,lp:.92},{w:1,f:60,r:-.8,a:.002,s:.02,d:.2,v:.12,lp:.7}]},
 /* üretim dilimlenir: 1024 örnekte bir durur, bütün ses tek karede üretilip takılma yapmaz */
 *uret(name){const L=SX2.P[name],sr=AU.ctx.sampleRate;let tot=0;for(const p of L)tot=Math.max(tot,(p.del||0)+p.a+p.s+p.d);
  const buf=AU.ctx.createBuffer(1,Math.ceil(tot*sr),sr),o=buf.getChannelData(0);
  for(const p of L){const i0=Math.floor((p.del||0)*sr),n=Math.floor((p.a+p.s+p.d)*sr);let ph=0,lp=0;
   for(let i=0;i<n&&i0+i<o.length;i++){if((i&1023)===1023)yield;const t=i/sr;let f=(p.f||0)*Math.pow(2,(p.r||0)*t)*(1+(p.vd||0)*Math.sin(6.2832*(p.vs||0)*t));
    ph+=f/sr;ph-=Math.floor(ph);let v=p.w===0?(ph<(p.duty||.5)?1:-1):p.w===1?1-2*ph:p.w===2?Math.sin(6.2832*ph):Math.random()*2-1;
    if(p.lp){lp+=(v-lp)*(1-p.lp);v=lp*(1+p.lp);}
    const e=t<p.a?t/p.a:t<p.a+p.s?1:Math.pow(1-(t-p.a-p.s)/p.d,2);o[i0+i]+=v*e*(p.v||.2);}}
  return buf;},
 sira:[],is:null,
 hazirla(name,once){if(!SX2.P[name]||SX2.buf[name]||SX2.is&&SX2.is.name===name)return;const i=SX2.sira.indexOf(name);if(i>=0){if(!once)return;SX2.sira.splice(i,1);}if(once)SX2.sira.unshift(name);else SX2.sira.push(name);},
 /* kare başına en çok `ms`; sırada iş yoksa bedelsiz */
 tik(ms){if(!SX2.is&&!SX2.sira.length||!AU.ctx)return;const son=performance.now()+ms;try{do{if(!SX2.is){const name=SX2.sira.shift();if(!name)return;SX2.is={name,g:SX2.uret(name)};}const r=SX2.is.g.next();if(r.done){SX2.buf[SX2.is.name]=r.value;SX2.is=null;}}while(performance.now()<son);}catch(e){SX2.is=null;}},
 play(name,vol){if(!AU.ctx||!SET.sound)return;const now=performance.now();if(SX2.last&&SX2.last[name]&&now-SX2.last[name]<120)return;(SX2.last||(SX2.last={}))[name]=now;
  if(!SX2.buf[name]){SX2.hazirla(name,true);return;}/* henüz hazır değil: vuruşta donmaktansa bir kez sessiz geçer */
  try{const b=SX2.buf[name],s=AU.ctx.createBufferSource(),g=AU.ctx.createGain();s.buffer=b;g.gain.value=vol||1;s.connect(g);g.connect(AU.m);if(name==='legend'&&AU.rv)g.connect(AU.rv);s.start();}catch(e){}}};
/* Efsanevi (rar 3) ve eşsiz (rar 4) düşüş çınlaması; kritik vuruşta keskin imza */
{const _sf=sfx;sfx=function(k){const r=_sf.apply(this,arguments);if(k==='drop3'||k==='drop4'||k==='mythdrop')SX2.play('legend',k==='drop4'||k==='mythdrop'?1:.85);else if(k==='crit')SX2.play('crit',.7);else if(k==='slam'&&typeof P!=='undefined'&&P&&P.act==='combo2')SX2.play('thud',.9);/* F9: 3. vuruş bitirici tok ses */return r;};}

/* ================= F10 · Savaş okunabilirliği =================
   Düşman telgrafları her şeyin üstünde (depthTest kapalı, yüksek renderOrder); yoğun savaşta efekt tavanı;
   minyon (müttefik) efektleri saydam. */
R2.fxSoft=48;R2.fxMax=110;R2.minion=false;
{const _af=addFx;addFx=function(mesh,life,upd){const n=fxl.length;
  if(n>R2.fxMax)return mesh;/* tavan: yeni efekt sahneye girmez (kalabalıkta telgraf ve vuruş okunur kalsın) */
  if(upd&&(R2.minion||n>R2.fxSoft)){const u=upd,k=R2.minion?.45:.6;upd=function(o,t,dt){u(o,t,dt);const m=o.material;if(m&&m.opacity>.25&&m.transparent)m.opacity*=k;};}
  return _af.call(this,mesh,life,upd);};}
if(typeof updateAllies==='function'){const _ua=updateAllies;updateAllies=function(){R2.minion=true;try{return _ua.apply(this,arguments);}finally{R2.minion=false;}};}
/* Düşman yer uyarısı renk kodu (öğeye göre; kenar açık, dolgu koyu) + %45 daha saydam */
const TELEC2={phys:[0xff3a24,0xa01208],fire:[0xff8a1c,0xc03a00],cold:[0x5cd0ff,0x0a5a9a],light:[0xfff060,0xb09000],boss:[0xff3a8a,0x8a0838]};
{const _t=tele;tele=function(o){const r=_t.apply(this,arguments);try{if(o&&o.own==='e'&&o.g){const C=o.col?null:(TELEC2[o.el]||(o.src&&o.src.d&&o.src.d.boss?TELEC2.boss:TELEC2.phys));
 // Normal ağır darbenin kısa uyarısında özgün çember/dolgu opaklığını koru.
 const slam=C&&o.shape==='circle'&&o.src?.d?.ai==='slammer'&&o.src.rar===0&&!o.src.boss&&!o.src.lord;
 o.g.renderOrder=900;o.g.traverse(m=>{if(m.material){const M=m.material;M.depthTest=false;m.renderOrder=900;if(!slam)M.opacity*=.55;if(C)M.color.setHex(m===o.fill?C[1]:C[0]);}});}}catch(e){}return r;};}

/* ================= F7 · Mükemmel kaçınma penceresi ayarı (Oyun sekmesi) =================
   Takla başladıktan sonra pencere süresi içinde vuruş/telgraf patlaması gelirse kusursuz kaçış (≤60 ms duraksama, sonraki vuruş kritik). Mantık 17_gfx.js'te. */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='set')return r;const b=$('#pBody');if(!b||b.querySelector('.pdw2'))return r;
 const O=[['Dar',.15],['Normal',.25],['Geniş',.34]];
 const d=document.createElement('div');d.className='clw pdw2';d.dataset.t14='oyun';
 const f=()=>`Kusursuz kaçış penceresi ${O.map(([n,v])=>`<button type="button" class="btn sm${Math.abs((SET.pdWin||.25)-v)<.01?' on':''}" data-v="${v}">${n}</button>`).join(' ')}<small style="display:block;color:#8a7a5a">Takla, saldırının vurmasından hemen önce atılırsa kusursuz kaçış sayılır; sonraki vuruşun kritik olur. Dar = daha zor, ödülü aynı.</small>`;
 d.innerHTML=f();d.onclick=ev=>{const x=ev.target.closest('button[data-v]');if(!x)return;SET.pdWin=parseFloat(x.dataset.v);saveSet();d.innerHTML=f();};
 const bar=b.querySelector('.tabs15');(bar?bar.nextSibling:b.firstChild).before(d);}catch(e){}return r;};}

/* ================= I39 · Beceriler arası iptal penceresi =================
   Bir beceri toparlanmasının son %40'ında FARKLI bir beceri tuşuna basılırsa kalan toparlanma iptal olur (akıcı his).
   Temel saldırı kombosu (aynı tuş) etkilenmez; bekleme/mana yetmiyorsa iptal olmaz. */
{const _us=useSkill;useSkill=function(i){let can=false;
  try{if(P&&!P.dead&&P.busy>0&&P.busyMax>0&&i!==P.lastSk2&&P.busy<=P.busyMax*.4&&!P.whirl&&!P.leap&&!P.dashS&&!(P.roll>0)){const k=P.load&&P.load[i];if(k&&!((P.cds[k]||0)>0))can=true;}}catch(e){}
  const was=P.actStamp,b0=P.busy,a0=P.act;
  if(can){P.busy=0;}
  const r=_us.apply(this,arguments);
  try{if(P.actStamp!==was){P.lastSk2=i;P.busyMax=P.busy;}else if(can&&P.busy<=0){P.busy=b0;}/* beceri başlamadıysa (mana yok vb.) toparlanma geri gelir */}catch(e){}
  return r;};}

/* ================= I33 · Patron: aşama çubuğu + her aşamada telgraf uyarısı ================= */
/* Aşama işaretleri (%50 ve %22) can çubuğunun üzerinde; yalnız patron çubuğunda görünür */
function ph34Mk(){const hb=document.querySelector('#bb .hb');if(!hb||hb.querySelector('.ph34'))return!!hb;
 for(const p of [50,22]){const u=document.createElement('u');u.className='ph34';u.style.left=p+'%';u.title=p===50?'Faz II':'Son faz';hb.appendChild(u);}return true;}
if(!ph34Mk())document.addEventListener('DOMContentLoaded',ph34Mk);
setTimeout(ph34Mk,1500);
{const _bp=bossPhase;bossPhase=function(e,n){const r=_bp.apply(this,arguments);try{/* faz geçişi şok dalgası: 1,1 sn'de dolan halka (hasar bossPhase'in kendi itmesinde) */
   tele7(e.x,e.z,6,1.1,()=>{try{flashFx(e.x,.8,e.z,n===3?0xff2010:0xff7a20,3,.25);}catch(x){}},n===3?0xff2010:0xff7a20);}catch(x){}return r;};}

/* ================= I34 · Yerde tehlike alanı: dolan kırmızı çember, bitince patlar =================
   Tüm düşman telgrafları (tele) bitince patlama efekti verir; dangerZone34() hazır yardımcı: dolan çember + hasar + patlama. */
{const _t=tele;tele=function(o){if(o&&o.own==='e'&&(o.shape==='circle'||o.shape==='ring')&&!o.burst34){o.burst34=1;const _r=o.onRes;
   o.onRes=function(){try{if(Z&&Z.kind!=='town'){ringFx(o.x,o.z,0xff5a30,.3,(o.r||2)*1.1,.35,.07,.11);flashFx(o.x,.5,o.z,0xff8a40,Math.min(2.4,(o.r||2)*.55),.2);if(o.r>=2)shake(.12*Math.min(3,o.r/2));}}catch(e){}if(_r)_r.apply(this,arguments);};}
  return _t.apply(this,arguments);};}
function dangerZone34(x,z,r,delay,dmg,src,el){return tele({shape:'circle',x,z,r,delay:delay||1.2,own:'e',src:src||null,dmg:dmg||0,el:el||'fire'});}

/* ================= D55 · Silah türüne göre saldırı eğrileri (hazırlık → darbe → takip) =================
   Ağır silahta geriye yaslanma + diz çökme (ağırlık hazırlıkta arka bacakta), darbede gövdeyle ileri atılma, takipte yavaş toparlanma.
   Hafif silahta kısa hazırlık, hızlı darbe, uzun takip. Yalnız yerel kahraman, yalnız yakın saldırı animasyonlarında; katman: animRig'in dış sarmalayıcısı. */
const D55={
 heavy:{w:.36,s:.52,lean:.2,drive:.3,sink:.06,knee:.28,twist:.14,sway:.1},
 mid:{w:.26,s:.42,lean:.1,drive:.16,sink:.03,knee:.14,twist:.1,sway:.05},
 light:{w:.16,s:.34,lean:.05,drive:.1,sink:.015,knee:.07,twist:.07,sway:.02}};
const D55W={great:'heavy',axe:'heavy',hammer:'heavy',scythe:'heavy',mace:'mid',sword:'mid',staff:'light',dagger:'light',wand:'light',blades:'light'};
function env55(t,w,s){return t<w?-smooth(t/w):t<s?lerp(-1,1,easeOut((t-w)/(s-w))):Math.max(0,1-(t-s)/(1-s));}
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);
  if(!r||!r.knee10||!dt||!s||!s.act||!(s.actDur>0)||r.roll10||typeof P==='undefined'||!P||r!==P.rig)return;
  try{const c=D55[D55W[r.wm10]];if(!c||shootAct10(s.act))return;const sk=P.actSk;if(!sk||!sk.tags||!sk.tags.includes('attack'))return;
   const t=clamp(s.actT/s.actDur,0,1),v=env55(t,c.w,c.s),g=Math.max(0,-v);
   r.chest.rotation.x+=v*(v<0?c.lean:c.drive);r.hips.rotation.y+=v*c.twist*.5;r.chest.rotation.y+=v*c.twist*.5;r.hips.rotation.z+=v*c.sway;
   r.kneeL.rotation.x+=g*c.knee;r.kneeR.rotation.x+=g*c.knee*.6;r.hips.position.y-=c.sink*g+(v>0?c.sink*.4*v:0);
  }catch(e){if(!D55.err){D55.err=1;console.warn('d55',e);}}};}
