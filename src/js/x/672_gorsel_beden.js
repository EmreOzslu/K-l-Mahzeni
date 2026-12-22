/* 672 · Kahraman bedeni (20 maddelik görsel paket: 1, 2, 3, 5, 6, 7, 8) · yalnız yerel oyuncunun GLB iskeleti, görsel
 durus: sınıfın beden dili (şövalye göğsü açık, ağırlık basık; cadı bir kalçaya yaslı). adim: yerinde dönüşte ayak kalkıp basar.
 fren: koşudan durunca tek adımlık fren. vurus: hazırlık → temas → toparlanma gövdede okunur. etek: cadının eteği harekete gecikir.
 parca: eldiven, çizme ve kemerin gerçek geometrisi; malzeme nadirliği anlatır (paslı demir → işlenmiş çelik → içten yanan damar).
 Oyun yönü, isabet, hız ve ağ verisi değişmez. LOW'da kapalı. Kapatma: SET.g672=false ya da ?g671=0. */
const G672={yaw:null,faz:0,ad:0,mv:0,hiz:0,fren:0,ft:0,B:null,r:null,ek:null,sig:'',t:0,lag:{value:new THREE.Vector3()},eks:{value:0},v:new THREE.Vector3(),w:new THREE.Vector3(),h:new THREE.Vector3(),q:new THREE.Quaternion(),c:new THREE.Quaternion(),
 X:new THREE.Vector3(1,0,0),Y:new THREE.Vector3(0,1,0),Z:new THREE.Vector3(0,0,1),
 D:{sovalye:{spine_01:[.02,0,0],spine_03:[-.055,0,0],neck_01:[.03,0,0],thigh_l:[0,0,.03],thigh_r:[0,0,-.03]},
    cadi:{spine_01:[0,0,-.05],spine_02:[.02,0,-.03],spine_03:[-.03,0,.05],neck_01:[0,0,.035],head:[.02,.05,.03]}}};
function on672(){return !G671.off&&!LOW&&!(typeof SET!=='undefined'&&SET.g672===false);}
function bul672(r,K){if(G672.r!==r||G672.K!==K){G672.r=r;G672.K=K;G672.B={};for(const e of K.bones)G672.B[e.n]=e;G672.ek=null;G672.sig='';G672.yaw=null;}return G672.B;}
/* rig uzayında küçük ek dönüş; 170 kemikleri her kare kurduğundan birikmez */
function ek672(K,n,x,y,z){const e=G672.B[n];if(!e)return;const pm=e.p<0?e.pm0:K.bones[e.p].m;if(!pm)return;const Q=G672.q.identity(),c=G672.c;
 if(y){c.setFromAxisAngle(G672.Y,y);Q.multiply(c);}if(x){c.setFromAxisAngle(G672.X,x);Q.multiply(c);}if(z){c.setFromAxisAngle(G672.Z,z);Q.multiply(c);}
 c.copy(pm).invert().multiply(Q).multiply(pm);e.b.quaternion.premultiply(c);}
