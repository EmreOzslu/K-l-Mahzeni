/* ===== x151 · Kuyu 2 · derinlik yanılsaması, kuyunun saati, karşı ağırlık + zincir, iniş töreni =====
 Kale21'in kuyusu (well21) olduğu gibi kalır; bu modül kafes kurulunca üstüne ekler (kafes yeniden kurulursa yine ekler).
 3) Boğaz 46 m'ye uzar: kor turuncudan karanlığa, en dipte kısık mavi tuz parıltısı; duvarda küçülen işçi fenerleri, kazınmış kat taşları.
 4) Kuyunun saati: birkaç dakikada bir uzun nefes (duman ağza çekilir, kor söner), bir tık, sonra soluk verir (kor ve dip parlar, duman yükselir).
 5) Zincir gerçek halkalardan (alfa kesimli, tek doku; bir halka Büyük Kapak demirinden); boğazın kuzey duvarında karşı ağırlık kafesle ters yönde gider (kafes iner, ağırlık kuleye çıkar).
 10) İniş: sürgü, kafesçinin çanı (iki kısa; bazen üç kısa bir uzun), kamera kafesle boğaza iner, kat taşları geçer, sonra karartma. Dokun = atla.
 Bütçe: yeni dinamik ışık yok, kare başına ayırma yok; ≈8 ek çizim çağrısı (malzeme başına birleşik mesh). */
const KY151={dd:34,nt:80+Math.random()*40,br:null,cw:null,cwc:null,deep:null,head:10.3,base:-9,rise:18.2,sp:0,cam:null,ctex:[]};
const V151=new THREE.Vector3(),Q151=new THREE.Quaternion(),UP151=new THREE.Vector3(0,1,0),M151=new THREE.Matrix4(),S151=new THREE.Vector3();
const sm151=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k);};
/* iki noktayı birleyen kiriş/ip (Bag21'e eğik kutu) */
function beam151(B,x0,y0,z0,x1,y1,z1,w,col){V151.set(x1-x0,y1-y0,z1-z0);const L=V151.length();Q151.setFromUnitVectors(UP151,V151.normalize());
 M151.compose(S151.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),Q151,new THREE.Vector3(w,L,w));const g=G21.box.toNonIndexed();g.applyMatrix4(M151);g.computeVertexNormals();B.L.push({g,col,uvs:.5});}
/* zincir dokusu: 16 halka (yüzü dönük / yan), biri kapak demiri */
function chainTex151(){const c=document.createElement('canvas');c.width=32;c.height=512;const x=c.getContext('2d');x.clearRect(0,0,32,512);
 for(let i=0;i<16;i++){const y=i*32+16,odd=i===9;x.lineWidth=odd?7:6;
  if(i%2===0){x.strokeStyle=odd?'#6a3a28':'#2c2824';x.beginPath();x.ellipse(16,y,9,17,0,0,Math.PI*2);x.stroke();x.strokeStyle=odd?'#a86a48':'#6a6058';x.lineWidth=2;x.beginPath();x.ellipse(15,y-1,9,16,0,Math.PI*1.1,Math.PI*1.6);x.stroke();}
  else{x.fillStyle=odd?'#6a3a28':'#2c2824';x.fillRect(12,y-19,8,38);x.fillStyle=odd?'#a86a48':'#5e564e';x.fillRect(13,y-18,2,36);}}
 return c;}
let CHC151=null;
function chainMat151(){if(!CHC151)CHC151=chainTex151();const t=new THREE.CanvasTexture(CHC151);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;KY151.ctex.push(t);
 return new THREE.MeshLambertMaterial({map:t,alphaTest:.5,side:THREE.DoubleSide});}
