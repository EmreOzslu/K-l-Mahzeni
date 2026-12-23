/* ================= Sınıf kimliği (CLS17): her sınıf uzaktan, siluetinden tanınsın =================
   Y1 Abartılı sınıf postürü: kambur nekromant, havada süzülen cadı, geniş basan şövalye, çömelen avcı…
      Kemik ofseti; önceki karenin ofseti geri alınıp yenisi eklenir (sıfırlanmayan alanlarda birikme olmaz). Yeni nesne yok.
   Y2 Sınıf aurası (yalnız yerel kahraman, LOW'da kapalı): kalıcı küçük havuz, sınıf başına ≤6 sprite + 1 yer düzlemi, ışık yok.
      Nekromant: etrafında dönen soluk ruhlar + ayak altında kara sis. Cadı: boş elin çevresinde dönen rünler + ayak altında rün çemberi.
      Şövalye: savaşta omuzlardan yükselen kor. Kan/Kül Rahibesi: ruh. Dansçı: gümüş parıltı.
   Y3 Saldırı imzası: her saldırı başında elde sınıfa özel kısa patlama (spr13 havuzu, FX13.max sınırına tabi).
   Y4 Ruh hasadı (nekromant/rahibe): ölen düşmandan ruh kavis çizerek kahramana uçar (yalnız görsel; havuz 6).
   Ayar: SET.cls17===false hepsini kapatır. Maliyet: kare başına birkaç kemik toplaması + ≤8 sprite güncellemesi. ================= */
const CLS17={on:SET.cls17!==false,
 /* ch: göğüs öne(+)/arkaya(-) · hd: baş (−: çene yukarı) · lev: süzülme (m) · bob: süzülme salınımı · kn: diz · sp: bacak açıklığı
    sw: yan salınım genliği · swf: frekans · aL/eL: boş kol kaldırma / dirsek (savaşta) · ex: savaşta ek çarpan */
 S:{
  sovalye:{ch:.10,hd:-.06,kn:.10,sp:.13,sw:0,aL:0,eL:0},
  cadi:{ch:-.10,hd:-.10,lev:.17,bob:.035,kn:.30,sp:-.04,sw:.025,swf:.9,aL:-.55,eL:-.35},
  avci:{ch:.20,hd:-.14,kn:.26,sp:.08,sw:0,aL:0,eL:0},
  rahip:{ch:.34,hd:-.24,kn:.20,sp:.05,sw:.07,swf:.55,aL:-.85,eL:-.6},
  arbalet:{ch:.06,hd:-.03,kn:.14,sp:.12,sw:0,aL:0,eL:0},
  bekci:{ch:.14,hd:-.08,kn:.16,sp:.15,sw:.02,swf:.4,aL:0,eL:0},
  rahibe:{ch:-.05,hd:-.06,lev:.06,bob:.02,kn:.12,sp:0,sw:.02,swf:.7,aL:-.35,eL:-.25},
  dansci:{ch:.04,hd:-.05,kn:.18,sp:.06,sw:.06,swf:2.2,aL:0,eL:0,hop:.035}},
 A:{rahip:{wisp:4,wc:0x9fffc8,fog:0x0c1a12,ring:'dsmoke',ro:.55,hand:0x7dffb0,soul:1},
    rahibe:{wisp:3,wc:0xd8c0ff,fog:0x1a1028,ring:'dsmoke',ro:.4,hand:0xc8a0ff,soul:1},
    cadi:{wisp:3,wc:0x7fb8ff,fog:0x4a8aff,ring:'rune',ro:.45,hand:0x9fd0ff,rune:1},
    sovalye:{wisp:2,wc:0xff7a2a,hand:0xff8a3a,ember:1},
    dansci:{wisp:3,wc:0xdff4ff,hand:0xbfe8ff},
    avci:{hand:0xb0ff80},arbalet:{hand:0xffc060},bekci:{hand:0xb8c8d8}},
 v:new THREE.Vector3(),pool:null,souls:[],cls:''};