function beden672(r,K){const p=P,G=G672;if(p.dead||p.riding||p.whirl||p.roll>0||r.roll10||r.dance10)return;bul672(r,K);
 const now=performance.now(),dt=Math.min(.05,Math.max(0,(now-G.ft)/1000));G.ft=now;const mv=p.moving||0,kadi=p.cls==='cadi',yaw=r.yaw.rotation.y;
 G.mv+=(Math.min(1,mv/2.4)-G.mv)*(1-Math.exp(-dt*9));const d=G.D[p.cls],bos=p.act?.25:1-.65*G.mv;
 if(d)for(const n in d)ek672(K,n,d[n][0]*bos,d[n][1]*bos,d[n][2]*bos);
 /* adım: her 0,8 rad dönüş bir ayak */
 const dy=G.yaw==null?0:angDiff(yaw,G.yaw);G.yaw=yaw;const don=mv<.3&&!p.act&&Math.abs(dy)<.6;
 if(don)G.faz+=Math.abs(dy)/.8;G.ad+=((don&&Math.abs(dy)>dt*.45?1:0)-G.ad)*(1-Math.exp(-dt*(don?16:20)));
 if(G.ad>.03){const u=G.faz%2,s=u<1?'l':'r',k=Math.sin((u%1)*Math.PI)*G.ad*(kadi?.6:1);ek672(K,'thigh_'+s,-.42*k,0,0);ek672(K,'calf_'+s,.74*k,0,0);ek672(K,'pelvis',0,0,(s==='l'?1:-1)*.03*k);}
 /* fren: hız bir anda düşerse ön ayak basar, gövde geride kalır */
 G.hiz+=(mv-G.hiz)*(1-Math.exp(-dt*7));if(mv<.35&&G.hiz>1.9&&G.fren<=0&&!p.act){G.fren=.34;G.yan=G.yan==='l'?'r':'l';}
 if(G.fren>0){G.fren-=dt;if(mv>.8||p.act)G.fren=Math.min(G.fren,.05);const t=1-Math.max(0,G.fren)/.34,k=Math.sin(Math.min(1,t)*Math.PI)*(kadi?.6:1),o=G.yan==='l'?'r':'l';
  ek672(K,'thigh_'+G.yan,-.3*k,0,0);ek672(K,'calf_'+G.yan,.16*k,0,0);ek672(K,'thigh_'+o,.14*k,0,0);ek672(K,'calf_'+o,.2*k,0,0);ek672(K,'spine_01',-.09*k,0,0);ek672(K,'spine_03',.07*k,0,0);}
 /* vuruş: %0–28 kurulma (ters burulma), temasta boşalma, sonra yaylanarak dönüş */
 if(p.act&&p.actDur>0){const t=Math.min(1,(p.actT||0)/p.actDur),y=p.act==='combo1'?-1:1,g=t<.28?-Math.sin(t/.28*Math.PI/2):t<.5?-1+2.15*((t-.28)/.22):1.15*Math.cos((t-.5)/.5*Math.PI*.5);
  if(kadi){ek672(K,'spine_02',-.07*Math.max(0,-g)+.1*Math.max(0,g),0,0);ek672(K,'head',-.05*Math.max(0,g),0,0);}
  else{ek672(K,'pelvis',0,y*.07*g,0);ek672(K,'spine_02',.06*Math.max(0,g),y*.11*g,0);ek672(K,'spine_03',0,y*.07*g,0);ek672(K,'head',0,-y*.12*g,0);}}}
{const _ab=applyBody180;applyBody180=function(r,K){const res=_ab.apply(this,arguments);try{if(P&&r===P.rig&&K&&K.bones&&MODE==='play'&&on672())beden672(r,K);}catch(e){if(!G672.err){G672.err=1;console.warn('g672',e);}}return res;};}
/* --- 7 · 8 · eldiven, çizme, kemer --- */
function bir672(L){const P3=[],N=[],I=[];for(const g of L){const b=P3.length/3,p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){P3.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));}if(g.index)for(let i=0;i<g.index.count;i++)I.push(b+g.index.getX(i));else for(let i=0;i<p.count;i++)I.push(b+i);}
 const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P3,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));o.setIndex(I);return o;}