function chainGeo151(){const B=[];for(const ry of[0,Math.PI/2]){const g=new THREE.PlaneGeometry(.17,1).toNonIndexed();g.rotateY(ry);B.push(g);}
 const n=B.reduce((a,g)=>a+g.attributes.position.count,0),pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);let o=0;
 for(const g of B){pos.set(g.attributes.position.array,o*3);nor.set(g.attributes.normal.array,o*3);uv.set(g.attributes.uv.array,o*2);o+=g.attributes.position.count;g.dispose();}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(pos,3));G.setAttribute('normal',new THREE.BufferAttribute(nor,3));G.setAttribute('uv',new THREE.BufferAttribute(uv,2));G.computeBoundingSphere();return G;}
/* kat taşları: kazınmış yazı atlası (4 hücre) */
function plateTex151(){const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');
 const T=[[tk21('IX','IX'),''],[tk21('Biz de','We were'),tk21('buradaydık · Nils','here too · Nils')],['XXIV',''],['XXXVII','S.']];
 T.forEach((t,i)=>{const X=(i%2)*256,Y=(i>>1)*256;x.fillStyle='#2a2420';x.fillRect(X,Y,256,256);x.fillStyle='#3a322c';x.fillRect(X+10,Y+10,236,236);
  for(let k=0;k<40;k++){x.fillStyle=`rgba(0,0,0,${.08+Math.random()*.12})`;x.fillRect(X+Math.random()*246,Y+Math.random()*246,4+Math.random()*16,2+Math.random()*6);}
  x.textAlign='center';x.textBaseline='middle';x.fillStyle='#14100c';const big=!t[1];x.font=(big?'bold 88px':'bold 40px')+' serif';
  if(big){x.fillText(t[0],X+128,Y+122);if(i===3){x.font='bold 40px serif';x.fillText('S.',X+128,Y+200);}}else{x.fillText(t[0],X+128,Y+100);x.font='bold 34px serif';x.fillText(t[1],X+128,Y+152);}
  x.fillStyle='rgba(214,186,138,.32)';if(big)x.fillText(t[0],X+126,Y+120);});
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
function plates151(z,cx,cz){const L=[[-13,-.35,0],[-19,.3,1],[-25,-.2,2],[-31,.15,3]],r=3.3,P=[],U=[],I=[];let vo=0;
 for(const[y,phi,cell]of L){const g=new THREE.PlaneGeometry(1.7,1.7);g.rotateY(-phi);g.translate(cx+Math.sin(phi)*r,y,cz-Math.cos(phi)*r);
  const u0=(cell%2)*.5,v0=1-(cell>>1)*.5-.5;const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,u0+uv.getX(i)*.5,v0+uv.getY(i)*.5);
  P.push(...g.attributes.position.array);U.push(...uv.array);for(const ix of g.index.array)I.push(ix+vo);vo+=g.attributes.position.count;g.dispose();}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);G.computeBoundingSphere();
 const m=new THREE.Mesh(G,new THREE.MeshBasicMaterial({map:plateTex151()}));m.userData.k21=1;z.group.add(m);return L;}