/* ---- Y1: postür ---- */
{const _ar=animRig;animRig=function(r,dt,s){
 const o=r&&r.c17;if(o){r.chest.rotation.x-=o.ch;r.head.rotation.x-=o.hd;r.chest.rotation.z-=o.sw;r.legL.rotation.z-=o.sp;r.legR.rotation.z+=o.sp;
  if(r.kneeL){r.kneeL.rotation.x-=o.kn;r.kneeR.rotation.x-=o.kn*.85;}r.armL.rotation.x-=o.aL;r.elbowL.rotation.x-=o.eL;r.body.position.y-=o.lev;o.ch=o.hd=o.sw=o.sp=o.kn=o.aL=o.eL=o.lev=0;}
 _ar.apply(this,arguments);
 if(!CLS17.on||!r||!dt||!r.knee10||!r.chest||!r.legL)return;
 try{
  const local=typeof P!=='undefined'&&P&&r===P.rig;if(LOW&&!local)return;
  const K=CLS17.S[r.cls10];if(!K)return;
  const st=r.c17||(r.c17={ch:0,hd:0,sw:0,sp:0,kn:0,aL:0,eL:0,lev:0,cb:0,T:Math.random()*9});
  st.T+=dt;
  let cbT=1;try{cbT=typeof combat15==='function'?combat15(r,0):1;}catch(e){}
  st.cb+=(cbT-st.cb)*(1-Math.exp(-dt/.25));
  const a=clamp((s&&s.spd||0)/2.4,0,1),act=s&&s.act?1:0,rl=r.roll10?0:1;
  /* rahatta da kimlik görünsün (%45), savaşta tam; koşu ve saldırıda kısmen */
  const w=(.45+.55*st.cb)*rl,wb=w*(1-.55*a),wa=wb*(1-.5*act);
  st.ch=K.ch*wb+(K.ch>0?.06*a*w:0);st.hd=K.hd*wb;
  st.sw=(K.sw||0)*Math.sin(st.T*(K.swf||1)*6.283)*wb;
  st.sp=(K.sp||0)*wb*(1-a);st.kn=(K.kn||0)*wb*(1-a);
  st.aL=(K.aL||0)*st.cb*wa*rl;st.eL=(K.eL||0)*st.cb*wa*rl;
  st.lev=((K.lev||0)*(.35+.65*st.cb)+(K.bob||0)*Math.sin(st.T*2.1))*(1-a)*rl+(K.hop?Math.abs(Math.sin(st.T*4.4))*K.hop*st.cb*(1-a):0);
  r.chest.rotation.x+=st.ch;r.head.rotation.x+=st.hd;r.chest.rotation.z+=st.sw;r.legL.rotation.z+=st.sp;r.legR.rotation.z-=st.sp;
  if(r.kneeL){r.kneeL.rotation.x+=st.kn;r.kneeR.rotation.x+=st.kn*.85;}r.armL.rotation.x+=st.aL;r.elbowL.rotation.x+=st.eL;r.body.position.y+=st.lev;
 }catch(e){if(!CLS17.err){CLS17.err=1;console.warn('cls17',e);}}};}

/* ---- Y2: aura havuzu (bir kez kurulur; sınıf değişince yeniden boyanır) ---- */
function cls17Mat(k,col,add,op){return new THREE.SpriteMaterial({map:fxt13(k,0),transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,color:col,opacity:op});}
const auraMotion17=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null;
function auraOff17(){return LOW||!FX13.on||!!auraMotion17?.matches;}
function cls17Build(){
 const A=CLS17.A[P.cls]||{};const old=CLS17.pool;
 if(old){old.sp.forEach(s=>{scene.remove(s);s.material.dispose();});if(old.ring){scene.remove(old.ring);old.ring.material.dispose();}old.souls.forEach(s=>{scene.remove(s.s);s.s.material.dispose();});}
 const p={sp:[],ring:null,souls:[],cls:P.cls};CLS17.pool=p;CLS17.cls=P.cls;
 if(LOW||!FX13.on)return;
 const n=A.wisp||0;
 for(let i=0;i<n;i++){const k=A.rune?'rune':A.ember?'ember':'ember';const s=new THREE.Sprite(cls17Mat(k,A.wc,1,0));s.scale.setScalar(A.rune?.26:A.ember?.18:.3);s.renderOrder=6;s.userData.ph=i/n*6.283;s.visible=false;scene.add(s);p.sp.push(s);}
 if(A.ring){const m=new THREE.MeshBasicMaterial({map:fxt13(A.ring,0),transparent:true,depthWrite:false,opacity:0,color:A.fog,blending:A.ring==='rune'?THREE.AdditiveBlending:THREE.NormalBlending,polygonOffset:true,polygonOffsetFactor:-2});
  const g=new THREE.Mesh(DGEO13,m);g.scale.setScalar(A.ring==='rune'?1.7:2.2);g.renderOrder=2;g.visible=false;scene.add(g);p.ring=g;}
 if(A.soul)for(let i=0;i<6;i++){const s=new THREE.Sprite(cls17Mat('ember',A.wc,1,0));s.scale.setScalar(.34);s.renderOrder=6;s.visible=false;scene.add(s);p.souls.push({s,t:-1});}}