const PG672={};
function geo672(k,s){const id=k+s;if(PG672[id])return PG672[id];const T=THREE,V=(...a)=>a.map(p=>new T.Vector2(p[0],p[1])),box=(x,y,z,a,b,c,rx,ry)=>{const g=new T.BoxGeometry(a,b,c);if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);return g.translate(x,y,z);},L=[];
 if(k==='el'){/* y: dirsekten bileğe */L.push(new T.LatheGeometry(V([.064,.075],[.07,.082],[.06,.13],[.049,.205],[.053,.225],[.047,.228]),12));if(s>0)L.push(new T.LatheGeometry(V([.066,.1],[.074,.108],[.063,.118]),12));if(s>1)for(let i=0;i<5;i++){const a=i/5*6.283;L.push(box(Math.cos(a)*.066,.16,Math.sin(a)*.066,.012,.07,.012,0,-a));}}
 else if(k==='ay'){/* +z: ön; dizden bileğe */const g=new T.CylinderGeometry(.074,.054,.3,10,1,true,-1.45,2.9);g.translate(0,.225,.004);g.scale(1,1,1);L.push(g);const f=new T.SphereGeometry(.062,10,6,0,6.283,0,1.5);f.rotateX(Math.PI/2);f.scale(1,1.15,.75);f.translate(0,.02,.042);L.push(f);L.push(box(0,.225,.072,.014,.27,.014,.055));if(s>0)for(const y of[.12,.3])L.push(new T.TorusGeometry(.066-y*.03,.007,5,16).rotateX(Math.PI/2).translate(0,y,0));if(s>1)L.push(box(0,.07,.09,.018,.05,.05,.5));}
 else{/* kemer: ön toka, yanlarda kese */L.push(new T.TorusGeometry(.036,.009,6,4).rotateZ(Math.PI/4).translate(0,0,.012));L.push(box(0,0,.008,.022,.03,.014));if(s>0)L.push(box(-.075,0,-.004,.03,.045,.012,0,-.35),box(.075,0,-.004,.03,.045,.012,0,.35));if(s>1)L.push(new T.OctahedronGeometry(.017).translate(0,0,.026));}
 return PG672[id]=bir672(L);}
/* sıradan · büyülü · nadir · kutsal/eşsiz · efsanevi · mitik */
const NAD672=[[0x5d4032,.92,.25,0,0],[0x74726e,.58,.5,0,0],[0x8c97a3,.4,.6,0,0],[0x97733c,.36,.62,0,0],[0x3a2620,.42,.5,0xff5a16,.55],[0x23222b,.3,.6,0x2fcdb8,.6],[0x23222b,.3,.6,0x2fcdb8,.75]],NM672=[];
function mat672(q){q=Math.max(0,Math.min(6,q|0));if(NM672[q])return NM672[q];const v=NAD672[q],m=new THREE.MeshStandardMaterial({color:v[0],roughness:v[1],metalness:v[2],side:THREE.DoubleSide});if(v[3]){m.emissive.setHex(v[3]);m.emissiveIntensity=v[4];
 /* damar: ışıma bütün yüzeyde değil, ince çatlaklarda */m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vD672;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvD672=position;');
  s.fragmentShader='varying vec3 vD672;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>','{float a=sin(vD672.y*71.+sin(vD672.x*63.)*2.1+vD672.z*38.);totalEmissiveRadiance*=pow(1.-abs(a),6.)*2.6+.04;}');};m.customProgramCacheKey=()=>'672damar';}
 return NM672[q]=m;}
function parca672(r,K){const E=P.eq||{},g=E.gloves,b=E.boots,k=E.belt,cadi=P.cls==='cadi',S=i=>i&&!i.unid?(i.rar|0):-1,sig=[S(g),S(b),S(k),P.cls].join();bul672(r,K);if(G672.sig===sig&&G672.ek)return;
 if(G672.ek)for(const m of G672.ek)m.parent&&m.parent.remove(m);G672.ek=[];G672.sig=sig;const L=n=>G672.B[n]&&G672.B[n].b,put=(n,kk,q,f)=>{const o=L(n);if(!o||q<0)return;const m=new THREE.Mesh(geo672(kk,q<2?0:q<4?1:2),mat672(q));m.name='parca672';m.userData.ol=1;m.userData.h76=1;m.castShadow=false;f&&f(m,o);o.add(m);G672.ek.push(m);};
 for(const s of['l','r']){put('lowerarm_'+s,'el',S(g),m=>{if(cadi)m.scale.set(.8,1,.8);});
  if(!cadi)put('calf_'+s,'ay',S(b),(m,o)=>{/* öne bakan yüz: ayak ucunun baldır uzayındaki yönü */const f=L('foot_'+s),u=L('ball_'+s);if(!f||!u)return;const v=G672.v.copy(u.position).applyQuaternion(f.quaternion);m.rotation.y=Math.atan2(v.x,v.z);});}
 put('pelvis','ke',S(k),(m,o)=>{const q=o.getWorldQuaternion(new THREE.Quaternion()).invert(),y=r.yaw.rotation.y;const f=G672.v.set(Math.sin(y),0,Math.cos(y)).applyQuaternion(q);f.y=0;f.normalize();m.rotation.y=Math.atan2(f.x,f.z);m.position.copy(f).multiplyScalar(cadi?.125:.15);m.position.y=.045;});}
