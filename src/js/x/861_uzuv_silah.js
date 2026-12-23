/* 861 · Kopan Uzuv, silah yarısı: yerdeki uzva yürüyünce kendi silahının yerine onu tutarsın. Temel saldırı ağır, geniş bir savuruşa döner.
   8 isabet dayanır, baş üstündeki turkuaz çentikler kalanı gösterir; sonuncusu yere iner ve uzvu parçalar. Boşa savuruş çentik yemez. 28 saniye kullanılmazsa küle döner.
   Güç temel becerinin kendi hasarından gelir (öğesi uzvun öğesi). Sahibine %35 fazla işler. Kuşanılan eşya değişmez: silah ağı yalnız gizlenir. */
const UZSIL861=(()=>{
 const PI=Math.PI,N0=8,S={n:0,vur:0,kir:0},U8=UZUV860,T6=(a,b)=>T16(a,b);let H=null,VT0=null;
 const V=new THREE.Vector3(),W=new THREE.Vector3();
 /* üç savuruş: sağdan sola, soldan sağa, tepeden */
 ANIMS.uzuv860_0=[[0,{}],[.20,{aR:-1.25,aRz:-1.05,aL:-1.0,aLz:-.35,chY:-.62,chX:.05,sp:-.18,lg:.22,e:'out'}],[.34,{aR:-1.55,aRz:-1.25,aL:-1.15,aLz:-.45,chY:-.86,chX:-.05,sp:-.24,lg:.28}],[.48,{aR:-1.35,aRz:.55,aL:-1.1,aLz:.35,chY:.72,chX:.26,sp:.26,fw:.14,lg:.38,e:'snap'}],[.70,{aR:-1.0,aRz:.95,aL:-.8,aLz:.5,chY:.92,chX:.22,sp:.28,fw:.12,lg:.3}],[1,{}]];
 ANIMS.uzuv860_1=[[0,{}],[.20,{aR:-1.2,aRz:.75,aL:-1.1,aLz:.45,chY:.62,chX:.05,sp:.2,lg:.22,e:'out'}],[.34,{aR:-1.5,aRz:1.0,aL:-1.25,aLz:.5,chY:.88,chX:-.04,sp:.26,lg:.28}],[.48,{aR:-1.4,aRz:-.75,aL:-1.0,aLz:-.2,chY:-.66,chX:.24,sp:-.26,fw:.14,lg:.38,e:'snap'}],[.70,{aR:-1.05,aRz:-1.1,aL:-.7,aLz:-.2,chY:-.86,chX:.2,sp:-.28,fw:.12,lg:.3}],[1,{}]];
 ANIMS.uzuv860_2=[[0,{}],[.24,{aR:-2.6,aL:-2.4,aRz:.1,aLz:-.1,chX:-.28,lg:.18,hd:-.25,e:'out'}],[.42,{aR:-3.0,aL:-2.8,chX:-.42,y:.10,lg:.12,hd:-.35}],[.54,{aR:-.45,aL:-.5,chX:.62,fw:.24,lg:.62,hd:.25,e:'snap'}],[.78,{aR:-.35,aL:-.4,chX:.58,fw:.24,lg:.58,hd:.2}],[1,{}]];
 for(const k of['uzuv860_0','uzuv860_1','uzuv860_2'])ANIMS[k].cont253=true;
 const EK={phys:0xd8c4a0,fire:0xff7a20,cold:0x7fd8ff,light:0xc890ff};

 /* ---------- elde ---------- */
 /* 981 silahı yerdeyken, 982 siper tutarken, 987 düşman bedenindeyken uzuv alınmaz; uzuv eldeyken silah yere saplanmaz */
 const mesgul=()=>!!(typeof SILAH981!=='undefined'&&SILAH981.S.d||typeof SIPER982!=='undefined'&&SIPER982.S.d||typeof RUH987!=='undefined'&&RUH987.S.d);
 let bag=0;function bagla(){if(bag)return;bag=1;const m=typeof SILAH981!=='undefined'&&SILAH981.M;if(!m||!m.hazir)return;const h=m.hazir,n=m.neden;m.hazir=()=>!H&&h();m.neden=()=>H?T6('Elinde kopan uzuv var','You are holding a torn limb'):n?n():'';}
 function gizle(w){for(const c of w.children)if(c!==H.g&&!H.gz.has(c)){H.gz.set(c,1);c.traverse(m=>{if(m.isMesh||m.isLine||m.isSprite||m.isPoints){H.mk.push([m,m.layers.mask]);m.layers.set(31);}});}}
 function ac(){for(const[m,k]of H.mk)m.layers.mask=k;H.mk.length=0;H.gz.clear();}
 function tak(){const r=P.rig,w=r&&P.eq&&P.eq.weapon&&r.weapon||r&&r.handR;if(!w)return;if(H.w!==w){if(H.w)ac();if(H.g.parent)H.g.parent.remove(H.g);w.add(H.g);H.w=w;w.updateWorldMatrix(true,false);}
  if(w===r.weapon)gizle(w);w.getWorldScale(W);const k=H.b/Math.max(.05,W.y);if(Math.abs(H.g.scale.x-k)>.002)H.g.scale.setScalar(k);}
 function al(o){birak();bagla();const d=o.d;o.g.position.set(0,0,0);o.g.rotation.set(0,0,0);H={g:o.g,d,e:o.e,ad:o.ad,b:o.b,q:o.q,n:N0,t:28,z:Z,w:null,gz:new Map(),mk:[],c:0,sp:null};S.n++;
  try{tak();}catch(x){console.warn('861',x);}centik();sfx('equip');rumble(.5,.5,120);CMB750.sars(.12);ringFx(P.x,P.z,0x4ff0dc,.3,1.7,.4);if(U8.fx())for(let i=0;i<(U8.az()?8:16);i++){const a=i*.42;PA.emit(P.x+Math.cos(a)*.6,.2,P.z+Math.sin(a)*.6,-Math.cos(a)*.6,2.2,-Math.sin(a)*.6,.6,.08,[.35,.95,.88],0,1,0);}
  try{nz(.12,700,.18,1,220,'lowpass');tone(98,.35,'triangle',.16,147);}catch(x){}
  bigMsg(T6('ARTIK SENİN','NOW IT IS YOURS'),'#7ff4e4');msg(`<b style="color:#7ff4e4">${T6(d.ad[0],d.ad[1])}</b> · ${T6('temel saldırıyla savur, '+N0+' isabet dayanır.','swing it with your basic attack, it lasts '+N0+' hits.')}`);}
 function birak(kir){if(!H)return;const h=H;if(kir){h.g.updateWorldMatrix(true,false);V.set(0,0,h.q.uz*.55).applyMatrix4(h.g.matrixWorld);U8.kule(null,V);}ac();if(h.g.parent)h.g.parent.remove(h.g);if(h.sp){scene.remove(h.sp);h.sp.material.map.dispose();h.sp.material.dispose();}h.g.traverse(m=>{if(m.material)m.material.dispose();});H=null;}

 /* çentikler: baş üstünde tek küçük levha, yalnız sayı değişince çizilir */
 function centik(){if(!H.sp){const c=document.createElement('canvas');c.width=192;c.height=40;H.cv=c;H.sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false,depthWrite:false,fog:false,toneMapped:false}));H.sp.scale.set(1.25,.26,1);H.sp.renderOrder=908;H.sp.name='centik861';scene.add(H.sp);}
  const x=H.cv.getContext('2d');x.clearRect(0,0,192,40);for(let i=0;i<N0;i++){const X=8+i*22.4;x.beginPath();x.moveTo(X+4,6);x.lineTo(X+18,6);x.lineTo(X+14,34);x.lineTo(X,34);x.closePath();x.fillStyle=i<H.n?(H.n===1?'#ffd98a':'#4ff0dc'):'rgba(12,16,16,.62)';x.fill();x.lineWidth=2;x.strokeStyle='rgba(6,14,14,.85)';x.stroke();}H.sp.material.map.needsUpdate=true;}

 /* ---------- savuruş ---------- */
 const SK={};const beceri=d=>SK[d.el]||(SK[d.el]={key:'uzuv860',n:'Kopan Uzuv',a:'arc',tags:['attack','melee'],el:d.el,anim:'uzuv860_0',cost:0,gen:0,mult:1,cd:0,p:{r:d.r,arc:d.arc,hits:1}});
 function vurus(son){const d=H.d,b=skillInst(P.load[0]);let t=0;for(const k of ELS)t+=b.pk[k]||0;const pk={};for(const k of ELS)pk[k]=0;const m=d.m*(son?4.6:2.5);if(d.el==='phys')pk.phys=t*m;else{pk.phys=t*m*.4;pk[d.el]=t*m*.6;}
  return Object.assign({},b,{sk:beceri(d),a:'arc',p:{r:d.r,arc:d.arc,hits:1},atk:true,pk,total:t*m,crit:(b.crit||0)+8,ign:d.el==='fire'?.7:b.ign,frz:(b.frz||1)*(d.el==='cold'?1.8:1),shk:d.el==='light'?.6:b.shk,stun:(b.stun||1)*(son?3:2),combo:son?2:0,uz861:1});}
 function savur(){if(P.dead||P.roll>0||P.ail.frozen>0||P.ail.stunned>0||!Z||Z.kind==='town'||P.leap||P.dashS||P.busy>0||P.whirl||P.pend)return false;if(P.riding)dismount(true);
  const son=H.n===1,t=aimTarget(son?4.5:5.5),hz=Math.max(.85,Math.min(1.35,(ST.aspd||1)));if(t)P.face=Math.atan2(t.x-P.x,t.z-P.z);
  P.act='uzuv860_'+(son?2:H.c++%2);P.actSk=beceri(H.d);P.actStamp=(P.actStamp||0)+1;P.actT=0;P.actDur=(son?.92:.64)/hz;P.busy=P.actDur*(son?1.02:.96);
  const dl=P.actDur*(son?.52:.43);P.actContact07=dl;P.actContactStamp07=P.actStamp;P.pend={t:dl,fn:()=>temas(son)};sfx('swing');try{nz(.26/hz,420,.16,.7,1100,'bandpass',dl*.45);}catch(x){}return true;}
 function temas(son){if(!H||P.dead)return;const d=H.d,s=vurus(son),fx0=Math.sin(P.face),fz=Math.cos(P.face),r=d.r*(son?1.12:1),tam=d.arc>5||son,cx=P.x+fx0*(son?2.1:0),cz=P.z+fz*(son?2.1:0);let n=0;
  for(const e of Z.enemies.slice()){if(e.dead||e.ally)continue;const dx=e.x-P.x,dz=e.z-P.z,q=Math.hypot(dx,dz);let v;if(son)v=dist(e.x,e.z,cx,cz)<2.9+e.r;else v=q<r+e.r&&(d.arc>5||q<e.r+.5||Math.acos(clamp((dx*fx0+dz*fz)/(q||1),-1,1))<d.arc/2+.15);if(!v)continue;
   if(e===H.e){e.uzs861=T;}dealHit(e,s,e===H.e?1.35:1,{fx:P.x,fz:P.z,kb:son?9:6,noLuck:n++>2});}
  S.vur+=n;breakAt(P.x+fx0*1.6,P.z+fz*1.6,1.6);const c=EK[d.el],g=SKILLS[P.load[0]];if(n&&g&&g.gen&&!ST.bloodMagic)P.mp=Math.min(ST.maxMp,P.mp+g.gen);
  if(!son){slashFx(P.x,P.z,P.face,c,r*2.15,H.c%2===0);if(d.arc>5)after(.05,()=>slashFx(P.x,P.z,P.face+PI,c,r*2.1,false));CMB750.sars(n?.2:.06);if(n){elBurst(P.x+fx0*1.9,.7,P.z+fz*1.9,d.el,.8);hitstop(.06);camPunch(fx0,fz,.12);sfx(d.tip==='kilic'?'clang':'slam');}}
  else{CMB750.sars(.55);hitstop(.1);CMB750.agir(.25);flashFx(cx,.8,cz,c,2,.25);elBurst(cx,.3,cz,d.el,1.6);ringFx(cx,cz,c,.4,2.6,.5);smoke(cx,.2,cz,U8.az()?6:12,null,1,1,SURFACE_HAZE276);impactDecal(TEX.crack,cx,cz,4.4,0xffffff,.85,18);sfx('slam');sfx('boom');
   if(U8.fx())for(let i=0;i<(U8.az()?7:14);i++)CMB750.kirik(cx,.5,cz,CMB750.rr(-5,5),CMB750.rr(2,6),CMB750.rr(-5,5),i%2?0x6a5846:0x34241c);}
  if(n||son){H.n--;H.t=Math.max(H.t,10);if(H.n<=0){S.kir++;birak(1);msg(T6('Uzuv parçalandı. Kendi silahın yine elinde.','The limb shattered. Your own weapon is back in hand.'));}else centik();}}
 /* temel saldırı denenince savuruş başlar; P.busy dolduğu için kendi becerisi aynı denemede çıkmaz (sıcak useSkill sarılmaz) */
 ON.add('preSkill',i=>{if(i===0&&H&&H.z===Z&&!NET.cosm)savur();},50,'uz861u');

 XTICK.push(dt=>{if(!H)return;if(H.z!==Z||P.dead||!U8.on()||!P.rig||typeof RUH987!=='undefined'&&RUH987.S.d){birak();return;}if((H.t-=dt)<=0){birak(1);msg(T6('Uzuv elinde küle döndü.','The limb turned to ash in your hand.'));return;}
  try{tak();}catch(x){if(!S.err){S.err=String(x&&x.stack||x);console.warn('861',x);}}
  const s=H.sp,y=P.rig.root.position.y;s.position.set(P.x,y+2.55,P.z);s.material.opacity=H.t<5?.45+.5*Math.abs(Math.sin(T*7)):.95;
  if(U8.fx()&&CMB750.rnd()<dt*(U8.az()?7:14)){V.set(0,0,H.q.uz*(.15+.8*CMB750.rnd())).applyMatrix4(H.g.matrixWorld);PA.emit(V.x,V.y,V.z,CMB750.rr(-.3,.3),CMB750.rr(-.4,.3),CMB750.rr(-.3,.3),.5,.06,hexArr(H.d.kor),2,.6,0);}});
 ON.add('kill',e=>{if(e&&e.uzs861!=null&&T-e.uzs861<.25)after(1.7,()=>{bigMsg(T6('KENDİ UZVUYLA DÜŞTÜ','FELLED BY ITS OWN LIMB'),'#7ff4e4');styAdd(60);});},-70,'uz861k');
 return{S,al,birak,savur,mesgul,get H(){return H;}};
})();
