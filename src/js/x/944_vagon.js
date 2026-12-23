/* 944 · Maden Vagonu: raylı iniş. İki vagon uçurumun üstünde hızla akar; yan rayda yaklaşan vagonlardan üstüne atlarlar.
   Yolda üç makas var: öndeki kola vurunca makas döner, yolu sen seçersin. Altın Damarı kalabalık ama sandıklı, Alçak Tavan kirişli ama hızlı,
   Yanık Galeri ateşli ve eşyalı, Kuru Damar sakin ve şifalı. Kirişin geleceği şerit önceden kızarır: yana çekil ya da takla at. Son durakta raydan inersin.
   Vagon yerinde durur, dünya akar: traversler, iskele ayakları, direkler ve kaya duvarı kayar; çarpışma ızgarası sabittir.
   Çizim: duvar ve dip 2, akan parçalar 5 örnekli ağ, yeni gerçek ışık yok (fener ışıkları havuzdan). Kapatma: ?c944=0 */
{
 const {T}=ARA940,CX=30.5,CZ=23.5,BOY=72,VEC=(x,y,z)=>new THREE.Vector3(x,y,z),mod=(a,b)=>((a%b)+b)%b;
 const YOL={altin:{n:['Altın Damarı','Gold Vein'],c:0xffc040,k:'#ffd070'},alcak:{n:['Alçak Tavan','Low Ceiling'],c:0xff5a30,k:'#ff9a6a'},yanik:{n:['Yanık Galeri','Burnt Gallery'],c:0xff7a20,k:'#ffb070'},sakin:{n:['Kuru Damar','Dry Vein'],c:0x50d0c0,k:'#8fe0d4'}};
 let MW=null,MD=null;const U={n:{value:null},y:{value:0},t:{value:0},kor:{value:new THREE.Color()},tas:{value:new THREE.Color()},gz:{value:VEC(0,0,0)},al:{value:0}};
 function malzeme(){if(MW)return;U.n.value=SB830.gurultu();const VS='varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',SON='\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}';
  /* kaya duvarı: yatay katmanlar, çatlaklar, yola göre parlayan cevher */
  MW=SB830.boya(new THREE.ShaderMaterial({uniforms:U,fog:false,side:THREE.DoubleSide,vertexShader:VS,fragmentShader:`uniform sampler2D n;uniform float y,t,al;uniform vec3 kor,tas,gz;varying vec3 w;
  void main(){vec2 q=vec2(w.x+y,w.y);vec4 a=texture2D(n,q*vec2(.022,.05)),b=texture2D(n,q*vec2(.075,.16)+a.rg*.12),c4=texture2D(n,q*vec2(.21,.33));
   float kat=fract(q.y*.42+a.r*1.7+b.g*.35),bas=smoothstep(.0,.12,kat)*smoothstep(1.,.72,kat);vec3 c=tas*(.35+.75*b.r+.35*(c4.g-.5))*(.45+.75*bas);c*=1.-.55*smoothstep(.72,.95,b.b);
   float cev=smoothstep(.70,.86,b.b)*smoothstep(.45,.7,a.g);float dip=clamp((-w.y-1.)/17.,0.,1.);vec3 l=kor*(.05+.85*dip*dip)+vec3(.10,.115,.15)*(1.-dip);
   float fx=mod(w.x+y,18.)-9.;l+=vec3(1.,.62,.3)*1.7*exp(-.055*fx*fx-.10*(w.y-2.4)*(w.y-2.4));vec3 d=gz-w;l+=vec3(1.,.66,.4)*1.6/(1.+dot(d,d)*.03);
   vec3 o=c*l*.92+vec3(1.,.74,.26)*cev*(.16+al*1.15)*(.7+.3*sin(t*3.+q.x));o*=1.-smoothstep(4.5,9.,w.y);gl_FragColor=vec4(o,1.);`+SON}));
  MD=SB830.boya(new THREE.ShaderMaterial({uniforms:U,fog:false,vertexShader:VS,fragmentShader:`uniform sampler2D n;uniform float y,t;uniform vec3 kor;varying vec3 w;void main(){vec2 q=vec2(w.x+y*.55,w.z);float a=texture2D(n,q*vec2(.012,.03)+vec2(0.,t*.004)).r,b=texture2D(n,q*vec2(.03,.075)+a*.25+vec2(t*.01,0.)).b;float d=pow(clamp(b,0.,1.),5.)*1.2+pow(a,3.)*.35;gl_FragColor=vec4(kor*(.018+d*.40)*(.55+.45*a)+vec3(1.,.7,.35)*pow(d,3.)*.12,1.);`+SON}));}
 const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_p=VEC(),_s=VEC(),_e=new THREE.Euler();
 const koy=(im,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{_e.set(rx||0,ry||0,rz||0);_q.setFromEuler(_e);_p.set(x,y,z);_s.set(sx,sy,sz);_m.compose(_p,_q,_s);im.setMatrixAt(i,_m);};
 function ag(z,geo,mat,n,ad){const im=new THREE.InstancedMesh(geo,mat,n);im.name=ad;im.frustumCulled=false;im.userData.keep12=1;im.userData.dyn=1;im.userData.fine12=1;z.group.add(im);return im;}
 /* tek geometrili parçalar */
 let GI=null,GD=null,GR=null;
 function geolar(){if(GI)return;const B=new THREE.BoxGeometry(1,1,1),m=SB830.mat;
  /* iskele ayağı */const a=new SB830.Yigin();for(const s of[-1,1]){a.ekle(B,m(0,-7,s*2.3,.34,13,.34,s*.09,0,0),0x6a5238);a.ekle(B,m(0,-4.5,0,.16,.2,6.2,s*.55,0,0),0x5a4430);}a.ekle(B,m(0,-.95,0,.4,.3,5.4),0x7a6044);a.ekle(B,m(0,-7.6,0,.22,.22,6.2),0x5a4430);GI=a.geo();
  /* direk: dik ayak, kısa kol, payanda, asılı fener; güneyde direk yok ki görüşü kesmesin */const d=new SB830.Yigin();d.ekle(B,m(0,-1,-5.6,.36,12.4,.36,0,0,0),0x6e563c);d.ekle(B,m(0,4.2,-4.9,.2,.2,2.1,-.7,0,0),0x5e4832);d.ekle(B,m(0,5.05,-4.6,.38,.34,3.2),0x7a6044);d.ekle(B,m(0,1.2,-5.6,.5,.3,.5),0x3a3632);d.ekle(B,m(0,4.4,-4.2,.03,1,.03),0x2a2622);d.ekle(B,m(0,3.86,-4.2,.24,.06,.24),0x2a2622);d.ekle(B,m(0,3.44,-4.2,.24,.06,.24),0x2a2622);GD=d.geo();
  /* kovalayan vagon */const r=new SB830.Yigin();r.ekle(B,m(0,-.1,0,3.4,.2,1.9),0x6a5238);for(const s of[-1,1]){r.ekle(B,m(0,.28,s*.95,3.5,.6,.12),0x5a4636);r.ekle(B,m(s*1.72,.28,0,.12,.6,1.9),0x5a4636);r.ekle(B,m(0,.6,s*.95,3.6,.08,.18),0x3a3632);for(const t of[-1,1])r.ekle(new THREE.CylinderGeometry(.34,.34,.14,10),m(t*1.1,-.4,s*.86,1,1,1,Math.PI/2,0,0),0x34302c);}GR=r.geo();}
 function kurV(z){malzeme();geolar();const g=ARA940.izgara(z,62,48);g.kutu(6,4,50,40,2);g.kutu(23,21,7,5,0);g.kutu(31,21,7,5,0);g.kutu(30,22,1,3,0);z.dip767=1;ARA940.cevre(z,-19.6);z.uc832=new THREE.Color(0xff6a20);
  const r=ARA940.oda(23,21,15,5);z.rooms=[r];z.exitRoom=r;z.start={x:27.5,z:CZ};const pal=SB830.pal({act:z.act940});U.kor.value.setHex(pal.dip);const w=ACTS[z.act].wall.b;U.tas.value.setRGB(w[0]/255,w[1]/255,w[2]/255).multiplyScalar(.6);U.al.value=0;
  const duv=new THREE.Mesh(new THREE.PlaneGeometry(110,34),MW);duv.position.set(CX,-7,CZ-10.5);duv.rotation.x=.10;duv.name='duvar944';z.group.add(duv);const dip=new THREE.Mesh(new THREE.PlaneGeometry(120,60),MD);dip.rotation.x=-Math.PI/2;dip.position.set(CX,-19,CZ+8);dip.name='dip944';z.group.add(dip);
  const k=kit557(z),M=k.M;
  /* vagonlar: tahta döşeme, demir çerçeve, alçak yan, teker */
  for(const x0 of[23,31]){for(let i=0;i<14;i++){const x=x0+.25+i*.5,c=[0xc0a88e,0x9a8672,0xb29c82,0x8a7866][Math.floor(hash2(i,x0,944)*4)];k.box(M.wood,x,-.07+hash2(i,2,x0)*.02,CZ,.47,.14,4.96,0,0,0,c);}
   for(const s of[-1,1]){k.box(M.iron,x0+3.5,.02,CZ+s*2.55,7.2,.24,.16);k.box(M.iron,x0+3.5+s*3.55,.02,CZ,.16,.24,5.2);k.box(M.rust,x0+3.5,.42,CZ+s*2.6,7.2,.07,.07);for(let i=0;i<=4;i++)k.box(M.iron,x0+.15+i*1.68,.24,CZ+s*2.6,.09,.46,.09);
    for(const t of[1.3,5.7]){k.cyl(M.iron,x0+t,-.42,CZ+s*1.35,.4,.18,0,Math.PI/2,0);k.cyl(M.rust,x0+t,-.42,CZ+s*1.47,.14,.1,0,Math.PI/2,0);}}k.box(M.iron,x0+3.5,-.3,CZ,6.4,.24,.3);}
  k.box(M.woodD,30.5,-.06,CZ,1.4,.1,2.7);k.box(M.iron,30.5,-.2,CZ,1.6,.16,.3);for(let i=0;i<4;i++)k.B.add(k.T.tor,M.iron,30.2+i*.2,.02,CZ+1.7,.1,.07,.1,i%2?Math.PI/2:0,0,0);
  for(const s of[-1,1])for(const x of[23.35,37.65]){k.box(M.iron,x,.85,CZ+s*2.35,.1,1.7,.1);k.box(M.iron,x,1.72,CZ+s*2.35,.26,.05,.26);k.box(M.iron,x,2.12,CZ+s*2.35,.26,.05,.26);k.sph(M.ember,x,1.9,CZ+s*2.35,.08,.13,.08,0xffb060);if(s<0)z.lights.push({x,y:2,z:CZ+s*2.35,c:0xffa050,i:1.7,r:9,fl:1});}z.lights.push({x:30.5,y:2.4,z:CZ+.4,c:0xffa860,i:1.5,r:9});
  brk557(z,'crate',23.7,21.6);brk557(z,'barrel',24.5,21.5);brk557(z,'crate',23.7,25.4);k.B.flush(z);
  const dm=new THREE.MeshLambertMaterial({vertexColors:true}),tr=ag(z,RG.box,M.woodD,60,'travers944'),is=ag(z,GI,dm,8,'iskele944'),di=ag(z,GD,dm,4,'direk944'),ry=ag(z,RG.box,M.iron,6,'ray944'),ks=ag(z,geo557().dod,M.stoneD,16,'kaya944'),fn=ag(z,RG.sph,M.ember,6,'fener944'),kr=ag(z,RG.box,M.woodD,6,'kiris944'),vg=ag(z,GR,dm,2,'kovala944');
  const ser=new THREE.Mesh(FXG.plane,new THREE.MeshBasicMaterial({color:0xff3a18,transparent:true,opacity:0,depthWrite:false}));ser.rotation.x=-Math.PI/2;ser.position.set(CX,.03,CZ);ser.userData.dyn=1;ser.userData.keep12=1;ser.visible=false;z.group.add(ser);
  /* makas kolu: ön vagonun burnunda */
  const kg=new THREE.Group(),kl=new THREE.Group();kg.position.set(36.6,0,CZ);kg.userData.dyn=1;kg.userData.keep12=1;mesh(RG.box,M.iron,kg,0,.14,0,.5,.28,.7);kl.position.y=.25;mesh(RG.cyl,M.woodD,kl,0,.6,0,.055,1.2,.055);const tp=mesh(RG.sph,new THREE.MeshBasicMaterial({color:0x6b9494}),kl,0,1.25,0,.14);kg.add(kl);
  const ok=mesh(RG.cone,tp.material,kg,0,.34,-.75,.16,.4,.16);z.group.add(kg);
  const lt=[];for(let i=0;i<4;i++){lt.push({x:0});}
  z.k944={faz:'kalk',t:0,yol:0,hiz:0,n:0,tr,is,di,ry,ks,fn,kr,vg,ser,kg,kl,tp,ok,lt,yon:-1,sec:null,tip:'',gec:[],KR:[],VG:[{on:0,x:-40,y:1},{on:0,x:-40,y:1}],L:[],bek:3,tak:0,krb:0,ates:0,kbek:0,ses:0,rnd:SB830.rasgele((z.seed||1)*13+5),ist:null,cevir:null,vurus:0};
  z.k944.cevir=()=>cevir(z);akit(z,0);}
 /* akan dünya */
 function akit(z){const K=z.k944,y=K.yol,sol=CX-BOY/2;U.y.value=y;
  for(let i=0;i<60;i++)koy(K.tr,i,sol+mod(i*1.2-y,BOY),-.86,CZ,.42,.16,4.6);K.tr.instanceMatrix.needsUpdate=true;
  for(let i=0;i<8;i++)koy(K.is,i,sol+mod(i*9-y,BOY),0,CZ,1,1,1);K.is.instanceMatrix.needsUpdate=true;
  for(let i=0;i<4;i++){const x=sol+mod(i*18+9-y,BOY);koy(K.di,i,x,0,CZ,1,1,1);koy(K.fn,i,x,3.65,CZ-4.2,.1,.16,.1);K.lt[i].x=x;}K.di.instanceMatrix.needsUpdate=true;
  for(let i=0;i<16;i++){const x=sol+mod(i*4.5+hash2(i,1,944)*3-y*.92,BOY),k=i%2?1:-1,h=hash2(i,2,944);koy(K.ks,i,x,-4.6-h*3,CZ+(k>0?6.8+h*3.5:-7.4-h*2),1.1+h*1.2,4+h*2.4,1.1+h,0,i,0);}K.ks.instanceMatrix.needsUpdate=true;
  /* raylar: makas yaklaşınca iki kola ayrılır; seçilen kol önümüze dönerken öteki uzaklaşır */
  const m=K.sec&&K.sec.x<CX+BOY/2?K.sec:null,uc=m?Math.max(sol,m.x):CX+BOY/2;for(let s=0;s<2;s++)koy(K.ry,s,(sol+uc)/2,-.72,CZ+(s?1.35:-1.35),Math.max(.01,uc-sol),.14,.12);
  for(let b=0;b<2;b++){const yn=b?1:-1;let a=0;if(m){const g=clamp((CX+12-m.x)/22,0,1),se=(m.oldu?m.son:K.yon)===yn;a=se?yn*.20*(1-g):yn*(.20+.20*g);}for(let s=0;s<2;s++){if(!m){koy(K.ry,2+b*2+s,0,-90,0,.01,.01,.01);continue;}const L=46,o=s?1.35:-1.35;koy(K.ry,2+b*2+s,m.x+Math.cos(a)*L/2-Math.sin(a)*o,-.72,CZ+Math.sin(a)*L/2+Math.cos(a)*o,L,.14,.12,0,-a,0);}
   /* yol ağzındaki renkli fener */koy(K.fn,4+b,m?m.x+5:0,m?1.5:-90,CZ+yn*4.3,.26,.36,.26);}
  K.ry.instanceMatrix.needsUpdate=true;K.fn.instanceMatrix.needsUpdate=true;}
 function renkler(K){const c=new THREE.Color();for(let i=0;i<4;i++)K.fn.setColorAt(i,c.setHex(0xffb060));for(let b=0;b<2;b++)K.fn.setColorAt(4+b,c.setHex(K.sec?YOL[b?K.sec.as:K.sec.yu].c:0xffb060));K.fn.instanceColor.needsUpdate=true;}
 function cevir(z){const K=z.k944;if(!K.sec||K.sec.oldu||K.kbek>0)return;K.kbek=.35;K.yon=-K.yon;K.vurus++;sfx('clang');shake(.14);kolRenk(K);yaz(z);}
 function kolRenk(K){const s=K.sec&&!K.sec.oldu;K.tp.material.color.setHex(s?YOL[K.yon<0?K.sec.yu:K.sec.as].c:0x6b9494);}
 const ad=t=>T(YOL[t].n[0],YOL[t].n[1]);
 function yaz(z){const K=z.k944;if(K.faz==='dur'||K.faz==='fren'){ARA940.hud('');return;}if(K.sec&&!K.sec.oldu)ARA940.hud((K.yon<0?'▲ ':'▼ ')+ad(K.yon<0?K.sec.yu:K.sec.as)+T(' · kola vur: ',' · strike the lever: ')+ad(K.yon<0?K.sec.as:K.sec.yu),clamp((K.sec.x-CX-9)/(K.sec.x0-CX-9),0,1));else if(K.tip)ARA940.hud(ad(K.tip)+T(' · makas ',' · switch ')+K.n+'/3',null);else ARA940.hud(T('Maden vagonu','Mine cart'));}
 /* yan raydan gelen vagon: en çok üç yolcu */
 function kovala(z,n,rar){const K=z.k944,v=K.VG.find(v=>!v.on);if(!v)return;const oy=K.VG.find(o=>o!==v&&o.on);v.on=1;v.t=0;v.y=oy?-oy.y:K.rnd()<.6?-1:1;v.x=CX-30;v.hx=CX-3+K.rnd()*7;v.bin=[];
  const tur=ARA940.turler(z,e=>!/ranged|summoner|exploder/.test(e.ai)&&/hum|skel|robe|beast/.test(e.rig)&&(e.sc||1)<1.4),uz=ARA940.turler(z,e=>e.ai==='ranged');
  for(let i=0;i<n;i++){const e=spawnEnemy(z,i===2&&K.rnd()<.6?pick(uz):pick(tur),v.x,CZ+v.y*4.3,i===0?rar||0:0,{aggro:1});if(!e)continue;e.rise=1;e.vag944={v,ox:(i-(n-1)/2)*1.05,h:0,bk:.5+i*.45};K.L.push(e);}sfx('chain');}
 const kenar=v=>CZ+v.y*4.3;
 function yolcu(z,dt){const K=z.k944;let i=0;for(const v of K.VG){if(!v.on){koy(K.vg,i++,0,-90,0,.01,.01,.01);continue;}v.t+=dt;const kal=K.L.some(e=>!e.dead&&e.vag944&&e.vag944.v===v);
    if(!v.git){v.x+=(v.hx-v.x)*Math.min(1,dt*1.5);if(v.t>3.2&&!kal){v.git=1;v.hz=0;}}else{v.hz+=dt*9;v.x-=v.hz*dt;v.dus=(v.dus||0)+(v.x<CX-14?dt*8:0);if(v.x<CX-40){v.on=0;v.git=0;v.dus=0;}}
    koy(K.vg,i++,v.x,-.1+Math.sin(v.t*19)*.02-(v.dus||0)*(v.dus||0)*.3,kenar(v),1,1,1,0,0,(v.dus||0)*.12);}K.vg.instanceMatrix.needsUpdate=true;
  for(let j=K.L.length-1;j>=0;j--){const e=K.L[j],q=e.vag944;if(!q||e.dead){K.L.splice(j,1);continue;}const r=e.rig.root;e.rise=1;r.visible=true;
   if(!q.h){e.x=q.v.x+q.ox;e.z=kenar(q.v);r.position.set(e.x,.05,e.z);e.face=q.v.y<0?0:Math.PI;if(e.rig.yaw)e.rig.yaw.rotation.y=e.face;if(Math.abs(q.v.x-q.v.hx)<1.2)q.bk-=dt;if(q.bk<=0){q.h=.001;q.x0=e.x;q.z0=e.z;q.x1=clamp(e.x,23.7,37.3);if(Math.abs(q.x1-30.5)<.9)q.x1=q.x1<30.5?29.3:31.7;q.z1=CZ+q.v.y*1.7;sfx('swing');}}
   else{q.h+=dt/.5;const k=Math.min(1,q.h);e.x=q.x0+(q.x1-q.x0)*k;e.z=q.z0+(q.z1-q.z0)*k;r.position.set(e.x,Math.sin(k*Math.PI)*1.5,e.z);if(k>=1){e.vag944=null;e.rise=0;r.position.y=0;e.cd=Math.max(e.cd,.5);K.L.splice(j,1);sfx('step');shake(e.rar>=2?.35:.07);smoke(e.x,.1,e.z,2,[.32,.28,.22],.5,.6);}}}}
 /* alçak kiriş: s −1 üst şerit, 1 alt şerit, 0 bütün en */
 function kiris(z){const K=z.k944;if(K.KR.length>=5)return;const h=K.rnd();K.KR.push({x:CX+38,s:h<.38?-1:h<.76?1:0,v:0});sfx('ui_tick');}
 function kirisler(z,dt){const K=z.k944;let ya=null;for(let i=0;i<6;i++){const b=K.KR[i];if(!b){koy(K.kr,i,0,-90,0,.01,.01,.01);continue;}const x0=b.x;b.x-=K.hiz*dt;const e=b.s?2.75:5.8,m=CZ+b.s*1.4;koy(K.kr,i,b.x,1.15,m+b.s*1.2,.42,.42,e+(b.s?2.4:4.5));
    if(!ya&&b.x>CX-8)ya=b;
    if(!b.v&&P.x<=x0+.3&&P.x>=b.x-.45){const ic=!b.s||(P.z-CZ)*b.s>-.25;if(ic){b.v=1;if(!(P.roll>0||P.ifr>0||P.leap)){sfx('slam');shake(.5);P.lastKiller=T('Alçak kiriş','A low beam');P.hp-=ST.maxHp*.13;P.ifr=.6;moveEnt(P,-1.6,0,.3);if(P.hp<=0){P.hp=0;playerDie();return;}}}}
    for(const q of z.enemies)if(!q.dead&&!q.vag944&&!q.kr944&&q.x<=x0+.3&&q.x>=b.x-.4&&(!b.s||(q.z-CZ)*b.s>-.2)){q.kr944=1;after(1,()=>{q.kr944=0;});q.hp-=q.max*(q.rar>=2?.15:.5);dmgNum(q.x,q.z,Math.round(q.max*(q.rar>=2?.15:.5)),'phys');if(q.hp<=0){q.hp=0;killEnemy(q,null,{dx:-1,dz:0,over:.3,force:1.6,big:1,el:'phys'});}}}
  for(let i=K.KR.length-1;i>=0;i--)if(K.KR[i].x<CX-34)K.KR.splice(i,1);K.kr.instanceMatrix.needsUpdate=true;
  const s=K.ser;if(ya&&ya.x-P.x<27){s.visible=true;s.scale.set(15,ya.s?2.6:5,1);s.position.z=CZ+ya.s*1.25;s.material.opacity=(.10+.13*Math.abs(Math.sin(z.t940*8)))*clamp((27-(ya.x-P.x))/8,0,1);}else s.visible=false;}
 function makasAc(z){const K=z.k944,A=['altin','alcak','yanik','sakin'].filter(t=>t!==K.tip);const a=A.splice(Math.floor(K.rnd()*A.length),1)[0],b=A.splice(Math.floor(K.rnd()*A.length),1)[0];
  K.n++;K.sec={yu:a,as:b,x:CX+9+K.hiz*7.5,x0:0,oldu:0,son:0};K.sec.x0=K.sec.x;renkler(K);kolRenk(K);sfx('bell');banner(T('Makas','The switch'),'▲ '+ad(a)+'   ·   ▼ '+ad(b));if(K.n===1&&!P.ip944){P.ip944=1;ARA940.satir('Öndeki kola vur, makas dönsün.','Strike the lever at the front to turn the switch.');}}
 function tipBas(z,t){const K=z.k944;K.tip=t;K.gec.push(t);K.t=0;K.bek=1.2;K.krb=.6;K.ates=1.5;K.dlg=0;kolRenk(K);ARA940.satir(...{altin:['Altın Damarı: sandık geliyor, peşinde de onlar.','Gold Vein: a chest is coming, and so are they.','#ffd070'],alcak:['Alçak Tavan: kızaran şeritten çekil ya da takla at.','Low Ceiling: leave the red lane or roll.','#ff9a6a'],yanik:['Yanık Galeri: tavandan kor dökülüyor.','Burnt Gallery: embers fall from the roof.','#ffb070'],sakin:['Kuru Damar: rüzgâr serin, yaraların kapanıyor.','Dry Vein: the wind is cool and your wounds close.','#8fe0d4']}[t]);
  if(t==='altin')after(2,()=>{if(Z!==z)return;const b=freeSpot(z,26.5,CZ);addChest(z,b.x,b.z,false);smoke(b.x,.3,b.z,6,[.4,.34,.24],.8,.7);sfx('slam');shake(.3);});}
 function tikV(z,dt){const K=z.k944;K.t+=dt;U.t.value=z.t940;U.gz.value.set(P.x,1.5,P.z);if(K.kbek>0)K.kbek-=dt;
  const h=K.faz==='dur'?0:K.faz==='fren'?Math.max(0,K.kal*.9):K.tip==='alcak'?16:13.5;K.hiz+=(h-K.hiz)*Math.min(1,dt*(K.faz==='kalk'?1.1:2.4));if(K.faz==='fren'&&K.kal<.05)K.hiz=0;const dx=K.hiz*dt;K.yol+=dx;
  U.al.value+=((K.tip==='altin'&&K.faz==='yol'?1:0)-U.al.value)*Math.min(1,dt*1.5);
  if(K.hiz>2){if((K.ses-=dx)<=0){K.ses=4.5;try{tone(150,.05,'square',.018,90);tone(120,.05,'square',.016,80,.09);}catch(_){}}cam.shake=Math.max(cam.shake,.085+.03*Math.sin(z.t940*3));if(Math.random()<dt*5)sparks(23+Math.random()*15,-.5,CZ+(Math.random()<.5?-1.4:1.4),[[1,.6,.2]],3,3,.35,.05);}
  if(K.sec){K.sec.x-=dx;const m=K.sec;if(!m.oldu&&m.x<CX+9){m.oldu=1;m.son=K.yon;sfx('clang');sfx('slam');shake(.55);tipBas(z,K.yon<0?m.yu:m.as);}if(m.oldu&&m.x<CX-34)K.sec=null;}
  /* kol: yukarı ya da aşağı yatar */
  const he=K.yon*.62;K.kl.rotation.x+=(he-K.kl.rotation.x)*Math.min(1,dt*14);K.ok.position.z=K.yon*.75;K.ok.rotation.x=K.yon*Math.PI/2;const pr=K.sec&&!K.sec.oldu?1+.18*Math.sin(z.t940*9):1;K.tp.scale.setScalar(.14*pr);K.ok.visible=!!(K.sec&&!K.sec.oldu);
  akit(z);yolcu(z,dt);kirisler(z,dt);if((K.hd=(K.hd||0)-dt)<=0){K.hd=.12;yaz(z);}
  const sag=ARA940.say(z),ek=Math.min(1,Math.floor(z.floor/70));K.bek-=dt;
  /* boşluğa sıkışan düşman geri gelir */
  for(const e of z.enemies)if(!e.dead&&!e.vag944&&!e.rise&&!e.uc836&&cellAt(z,Math.floor(e.x),Math.floor(e.z))!==0){e.bs944=(e.bs944||0)+dt;if(e.bs944>1.2){e.bs944=0;const p=freeSpot(z,e.x<30?26:34,CZ);e.x=p.x;e.z=p.z;}}
  if(K.faz==='kalk'){if(K.bek<=0){K.bek=6;kovala(z,2+ek);}if(K.t>8){K.faz='yol';makasAc(z);}}
  else if(K.faz==='yol'){
   if(K.tip&&(!K.sec||K.sec.oldu)){const t=K.tip,s=K.t;
    if(t==='altin'){if(K.bek<=0&&sag<7&&K.dlg<3){K.dlg++;K.bek=4;kovala(z,3,K.dlg===2?2:0);}}
    else if(t==='alcak'){if(s<11.5&&(K.krb-=dt)<=0){K.krb=1.15+K.rnd()*.5;kiris(z);}if(K.bek<=0&&K.dlg<1){K.dlg++;kovala(z,2);}if(s>11&&!K.od){K.od=1;ARA940.odul(z,34,CZ,2,1);}}
    else if(t==='yanik'){if(s<11.5&&(K.ates-=dt)<=0){K.ates=.95;for(const o of[0,1]){const p=o?{x:P.x+(P.x<30?1:-1)*R(2.2,4),z:CZ+R(-1.7,1.7)}:{x:P.x,z:P.z};tele({shape:'circle',x:p.x,z:p.z,r:1.25,delay:1.05,dmg:ST.maxHp*.11,el:'fire',own:'e',col:0xff7a20,onRes:()=>{fireBurst(p.x,.2,p.z,.7);sfx('fire');for(const e of z.enemies)if(!e.dead&&!e.vag944&&Math.hypot(e.x-p.x,e.z-p.z)<1.5){e.hp-=e.max*(e.rar>=2?.08:.3);if(e.hp<=0){e.hp=0;killEnemy(e);}}}});}}if(K.bek<=0&&K.dlg<2){K.dlg++;K.bek=5;kovala(z,2);}if(s>11&&!K.od){K.od=1;ARA940.odul(z,34,CZ,2+(K.rnd()<.3?1:0),2);}}
    else{P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.055*dt);P.mp=Math.min(ST.maxMp,P.mp+ST.maxMp*.06*dt);if(Math.random()<dt*5)sparks(P.x+R(-.5,.5),.3,P.z+R(-.5,.5),[[.4,1,.85]],1,1,.8,.06,-1);if(K.bek<=0&&K.dlg<1){K.dlg++;kovala(z,2);}}
    if(s>12.5){K.od=0;if(K.n<3){if(!K.sec)makasAc(z);}else{K.faz='fren';K.kal=46;K.KR.length=0;istasyon(z);banner(T('Son durak','Last stop'),T('Frenler tutuyor','The brakes are biting'));sfx('chain');}}}}
  else if(K.faz==='fren'){K.kal-=dx;K.ist.g.position.x=Math.max(0,K.kal);for(let i=0;i<2;i++)sparks(24+Math.random()*13,-.45,CZ+(i?1.4:-1.4),[[1,.7,.25],[1,.5,.15]],2,4,.4,.06);if(K.kal<.12||K.hiz<.12&&K.t>16){K.ist.g.position.x=0;K.hiz=0;K.faz='dur';sfx('slam');shake(.5);varis(z);}}}
 /* son durak: kuzeydeki taş rıhtım */
 function istasyon(z){const K=z.k944,g=new THREE.Group(),M=mats557(),f=actMats(z.act).floor,m4=new THREE.Matrix4(),im=[new THREE.InstancedMesh(RG.box,f[0],78),new THREE.InstancedMesh(RG.box,f[1],78)],n=[0,0];g.userData.dyn=1;g.userData.keep12=1;
  for(let x=25;x<38;x++)for(let y=15;y<21;y++){const i=hash2(x,y,5)<.7?0:1;m4.makeScale(1,.6,1);m4.setPosition(x+.5,-.3,y+.5);im[i].setMatrixAt(n[i]++,m4);}im.forEach((o,i)=>{o.count=n[i];o.frustumCulled=false;o.userData.keep12=1;g.add(o);});
  mesh(RG.box,M.stoneD,g,31.5,-5.6,18,12.6,10,5.6);for(const x of[25.4,37.6]){mesh(RG.box,M.stoneD,g,x,1.2,15.4,.8,2.6,.8);mesh(RG.sph,M.ember,g,x,2.75,15.4,.22,.3,.22);}for(let x=26.6;x<37;x+=1.5)mesh(RG.box,M.stone,g,x,.35,15.2,1.1,.7,.5);
  g.position.x=K.kal;z.group.add(g);K.ist={g};}
 function varis(z){const K=z.k944;ARA940.hud('');for(let x=25;x<38;x++)for(let y=15;y<21;y++)z.grid[y*z.W+x]=0;z.rooms.push(ARA940.oda(25,15,13,6));z.exitRoom=z.rooms[1];
  const bek=K.VG;for(const e of K.L)if(e.vag944){const p=freeSpot(z,30,18);e.x=p.x;e.z=p.z;e.vag944=null;e.rise=0;e.rig.root.position.y=0;}K.L.length=0;for(const v of bek)v.on=0;yolcu(z,0);
  z.lights.push({x:25.4,y:2.8,z:16,c:0xffa050,i:2,r:9,fl:1},{x:37.6,y:2.8,z:16,c:0xffa050,i:2,r:9,fl:1});addChest(z,28.2,17,false);ARA940.odul(z,30.5,18.2,2,1);
  const ex=addExit(z,34.4,17.2,'bossexit');ex.label=T('Alt kata in','Descend');ex.act=()=>ARA940.bitir(z);sfx('b_seal');banner(T('Rayın sonu','End of the line'),T('Rıhtıma çık, aşağısı orada','Step onto the platform; the way down is there'));}
 function girV(z){const K=z.k944;renkler(K);const it=ARA940.is(z,36.6,CZ,T('Makası çevir','Turn the switch'),()=>cevir(z),1.9,K.kg);it.kind='kol944';}
 /* kola vurmak: burnundaki savuruş da kolu çevirir */
 ON.add('skill',()=>{const z=Z;if(!z||z.ara940!=='vagon'||!z.k944)return;const dx=36.6-P.x,dz=CZ-P.z,d=Math.hypot(dx,dz);if(d<1.9&&(d<.6||Math.sin(P.face)*dx/d+Math.cos(P.face)*dz/d>.2))cevir(z);},0,'vagon944');
 /* yan vagondayken vurulan düşer */
 ON.add('hit',e=>{const q=e&&e.vag944,z=Z;if(!q||q.h||e.dead||e.rar>=2||!z||z.ara940!=='vagon')return;e.vag944=null;e.rise=0;e.hp=0;const y=q.v.y;dmgNum(e.x,e.z,T('VAGONDAN DÜŞTÜ','OFF THE CART'),'crit',true,1.5);sfx('clang');
  if(typeof UCM836!=='undefined'&&UCM836.on()){e.at836={x:e.x-1.2,z:e.z+y*1.2,h:.9,p:null,dx:0,dz:y};}killEnemy(e,null,{dx:-.6,dz:y,over:.1,force:1.4,el:'phys'});},50,'vagon944h');
 ARA940.ekle('vagon',{ad:['Maden Vagonu','The Mine Cart'],alt:['Rayın sonu görünmüyor','You cannot see where the rails end'],kur:kurV,gir:girV,tik:tikV},944);
}