XTICK.push(dt=>{
 if(!CLS17.on||typeof P==='undefined'||!P||!P.rig||MODE!=='play'||auraOff17()||P.dead||P.rig.kgw||!P.rig.root.visible)return cls17Hide();
 if(!CLS17.pool||CLS17.cls!==P.cls)cls17Build();
 const p=CLS17.pool,A=CLS17.A[P.cls]||{},r=P.rig;p.hid=0;if(!p.sp.length&&!p.ring&&!p.souls.length)return;
 const st=r.c17||{cb:0,lev:0},cb=st.cb||0,T=performance.now()/1000,dead=P.dead?0:1,y0=(r.root.position.y||0)+(st.lev||0);
 // Kameranın sağ ekseni boyunca omuz genişliğini koru; gövdeyi geçen
 // zerrecik önce söner. Ekran boyutu ve kamera uzaklığından bağımsız.
 const right=camera.matrixWorld.elements,span=.33*(r.yaw?.scale.x||1);
 if(A.rune&&p.sp.length)r.handL.getWorldPosition(CLS17.v);
 /* dönen parçacıklar */
 for(let i=0;i<p.sp.length;i++){const s=p.sp[i],ph=s.userData.ph;s.visible=!!dead;if(!dead)continue;
  if(A.rune){/* cadı: boş elin çevresinde (göğüs önü) küçük yörünge */
   const a=T*2.4+ph;s.position.set(CLS17.v.x+Math.cos(a)*.22,CLS17.v.y+Math.sin(a*1.3)*.12+.05,CLS17.v.z+Math.sin(a)*.22);s.material.opacity=(.35+.5*cb)*(.75+.25*Math.sin(T*7+ph));s.material.rotation=a;}
  else if(A.ember){/* şövalye: omuzlardan yükselen kor, yalnız savaşta */
   const k=((T*.55+ph/6.283)%1);s.position.set(P.x+Math.cos(ph*3.1)*.35,y0+1.25+k*1.1,P.z+Math.sin(ph*3.1)*.35);s.material.opacity=cb*.8*(1-k)*(k<.15?k/.15:1);}
  else{/* ruh / parıltı: gövde çevresinde yavaş yörünge, inip çıkar */
   const a=T*(.9+.15*i)+ph,rad=.62+.08*Math.sin(T*1.3+ph);s.position.set(P.x+Math.cos(a)*rad,y0+.9+.45*Math.sin(T*.8+ph*1.7),P.z+Math.sin(a)*rad);s.material.opacity=(.3+.6*cb)*(.65+.35*Math.sin(T*3+ph));}
  const lateral=Math.abs(right[0]*(s.position.x-P.x)+right[4]*(s.position.y-y0-1)+right[8]*(s.position.z-P.z));
  const fade=clamp((lateral-span*.53)/(.72*span),0,1);
  s.material.opacity*=fade*fade*(3-2*fade)*.62;
  if(s.material.opacity<.03)s.visible=false;}
 if(p.ring){const g=p.ring;g.visible=!!dead;if(dead){const gy=typeof gY10==='function'?gY10(P.x,P.z):0;g.position.set(P.x,gy+.03,P.z);g.material.opacity=A.ro*(.14+.26*cb);}}
 /* Y4: ruh hasadı */
 for(const q of p.souls){if(q.t<0)continue;q.t+=dt/q.dur;const s=q.s;
  if(q.t>=1||P.dead){q.t=-1;s.visible=false;if(!P.dead)try{snd17('soul',.5);spr13('ember',P.x,y0+1.1,P.z,.7,.3,{col:A.hand,gr:1.4});}catch(e){}continue;}
  const k=q.t,e=k*k*(3-2*k),hx=P.x,hz=P.z,hy=y0+1.1;
  s.position.set(q.x+(hx-q.x)*e+q.sx*Math.sin(k*Math.PI),q.y+(hy-q.y)*e+Math.sin(k*Math.PI)*1.2,q.z+(hz-q.z)*e+q.sz*Math.sin(k*Math.PI));
  s.material.opacity=k<.12?k/.12*.95:.95;s.scale.setScalar(.34*(1-.4*k));}
});
function cls17Hide(){const p=CLS17.pool;if(!p||p.hid)return;p.sp.forEach(s=>s.visible=false);if(p.ring)p.ring.visible=false;p.souls.forEach(q=>{q.t=-1;q.s.visible=false;});p.hid=1;}