function kb151(z){const cg=K21.cage;if(!cg||cg.userData.k151)return;cg.userData.k151=1;const cx=K21.cx,cz=K21.cz,M=mats21();
 /* eski siyah kapağı kaldır: boğaz aşağı devam ediyor */
 for(const o of z.group.children)if(o.isMesh&&o.geometry&&o.geometry.type==='CircleGeometry'&&Math.abs(o.position.y+11.8)<.02&&Math.abs(o.position.x-cx)<.01)o.visible=false;
 /* kale21'in boğazı daha kısık: koyu kahveden sönük kora (yeni boğazla kesintisiz) */
 for(const o of z.group.children)if(o.isMesh&&o.material===M.dark&&o.geometry.type==='CylinderGeometry'&&Math.abs(o.position.y+6.2)<.02){const q=o.geometry.attributes.position,c=o.geometry.attributes.color;if(c){for(let i=0;i<q.count;i++){const k=(q.getY(i)+6.25)/12.5;c.setXYZ(i,.11*k+.2*(1-k),.085*k+.055*(1-k),.075*k+.025*(1-k));}c.needsUpdate=true;}}
 /* 3a) derin boğaz: kor → kara → kısık turkuaz */
 const H=34,y0=-12.4,thr=new THREE.Mesh(new THREE.CylinderGeometry(3.55,3.3,H,24,8,true),M.dark),pa=thr.geometry.attributes.position,cc=new Float32Array(pa.count*3);
 for(let i=0;i<pa.count;i++){const k=1-(pa.getY(i)+H/2)/H;/* 0 üst, 1 dip */const a=sm151(k/.45),b=sm151((k-.6)/.4);
  cc[i*3]=.2*(1-a)+.02*a-.012*b;cc[i*3+1]=.055*(1-a)+.016*a+.055*b;cc[i*3+2]=.025*(1-a)+.015*a+.062*b;}
 thr.geometry.setAttribute('color',new THREE.BufferAttribute(cc,3));thr.position.set(cx,y0-H/2,cz);thr.userData.k21=1;thr.userData.dyn17=1;z.group.add(thr);
 /* 3b) dipte mavi tuz parıltısı (merkez parlak, kenar karanlık; toplamalı, sis yok) */
 const dg=new THREE.CircleGeometry(3.3,24),dc=new Float32Array(dg.attributes.position.count*3);for(let i=0;i<dg.attributes.position.count;i++){const c0=i===0;dc[i*3]=c0?.34:.03;dc[i*3+1]=c0?.62:.1;dc[i*3+2]=c0?.6:.1;}
 dg.setAttribute('color',new THREE.BufferAttribute(dc,3));const deep=new THREE.Mesh(dg,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));
 deep.rotation.x=-Math.PI/2;deep.position.set(cx,y0-H+.4,cz);deep.userData.k21=1;z.group.add(deep);KY151.deep=deep;
 /* 3c) küçülen işçi fenerleri + 3d) kat taşları ve üstlerinde fener */
 const PL=plates151(z,cx,cz),GL=new Bag21();
 const lan=[[-15.5,2.1],[-16,4.6],[-21.5,.9],[-22,3.7],[-27.5,5.2],[-28,2.6],[-34,1.4],[-35,4.1],[-40,.3],[-41,3.2]];
 lan.forEach(([y,a],i)=>{const r=3.28,f=Math.max(.25,1-(-y-14)/30);C21.setRGB(1*f,.62*f,.28*f);GL.box(cx+Math.sin(a)*r,y,cz-Math.cos(a)*r,.13,.2,.13,C21.getHex());});
 for(const[y,phi]of PL){const f=Math.max(.35,1-(-y-12)/26);C21.setRGB(1*f,.7*f,.34*f);GL.box(cx+Math.sin(phi)*3.25,y+1.05,cz-Math.cos(phi)*3.25,.14,.22,.14,C21.getHex());}
 GL.build(M.glow,z.group);
 /* 5a) karşı ağırlık boğazın kuzey duvarında asılı: kule başında konsol + makara; kafes inerken ağırlık kuleye çıkar */
 const gx=cx,gz=cz-2.62,hy=10.55;KY151.gx=gx;KY151.gz=gz;KY151.head=hy-.22;
 const Mt=new Bag21();Mt.box(cx,hy+.3,cz-1.75,.22,.22,2.2,0x3c342e);Mt.box(cx,hy+.05,cz-1.2,.14,.5,.14,0x3c342e);
 Mt.add(G21.tor,gx,hy,gz,.3,.3,1.6,0x6a5844,0,Math.PI/2,0);Mt.cyl(gx,hy,gz,.07,.26,0x9a8252);Mt.build(M.metal,z.group);
 /* 5b) ağırlık: dökme demir blok + kapak demiri kuşak (hareketli) */
 const cw=new THREE.Group();const CB=new Bag21();CB.box(0,0,0,.72,1.15,.5,0x3a3430);CB.box(0,.22,0,.78,.13,.56,0x6a3a28);CB.box(0,-.2,0,.78,.06,.56,0x2a2420);CB.box(0,.64,0,.12,.14,.12,0x2c2824);CB.build(M.metal,cw);
 cw.position.set(gx,KY151.base,gz);cw.userData.k21=1;z.group.add(cw);KY151.cw=cw;
 /* 5c) zincirler: kafes zinciri halkaya dönüşür; ağırlığın kendi zinciri */
 const CG=chainGeo151();
 if(K21.chain){K21.chain.geometry=CG;K21.chain.material=chainMat151();}
 const cwc=new THREE.Mesh(CG,chainMat151());cwc.userData.k21=1;cwc.position.set(gx,0,gz);z.group.add(cwc);KY151.cwc=cwc;
 const lk=new THREE.Mesh(CG,chainMat151()),ly0=hy+.3,ly1=12.35,ll=Math.hypot(ly1-ly0,2.62);lk.position.set(cx,(ly0+ly1)/2,cz-1.31);lk.scale.y=ll;lk.rotation.x=-Math.atan2(2.62,ly1-ly0);lk.material.map.repeat.y=ll*3.3/16;lk.userData.k21=1;z.group.add(lk);
 tick151(0);}
