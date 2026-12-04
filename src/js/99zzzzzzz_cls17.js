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
 if(!CLS17.on||typeof P==='undefined'||!P||!P.rig||MODE!=='play')return cls17Hide();
 if(!CLS17.pool||CLS17.cls!==P.cls)cls17Build();
 const p=CLS17.pool,A=CLS17.A[P.cls]||{},r=P.rig;p.hid=0;if(!p.sp.length&&!p.ring&&!p.souls.length)return;
 const st=r.c17||{cb:0,lev:0},cb=st.cb||0,T=performance.now()/1000,dead=P.dead?0:1,y0=(r.root.position.y||0)+(st.lev||0);
 /* dönen parçacıklar */
 for(let i=0;i<p.sp.length;i++){const s=p.sp[i],ph=s.userData.ph;s.visible=!!dead;if(!dead)continue;
  if(A.rune){/* cadı: boş elin çevresinde (göğüs önü) küçük yörünge */
   r.handL.getWorldPosition(CLS17.v);const a=T*2.4+ph;s.position.set(CLS17.v.x+Math.cos(a)*.22,CLS17.v.y+Math.sin(a*1.3)*.12+.05,CLS17.v.z+Math.sin(a)*.22);s.material.opacity=(.35+.5*cb)*(.75+.25*Math.sin(T*7+ph));s.material.rotation=a;}
  else if(A.ember){/* şövalye: omuzlardan yükselen kor, yalnız savaşta */
   const k=((T*.55+ph/6.283)%1);s.position.set(P.x+Math.cos(ph*3.1)*.35,y0+1.25+k*1.1,P.z+Math.sin(ph*3.1)*.35);s.material.opacity=cb*.8*(1-k)*(k<.15?k/.15:1);}
  else{/* ruh / parıltı: gövde çevresinde yavaş yörünge, inip çıkar */
   const a=T*(.9+.15*i)+ph,rad=.62+.08*Math.sin(T*1.3+ph);s.position.set(P.x+Math.cos(a)*rad,y0+.9+.45*Math.sin(T*.8+ph*1.7),P.z+Math.sin(a)*rad);s.material.opacity=(.3+.6*cb)*(.65+.35*Math.sin(T*3+ph));}
  if(s.material.opacity<.03)s.visible=false;}
 if(p.ring){const g=p.ring;g.visible=!!dead;if(dead){const gy=typeof gY10==='function'?gY10(P.x,P.z):0;g.position.set(P.x,gy+.03,P.z);g.rotation.y+=dt*(A.ring==='rune'?.6:.25);g.material.opacity=A.ro*(.35+.65*cb)*(A.ring==='rune'?(.75+.25*Math.sin(T*2.5)):1);}}
 /* Y4: ruh hasadı */
 for(const q of p.souls){if(q.t<0)continue;q.t+=dt/q.dur;const s=q.s;
  if(q.t>=1||P.dead){q.t=-1;s.visible=false;if(!P.dead)try{spr13('ember',P.x,y0+1.1,P.z,.7,.3,{col:A.hand,gr:1.4});}catch(e){}continue;}
  const k=q.t,e=k*k*(3-2*k),hx=P.x,hz=P.z,hy=y0+1.1;
  s.position.set(q.x+(hx-q.x)*e+q.sx*Math.sin(k*Math.PI),q.y+(hy-q.y)*e+Math.sin(k*Math.PI)*1.2,q.z+(hz-q.z)*e+q.sz*Math.sin(k*Math.PI));
  s.material.opacity=k<.12?k/.12*.95:.95;s.scale.setScalar(.34*(1-.4*k));}
});
function cls17Hide(){const p=CLS17.pool;if(!p||p.hid)return;p.sp.forEach(s=>s.visible=false);if(p.ring)p.ring.visible=false;p.souls.forEach(q=>{q.t=-1;q.s.visible=false;});p.hid=1;}

/* ---- Y3: saldırı imzası (elde sınıfa özel kısa patlama) ---- */
XTICK.push(()=>{
 if(!CLS17.on||LOW||typeof P==='undefined'||!P||!P.rig||!P.act||MODE!=='play'||P.actStamp===CLS17.stamp)return;
 CLS17.stamp=P.actStamp;const A=CLS17.A[P.cls];if(!A||!FX13.on)return;
 try{const r=P.rig,h=(P.cls==='rahip'||P.cls==='rahibe'||P.cls==='cadi')?r.handL:r.handR;h.getWorldPosition(CLS17.v);const v=CLS17.v;
  if(P.cls==='rahip'){spr13('dsmoke',v.x,v.y,v.z,.9,.5,{col:0x10301c,op:.8,gr:1.2,up:.6});spr13('ember',v.x,v.y,v.z,.6,.3,{col:A.hand,gr:1.6});}
  else if(P.cls==='rahibe'){spr13('dsmoke',v.x,v.y,v.z,.7,.45,{col:0x2a1840,op:.6,gr:1.1,up:.5});spr13('ember',v.x,v.y,v.z,.5,.28,{col:A.hand,gr:1.5});}
  else if(P.cls==='cadi'){spr13('bolt',v.x,v.y,v.z,.75,.22,{col:A.hand,gr:.8});spr13('rune',v.x,v.y,v.z,.6,.35,{col:0x7fb8ff,gr:1.2});}
  else if(P.cls==='sovalye'){spr13('ember',v.x,v.y,v.z,.55,.3,{col:A.hand,gr:1.3,up:.8});}
  else spr13('ember',v.x,v.y,v.z,.4,.22,{col:A.hand,gr:1.2});
 }catch(e){}});

/* ---- Y4: ölen düşmandan ruh (nekromant/rahibe; 12 m içinde) ---- */
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);
 try{if(!CLS17.on||LOW||!was||!e||!e.dead||e.dummy10||typeof P==='undefined'||!P||!CLS17.pool)return r;
  const A=CLS17.A[P.cls];if(!A||!A.soul)return r;if((e.x-P.x)*(e.x-P.x)+(e.z-P.z)*(e.z-P.z)>144)return r;
  const q=CLS17.pool.souls.find(q=>q.t<0);if(!q)return r;
  q.t=0;q.dur=.55+Math.random()*.3;q.x=e.x;q.y=1;q.z=e.z;const sd=Math.random()<.5?-1:1;q.sx=(e.z-P.z)*.25*sd;q.sz=-(e.x-P.x)*.25*sd;q.s.visible=true;q.s.position.set(e.x,1,e.z);
 }catch(x){}return r;};}
