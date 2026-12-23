/* 941 · Kafes Pususu: büyük yük kafesi iki katın arasında durur. Kuyunun duvarı akmayı keser, zincirler gerilir, aşağıdan tırmananlar gelir.
   Dokuz adımlık ızgarada dört dalga. Zincirdeyken vurulan düşman (seçkin hariç) düşer; kenardakine takla atınca o da düşer (836).
   İkinci dalgadan sonra zincir kayar, kafes birkaç kulaç birden iner. Son dalgada Zincir Kıran çıkar. Bitince çıkrık döner, kol asıl kata indirir.
   Çizim: kuyu 1, dip 1, zincir 1, kafes örnekli kutular; yeni gerçek ışık yok (fenerler ışık havuzundan). Kapatma: ?c941=0 */
{
 const {T,S:AS}=ARA940,C=24.5,Y=4.5,ZR=9.7,V3=(x,y,z)=>new THREE.Vector3(x,y,z);
 /* sekiz tırmanma zinciri: kenar başına iki, ızgaranın bir adım dışında */
 const ZN=[];for(const s of[-1,1])for(const u of[-2.3,2.3]){ZN.push([C+u,C+s*(Y+.72),0,s]);ZN.push([C+s*(Y+.72),C+u,s,0]);}
 let MK=null,MD=null,ZG=null,ZM=null;const U={n:{value:null},kay:{value:0},t:{value:0},kor:{value:new THREE.Color(0xff6a20)},tas:{value:new THREE.Color(0x6a5a4c)},gz:{value:V3(C,1.4,C)},kis:{value:1}};
 function malzeme(){if(MK)return;U.n.value=SB830.gurultu();
  /* kuyu duvarı: elle örülmüş taş sıraları, her yedi sırada bir kemerli oyuk; kay arttıkça duvar yukarı akar */
  MK=SB830.boya(new THREE.ShaderMaterial({uniforms:U,side:THREE.BackSide,fog:false,vertexShader:'varying vec3 w;varying vec2 q;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;q=uv;gl_Position=projectionMatrix*viewMatrix*p;}',
   fragmentShader:`uniform sampler2D n;uniform float kay,t,kis;uniform vec3 kor,tas,gz;varying vec3 w;varying vec2 q;
  float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  void main(){float a=q.x*60.,y=w.y-kay;float s=floor(y/.78),x=a*.62+mod(s,2.)*.5+h1(vec2(s,3.))*.3,k=floor(x);vec2 f=vec2(fract(x),fract(y/.78));
   vec4 g=texture2D(n,vec2(a*.045,y*.05)),g2=texture2D(n,vec2(a*.19,y*.21));
   vec2 e=min(f,1.-f)*vec2(1.6,.78);float d=min(e.x,e.y)-(g2.r-.5)*.07,der=smoothstep(.015,.075,d);
   float to=.55+.6*h1(vec2(k,s))+.35*(g.g-.5)+.3*(g2.g-.5);
   /* taşın üst kenarı ışık alır, alt kenarı gölgede */
   float kab=.8+.45*smoothstep(.55,.95,f.y)-.35*smoothstep(.35,.05,f.y);
   vec3 c=tas*to*kab*mix(.16,1.,der);
   /* kuşak ve oyuk */
   float sr=floor(y/7.02),yy=fract(y/7.02)*7.02,bo=smoothstep(.0,.06,abs(yy-.4)-.34);c*=mix(1.45,1.,bo);
   float ko=floor(a/7.5),ax=(fract(a/7.5)-.5)*7.5,var=step(.52,h1(vec2(ko,sr+7.)));float ke=1.15*sqrt(max(0.,1.-pow(max(0.,yy-3.)/1.9,2.)));float ic=var*step(1.05,yy)*step(yy,4.85)*smoothstep(.06,-.04,abs(ax)-min(1.15,ke));
   float ce=var*step(.95,yy)*step(yy,5.1)*smoothstep(.32,.22,abs(ax)-min(1.15,ke))*(1.-ic);c=mix(c,tas*(1.05+.3*g2.g)*(.7+.5*fract(yy*1.3)),ce*.8);
   float mum=step(.35,h1(vec2(ko,sr)));float ti=.85+.15*sin(t*9.+ko*3.)*sin(t*5.3+sr);vec3 oy=tas*.10+vec3(1.,.55,.22)*mum*ti*(.75*exp(-1.3*length(vec2(ax*1.2,yy-1.45)))+2.2*smoothstep(.10,.02,length(vec2(ax*1.6,(yy-1.42)*.7))));
   c=mix(c,oy,ic);
   float al=clamp((-w.y-1.)/22.,0.,1.);vec3 l=kor*(.10+1.35*al*al)+vec3(.085,.115,.18)*(1.-al);
   vec3 dd=gz-w;l+=vec3(1.,.62,.34)*1.75/(1.+dot(dd,dd)*.060)*kis;float us=smoothstep(4.,13.,w.y);
   vec3 o=mix(c*l*1.35,oy*.9+c*l,ic)*(1.-.92*us);gl_FragColor=vec4(o,1.);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
 }`}));
  MD=SB830.boya(new THREE.ShaderMaterial({uniforms:U,fog:false,vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
   fragmentShader:`uniform sampler2D n;uniform float t,kay;uniform vec3 kor;varying vec3 w;void main(){vec2 q=w.xz-vec2(24.5);float a=texture2D(n,q*.03+vec2(t*.006,kay*.004)).r,b=texture2D(n,q*.075+vec2(-t*.01,t*.012)+a*.2).b;float r=length(q)/9.7;
   float d=pow(clamp(b,0.,1.),5.)*1.4+pow(a,3.)*.5;vec3 c=kor*(.05+d*(1.1-.75*r))+vec3(1.,.7,.35)*pow(d,3.)*.35;gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <encodings_fragment>
 }`}));
  /* zincir: 34 halkalık tek parça; üstten asılı */
  const Yg=new SB830.Yigin(),tr=new THREE.TorusGeometry(.13,.04,4,8);for(let i=0;i<72;i++)Yg.ekle(tr,SB830.mat(0,-i*.21,0,.8,1.12,1,0,i%2?Math.PI/2:0,0),i%5?0x57504a:0x6a5a48);ZG=Yg.geo();ZM=new THREE.MeshLambertMaterial({vertexColors:true});}
 const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_p=V3(),_s=V3(1,1,1);
 function zincirYaz(z){const K=z.k941,m=K.zn;for(let i=0;i<8;i++){const g=K.ger[i];_e.set(Math.sin(z.t940*1.3+i*2.1)*(.012+g*.02),0,Math.cos(z.t940*1.1+i)*(.012+g*.02));_q.setFromEuler(_e);_p.set(ZN[i][0],ZN[i][3]>0?.12:6.4+K.kay%.42,ZN[i][1]);_m.compose(_p,_q,_s);m.setMatrixAt(i,_m);}
  for(let i=0;i<4;i++){const a=i<2?-1:1,b=i%2?-1:1;_q.setFromEuler(_e.set(b*.42,0,-a*.42,'ZXY'));_p.set(C+a*(b>0?1.1:.5),12.5,C-1.6);_m.compose(_p,_q,b>0?_s.set(.001,.001,.001):_s.set(1.7,.72,1.7));_s.set(1,1,1);m.setMatrixAt(8+i,_m);}m.instanceMatrix.needsUpdate=true;}
 function kurK(z){const g=ARA940.izgara(z,49,49);g.disk(C,C,ZR+1,2);g.kutu(20,20,9,9,0);z.dip767=1;z.yok692=1;z.uc832=new THREE.Color(0xff6a20);
  const r=ARA940.oda(20,20,9,9);z.rooms=[r];z.exitRoom=r;z.start={x:C,z:C+1.2};malzeme();const pal=SB830.pal({act:z.act940});U.kor.value.setHex(pal.dip);U.kis.value=1;
  const w=ACTS[z.act].wall.b;U.tas.value.setRGB(w[0]/255,w[1]/255,w[2]/255).multiplyScalar(.62);
  const cy=new THREE.Mesh(new THREE.CylinderGeometry(ZR,ZR,46,40,1,true),MK);cy.position.set(C,-9,C);cy.name='kuyu941';cy.frustumCulled=false;z.group.add(cy);
  const di=new THREE.Mesh(new THREE.CircleGeometry(ZR,28),MD);di.rotation.x=-Math.PI/2;di.position.set(C,-25,C);di.name='dip941';z.group.add(di);
  const k=kit557(z),M=k.M;
  /* döşeme: kalın tahtalar, altında iki demir kiriş, ortada ızgara */
  for(let i=0;i<18;i++){const x=20.25+i*.5,o=hash2(i,3,941);if(i===8||i===9){k.box(M.wood,x,-.07,21.7,.47,.14,3.4,0,0,0,0xb09a82);k.box(M.wood,x,-.07,27.3,.47,.14,3.4,0,0,0,0xa08c76);continue;}const c=[0xc0a88e,0x9a8672,0xb29c82,0x8a7866][Math.floor(o*4)];const b=22+hash2(i,5,941)*5;k.box(M.wood,x,-.07+o*.02,(20+b)/2,.47,.14,b-20-.03,0,0,0,c);k.box(M.wood,x,-.07+(1-o)*.02,(b+29)/2,.47,.14,29-b-.03,0,0,0,c);}
  for(let i=0;i<5;i++)k.box(M.iron,24.1+i*.2,-.06,C,.06,.12,2.2);for(let i=0;i<9;i++)k.box(M.iron,C,-.05,23.45+i*.26,1.02,.08,.05);
  for(const x of[21.6,27.4])k.box(M.iron,x,-.28,C,.34,.3,9.6);for(const y of[21.2,27.8])k.box(M.iron,C,-.24,y,9.6,.26,.3);
  /* çerçeve, dikmeler, perçinler */
  for(const s of[-1,1]){k.box(M.iron,C,.02,C+s*4.62,9.5,.26,.26);k.box(M.iron,C+s*4.62,.02,C,.26,.26,9.5);if(s<0)k.box(M.rust,C,3.3,C+s*4.62,9.4,.13,.13);k.rod(M.rust,C+s*4.62,3.3,C-4.6,C+s*4.62,1.2,C+4.6,.06);
   for(const b of[-1,1]){k.box(M.iron,C+s*4.62,b<0?1.66:.62,C+b*4.62,.24,b<0?3.4:1.3,.24);k.box(M.rust,C+s*4.62,.3,C+b*4.62,.4,.5,.4);if(b<0)k.rod(M.iron,C+s*4.6,3.3,C+b*4.6,C+s*.35,9.5,C-1.6,.07);
    /* korkuluk: zincirlerin karşısı açık */
    for(const[a0,a1]of[[-4.5,-3.1],[-1.5,1.5],[3.1,4.5]]){const m=(a0+a1)/2,L=a1-a0;if(b>0){k.box(M.iron,C+m,.62,C+s*4.62,L,.07,.07);k.box(M.iron,C+s*4.62,.62,C+m,.07,.07,L);const n=Math.round(L/.42);for(let i=0;i<=n;i++){const u=a0+L*i/n;k.cyl(M.iron,C+u,.32,C+s*4.62,.028,.62);k.cyl(M.iron,C+s*4.62,.32,C+u,.028,.62);}}}}}
  for(let i=0;i<26;i++){const u=20.2+i*.345;for(const s of[-1,1]){k.box(M.rust,u,.17,C+s*4.62,.07,.06,.07);k.box(M.rust,C+s*4.62,.17,u,.07,.06,.07);}}
  /* dört köşe feneri */
  for(const s of[-1,1])for(const b of[-1,1]){const x=C+s*4.15,q=C+b*4.15,y0=b<0?0:-1.05;k.box(M.iron,x+s*.2,2.35+y0,q+b*.2,.36,.06,.06,Math.PI/4*(s*b));k.box(M.iron,x,2.02+y0,q,.26,.05,.26);k.box(M.iron,x,1.62+y0,q,.26,.05,.26);k.sph(M.ember,x,1.78+y0,q,.075,.12,.075,0xffb060);k.cone(M.flame,x,1.82+y0,q,.06,.2);z.lights.push({x,y:1.9,z:q,c:0xffa050,i:b<0?1.9:1.5,r:8.5,fl:1});}
  /* yük: köşede birkaç sandık, ip */
  brk557(z,'crate',20.7,20.8);brk557(z,'crate',21.5,20.6);brk557(z,'barrel',28.3,20.7);brk557(z,'barrel',28.4,28.2);k.B.add(k.T.tor,M.rope,20.8,.1,28.1,.3,.3,.55,0,Math.PI/2,0);k.B.add(k.T.tor,M.rope,20.8,.22,28.1,.26,.26,.55,0,Math.PI/2,0);
  k.B.flush(z);
  const zn=new THREE.InstancedMesh(ZG,ZM,12);zn.name='zincir941';zn.frustumCulled=false;zn.userData.keep12=1;zn.userData.dyn=1;zn.renderOrder=1;z.group.add(zn);
  z.k941={faz:'in',t:0,hiz:7.5,kay:0,dalga:0,kuy:[],bek:0,zn,ger:new Float32Array(8),L:[],ses:0,bos:0};zincirYaz(z);}
 /* dalgalar: tür kümeleri; derinlikle kalabalıklaşır */
 function dalga(z,n){const K=z.k941,ek=Math.min(3,Math.floor(z.floor/45)),ya=ARA940.turler(z,(e,t)=>/hum|skel|robe/.test(e.rig)&&!/ranged|summoner|exploder|slammer/.test(e.ai)),uz=ARA940.turler(z,e=>e.ai==='ranged'),agir=ARA940.turler(z,e=>/slammer|charger/.test(e.ai)&&/hum|skel|golem/.test(e.rig));
  const L=[];const s=[0,3,4,5,3][n]+ek;for(let i=0;i<s;i++)L.push([pick(ya),0]);if(n===2)L.push([pick(uz),0]);if(n===3)L.push([pick(uz),0],[pick(ya),1]);if(n===4)L.push([pick(agir),2]);
  K.kuy=L;K.bek=.2;K.dalga=n;K.bos=0;}
 function tirman(z,t,rar){const K=z.k941;let en=0,b=-1e9;for(let i=0;i<8;i++){const d=Math.hypot(ZN[i][0]-P.x,ZN[i][1]-P.z),v=-K.ger[i]*9+Math.random()*3+Math.min(5,d)*.35;if(v>b){b=v;en=i;}}
  const c=ZN[en],e=spawnEnemy(z,t,c[0],c[1],rar,{aggro:1,...(rar===2?{hpMul:1.25}:{})});if(!e)return;e.rise=1;e.tir941={i:en,y:-8.5,h:0,v:rar===2?2.6:3.4+Math.random()*.7};e.xpm=(e.xpm||1)*1.15;e.rig.root.position.set(c[0],-8.5,c[1]);e.face=Math.atan2(-c[2],-c[3]);K.L.push(e);K.ger[en]=1;
  if(rar===2){e.name=e.champ=T('Zincir Kıran','The Chainbreaker');e.zk941=1;bigMsg(T('ZİNCİR KIRAN','THE CHAINBREAKER'),'#ff9a5a');}try{sfx('chain');}catch(_){}}
 /* zincirden düşür */
 function dusur(z,e){const c=ZN[e.tir941.i];e.tir941=null;e.rise=0;const y=e.rig.root.position.y;const Yl={x:e.x+c[2]*1.1,z:e.z+c[3]*1.1,h:Math.max(.2,y+.4),p:null,dx:c[2],dz:c[3]};e.hp=0;
  dmgNum(e.x,e.z,T('ZİNCİRDEN DÜŞTÜ','OFF THE CHAIN'),'crit',true,1.5);sfx('clang');shake(.12);z.k941.dus=(z.k941.dus||0)+1;
  if(typeof UCM836!=='undefined'&&UCM836.on()){e.at836=Yl;killEnemy(e,null,{dx:c[2],dz:c[3],over:.1,force:1.4,el:'phys'});}else{killEnemy(e,null,{dx:c[2],dz:c[3],over:.1,force:1.4,el:'phys'});e.gone=1;}}
 function tik(z,dt){const K=z.k941;K.t+=dt;U.t.value=z.t940;U.gz.value.set(P.x,1.5,P.z);
  /* kuyunun akışı */
  const h=K.faz==='in'?7.5:K.faz==='kay'?15:K.faz==='son'?4.2:0;K.hiz+=(h-K.hiz)*Math.min(1,dt*(h>K.hiz?5:14));if(K.hiz<.05&&!h)K.hiz=0;K.kay+=K.hiz*dt;U.kay.value=K.kay;
  if(K.hiz>1&&(K.ses-=dt)<=0){K.ses=.5;try{sfx('chain');}catch(_){}cam.shake=Math.max(cam.shake,.10);}
  for(let i=0;i<8;i++)K.ger[i]=Math.max(0,K.ger[i]-dt*.4);
  /* tırmananlar */
  for(let i=K.L.length-1;i>=0;i--){const e=K.L[i],q=e.tir941;if(!q||e.dead){K.L.splice(i,1);continue;}const c=ZN[q.i],r=e.rig.root;K.ger[q.i]=1;e.rise=1;e.rig.root.visible=true;
   if(!q.h){q.y+=q.v*dt*(.55+.45*Math.abs(Math.sin(z.t940*4+q.i)));e.x=c[0];e.z=c[1];if(q.y>=-.15){q.h=.001;q.x0=e.x;q.z0=e.z;sfx('swing');}
    e.face=Math.atan2(-c[2],-c[3]);r.position.set(e.x,q.y-.2,e.z);if(e.rig.yaw)e.rig.yaw.rotation.y=e.face;}
   else{q.h+=dt/.42;const k=Math.min(1,q.h),x=q.x0-c[2]*1.55,y=q.z0-c[3]*1.55;e.x=q.x0+(x-q.x0)*k;e.z=q.z0+(y-q.z0)*k;r.position.set(e.x,Math.sin(k*Math.PI)*1.1-.15*(1-k),e.z);
    if(k>=1){e.tir941=null;e.rise=0;r.position.y=0;e.cd=Math.max(e.cd,.45);K.L.splice(i,1);shake(e.rar>=2?.4:.08);sfx(e.rar>=2?'slam':'step');smoke(e.x,.1,e.z,e.rar>=2?6:2,[.32,.28,.22],.5,.6);if(e.rar>=2)ringFx(e.x,e.z,0xffa050,.4,2.6,.4);}}}
  zincirYaz(z);
  const sag=ARA940.say(z);
  if(K.faz==='in'){if(K.t>2.5){K.faz='dur';K.t=0;K.hiz=0;shake(.95);sfx('slam');sfx('clang');flashFx(C,5,C,0xffb070,2,.2);banner(T('Zincir durdu','The chain has stopped'),T('Aşağıdan tırmanıyorlar','They are climbing from below'));for(let i=0;i<10;i++)smoke(R(20.5,28.5),.2,R(20.5,28.5),1,[.3,.26,.2],.7,.7);}}
  else if(K.faz==='dur'){if(K.t>1.5){K.faz='dalga';dalga(z,1);if(!P.ip941){P.ip941=1;ARA940.satir('Zincirdeyken vur: düşerler. Kenardakine takla at.','Hit them while they hang: they fall. Roll into those at the edge.');}}}
  else if(K.faz==='dalga'){K.bek-=dt;if(K.kuy.length&&K.bek<=0){const[t,r]=K.kuy.shift();K.bek=r===2?1.2:.45+Math.random()*.5;tirman(z,t,r);}
   if((K.hd=(K.hd||0)-dt)<=0){K.hd=.12;ARA940.hud(T('Kafes pususu · dalga ','Cage ambush · wave ')+K.dalga+'/4',(K.dalga-1+(K.kuy.length?0:1-Math.min(1,sag/6)))/4);}
   /* ulaşılamayan düşman dövüşü kilitlemesin */
   if(!K.kuy.length&&sag){K.bos+=dt;if(K.bos>4){K.bos=0;for(const e of z.enemies)if(!e.dead&&!e.tir941&&!e.uc836&&cellAt(z,Math.floor(e.x),Math.floor(e.z))!==0){const p=freeSpot(z,C+R(-2,2),C+R(-2,2));e.x=p.x;e.z=p.z;}}}
   if(!K.kuy.length&&(!sag||K.dalga<4&&sag<=1&&!z.enemies.some(e=>!e.dead&&e.rar>=1))){
    if(K.dalga===2){K.faz='kay';K.t=0;sfx('break');sfx('chain');shake(.8);ARA940.satir('Zincir kaydı!','The chain slips!','#ff9a6a');}
    else if(K.dalga<4){K.faz='ara';K.t=0;}else if(!sag)son(z);}}
  else if(K.faz==='kay'){U.kis.value=.55+.45*Math.abs(Math.sin(K.t*17));cam.shake=Math.max(cam.shake,.32);if(K.t>1.25){U.kis.value=1;K.faz='ara';K.t=0;K.hiz=0;shake(1);sfx('slam');sfx('clang');}}
  else if(K.faz==='ara'){if(K.t>1.1){K.faz='dalga';dalga(z,K.dalga+1);}}
  else if(K.faz==='son'){ARA940.hud(T('Çıkrık dönüyor','The winch turns again'));}}
 function son(z){const K=z.k941;K.faz='son';K.t=0;sfx('b_seal');sfx('chain');banner(T('Çıkrık yeniden döndü','The winch turns again'),T('Kolu çekince kafes seni aşağı bırakır','Pull the lever and the cage sets you down'));
  for(const e of z.enemies)if(!e.dead&&!e.ally){e.hp=0;killEnemy(e);}addChest(z,C,C-1.6,false);ARA940.odul(z,C-1.4,C-.6,2+(z.floor>25&&Math.random()<.35?1:0));P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.35);ringFx(P.x,P.z,0xe8c890,.4,3,.6);
  const g=new THREE.Group(),M=mats557();g.position.set(C+3.4,0,C-3.6);g.userData.dyn=1;mesh(RG.box,M.iron,g,0,.12,0,.6,.24,.5);const k=new THREE.Group();k.position.y=.2;k.rotation.z=.5;mesh(RG.cyl,M.woodD,k,0,.6,0,.05,1.2,.05);mesh(RG.sph,M.ember,k,0,1.22,0,.11,.11,.11);g.add(k);z.group.add(g);K.kol=k;
  z.lights.push({x:C+3.4,y:1.2,z:C-3.6,c:0x3fe0cc,i:1.6,r:6});
  K.is=ARA940.is(z,C+3.4,C-3.6,T('Kolu çek ve in','Pull the lever and descend'),()=>{k.rotation.z=-.6;sfx('clang');shake(.3);ARA940.bitir(z);},2.4,g);}
 ON.add('hit',e=>{if(e&&e.tir941&&!e.dead&&!(e.rar>=2)&&Z&&Z.ara940==='kafes')dusur(Z,e);},50,'kafes941');
 ARA940.ekle('kafes',{ad:['Kuyunun Ortası','Halfway Down the Shaft'],alt:['Kafes iniyor','The cage descends'],kur:kurK,tik,sil(){MK&&(U.kis.value=1);}},941);
}