/* her kare: zincir doku tekrarı, karşı ağırlık, iniş derinliği ve karartma */
function tick151(dt){const cg=K21.cage;if(!cg||!cg.userData.k151)return;const D=K21.desc;
 if(D&&D.k151){const k=Math.min(1,D.t/D.dur),e=k<.1?.025*(k/.1)*(k/.1):.025+.975*sm151((k-.1)/.9);cg.position.y=-e*KY151.dd;if(P.rig)P.rig.root.position.y=cg.position.y+.12;
  const d=fadeEl21();d.style.opacity=String(Math.max(0,(k-.8)/.2));
  mats21().ember.visible=k<.12;
  if(!D.clk&&k>.06){D.clk=1;try{if(AU.ctx&&SET.sound)tone(95,.3,'square',.04,55);}catch(_){}try{shake(.06);}catch(_){}}}
 else if(!mats21().ember.visible)mats21().ember.visible=true;
 const ch=K21.chain;if(ch){const h=11.4-(cg.position.y+6.1);ch.scale.y=Math.max(.1,h);ch.position.y=cg.position.y+6.1+h/2;if(ch.material.map)ch.material.map.repeat.y=h*3.3/16;}
 if(KY151.cw){const f=Math.max(0,Math.min(1,-cg.position.y/KY151.dd)),y=KY151.base+f*KY151.rise;KY151.cw.position.y=y;const top=y+.7,L=Math.max(.1,KY151.head-top);
  const c=KY151.cwc;c.scale.y=L;c.position.y=top+L/2;c.material.map.repeat.y=L*3.3/16;}}
{const _ct=cageTick21;cageTick21=function(dt){const r=_ct.apply(this,arguments);try{if(Z===TOWN)tick151(dt);}catch(e){}return r;};}
/* 10) iniş töreni: kale21 iniş kaydını uzatır, çanı çalar */
function bell151(odd){if(!AU.ctx||!SET.sound)return;try{const s=odd?[0,.26,.52]:[0,.3];for(const t of s)tone(1180,.22,'sine',.06,1150,.15+t,1);if(odd)tone(990,1.1,'sine',.06,960,.95,1);tone(2360,.08,'triangle',.02,null,.15);}catch(_){}}
{const _ef=enterFloor;enterFloor=function(){const had=K21.desc;const r=_ef.apply(this,arguments);try{const D=K21.desc;if(D&&D!==had&&!D.k151&&K21.cage&&K21.cage.userData.k151){D.k151=1;D.dur=2.8;const odd=Math.random()<.12;bell151(odd);
  if(odd)setTimeout(()=>{try{msg(tk21('<i>Çan iki kısa çalmalıydı. Üç kısa, bir uzun çaldı.</i>','<i>The bell should have rung two short. It rang three short, one long.</i>'));}catch(_){}},3400);}}catch(e){console.warn('kuyu151',e);}return r;};}
