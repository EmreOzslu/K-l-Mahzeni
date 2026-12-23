/* 839 · Dipteki: mahzeni sırtında taşıyan kül devi. Başına kırık sütunlar saplı, ağzı demir mühürle kapalı. Arada bir kor denizinden doğrulur, gözleri seni izler;
   2. kattan sonra eliyle zemine vurur (1,9 sn uyarı, düşmanlar da ezilir). Uçuruma atılan (836) her beden onu doyurur; onuncuda elini uzatıp ganimet bırakır.
   Model: assets/sabah830 (özgün yontu, dipteki_kaynak.py). Yalnız görünürken 3–5 çizim, yeni ışık yok. Ortak oyunda yalnız görüntü. Kapatma: ?d839=0 */
const DIP839=(()=>{
 const AK=SB830.acik(839),S={z:null,ank:[],a:null,t:0,bek:14,yuk:0,v:null,yem:0,lutuf:0,n:0,g:null,goz:0,iz:0},OL=2.05,EL=1.35;
 const U={t:SB830.zaman,dip:{value:new THREE.Color(0xff5a14)},sis:{value:new THREE.Color(0x2a1a14)},isi:{value:new THREE.Vector4()},uy:{value:0}};
 let bas=null,el=null,kol=null,goz=null,yuk=0;
 /* gövde: omuzdan aşağısı saydamlaşıp karanlığa karışır, kesik yer görünmez */
 const mat=(gov)=>SB830.boya(new THREE.ShaderMaterial({uniforms:U,fog:false,transparent:!!gov,depthWrite:true,defines:gov?{GOVDE:1}:{},vertexShader:'attribute vec4 renk;varying vec4 c;varying vec3 w,k;varying float g;void main(){g=(1.-smoothstep(-2.9,-1.0,position.y));c=vec4(renk.rgb*renk.rgb,renk.a);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;k=mat3(modelMatrix)*normal;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:`uniform float t,uy;uniform vec3 dip,sis;uniform vec4 isi;varying vec4 c;varying vec3 w,k;varying float g;
  void main(){vec3 n=normalize(k);float alt=.5-.5*n.y;vec3 d=isi.xyz-w;float m=length(d);vec3 l=dip*(alt*alt*1.25+.10)*(1.-smoothstep(-13.,3.,w.y))+vec3(.055,.068,.095)*(.55+.6*n.y);
   l+=vec3(1.,.60,.32)*(max(0.,dot(n,d/m))*isi.w/(1.+m*m*.022));vec3 o=c.rgb*l*1.45;float nab=.55+.45*sin(t*1.5+w.y*.7+w.x*.25);o+=(vec3(1.,.27,.045)*(.35+1.35*nab)+vec3(.5,.28,.10)*nab*nab)*c.a*uy;
   float v=pow(1.-abs(dot(n,normalize(cameraPosition-w))),3.);o+=dip*v*.10*(1.-smoothstep(-12.,4.,w.y));o=mix(o,sis*.9,(1.-smoothstep(-13.5,-6.5,w.y))*.92);
#ifdef GOVDE
   if(g>.985)discard;o*=1.-.75*g;gl_FragColor=vec4(o,1.-g);
#else
   gl_FragColor=vec4(o,1.);
#endif

#include <tonemapping_fragment>
#include <encodings_fragment>
}`}));
 function coz(b){const u=new Uint32Array(b,0,2),f=new Float32Array(b,8,6),n=u[0],m=u[1];let o=32;const q=new Uint16Array(b,o,n*4);o+=n*8;const N=new Int8Array(b,o,n*4);o+=n*4;const C=new Uint8Array(b,o,n*4);o+=n*4;const I=new Uint16Array(b.slice(o,o+m*6));
  const g=new THREE.BufferGeometry(),P=new Float32Array(n*3),K=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++){P[i*3+k]=f[k]+q[i*4+k]/65535*f[3+k];K[i*3+k]=N[i*4+k]/127;}
  g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(K,3));g.setAttribute('renk',new THREE.BufferAttribute(C.slice(),4,true));g.setIndex(new THREE.BufferAttribute(I,1));return g;}
 function yukle(){if(yuk)return;yuk=1;Promise.all(['bas','el'].map(a=>fetch(ASSET_BASE+'sabah830/dipteki_'+a+'.bin').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer();}))).then(([a,b])=>{const m=mat();bas=new THREE.Mesh(coz(a),mat(1));bas.name='dipteki839';bas.rotation.order='YXZ';el=new THREE.Mesh(coz(b),m);el.name='dipel839';el.rotation.order='YXZ';
   /* kol: bilekten omuza uzanan lifli gövde */const kg=new THREE.CylinderGeometry(.62,.40,1,11,9),p=kg.attributes.position,rr=SB830.rasgele(839),R=new Uint8Array(p.count*4);for(let i=0;i<p.count;i++){const y=p.getY(i),a=Math.atan2(p.getZ(i),p.getX(i)),s=1+.10*Math.sin(a*4+y*7)+.07*Math.sin(a*9-y*13);p.setX(i,p.getX(i)*s);p.setZ(i,p.getZ(i)*s);const k=rr()*22+(Math.sin(a*4+y*7)>0?96:74);R.set([k+6,k,k-3,Math.sin(a*3+y*15)>.93?190:0],i*4);}kg.computeVertexNormals();kg.setAttribute('renk',new THREE.BufferAttribute(R,4,true));kol=new THREE.Mesh(kg,m);kol.name='dipkol839';
   for(const o of[bas,el,kol]){o.frustumCulled=false;o.visible=false;o.userData.dyn=1;}
   goz=new THREE.Group();const doku=softTex();for(const x of[-1,1]){const a=new THREE.Sprite(new THREE.SpriteMaterial({map:doku,color:0x1f9c88,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));a.position.set(x*.325,.10,.92);a.scale.setScalar(.62);const b=new THREE.Sprite(new THREE.SpriteMaterial({map:doku,color:0x8fd8c8,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));b.position.copy(a.position);b.scale.set(.24,.17,1);const c=new THREE.Sprite(new THREE.SpriteMaterial({map:doku,color:0x145a52,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));c.position.copy(a.position);c.scale.set(2.2,.16,1);goz.add(a,b,c);}bas.add(goz);yuk=2;}).catch(e=>{yuk=3;console.warn('839',e);});}
 /* boşlukta gövdeye yer: açık hücrelere 4+ hücre uzak noktalar */
 const YS=-5.2;
 function capa(z){const M=14,W=z.W+M*2,H=z.H+M*2,D=new Uint8Array(W*H).fill(99),Q=[];for(let y=0;y<z.H;y++)for(let x=0;x<z.W;x++){const c=z.grid[y*z.W+x];if(c===0||c===2){const i=(y+M)*W+x+M;D[i]=0;Q.push(i);}}
  for(let h=0;h<Q.length;h++){const i=Q[h],d=D[i];if(d>13)continue;const x=i%W,y=(i/W)|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]){const u=x+a,v=y+b;if(u<0||v<0||u>=W||v>=H)continue;const j=v*W+u;if(D[j]>d+1){D[j]=d+1;Q.push(j);}}}
  S.D=D;S.DM=M;S.DW=W;S.DH=H;const L=[];for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){const d=D[y*W+x];if(d>=4&&d<=12)L.push([x-M+.5,y-M+.5,d]);}return L;}
 /* gövdenin gerçekten görüneceği yer: bakış çizgisi zemini ve duvarları boşlukta geçmeli, baş kadrajda kalmalı */
 const v3=new THREE.Vector3(),uzak=(x,y)=>{const i=Math.floor(x)+S.DM,j=Math.floor(y)+S.DM;return i<0||j<0||i>=S.DW||j>=S.DH?99:S.D[j*S.DW+i];};
 function sec(){let b=null,k=1e9;const kx=camera.position.x-cam.x+P.x,ky=camera.position.y,kz=camera.position.z-cam.z+P.z,hy=YS+1.2;
  for(const a of S.ank){const dx=a[0]-P.x,dz=a[1]-P.z;if(Math.abs(dx)>15||dz<-20||dz>5)continue;v3.set(dx+cam.x,hy,dz+cam.z).project(camera);const X=v3.x,Y=v3.y;if(v3.z>1||Math.abs(X)>.80||Y>.72||Y<-.55)continue;
   let g=1;for(const h of[0,2.8]){const t=(ky-h)/(ky-hy);for(const o of[-1.7,0,1.7])if(uzak(kx+(a[0]+o-kx)*t,kz+(a[1]-kz)*t)<2)g=0;}if(!g)continue;const q=Math.abs(Math.abs(X)-.38)+Math.abs(Y-.34)*1.2-Math.min(a[2],7)*.03;if(q<k){k=q;b=a;}}return b;}
 const ses=(f,s,g,h)=>{try{tone(f,s,'sawtooth',g,h);tone(f*.5,s*1.2,'sine',g*1.5,h*.5);}catch(_){}};
 function dogrul(a){S.a=a;S.t=0;S.n++;S.vur=0;S.el=null;for(const o of[bas,el,kol])if(o.parent!==Z.group)Z.group.add(o);bas.visible=true;ses(46,3.4,.07,33);shake(.28);
  if(!SET.dip839){SET.dip839=1;saveSet();after(2.2,()=>banner(T16('Dipteki','The One Beneath'),T16('Mahzeni sırtında taşıyor','It carries the cellar on its back')));}}
 /* el: tip 0 darbe, 1 lütuf */
 function uzat(tip,x,z){const a=S.a;S.el={tip,x,z,t:0,d:tip?2.6:1.9,sx:a[0]+(x>a[0]?1:-1)*2.6,sz:a[1]+.8,vur:0,yon:0};el.visible=kol.visible=true;ses(tip?70:58,1.6,.06,tip?60:92);
  if(!tip)tele({shape:'circle',x,z,r:2.35,delay:1.9,dmg:NET.on?0:ST.maxHp*.17,el:'phys',own:'e',col:0xff6a20,onRes:()=>darbe(x,z)});}
 function darbe(x,z){if(Z!==S.z)return;shake(.9);rumble(.9,.9,320);ringFx(x,z,0xff8a40,.6,4.6,.5);smoke(x,.3,z,MOBILE?9:16,[.32,.28,.25],1.2,1.5);flashFx(x,.5,z,0xff7a30,2.2,.25);decal(TEX.crack,x,z,5,0xffffff,.85,26);if(typeof IZ835!=='undefined')IZ835.damga(x,z,2.6,1,.75,.55,0,-1.4);try{sfx('boom');sfx('slam');}catch(_){}ses(40,1.1,.11,24);
  if(NET.on)return;
  for(const e of Z.enemies.slice()){if(e.dead||e.gone||e.ally||Math.hypot(e.x-x,e.z-z)>2.6)continue;const h=e.boss||e.lord?e.max*.02:e.max*(e.rar>=2?.25:.6);e.hp-=h;e.flash=.08;dmgNum(e.x,e.z,Math.round(h),'phys');if(e.hp<=0)killEnemy(e,null,{dx:e.x-x||.1,dz:e.z-z||.1,over:.2,force:1.5,el:'phys'});}}
 function lutuf(x,z){if(Z!==S.z)return;ringFx(x,z,0x54ffe0,.4,3,.7);flashFx(x,.6,z,0x54ffe0,1.8,.4);if(!NET.on||NET.host){dropLoot(x,z,2,true);}msg(`<b style="color:#7ff0dc">${T16('Dipteki doydu. Payını bıraktı.','The One Beneath is fed. It leaves your share.')}</b>`);try{sfx('myth');}catch(_){}}
 const v0=new THREE.Vector3(),v1=new THREE.Vector3(),up=new THREE.Vector3(0,1,0),ez=k=>k*k*(3-2*k);
 function elTik(dt){const e=S.el;if(!e)return;e.t+=dt;const a=S.a,ya=Math.atan2(e.x-e.sx,e.z-e.sz);let x,y,z,eg;const kal=e.d*.62;
  if(e.t<kal){const k=ez(e.t/kal);x=lerp(e.sx,e.x-Math.sin(ya)*.8,k);z=lerp(e.sz,e.z-Math.cos(ya)*.8,k);y=lerp(-11,e.tip?4.2:6.4,Math.sin(k*1.57));eg=-.55*k;}
  else if(e.t<e.d){const k=(e.t-kal)/(e.d-kal),q=e.tip?ez(k):k*k*k;x=lerp(e.x-Math.sin(ya)*.8,e.x,q);z=lerp(e.z-Math.cos(ya)*.8,e.z,q);y=lerp(e.tip?4.2:6.4,.52,q);eg=lerp(-.55,.05,q);}
  else{if(!e.vur){e.vur=1;if(e.tip)lutuf(e.x,e.z);}const b=e.t-e.d,bek=e.tip?.9:1.15;if(b<bek){x=e.x;z=e.z;y=.52+(b<.12?Math.sin(b*26)*.12:0);eg=.05;}else{const k=ez(Math.min(1,(b-bek)/1.5));x=lerp(e.x,e.sx,k);z=lerp(e.z,e.sz,k);y=lerp(.52,-12,k*k)+Math.sin(k*3.14)*3.4;eg=-.5*k;if(k>=1){S.el=null;el.visible=kol.visible=false;return;}}}
  el.position.set(x,y,z);el.rotation.set(eg,ya,0);el.scale.setScalar(EL);el.updateMatrixWorld(true);v0.set(0,.08,-2.35).applyMatrix4(el.matrixWorld);v1.set(a[0]+(e.sx>a[0]?1:-1)*4.4,bas.position.y-4.6,a[1]-.4);kol.position.copy(v0).add(v1).multiplyScalar(.5);v1.sub(v0);const L=v1.length();kol.scale.set(1.15,L*1.06,1.15);kol.quaternion.setFromUnitVectors(up,v1.normalize());}
 const D0=4.2,DUR=13;
 if(AK){
  ON.add('dibe',()=>{S.yem++;S.lutuf=S.yem>=10?1:0;if(S.yem===3||S.yem===7)msg(T16(`Dipteki kıpırdıyor · ${S.yem}/10 beden`,`It stirs below · ${S.yem}/10 bodies`));if(S.lutuf&&!S.a)S.bek=Math.min(S.bek,1);else if(!S.a&&S.yem%2)S.bek=Math.min(S.bek,4);},0,'dip839');
  XTICK.push(dt=>{const z=Z;if(S.z!==z){S.z=z;S.a=null;S.el=null;S.ank=[];S.bek=11+Math.random()*7;if(bas)for(const o of[bas,el,kol]){o.visible=false;o.parent&&o.parent.remove(o);}if(z&&z.uc832){yukle();const p=SB830.pal(z);U.dip.value.setHex(p.dip);U.sis.value.setHex(p.sis).convertSRGBToLinear().multiplyScalar(1.7);try{S.ank=capa(z);}catch(e){}}}
   if(!z||!z.uc832||z.sehir692||yuk!==2||!SB830.on()||!S.ank.length)return;U.isi.value.set(P.x,1.8,P.z,1.5);
   if(!S.a){if(P.dead)return;S.bek-=dt;if(S.bek<=0){const a=sec();if(a)dogrul(a);else S.bek=1.5;}return;}
   const a=S.a;S.t+=dt;const uz=Math.hypot(P.x-a[0],P.z-a[1]);let bit=DUR+(S.lutuf||S.el?6:0);if(uz>24&&S.t>D0&&!S.el)S.t=Math.max(S.t,bit);
   const k=S.t<D0?ez(S.t/D0):S.t<bit?1:1-ez(Math.min(1,(S.t-bit)/3.6));if(S.t>bit+3.6&&!S.el){S.a=null;bas.visible=false;S.bek=38+Math.random()*34;return;}
   U.uy.value=lerp(U.uy.value,k>.5?1:.35,1-Math.exp(-dt*2));bas.scale.setScalar(OL);bas.position.set(a[0],lerp(-21.5,YS,k)+Math.sin(T*.8)*.22,a[1]);
   let yo=Math.atan2(P.x-a[0],P.z-a[1]);yo=Math.max(-1.15,Math.min(1.15,yo));if(Math.abs(Math.atan2(P.x-a[0],P.z-a[1]))>2)yo*=.3;const f=1-Math.exp(-dt*1.6);S.goz+=(yo-S.goz)*f;bas.rotation.set(-.80-.10*Math.sin(T*.5),S.goz,Math.sin(T*.37)*.05);
   const ac=k>.35?1:0,kir=Math.sin(T*.7+a[0])>.992?0:1;for(let i=0;i<goz.children.length;i++){const s=goz.children[i],j=i%3;s.material.opacity=lerp(s.material.opacity,ac*kir*(j===2?.45:1)*(.85+.15*Math.sin(T*6)),.16);}
   if(Math.random()<dt*7*k)PA.emit(a[0]+(Math.random()-.5)*10,-8+Math.random()*3,a[1]+(Math.random()-.5)*4,(Math.random()-.5)*.6,1.2+Math.random()*2,(Math.random()-.5)*.6,1.6,.10,[1,.45,.12],-.3,.4,0);
   if(!S.el&&k>=.99&&S.t<bit&&!P.dead){if(S.lutuf&&!NET.on){S.lutuf=0;S.yem=0;const q=freeSpot(z,P.x+(a[0]>P.x?1.6:-1.6),P.z-.6);uzat(1,q.x,q.z);}
     else if(!z.bossOn&&!NET.on&&(z.floor||1)>=2&&S.vur<2&&S.t>D0+1.4+S.vur*4.4&&uz<21&&cellAt(z,Math.floor(P.x),Math.floor(P.z))===0){S.vur++;const d=P.vx!=null?.5:0;uzat(0,P.x+(P.vx||0)*d,P.z+(P.vz||0)*d);}}
   elTik(dt);});}
 return{S,U,dogrul,uzat,sec,get hazir(){return yuk===2;},get bas(){return bas;}};
})();