/* ---- Y3: saldırı imzası (elde sınıfa özel kısa patlama) ---- */
XTICK.push(()=>{
 if(!CLS17.on||typeof P==='undefined'||!P||!P.rig||!P.act||MODE!=='play'||P.actStamp===CLS17.stamp)return;
 CLS17.stamp=P.actStamp;if(!cue262.voicing(P))snd17(P.cls+'_atk',.55);const A=CLS17.A[P.cls];if(LOW||!A||!FX13.on)return;
 try{const r=P.rig,h=(P.cls==='rahip'||P.cls==='rahibe'||P.cls==='cadi')?r.handL:r.handR;h.getWorldPosition(CLS17.v);const v=CLS17.v;
  if(P.cls==='rahip'){spr13('dsmoke',v.x,v.y,v.z,.9,.5,{col:0x10301c,op:.8,gr:1.2,up:.6});spr13('ember',v.x,v.y,v.z,.6,.3,{col:A.hand,gr:1.6});}
  else if(P.cls==='rahibe'){spr13('dsmoke',v.x,v.y,v.z,.7,.45,{col:0x2a1840,op:.6,gr:1.1,up:.5});spr13('ember',v.x,v.y,v.z,.5,.28,{col:A.hand,gr:1.5});}
  else if(P.cls==='cadi'){spr13('bolt',v.x,v.y,v.z,.75,.22,{col:A.hand,gr:.8});spr13('rune',v.x,v.y,v.z,.6,.35,{col:0x7fb8ff,gr:1.2});}
  else if(P.cls==='sovalye'){spr13('ember',v.x,v.y,v.z,.55,.3,{col:A.hand,gr:1.3,up:.8});}
  else spr13('ember',v.x,v.y,v.z,.4,.22,{col:A.hand,gr:1.2});
 }catch(e){}});

/* ---- Y4: ölen düşmandan ruh (nekromant/rahibe; 12 m içinde) ---- */
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);
 try{if(!CLS17.on||auraOff17()||!was||!e||!e.dead||e.dummy10||typeof P==='undefined'||!P||!CLS17.pool||CLS17.pool.hid||P.dead||MODE!=='play')return r;
  const A=CLS17.A[P.cls];if(!A||!A.soul)return r;if((e.x-P.x)*(e.x-P.x)+(e.z-P.z)*(e.z-P.z)>144)return r;
  const q=CLS17.pool.souls.find(q=>q.t<0);if(!q)return r;
  q.t=0;q.dur=.55+Math.random()*.3;q.x=e.x;q.y=1;q.z=e.z;const sd=Math.random()<.5?-1:1;q.sx=(e.z-P.z)*.25*sd;q.sz=-(e.x-P.x)*.25*sd;q.s.visible=true;q.s.position.set(e.x,1,e.z);
 }catch(x){}return r;};}

