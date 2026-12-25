/* 970 · Güç Damarı: her beşinci kattaki patronun üç gücü, ondan önceki üç kata gömülü birer kalpten beslenir. Kalpten çıkan kor damar taşın üstünde atar ve seni ona götürür.
 Kırarsan patron o güç olmadan gelir. Bırakırsan kalp dövüşte patronun çevresinde döner, düşünce ganimete dönüşür.
   2., 7., 12. … kat  Mühür Kalkanı (sütunlu dokunulmazlık yok)   3., 8. …  Yer Yaran (evre saldırıları ve kül yağmuru yok)   4., 9. …  Son Öfke (çıldırma ve son halka yok)
 Kayıt: P.guc970={k:blok, g:görülen, b:kırılan} (bit maskesi), yeni blokta sıfırlanır. Ortak oyunda kapalı. Çizim: kalp 1, pençe 1, damar 1; patronda sağlam kalp başına 1. Yeni ışık yok. Kapatma: ?c970=0 */
const GUC970=(()=>{
 const off=/[?&]c970=0\b/.test(location.search),S={z:null,k:null,bs:null,ar:0,L:[],n:0,err:0},T=(a,b)=>T16(a,b);
 const on=()=>!off&&!NET.on;if(!PERSIST.includes('guc970'))PERSIST.push('guc970');
 const G=[{n:()=>T('Mühür Kalkanı','Seal Shield'),y:()=>T('kalkansız gelir','comes without its shield'),c:[.25,.95,1]},{n:()=>T('Yer Yaran','Groundbreaker'),y:()=>T('zemini yaramaz','cannot split the ground'),c:[1,.50,.12]},{n:()=>T('Son Öfke','Last Fury'),y:()=>T('sonunda çıldırmaz','never goes berserk'),c:[1,.13,.20]}];
 const hex=i=>new THREE.Color(...G[i].c).getHex(),css=i=>'#'+new THREE.Color(...G[i].c).getHexString();
 const ff=z=>z.ff||z.floor||0,gercek=z=>!!z&&z.kind==='dungeon'&&typeof realFloor==='function'&&realFloor(z)&&!z.train&&!z.prolog10&&!z.pvp;
 const blok=z=>z.act+':'+Math.ceil(ff(z)/5),sira=z=>gercek(z)&&!z.boss&&!z.lordArena&&ff(z)%5>=2?ff(z)%5-2:-1;
 const rec=z=>{const k=blok(z);if(!P.guc970||P.guc970.k!==k)P.guc970={k,g:0,b:0};return P.guc970;};
 const ad=z=>{const f=Math.ceil(ff(z)/5)*5,L=lordOf(z.act,f);if(L)return L.n;const b=BOSS[ACTS[z.act].boss];return b?b.n:T('Patron','Boss');};
 /* ---- örgüler: bir kez kurulur ---- */
 let gK=null,gP=null,mP=null;
 function kalpGeo(){if(gK)return gK;const Y=new SB830.Yigin(),I=new THREE.Matrix4(),s=new THREE.SphereGeometry(.6,LOW?16:30,LOW?12:22),p=s.attributes.position;
  /* iki karıncık, sivri uç */for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const a=y<0?1-.62*Math.pow(-y/.6,1.35):1+.10*(y/.6);x*=a*1.08;z*=a*.9;y=y<0?y*1.32:y*.92+.16*Math.abs(x);x+=y<0?-.16*Math.pow(-y,1.4):0;const o=Math.exp(-Math.pow((x-.06-y*.18)*9,2))*.07*(z>0?1:.3);p.setXYZ(i,x,y,z-(z>0?o:-o));}
  s.computeVertexNormals();Y.ekle(s,I,0xffffff);
  /* kopuk atardamarlar */const v=(a,b,c)=>new THREE.Vector3(a,b,c);for(const[q,r]of[[[v(.06,.42,0),v(.10,.78,.04),v(-.18,1.02,.02),v(-.46,.88,-.04)],.15],[[v(-.2,.4,.05),v(-.28,.7,.05),v(-.18,.98,-.12)],.11],[[v(.28,.36,-.04),v(.46,.62,0),v(.62,.72,.10)],.10],[[v(.1,-.1,.42),v(-.1,-.4,.40),v(-.2,-.66,.16)],.045],[[v(-.3,.2,.34),v(-.05,.0,.50),v(.22,-.12,.42)],.04]])Y.ekle(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(q),LOW?6:12,r,LOW?6:9),I,0xffffff);
  return gK=Y.geo();}
 function penceGeo(){if(gP)return gP;const Y=new SB830.Yigin(),I=new THREE.Matrix4(),v=(a,b,c)=>new THREE.Vector3(a,b,c);
  for(let i=0;i<5;i++){const a=i/5*6.283+.45,c=Math.cos(a),n=Math.sin(a),h=1.05+(i%2)*.4,t=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([v(c*.95,-.1,n*.95),v(c*1.5,.5,n*1.5),v(c*1.5,h*.85,n*1.5),v(c*1.02,h+.35,n*1.02)]),14,.17,6),p=t.attributes.position;
   /* uca doğru incelir */const C=t.parameters.path,q=new THREE.Vector3();for(let j=0;j<p.count;j++){const u=Math.floor(j/7)/14;C.getPointAt(u,q);const k=1.15-1.05*Math.pow(u,1.4);p.setXYZ(j,q.x+(p.getX(j)-q.x)*k,q.y+(p.getY(j)-q.y)*k,q.z+(p.getZ(j)-q.z)*k);}t.computeVertexNormals();Y.ekle(t,I,0xffffff);}
  const k=new THREE.CylinderGeometry(1.15,1.45,.22,11);Y.ekle(k,SB830.mat(0,.04,0,1,1,1),0xffffff);Y.ekle(new THREE.TorusGeometry(1.12,.09,5,22),SB830.mat(0,.16,0,1,1,1,Math.PI/2),0xffffff);return gP=Y.geo();}
 const GU=`float h9(vec3 p){return fract(sin(dot(p,vec3(41.3,289.1,97.7)))*43758.5);}float n9(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 e=vec2(0.,1.);return mix(mix(mix(h9(i),h9(i+e.yxx),f.x),mix(h9(i+e.xyx),h9(i+e.yyx),f.x),f.y),mix(mix(h9(i+e.xxy),h9(i+e.yxy),f.x),mix(h9(i+e.xyy),h9(i+e.yyy),f.x),f.y),f.z);}`;
 /* a: atış, v: vuruş sarsıntısı, ol: ölüm 0..1 */
 function kalpMat(i){return SB830.boya(new THREE.ShaderMaterial({fog:false,uniforms:{t:{value:0},a:{value:0},v:{value:0},ol:{value:0},c:{value:new THREE.Vector3(...G[i].c)}},
  vertexShader:GU+'uniform float t,a,v;varying vec3 o,n,w;void main(){o=position;float s=n9(position*3.4)-.5;vec3 p=position+normal*(s*.10+a*.075*(1.+s)+v*.10*sin(position.y*14.+t*40.));n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
  fragmentShader:GU+`uniform float t,a,v,ol;uniform vec3 c;varying vec3 o,n,w;void main(){vec3 N=normalize(n),V=normalize(cameraPosition-w);float b=n9(o*5.),d=n9(o*13.),r=abs(n9(o*3.6+2.)-.5)*(1.+.7*d),da=1.-smoothstep(.0,.055+.02*a,r),f=pow(1.-max(0.,dot(N,V)),2.6);
   if(ol>0.&&b*.6+d*.4<ol*1.15)discard;float ke=ol>0.?smoothstep(ol*1.15+.14,ol*1.15,b*.6+d*.4):0.;
   vec3 k=mix(vec3(.050,.012,.014),vec3(.20,.045,.040),b)*(.35+.9*max(0.,dot(N,normalize(vec3(-.35,.8,.5)))));float sp=pow(max(0.,dot(reflect(-V,N),normalize(vec3(-.3,.85,.45)))),22.);k+=vec3(.55,.42,.40)*sp*.5;
   k+=c*da*(.30+1.55*a)+c*f*(.22+.75*a)+c*.10*a+vec3(1.)*v*.55+c*ke*2.4;gl_FragColor=vec4(k,1.);
#include <encodings_fragment>
}`}));}
 /* damar şeridi: u uzunluk, y yan; atışlar kalpten dışarı akar */
 function damarMat(i){return SB830.boya(new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5,uniforms:{t:{value:0},ol:{value:0},m:{value:1},c:{value:new THREE.Vector3(...G[i].c)}},
  vertexShader:'attribute vec2 q;varying vec2 u;varying vec3 w;void main(){u=q;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:GU+`uniform float t,ol,m;uniform vec3 c;varying vec2 u;varying vec3 w;void main(){float g=n9(vec3(w.xz*3.2,1.)),e=abs(u.y+(g-.5)*.7),k=1.-smoothstep(.55,1.,e),ic=1.-smoothstep(.06,.42,e),s=fract(u.x*.085-t*.62),pu=smoothstep(.80,.97,s)*(1.-smoothstep(.97,1.,s));
   float sol=ol>0.?smoothstep(0.,2.5,u.x-(1.-ol)*m):0.;vec3 o=mix(vec3(.022,.010,.010),c*(.30+.22*g),ic)+c*pu*(ic*2.2+k*.35);o=mix(o,vec3(.045,.040,.038),sol);float al=k*(.80+.2*ic)*smoothstep(m,m*.82,u.x)*(1.-.55*sol);if(al<.02)discard;gl_FragColor=vec4(o,al);
#include <encodings_fragment>
}`}));}
 /* ---- yer: başlangıçtan ve çıkıştan uzak, ortası geniş bir oda ---- */
 function yer(z,r){const L=(z.rooms||[]).filter(q=>q!==z.rooms[0]&&q!==z.exitRoom&&!q.pool&&q.w>=6&&q.h>=6);let en=null,ep=-1;const st=z.start;
  for(const q of L)for(let k=0;k<5;k++){const x=q.x+1.5+r()*(q.w-3),y=q.y+1.5+r()*(q.h-3);let b=0;for(let a=0;a<12;a++)for(const R of[1.2,2.2,3.2])if(cellAt(z,Math.floor(x+Math.cos(a*.5236)*R),Math.floor(y+Math.sin(a*.5236)*R))===0)b++;if(cellAt(z,Math.floor(x),Math.floor(y))!==0)continue;
   for(const t of z.inter)if(Math.hypot(t.x-x,t.z-y)<3)b-=14;for(const t of z.brk)if(Math.hypot(t.x-x,t.z-y)<1.6)b-=5;const d=Math.hypot(x-st.x,y-st.z);b-=Math.abs(d-26)*.5;if(z.arena&&Math.hypot(x-z.arena.x,y-z.arena.z)<z.arena.r+2)b-=60;if(b>ep){ep=b;en={x,z:y};}}
  return en;}
 /* damarın ağı: ana kol girişe doğru yürünen yolu izler, yan kollar odaya yayılır */
 function damarGeo(z,x,y,r){const p=[],q=[],ix=[],W=z.W,ac=(a,b)=>cellAt(z,Math.floor(a),Math.floor(b))===0;let m=1;
  const kol=(N,u0,w0)=>{if(N.length<3)return;const C=new THREE.CatmullRomCurve3(N.map(k=>new THREE.Vector3(k[0]-x,0,k[1]-y))),L=C.getLength(),n=Math.max(4,Math.round(L/.42)),t=new THREE.Vector3(),k0=p.length/3;for(let i=0;i<=n;i++){const u=i/n;C.getPointAt(u,t);const o=t.clone();C.getTangentAt(u,t);const w=w0*(1-.72*u)*(1+.28*Math.sin(u*L*2.1));const dx=-t.z*w,dz=t.x*w;p.push(o.x+dx,.045,o.z+dz,o.x-dx,.045,o.z-dz);q.push(u0+u*L,1,u0+u*L,-1);if(i<n){const a=k0+i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2);}}m=Math.max(m,u0+L);};
  const dal=(a,u0,w0,L,X,Y,d)=>{const N=[[X,Y]];let cx=X,cy=Y;for(let i=0;i<L;i++){a+=(r()-.5)*.95;let k=0;for(;k<5;k++){const nx=cx+Math.cos(a)*.7,ny=cy+Math.sin(a)*.7;if(ac(nx,ny)){cx=nx;cy=ny;break;}a+=.8;}if(k===5)break;N.push([cx,cy]);if(d<2&&i>1&&r()<.28)dal(a+(r()<.5?-1:1)*(.6+r()*.6),u0+i*.7,w0*.6,Math.round(L*.5),cx,cy,d+1);}kol(N,u0,w0);};
  for(let i=0;i<6;i++)dal(i/6*6.283+r()*.6,0,.17,6+Math.round(r()*6),x,y,0);
  /* yol: kalpten girişe en kısa yürüyüş, girişe 7 hücre kala biter */
  const D=new Int32Array(W*z.H).fill(-1),Q=[Math.floor(z.start.z)*W+Math.floor(z.start.x)];D[Q[0]]=0;const he=Math.floor(y)*W+Math.floor(x);for(let h=0;h<Q.length&&D[he]<0;h++){const i=Q[h];for(const a of[1,-1,W,-W]){const j=i+a;if(j>0&&j<D.length&&D[j]<0&&z.grid[j]===0){D[j]=D[i]+1;Q.push(j);}}}
  if(D[he]>0){let i=he;const N=[[x,y]];let g=0;while(D[i]>7&&g++<400){let b=i;for(const a of[1,-1,W,-W,W+1,W-1,-W+1,-W-1]){const j=i+a;if(D[j]>=0&&D[j]<D[b]&&(Math.abs(a)===1||Math.abs(a)===W||D[i+(a>0?W:-W)]>=0&&D[i+(a===W+1||a===-W+1?1:-1)]>=0))b=j;}if(b===i)break;i=b;if(g%3===0)N.push([i%W+.5+(r()-.5)*.5,Math.floor(i/W)+.5+(r()-.5)*.5]);if(g%7===3&&r()<.55)dal(r()*6.283,g,.075,3,i%W+.5,Math.floor(i/W)+.5,2);}kol(N,0,.24);}
  const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(p,3));o.setAttribute('q',new THREE.Float32BufferAttribute(q,2));o.setIndex(ix);o.computeBoundingSphere();return{g:o,m};}
 const ek=(z,o,ad)=>{o.name=ad;o.userData.keep12=1;o.userData.dyn=1;o.castShadow=false;z.group.add(o);return o;};
 function kur(z){S.k=null;const i=sira(z);if(i<0||!on())return;const R0=rec(z);R0.g|=1<<i;if(R0.b&1<<i)return;const r=SB830.rasgele(((z.seed||z.id)*7+97*ff(z))|0),q=yer(z,r);if(!q)return;const h=typeof gY10==='function'?gY10(q.x,q.z,z)||0:0;
  if(!mP)mP=mkMat(0x0d0b0a,{m:.8,r:.38,nomap:1});const pe=ek(z,new THREE.Mesh(penceGeo(),mP),'pence970');pe.position.set(q.x,h,q.z);pe.rotation.y=r()*6;
  const mk=kalpMat(i),ka=ek(z,new THREE.Mesh(kalpGeo(),mk),'kalp970');ka.position.set(q.x,h+1.5,q.z);ka.scale.setScalar(1.5);const v=damarGeo(z,q.x,q.z,r),md=damarMat(i);md.uniforms.m.value=v.m;const da=ek(z,new THREE.Mesh(v.g,md),'damar970');da.position.set(q.x,h,q.z);da.renderOrder=2;da.frustumCulled=false;
  const L={x:q.x,y:3.3,z:q.z,t:T('Güç Kalbi','Heart of Power'),sub:ad(z)+' · '+G[i].n()};z.labels.push(L);
  const b={x:q.x,z:q.z,r:.95,g:new THREE.Object3D(),kind:'guc970',can:7,son:-9};z.brk.push(b);z.lights.push({x:q.x,y:1.6,z:q.z,c:hex(i),i:1.3,r:6});S.k={z,i,b,ka,pe,da,mk,md,L,h,v:0,ol:-1,a:0,ev:0,gor:0};S.n++;}
 const ses=(k,g)=>{try{if(!AU.ctx||!SET.sound)return;if(k===0){tone(58,.16,'sine',.30*g,38);tone(52,.22,'sine',.22*g,32,.21);}else if(k===1){tone(140,.22,'sawtooth',.07,60);nz(.10,520,.30,1.2,160,'lowpass');tone(300+Math.random()*80,.3,'triangle',.05,120);}else{tone(74,1.6,'sawtooth',.13,24);nz(.8,900,.40,.8,90,'lowpass');for(let i=0;i<6;i++)nz(.05,1400+i*300,.12,4,null,null,.08+i*.07);tone(620,1.5,'sine',.05,90,.1);}}catch(e){}};
 function vur(b){const k=S.k;if(!k||k.b!==b||k.ol>=0||T9()-b.son<.17)return;b.son=T9();b.can--;k.v=1;ses(1);shake(.16);const x=b.x,z=b.z,c=G[k.i].c;for(let j=0;j<(MOBILE?7:14);j++){const a=Math.random()*6.283,s=1.5+Math.random()*3;PA.emit(x,k.h+1.3,z,Math.cos(a)*s,1+Math.random()*3.5,Math.sin(a)*s,.4+Math.random()*.5,.07+Math.random()*.06,c,8,1,0);PN.emit(x,k.h+1.2,z,Math.cos(a)*s*.6,1+Math.random()*2,Math.sin(a)*s*.6,.6,.12,[.16,.02,.02],9,1,0);}
  if(!k.ev){k.ev=1;bekci(k);}if(b.can===3)tele({shape:'ring',x,z,r:4.4,r2:1.5,delay:1.05,dmg:ST.maxHp*.12,el:'phys',own:'e',src:null,col:hex(k.i),onRes:()=>{shake(.4);sfx('slam');}});if(b.can<=0)kir(k);}
 const T9=()=>performance.now()/1000;
 /* ilk darbede damardan bekçiler doğrulur */
 function bekci(k){const z=k.z,n=3+(ff(z)>20?1:0);msg(`<b style="color:${css(k.i)}">${T('Kalp seni duydu.','The heart heard you.')}</b>`);for(let j=0;j<n;j++){const a=j/n*6.283+.6,p=freeSpot(z,k.b.x+Math.cos(a)*3.3,k.b.z+Math.sin(a)*3.3);ringFx(p.x,p.z,hex(k.i),.2,1.4,.6);after(.35+j*.12,()=>{const e=spawnEnemy(z,pick(ACTS[z.act].mobs),p.x,p.z,1,{aggro:1});if(e){e.rig.root.position.y=-1.1;e.rise=1;}});}}
 function kir(k){const z=k.z,i=k.i,b=k.b;b.dead=1;const q=z.brk.indexOf(b);if(q>=0)z.brk.splice(q,1);const R0=rec(z);R0.b|=1<<i;k.ol=0;ses(2);shake(.8);hitstop(.1);rumble(.8,1,300);if(!SB830.sakin())slowmo(.35);
  z.labels=z.labels.filter(l=>{if(l!==k.L)return true;if(l.el){l.el.remove();l.el=null;}return false;});flashFx(b.x,k.h+1.3,b.z,hex(i),3.2,.35);ringFx(b.x,b.z,hex(i),.4,6,.6);const c=G[i].c;
  for(let j=0;j<(MOBILE?26:56);j++){const a=Math.random()*6.283,s=2+Math.random()*6;PA.emit(b.x,k.h+1.2,b.z,Math.cos(a)*s,1+Math.random()*5,Math.sin(a)*s,.6+Math.random()*.8,.08+Math.random()*.09,c,7,1.2,0);if(j%2)PN.emit(b.x,k.h+1,b.z,Math.cos(a)*s*.5,.6+Math.random()*2,Math.sin(a)*s*.5,1+Math.random(),.3,[.07,.05,.05],.6,1.8,1.4,.6);}
  for(const e of z.enemies)if(!e.dead&&!e.boss&&Math.hypot(e.x-b.x,e.z-b.z)<6)e.ail.stunned=Math.max(e.ail.stunned||0,1.4);
  banner(G[i].n()+' '+T('kırıldı','broken'),ad(z)+' '+G[i].y());dropGold(R(20,40)*(1+z.alvl*.35),b.x+1,b.z+1);save();}
 /* ---- patron ---- */
 function kurB(e){e.guc970=1;S.bs=null;const z=Z;if(!on()||!gercek(z)||!z.lordArena&&ff(z)%25!==0)return;if(z.sir714||z.sirt972||e.mapBoss||e.wboss||e.practice10)return;const R0=P.guc970;if(!R0||R0.k!==blok(z)||!R0.g)return;
  const B={e,z,g:R0.g,b:R0.b,H:[],t:0,s:0};S.bs=B;e.bm=e.bm||{};if(R0.b&1)e.bm.p=1;if(R0.b&4){e.bm.en=1;e.lenr=1;if(e.mid)e.dmg*=.88;}
  const sc=e.d.sc||1.6;for(let i=0;i<3;i++)if(R0.g&1<<i){const m=kalpMat(i),o=ek(z,new THREE.Mesh(kalpGeo(),m),'kalp970');o.scale.setScalar(.01);B.H.push({i,o,m,kr:!!(R0.b&1<<i),ol:0,a:B.H.length*2.094,R:1.05+sc*.5,y:1.0+sc*.62});}}
 function tikB(dt){const B=S.bs,e=B.e;if(B.z!==Z||P.dead){for(const h of B.H)B.z.group.remove(h.o);if(P.dead&&B.z===Z&&!e.dead)e.guc970=0;S.bs=null;return;}
  B.t+=dt;const at=atis(T9());if(!e.dead){if(B.b&2){PTR752.S.at=Math.max(PTR752.S.at,6);BOSS11.rain=Math.max(BOSS11.rain,6);if(e.bm)e.bm.mk=6;}if(B.b&4&&e.bm)e.bm.rg=9;}
  if(!B.s&&B.t>2.2){B.s=1;const K=B.H.filter(h=>h.kr),A=B.H.length-K.length;if(K.length)msg(`<b style="color:#8fd8c8">${T('Kırdığın güç','Power you broke')}:</b> ${K.map(h=>G[h.i].n()).join(', ')}`);if(A)msg(`<b style="color:#ffb070">${A} ${T('kalp sağlam: gücü yerinde, ganimeti fazla.','heart(s) intact: full power, richer loot.')}</b>`);if(K.length){ses(2);shake(.35);}}
  for(let j=B.H.length-1;j>=0;j--){const h=B.H[j],g=Math.min(1,B.t/.9);h.a+=dt*.9;const x=e.x+Math.cos(h.a)*h.R,z=e.z+Math.sin(h.a)*h.R;if(!e.dead){h.x=x;h.z=z;}h.o.position.set(h.x,h.y+Math.sin(B.t*1.7+h.i*2)*.16,h.z);h.o.rotation.y=-h.a;h.o.scale.setScalar(.44*g*(1+at*.08));h.m.uniforms.t.value=B.t;h.m.uniforms.a.value=at;
   if(h.kr&&B.t>2.2){h.ol+=dt/1.1;h.m.uniforms.ol.value=h.ol;if(Math.random()<dt*40)PN.emit(h.x,h.y,h.z,(Math.random()-.5)*1.4,-.5-Math.random(),(Math.random()-.5)*1.4,.9,.12,[.12,.10,.10],2,1,1,.7);if(h.ol>=1){B.z.group.remove(h.o);B.H.splice(j,1);}}
   if(h.pat!=null&&(h.pat-=dt)<=0){sac(h,B.z);B.z.group.remove(h.o);B.H.splice(j,1);}}}
 /* sağlam kalp düşünce açılır */
 function sac(h,z){const x=h.x,y=h.z,tr=P.tier||0;ses(1);flashFx(x,h.y,y,hex(h.i),2.2,.3);ringFx(x,y,hex(h.i),.3,2.6,.4);shake(.2);for(let j=0;j<18;j++){const a=Math.random()*6.283,s=1+Math.random()*3;PA.emit(x,h.y,y,Math.cos(a)*s,2+Math.random()*3,Math.sin(a)*s,.8,.09,G[h.i].c,8,1,0);}
  dropItem(makeGear(z.alvl+2,chance(.28+tr*.08)?4:3),x,y);dropGold(R(110,190)*(1+z.alvl*.4),x+.5,y);dropCur(rollCurrency(),x-.5,y);}
 function atis(t){const u=(t*1.05)%1;return Math.max(0,Math.exp(-Math.pow((u-.08)*13,2)),.62*Math.exp(-Math.pow((u-.30)*13,2)));}
 if(!off){
  {const _b=breakProp;breakProp=function(b){if(b&&b.kind==='guc970'){if(!b.dead)vur(b);return;}return _b.apply(this,arguments);};}
  ON.add('kill',e=>{const B=S.bs;if(!B||B.e!==e)return;const L=B.H.filter(h=>!h.kr);L.forEach((h,j)=>{if(e.bag971){h.kr=true;B.t=3;}else h.pat=.8+j*.5;});P.guc970=null;if(L.length&&!e.bag971)after(.9,()=>banner(L.length+' '+T('sağlam kalp açıldı','intact hearts burst'),T('Gücüyle yendin, payını aldın','You beat it at full strength')));},-60,'guc970');
  XTICK.push(dt=>{if(S.err||MODE!=='play'||!P||!Z)return;try{
   if(S.z!==Z){S.z=Z;S.k=null;S.sn=-1;if(S.bs&&S.bs.z!==Z)S.bs=null;if(Z.kind==='dungeon')kur(Z);}
   if(S.bs)tikB(dt);else if((S.ar-=dt)<0){S.ar=.25;if(Z.kind==='dungeon'&&on())for(const e of Z.enemies)if(e.boss&&!e.dead&&!e.guc970&&!e.summon){kurB(e);if(S.bs)break;}}
   const k=S.k;if(!k)return;const t=T9(),d=Math.hypot(P.x-k.b.x,P.z-k.b.z),a=atis(t),u=k.mk.uniforms;k.md.uniforms.t.value=t%1000;if(d>24&&k.ol<0)return;
   u.t.value=t%1000;u.a.value=a;k.v=Math.max(0,k.v-dt*5);u.v.value=k.v;k.ka.rotation.y+=dt*.22;k.ka.position.y=k.h+1.5+Math.sin(t*1.3)*.05;k.ka.scale.setScalar(1.5+a*.09);
   if(d<8&&k.ol<0){const s=Math.floor(t*1.05+.92);if(s!==S.sn){S.sn=s;ses(0,Math.max(.15,1-d/8));}if(!k.gor&&d<6.5){k.gor=1;msg(`<b style="color:${css(k.i)}">${G[k.i].n()}</b> · ${T('Kalbi kırarsan','Break the heart and')} ${ad(k.z)} ${G[k.i].y()}. ${T('Bırakırsan ganimeti artar.','Leave it and the loot grows.')}`);}}
   if(k.ol>=0&&k.ol<1){k.ol=Math.min(1,k.ol+dt/1.5);u.ol.value=Math.min(1,k.ol*1.5);k.md.uniforms.ol.value=k.ol;if(k.ol>=1)k.z.group.remove(k.ka);}
  }catch(e){S.err=1;console.warn('970',e);}});}
 return{S,on,rec,sira,blok,kur,vur,kir,G};
})();