/* kamera kafesle boğaza iner: önce yatayda kuyunun ağzına, sonra aşağı */
{const _uc=updateCamera;updateCamera=function(){const r=_uc.apply(this,arguments);try{const D=K21.desc;if(D&&D.k151&&Z===TOWN&&K21.cage){const k=Math.min(1,D.t/D.dur),cy=K21.cage.position.y,cx=K21.cx,cz=K21.cz;
  if(!KY151.cam)KY151.cam={x:camera.position.x,y:camera.position.y,z:camera.position.z};const s=KY151.cam,a=sm151(k/.3),b=sm151((k-.08)/.34);
  camera.position.set(s.x+(cx-s.x)*a,s.y+(cy+10-s.y)*b,s.z+(cz+2.2-s.z)*a);camera.lookAt(cx,cy+.5*b,cz-.5*a);}else KY151.cam=null;}catch(e){}return r;};}
/* 4) kuyunun saati: uzun nefes, tık, soluk */
function breath151(dt){if(K21.desc){KY151.br=null;return;}KY151.nt-=dt;if(!KY151.br&&KY151.nt<=0){KY151.br={t:0,sp:0,s:0};KY151.nt=150+Math.random()*90;}
 const B=KY151.br;let f=0;const cx=K21.cx,cz=K21.cz,dist=Math.hypot(P.x-cx,P.z-cz),near=dist<24;
 if(B){const t0=B.t;B.t+=dt;const t=B.t;
  if(t0===0&&near){try{if(AU.ctx&&SET.sound){tone(74,3.1,'sine',.07*(1-dist/30),48);tone(148,2.8,'triangle',.012*(1-dist/30),96,.2);}}catch(_){}}
  if(t<3.3){f=-sm151(t/3.3);B.sp+=dt;if(near&&B.sp>.24){B.sp=0;const a=Math.random()*6.28,rr=1+Math.random()*1.6;spr13('smoke',cx+Math.sin(a)*rr,2.4+Math.random(),cz+Math.cos(a)*rr,1.4,1.3,{up:-2.2,gr:-.3,op:.45,col:0x8a7a6a});}}
  else{if(!B.s){B.s=1;if(near){try{if(AU.ctx&&SET.sound){tone(2600,.04,'square',.05*(1-dist/30));tone(1300,.09,'triangle',.04*(1-dist/30),1200,.03);}}catch(_){}if(dist<14)try{shake(.05);}catch(_){}
     try{if(!localStorage.getItem('km_nefes151')){localStorage.setItem('km_nefes151','1');msg(tk21('Kuyu nefes aldı. Kafesçiler buna <i>kuyunun saati</i> der.','The well breathed. The cage-men call it <i>the well\'s clock</i>.'));}}catch(_){}}}
   f=1-sm151((t-3.4)/3.8);B.sp+=dt;if(near&&t<5.2&&B.sp>.2){B.sp=0;spr13('smoke',cx+(Math.random()-.5)*2.4,.4,cz+(Math.random()-.5)*2.4,2.2,2.2,{up:2.6,gr:.9,op:.55,col:0x6a5a4c});}
   if(t>7.2)KY151.br=null;}}
 if(K21.ember)K21.ember.material.opacity=Math.min(1,K21.ember.material.opacity*(1+(f<0?.8:.45)*f));
 if(KY151.deep)KY151.deep.material.opacity=Math.max(.12,.55+Math.sin(performance.now()/2100)*.06+(f<0?.35:.45)*f);}
XTICK.push(dt=>{if(!K21.on||MODE!=='play'||Z!==TOWN||!K21.cage)return;try{if(!K21.cage.userData.k151)kb151(Z);breath151(dt);}catch(e){console.warn('kuyu151',e);}});