/* ================= Y5 · Sınıfa özel temel saldırı zinciri (3 vuruş) =================
   Eskiden tüm yakın dövüşçüler aynı combo1/combo2'yi (ters kesik → çapraz yarma) kullanıyordu; menzilliler tek pozu tekrarlıyordu.
   Şimdi her sınıfın kendi 3 vuruşu var; 1,1 sn içinde ardışık temel saldırı zinciri ilerletir. Yalnız P.act adı değişir
   (hasar/zamanlama aynı); 91_rig10'un genel kombo bükmesi bu animasyonlarda devre dışı. Bitirici (3.) vuruşta sınıf efekti. */
const AN17={
 rahip:[/* biçme: tırpanı iki elle sağdan sola, alçak ve geniş */
  [[0,{}],[.26,{aR:-1.5,aL:-1.3,aRz:.9,aLz:.45,chY:1.1,chX:-.1,lg:.12,hd:-.15,e:'out'}],[.4,{aR:-1.15,aL:-1.05,aRz:-1.25,aLz:-.35,chY:-1.15,chX:.38,lg:.38,fw:.28,e:'snap'}],[.76,{aR:-1.1,aL:-1,aRz:-1.3,aLz:-.35,chY:-1.2,chX:.32,lg:.32,fw:.22}],[1,{}]],
  /* ruh pençesi: boş el öne pençe gibi saplanır, silah geride */
  [[0,{}],[.22,{aL:.45,aLz:-.7,aR:-.25,aRz:.3,chY:.65,chX:-.18,hd:.1,e:'out'}],[.34,{aL:-1.75,aLz:.25,aR:.25,chY:-.55,chX:.45,fw:.4,lg:.22,hd:-.25,e:'snap'}],[.82,{aL:-1.7,aLz:.3,aR:.2,chY:-.5,chX:.4,fw:.34,lg:.2,hd:-.2}],[1,{}]],
  /* mezar çağrısı: tırpanı başın üstünden yere çakar, diz çöker */
  [[0,{}],[.28,{aR:-3.05,aL:-2.9,aRz:.2,aLz:-.2,chX:-.45,y:.12,hd:-.35,fw:-.1,e:'out'}],[.4,{aR:.35,aL:.3,chX:.85,lg:.6,fw:.38,hd:.35,y:0,e:'snap'}],[.82,{aR:.3,aL:.25,chX:.75,lg:.55,fw:.34,hd:.3}],[1,{}]]],
 cadi:[/* bilek fiskesi: tek el, hızlı */
  [[0,{}],[.14,{aR:-.8,aRz:.5,aL:-.7,aLz:.3,chY:.25,e:'out'}],[.24,{aR:-1.85,aRz:-.35,aL:-.5,chY:-.2,chX:.1,hd:-.1,e:'snap'}],[.55,{aR:-1.7,aRz:-.3,aL:-.5,chY:-.18}],[1,{}]],
  /* avuç itişi: boş el ileri, gövde arkaya yaslanır */
  [[0,{}],[.18,{aL:-.3,aLz:-.5,aR:-.6,chY:-.45,chX:-.12,e:'out'}],[.3,{aL:-1.7,aLz:.1,aR:-.4,chY:.4,chX:-.22,fw:-.1,hd:-.15,e:'snap'}],[.65,{aL:-1.65,aR:-.4,chY:.35,chX:-.2,fw:-.08}],[1,{}]],
  /* yükselip iki elle salıverme */
  [[0,{}],[.3,{aL:-2.8,aR:-2.8,aLz:.6,aRz:-.6,chX:-.4,y:.32,hd:-.45,e:'out'}],[.42,{aL:-1.6,aR:-1.6,aLz:-.1,aRz:.1,chX:.3,y:.12,fw:.15,hd:.05,e:'snap'}],[.8,{aL:-1.55,aR:-1.55,chX:.25,y:.06,fw:.12}],[1,{}]]],
 sovalye:[/* ağır çapraz kesik, öne yüklenir */
  [[0,{}],[.24,{aR:-2.5,aRz:-.6,chY:.85,chX:-.18,fw:-.1,aL:-.5,hd:-.1,e:'out'}],[.36,{aR:.8,aRz:-.15,chY:-.95,chX:.42,fw:.4,aL:.2,lg:.22,e:'snap'}],[.7,{aR:.85,chY:-1,chX:.35,fw:.35,aL:.25,lg:.2}],[1,{}]],
  /* kalkan/omuz darbesi */
  [[0,{}],[.2,{aL:-.5,aLz:.5,aR:-.4,chY:-.6,fw:-.18,lg:.15,e:'out'}],[.32,{aL:-1.5,aLz:.1,aR:.1,chY:.35,chX:.45,fw:.6,lg:.25,e:'snap'}],[.68,{aL:-1.45,chY:.3,chX:.38,fw:.5,lg:.2}],[1,{}]],
  /* sıçrayıp tepeden indirme */
  [[0,{}],[.28,{aR:-3.1,aL:-2.9,chX:-.45,y:.42,lg:0,hd:-.3,fw:.1,e:'out'}],[.4,{aR:.6,aL:.55,chX:.75,y:0,lg:.55,fw:.55,hd:.25,e:'snap'}],[.8,{aR:.55,aL:.5,chX:.65,lg:.5,fw:.5}],[1,{}]]],
 avci:[G.bow(0,0,1),G.bow(.05,.45),
  /* geri sıçrayarak atış */
  [[0,{}],[.16,{lg:.35,chX:.25,aL:-1.5,aR:-1.4,e:'out'}],[.36,{y:.35,fw:-.55,chX:-.25,aL:-1.6,aR:-.9,aRz:.9,lk:-.5,hd:-.2,e:'snap'}],[.75,{y:.05,fw:-.5,lg:.3,aL:-1.55,aR:-1,aRz:.8}],[1,{}]]],
 arbalet:[G.xb(.16),G.xb(.3,.05,.45),G.xb(.12,0,.2,2,1)]};