/* --- 5 · cadı eteği: hız ve dönüş gecikmesi köşe gölgelendiricide; ek iskelet yok --- */
function etek672(K){const m=K.s.getObjectByName('kg_base');if(!m||!m.isSkinnedMesh)return;const M=Array.isArray(m.material)?m.material[0]:m.material;G672.mesh=m;if(G671.seen.get(M)==='etek')return;G671.seen.set(M,'etek');
 const g=m.geometry;g.boundingBox||g.computeBoundingBox();const b=g.boundingBox,h=[b.max.x-b.min.x,b.max.y-b.min.y,b.max.z-b.min.z],ax=h[2]>h[1]*1.2?'z':'y',lo=b.min[ax],H=(ax==='z'?h[2]:h[1])*.55,o=M.onBeforeCompile,ok=M.customProgramCacheKey();G672.ax=ax;G672.boy=H;
 M.onBeforeCompile=function(s,r){o.call(this,s,r);s.uniforms.lag672=G672.lag;s.vertexShader='uniform vec3 lag672;\n'+s.vertexShader.replace('#include <skinning_vertex>',`#include <skinning_vertex>
{float e6=1.-clamp((position.${ax}-(${lo.toFixed(4)}))/${H.toFixed(4)},0.,1.);transformed+=lag672*e6*e6*(1.+.35*sin(position.x*23.+position.y*19.));}`);};
 M.customProgramCacheKey=function(){return ok+'|etek672'+ax;};M.needsUpdate=true;}
function sal672(dt,K){const G=G672,m=G.mesh;if(!m)return;const x=P.x,z=P.z;if(G.px==null||Math.hypot(x-G.px,z-G.pz)>1){G.px=x;G.pz=z;G.sx=x;G.sz=z;G.vx=G.vz=0;}
 /* yaylı iz: etek ucu gövdeyi 0,1 sn gecikmeyle kovalar, durunca bir kez salınır */
 const ax=(x-G.sx)*150-G.vx*13,az=(z-G.sz)*150-G.vz*13;G.vx+=ax*dt;G.vz+=az*dt;G.sx+=G.vx*dt;G.sz+=G.vz*dt;G.px=x;G.pz=z;
 let lx=G.sx-x,lz=G.sz-z;const l=Math.hypot(lx,lz);if(l>.2){lx*=.2/l;lz*=.2/l;}const t=performance.now()/1000;lx+=Math.sin(t*1.1)*.006;
 G.v.set(lx,0,lz).applyQuaternion(m.getWorldQuaternion(G.q).invert());m.getWorldScale(G.w);G.lag.value.copy(G.v).divideScalar(G.w.x||1);}
XTICK.push(dt=>{const r=P&&P.rig,K=r&&r.kg170;if(!K||MODE!=='play')return;if(!on672()){if(G672.ek){for(const m of G672.ek)m.parent&&m.parent.remove(m);G672.ek=null;}G672.lag.value.set(0,0,0);return;}
 try{G672.t-=dt;if(G672.t<=0){G672.t=.35;parca672(r,K);if(P.cls==='cadi')etek672(K);if(typeof LVA!=='undefined'&&LVA&&LVA.material.opacity>.34)LVA.material.opacity=.34;
   /* 6 · kahraman kenar ışığı biraz öne */for(const o of RIM170L)if(o.g6!==KG170.rm){o.g6=KG170.rm;o.c.setHex(o.h).multiplyScalar(RIMK170*KG170.rm*(P.cls==='cadi'?1.7:1.3));}}
  if(P.cls==='cadi'&&dt>0)sal672(Math.min(dt,.033),K);}catch(e){if(!G672.er2){G672.er2=1;console.warn('g672 parca',e);}}});
window.__g672=G672;