/* rahibe/bekçi/dansçı kendi beceri animasyonlarını kullanır (99w_cls10); yalnız ortak combo1/2 yerine tekrar + aynalama */
for(const c in AN17)AN17[c].forEach((k,i)=>{ANIMS['c17_'+c+'_'+i]=k;});
const CH17={i:0,t:0,fx:0,cast:null,stamp:-1,contact:0,hit:false};
/* Yarma: mOnCombo yalnız kabul edilen temel saldırının gerçek örneğini taşır.
   P.pend kesik izini başlatır; ARCH.arc temas için ayrıca bekler. */
{const _mc=mOnCombo;mOnCombo=function(s,i){
 if(CLS17.on&&P&&P.cls==='sovalye'&&s.sk===SKILLS.s_yarma&&i<3&&P.pend){
  CH17.cast=s;CH17.stamp=P.actStamp;CH17.hit=false;
  CH17.contact=Math.min(.9,(P.pend.t+(i===2?.16:.08)/s.speed)/P.actDur);
 }
 return _mc.apply(this,arguments);};}
function yarma17(p){return p.cls==='sovalye'&&p.actSk===SKILLS.s_yarma&&p.actStamp===CH17.stamp&&CH17.cast?.combo===p.combo;}
{const _us=useSkill;useSkill=function(idx){const st0=P&&P.actStamp;const r=_us.apply(this,arguments);
 try{if(!CLS17.on||!P||idx!==0||P.actStamp===st0||!P.act||!P.load||P.actSk!==SKILLS[P.load[0]])return r;
  const ch=AN17[P.cls];if(!ch||P.act==='combo3'||P.act==='rollstrike')return r;
  CH17.i=yarma17(P)?P.combo:CH17.t>0?(CH17.i+1)%3:0;CH17.t=1.1;CH17.fx=0;
  P.act='c17_'+P.cls+'_'+CH17.i;
 }catch(e){}return r;};}
XTICK.push(dt=>{if(CH17.t>0)CH17.t-=dt;});/* zincir penceresi oyun zamanıyla (yavaş çekimde de doğru) */
/* 91_rig10'un genel kombo bükmesi (ayna/ek eğim) bu animasyonlara karışmasın */
{const _ar=animRig;animRig=function(r,dt,s){if(s&&typeof s.act==='string'&&s.act.charCodeAt(0)===99&&s.act.startsWith('c17_')&&typeof P!=='undefined'&&P&&r===P.rig){r.cbS10=P.actStamp;r.cb10=0;}return _ar.apply(this,arguments);};}
/* bitirici (3.) vuruş efekti, darbe anında bir kez */
/* Ustalık alanı aynı s ile başka bir merkezden vurabilir; yalnız oyuncunun kendi yayı. */
ON.add('hit',(e,s,dmg,crit,o)=>{
 if(s!==CH17.cast||CH17.hit||!(dmg>0)||!o||!CLS17.on||MODE!=='play'||!P||P.dead||P.pend||P.roll>0||!yarma17(P))return;
 if(o.fx!==P.x||o.fz!==P.z||P.act!=='c17_sovalye_'+s.combo)return;
 CH17.hit=true;CH17.contact=P.actT/P.actDur;
 if(s.combo===2)finish17();
},0,'yarma17');
XTICK.push(()=>{if(P&&P.act&&!yarma17(P)&&P.actT/Math.max(.01,P.actDur)>=.4)finish17();});
function finish17(){if(!CLS17.on||typeof P==='undefined'||!P||!P.rig||!P.act||CH17.fx||!P.act.startsWith('c17_')||!P.act.endsWith('_2'))return;
 CH17.fx=1;if(!cue262.handled(CH17.cast))snd17(P.cls+'_fin',.8);if(LOW||!FX13.on)return;
 try{const fx=P.x+Math.sin(P.face)*1.1,fz=P.z+Math.cos(P.face)*1.1,A=CLS17.A[P.cls]||{};
  if(P.cls==='rahip'){spr13('dsmoke',fx,.4,fz,1.8,.7,{col:0x0c2014,op:.85,gr:1,up:.5});spr13('ember',fx,.5,fz,1.1,.4,{col:A.hand,gr:1.8});decal13('rune',fx,fz,2.2,4,{col:0x3aff90,op:.5,spin:1.2});}
  else if(P.cls==='cadi'){spr13('bolt',P.x+Math.sin(P.face)*.7,1.5,P.z+Math.cos(P.face)*.7,1.4,.3,{col:A.hand,gr:.9});spr13('rune',P.x,1.2,P.z,1.6,.45,{col:0x7fb8ff,gr:1});}
  else if(P.cls==='sovalye'){spr13('smoke',fx,.3,fz,1.6,.6,{gr:1.2,up:.3,op:.7});spr13('ember',fx,.4,fz,1,.35,{col:A.hand,gr:1.6});try{shake(.18);}catch(e){}}
  else spr13('ember',P.x,1.2,P.z,.7,.3,{col:A.hand,gr:1.3});
 }catch(e){}}

/* ================= Y6 · Sınıf ses imzaları (SX2 sentezi; dosya yok, ilk çalışta üretilip önbelleğe alınır) =================
   _atk: her saldırı/beceri başında, mevcut sesin üstüne ince katman · _fin: zincirin bitirici vuruşu · soul: ruh kahramana ulaşınca
   Yalnız oyun içi. Ses kapalıysa (SET.sound) SX2 hiçbir şey yapmaz. */
Object.assign(SX2.P,{
 rahip_atk:[{w:2,f:190,r:-1.1,vd:.035,vs:7,a:.03,s:.05,d:.3,v:.13},{w:3,a:.05,s:.05,d:.26,v:.12,lp:.96},{w:2,f:523,a:.02,s:.04,d:.38,v:.04},{w:2,f:554,a:.02,s:.04,d:.38,v:.04}],
 rahip_fin:[{w:2,f:72,r:-.5,a:.002,s:.1,d:.7,v:.42},{w:0,duty:.2,f:55,a:.002,s:.05,d:.5,v:.1,lp:.8},{w:3,a:.002,s:.03,d:.4,v:.16,lp:.95},{w:2,f:880,vd:.006,vs:5,a:.08,s:.1,d:.7,v:.04,del:.05},{w:2,f:932,vd:.006,vs:5.5,a:.08,s:.1,d:.7,v:.035,del:.05}],
 soul:[{w:2,f:380,r:2,vd:.02,vs:9,a:.05,s:.05,d:.33,v:.1},{w:2,f:760,r:2,a:.05,s:.03,d:.28,v:.05,del:.05},{w:3,a:.06,s:.04,d:.26,v:.07,lp:.97}],
 cadi_atk:[{w:0,duty:.25,f:1400,r:-2.5,a:.001,s:.01,d:.12,v:.07,lp:.5},{w:2,f:2200,r:-1,a:.001,s:.01,d:.15,v:.06},{w:3,a:.001,s:.004,d:.06,v:.06,lp:.6}],
 cadi_fin:[{w:3,a:.001,s:.02,d:.25,v:.3,lp:.3},{w:3,a:.01,s:.1,d:.9,v:.24,lp:.97,del:.03},{w:2,f:1760,a:.004,s:.03,d:.6,v:.05},{w:2,f:2637,a:.004,s:.03,d:.6,v:.04,del:.06}],
 sovalye_atk:[{w:3,a:.04,s:.03,d:.15,v:.2,lp:.9},{w:1,f:110,r:-1,a:.01,s:.02,d:.12,v:.07,lp:.85}],
 sovalye_fin:[{w:2,f:95,r:-1.4,a:.002,s:.04,d:.3,v:.5},{w:3,a:.001,s:.01,d:.14,v:.22,lp:.92},{w:0,duty:.4,f:620,a:.001,s:.01,d:.5,v:.06,lp:.3},{w:0,duty:.4,f:932,a:.001,s:.01,d:.45,v:.045,lp:.3}],
 avci_atk:[{w:1,f:220,r:-.3,a:.001,s:.01,d:.18,v:.1,lp:.4},{w:3,a:.001,s:.005,d:.05,v:.05,lp:.5}],
 avci_fin:[{w:1,f:200,r:-.3,a:.001,s:.01,d:.2,v:.11,lp:.4},{w:2,f:1800,r:-1.2,a:.01,s:.02,d:.25,v:.05,del:.03}],
 arbalet_atk:[{w:0,duty:.1,f:900,a:.001,s:.003,d:.03,v:.1},{w:3,a:.001,s:.005,d:.1,v:.2,lp:.85,del:.02},{w:2,f:120,r:-2,a:.001,s:.01,d:.15,v:.2,del:.02}],
 arbalet_fin:[{w:3,a:.001,s:.02,d:.45,v:.4,lp:.92},{w:2,f:60,r:-1,a:.002,s:.04,d:.4,v:.35}],
 rahibe_atk:[{w:2,f:1046,a:.004,s:.03,d:.4,v:.05},{w:2,f:1568,a:.004,s:.03,d:.35,v:.035,del:.03},{w:3,a:.02,s:.03,d:.15,v:.08,lp:.95}],
 bekci_atk:[{w:3,a:.001,s:.01,d:.04,v:.12,lp:.3},{w:3,a:.001,s:.01,d:.04,v:.1,lp:.3,del:.05},{w:3,a:.001,s:.01,d:.05,v:.09,lp:.3,del:.1},{w:0,duty:.3,f:300,r:-2,a:.001,s:.01,d:.1,v:.05,lp:.6}],
 dansci_atk:[{w:2,f:2093,vd:.01,vs:12,a:.002,s:.02,d:.35,v:.05},{w:3,a:.001,s:.005,d:.05,v:.06,lp:.7}]});
function snd17(k,v){try{if(SX2.P[k])SX2.play(k,v);}catch(e){}}
/* ısıtma: ses açılınca bütün imzalar sıraya girer (önce sınıfınki), kare başına en çok 1 ms üretilir. Eskiden her biri tek karede
   üretiliyordu: kasabaya girince 0,7 sn arayla 20-35 ms, ilk efsanevi düşüşte ve ilk kritikte daha da uzun bir takılma */
XTICK.push(()=>{if(!AU.ctx||!P)return;if(CLS17.warm!==P.cls){CLS17.warm=P.cls;for(const k of['_atk','_fin'])SX2.hazirla(P.cls+k);for(const k of['crit','thud','legend','soul'])SX2.hazirla(k);for(const k in SX2.P)SX2.hazirla(k);}
 SX2.tik(1);});
