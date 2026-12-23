/* 838 · Çöken arena: patronun her fazında arenanın dış halkası kızarır, titrer ve uçuruma dökülür. Savaş alanı gerçekten daralır (%62, sonra %45).
   Halkada kalan oyuncu ve patron içeri sıçrar, oyuncu canının %14'ünü kaybeder (öldürmez). Yerdeki ganimet, sandık ve kapı içeri taşınır. Patron ölünce taşlar dipten geri yükselir, kat eski hâline döner.
   Ayrıca patron savaşında kamera geri açılır ve patrona doğru kayar: gövde kadraja girer. Ortak oyunda ızgara değişmez, çöküş kapalı. Kapatma: ?d838=0 */
const ARN838=(()=>{
 const AK=SB830.acik(838),{mat}=SB830,G=13,S={z:null,b:null,ph:0,is:null,katman:[],R0:0,n:0,kz:0,kx:0,kk:0};
 const U={t:SB830.zaman,n:{value:null},k:{value:0}};let mU=null;
 const uygun=z=>AK&&SB830.on()&&z&&SB830.zindan(z)&&z.arena&&(z.arena.r>=9||S.z===z&&S.katman.length)&&!z.k557&&!z.g557&&(z.boss||z.lordArena)&&!NET.on;
 /* 715'in patron kuralı: 0 salon çöker (burası devralır), 1-4 kendi meydan oyunu var (tek halka çöker, yer kalsın) */
 const kural=b=>typeof PRD715!=='undefined'&&!/[?&]c715=0/.test(location.search)&&b&&PRD715.M[b.t]!==undefined?PRD715.M[b.t]:-1;
 const patron=z=>z.lordArena?z.lord&&z.lord.e:z.bossE;
 /* çökecek yer koyu kızıl, dıştan içe dolar (süre); sınırı turkuaz: içerisi güvenli */
 function uyari(z,A,r0,r1){if(!mU){U.n.value=SB830.gurultu();mU=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-8,polygonOffsetUnits:-8,vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:`uniform float t,k;uniform sampler2D n;uniform vec4 a;varying vec3 w;void main(){vec2 q=w.xz-a.xy;float r=length(q);if(r<a.z-.06||r>a.w)discard;
     float b=texture2D(n,w.xz*.09).b,d=(a.w-r)/max(.1,a.w-a.z),dol=1.-smoothstep(k-.05,k+.01,d),uc=(1.-smoothstep(0.,.06,abs(d-k)));
     float ct=smoothstep(.90-.12*k,.985-.08*k,b);vec3 o=mix(vec3(.075,.010,.008),vec3(.17,.018,.010),dol)+vec3(.62,.085,.02)*ct*(.35+.65*dol)+vec3(.55,.06,.02)*uc;
     float al=(.50+.26*dol)*smoothstep(0.,.10,k);float s=1.-smoothstep(.07,.13,abs(r-a.z-.07)),nb=k>.7?.72+.28*sin(t*24.):1.;
     o=mix(o,vec3(.10,.82,.70)*nb,s);al=mix(al,.95*smoothstep(0.,.06,k),s);gl_FragColor=vec4(o,al);
#include <encodings_fragment>
}`});}
  const m=mU.clone();m.uniforms={t:U.t,n:U.n,k:{value:0},a:{value:new THREE.Vector4(A.x,A.z,r1,r0+1.4)}};const o=new THREE.Mesh(new THREE.RingGeometry(r1-.08,r0+1.4,72,1),m);o.rotation.x=-Math.PI/2;o.position.set(A.x,.05,A.z);o.renderOrder=3;o.name='uyari838';z.group.add(o);return o;}
 function basla(z,b,ph){const A=z.arena;if(!S.R0||S.z!==z){S.z=z;S.R0=A.r;S.katman=[];}
  const r1=S.R0*(ph>=2?.45:.62),r0=S.katman.length?S.katman[S.katman.length-1].r1:S.R0;if(r1>=r0-.8||S.katman.some(k=>k.ph===ph))return;
  const K={ph,r0,r1,t:-2.3,u:uyari(z,A,r0,r1),H:[],M:[],P:[],s:0,z,A,R:S.R0};S.katman.push(K);S.is=K;
  msg(`<b style="color:#ff8a4a">${T16('Zemin çatlıyor. Ortaya kaç!','The floor is cracking. Get to the center!')}</b>`);try{sfx('b_seal');tone(48,2.2,'sawtooth',.09,30);}catch(_){}}
 /* zemin örneklerinden hücreyi bul ve sakla */
 function zeminSok(K){const z=K.z,F=new Set([...actMats(z.act).floor,...(z.gr9||z.tr9?actMats(2).floor:[])]),m=new THREE.Matrix4(),sif=new THREE.Matrix4().makeScale(0,0,0),I=new Set(K.H);
  for(const o of z.group.children){if(!o.isInstancedMesh||!F.has(o.material))continue;let d=0;for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);const e=m.elements,x=Math.floor(e[12]),y=Math.floor(e[14]);if(e[0]===0&&e[5]===0||!I.has(y*z.W+x))continue;K.M.push([o,i,m.clone()]);o.setMatrixAt(i,sif);d=1;}if(d)o.instanceMatrix.needsUpdate=true;}}
 /* salonun ortasına çizilmiş büyük yassı halkalar (eşik çizgisi 628) boşlukta asılı kalmasın; sonradan eklenen de bulunur */
 const bx=new THREE.Box3();function yassi(K){const A=K.A;K.GZ=K.GZ||[];for(const o of K.z.group.children){if(!o.visible||!o.layers.mask||o.isInstancedMesh||!(o.isMesh||o.isLine)||/83\d$/.test(o.name)||Math.hypot(o.position.x-A.x,o.position.z-A.z)>1.5)continue;bx.setFromObject(o);const w=bx.max.x-bx.min.x;if(bx.max.y-bx.min.y<.5&&w>K.r1*2+.6&&w<K.R*2+6&&!(o.material&&o.material.isShaderMaterial)){K.GZ.push([o,o.layers.mask]);o.layers.disableAll();/* görünürlüğü sahibi her kare yazıyor: katmandan gizlenir */}}}
 function cok(K){const z=K.z,A=K.A,W=z.W,HH=z.H,rr=SB830.rasgele(K.ph*91+7);K.s=1;
  for(let y=Math.max(0,Math.floor(A.z-K.r0-2));y<=Math.min(HH-1,A.z+K.r0+2);y++)for(let x=Math.max(0,Math.floor(A.x-K.r0-2));x<=Math.min(W-1,A.x+K.r0+2);x++){const d=Math.hypot(x+.5-A.x,y+.5-A.z),i=y*W+x;if(d>K.r1&&d<K.r0+1.6&&z.grid[i]===0&&!(z.sealed&&z.sealed.includes(i)))K.H.push(i);}
  zeminSok(K);for(const i of K.H)z.grid[i]=2;A.r=K.r1+.35;
  /* kopan taşlar */
  const n=K.H.length,im=new THREE.InstancedMesh(new THREE.BoxGeometry(1,.6,1),actMats(z.act).floor[0],n);im.name='kopan838';im.frustumCulled=false;im.userData.keep12=1;im.userData.dyn=1;const c=new THREE.Color();
  K.T=K.H.map((i,k)=>{const x=i%W+.5,y=Math.floor(i/W)+.5,a=Math.atan2(y-A.z,x-A.x),d=Math.hypot(x-A.x,y-A.z);c.setScalar(.75+rr()*.3);im.setColorAt(k,c);return{x,y,g:(1-(d-K.r1)/(K.r0-K.r1+2))*.7+.35*(1+Math.sin(a*2+K.ph))+rr()*.35,a:rr()*6.28,b:(rr()-.5)*2.4,c:(rr()-.5)*2.4,v:rr()*.8};});K.im=im;z.group.add(im);
  /* yeni kenar: asılı kaya eteği */
  const E=[];for(let y=Math.floor(A.z-K.r1-2);y<=A.z+K.r1+2;y++)for(let x=Math.floor(A.x-K.r1-2);x<=A.x+K.r1+2;x++){if(z.grid[y*W+x]!==0)continue;let k=0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(z.grid[(y+b)*W+x+a]===2)k=1;if(k)E.push([x,y]);}
  if(E.length&&typeof UCR832!=='undefined'&&UCR832.etek){const e=new THREE.InstancedMesh(UCR832.etek(),UCR832.kaya(),E.length),q=new THREE.Quaternion(),v=new THREE.Vector3(),s=new THREE.Vector3(),m=new THREE.Matrix4();E.forEach(([x,y],i)=>{v.set(x+.5,-.55,y+.5);q.setFromAxisAngle(new THREE.Vector3(0,1,0),(rr()*4|0)*Math.PI/2);s.set(1.04,2.2+rr()*4.5,1.04);m.compose(v,q,s);e.setMatrixAt(i,m);const b=.5+rr()*.2;c.setRGB(b,b*.96,b*.93);e.setColorAt(i,c);});e.userData.keep12=1;e.name='etek838';z.group.add(e);K.e=e;}
  /* halkada duran eşya: düşer; yanan ateş ve ışık söner */
  const hal=(x,y)=>{const d=Math.hypot(x-A.x,y-A.z);return d>K.r1+.2&&d<K.r0+1.6&&z.grid[Math.floor(y)*W+Math.floor(x)]===2;};
  const koru=new Set();for(const g of z.ground)koru.add(g.g);for(const e of z.enemies)if(e.rig)koru.add(e.rig.root);for(const t of z.inter)if(t.g)koru.add(t.g);
  for(const o of z.group.children){if(o.isInstancedMesh||koru.has(o)||!o.visible||/83\d$/.test(o.name)||o.userData.vm14||o.userData.vd34||!hal(o.position.x,o.position.z)||K.P.length>70)continue;K.P.push({o,y:o.position.y,rx:o.rotation.x,g:.25+rr()*.6,m:o.matrixAutoUpdate});o.matrixAutoUpdate=true;}
  yassi(K);
  K.sil={};for(const k of['emit','lights','anim']){K.sil[k]=[];if(!z[k])continue;for(let i=z[k].length-1;i>=0;i--){const q=z[k][i];let x=q.x,y=q.z;if(k==='anim'){if(!(q.t==='flame'||q.t==='flick')||!q.o||!q.o.isObject3D)continue;const v=q.o.getWorldPosition(new THREE.Vector3());x=v.x;y=v.z;}if(x!=null&&y!=null&&hal(x,y))K.sil[k].push(z[k].splice(i,1)[0]);}}
  for(const b of z.brk||[])if(!b.dead&&!b.broken&&hal(b.x,b.z)){b.dead=1;b.broken=1;}
  const ice=(o,p)=>{const dx=o.x-A.x,dy=o.z-A.z,d=Math.hypot(dx,dy)||1,k=(K.r1-(p||1.6))/d;if(k<1){o.x=A.x+dx*k;o.z=A.z+dy*k;return 1;}return 0;};
  for(const g of z.ground)if(ice(g,1)&&g.g)g.g.position.set(g.x,g.g.position.y,g.z);for(const t of z.inter)if(!t.used&&t.g&&hal(t.x,t.z)&&ice(t,1.4)){t.g.position.x=t.x;t.g.position.z=t.z;}
  for(const e of z.enemies){if(e.dead||e.gone)continue;if(ice(e,e.boss?2.4:1.2)&&e.rig){e.sic838={t:0};}}
  if(Math.hypot(P.x-A.x,P.z-A.z)>K.r1-.4&&!P.dead){ice(P,1.5);P.tx=P.x;P.tz=P.z;P.vx=P.vz=0;const h=Math.min(ST.maxHp*.14,Math.max(0,P.hp-1));if(h>0){P.hp-=h;dmgNum(P.x,P.z,Math.round(h),'hurt');}ringFx(P.x,P.z,0xff6a20,.4,2.4,.4);shake(.5);}
  z.sur831=(z.sur831||0)+1;shake(.85);rumble&&rumble(.9,1,500);try{sfx('boom');sfx('slam');tone(38,2.6,'sawtooth',.12,24);}catch(_){}S.n++;
  for(let i=0;i<(MOBILE?9:18);i++){const a=rr()*6.28,d=K.r1+.8+rr()*2;smoke(A.x+Math.cos(a)*d,.2,A.z+Math.sin(a)*d,1,[.30,.26,.23],1.3,1.4);}}
 const m4=new THREE.Matrix4(),qq=new THREE.Quaternion(),vv=new THREE.Vector3(),ss=new THREE.Vector3(1,1,1),ee=new THREE.Euler();
 function ciz(K,t,geri){let biti=1;K.T.forEach((o,i)=>{let y,a;if(geri){const k=Math.max(0,Math.min(1,t/1.5-o.g*.35)),e=1-Math.pow(1-k,3);y=-.3-13*(1-e);a=(1-e)*1.4;if(k<1)biti=0;}else{const u=Math.max(0,t-o.g);y=-.3-.5*G*u*u-u*o.v+(u<=0?Math.sin(t*46+o.a)*.035:0);a=u*(.7+o.v);if(y>-17)biti=0;}
    vv.set(o.x,Math.max(-40,y),o.y);qq.setFromEuler(ee.set(a*o.b*.6,0,a*o.c*.6));m4.compose(vv,qq,ss);K.im.setMatrixAt(i,m4);});K.im.instanceMatrix.needsUpdate=true;
  for(const p of K.P){if(geri){const k=Math.min(1,t/1.5);p.o.visible=true;p.o.position.y=p.y-13*Math.pow(1-k,3);p.o.rotation.x=p.rx;}else{const u=Math.max(0,t-p.g);p.o.position.y=p.y-.5*G*u*u;p.o.rotation.x=p.rx+u*.8;if(p.o.position.y<-16)p.o.visible=false;}}return biti;}
 function geriAl(K,an){/* an: hemen, canlandırmasız */
  if(K.u){K.z.group.remove(K.u);K.u.geometry.dispose();K.u.material.dispose();K.u=null;}if(!K.s)return;const z=K.z;
  if(!an&&K.im&&!K.geri){K.geri=1;K.t=0;K.im.visible=true;return;}
  for(const i of K.H)if(z.grid[i]===2)z.grid[i]=0;const D=new Set();for(const[o,i,m]of K.M){o.setMatrixAt(i,m);D.add(o);}for(const o of D)o.instanceMatrix.needsUpdate=true;
  for(const p of K.P){p.o.visible=true;p.o.position.y=p.y;p.o.rotation.x=p.rx;p.o.updateMatrix();p.o.matrixAutoUpdate=p.m;}for(const[o,m]of K.GZ||[])o.layers.mask=m;for(const k in K.sil)for(const q of K.sil[k])z[k].push(q);
  for(const o of[K.im,K.e])if(o){z.group.remove(o);o.dispose();}K.s=9;z.arena.r=K.R;z.sur831=(z.sur831||0)+1;}
 function hepsi(an){for(const K of S.katman.slice().reverse())geriAl(K,an);if(an||!S.katman.some(k=>k.geri&&k.s!==9)){S.katman=[];S.is=null;S.b=null;S.ph=0;S.R0=0;}}
 if(AK){
  XTICK.push(dt=>{const z=Z;if(S.z&&S.z!==z&&S.katman.length)hepsi(true);if(S.z!==z){S.z=z;S.b=null;S.ph=0;S.R0=0;S.katman=[];S.bek=null;}
   if(P&&P.dead&&S.katman.length){hepsi(true);return;}
   for(const K of S.katman){if(K.s===9)continue;K.t+=dt;if(K.geri){if(ciz(K,K.t,1)){geriAl(K,true);}continue;}
    if(K.u)K.u.material.uniforms.k.value=Math.max(0,Math.min(1,1+K.t/2.3));if(!K.s){if(K.t>-1&&Math.random()<dt*9)shake(.12);if(K.t>=0){cok(K);if(K.u){z.group.remove(K.u);K.u.geometry.dispose();K.u.material.dispose();K.u=null;}}}else if(K.s===1&&ciz(K,K.t,0)){K.s=2;K.im.visible=false;}if(K.s===2&&(K.yt=(K.yt||0)-dt)<=0){K.yt=1;yassi(K);}}
   if(S.katman.length&&S.katman.every(k=>k.s===9)){S.katman=[];S.R0=0;}
   if(!uygun(z))return;const b=patron(z);
   if(b&&!b.dead){S.b=b;/* Vorh'un 715'teki boyalı çöküşü burada gerçek: ikisi üst üste binmesin */if(kural(b)===0)z.prd715son=1;const ph=BOSS11.b===b?BOSS11.ph:0,k=b.max?b.hp/b.max:1,f=Math.max(ph,k<.33?2:k<.66?1:0);if(f>0&&!S.katman.some(q=>!q.s)){const v=S.katman.length+1;/* evre dalgaları bitsin, sonra zemin çatlasın: aynı anda tek emir */if(v<=(kural(b)>0?1:2)&&f>=v){S.bek=(S.bek==null?2.9:S.bek)-dt;if(S.bek<=0){S.bek=null;basla(z,b,v);}}else S.bek=null;}
     /* zemin çatlarken ek yağmur, kafes ve yarık bekler */if(S.katman.some(q=>!q.s)){if(typeof PTR752!=='undefined')PTR752.S.at=Math.max(PTR752.S.at,1.4);BOSS11.rain=Math.max(BOSS11.rain,1.4);if(b.bm){b.bm.mk=Math.max(b.bm.mk||0,1.4);b.bm.rg=Math.max(b.bm.rg||0,1.4);}}}
   else if(S.katman.length&&!S.katman.some(q=>q.geri)&&(!b||b.dead)){if(S.katman.every(q=>q.s===0))hepsi(true);else{msg(T16('Küller geri yükseliyor.','The ashes rise again.'));hepsi(false);}}});
  {const _dz=disposeZone;disposeZone=function(z){if(S.z===z&&S.katman.length)try{hepsi(true);}catch(e){}return _dz.apply(this,arguments);};}
  /* mühür: 185 ayrı kızıl cam kutu yerine tek çizimlik demir mızrak çiti; uçları kor, dipten yükselir */
  {let gM=null,mM=null;const cit=()=>{if(gM)return gM;const Y=new SB830.Yigin(),k=new THREE.CylinderGeometry(.055,.075,1,5,1),u=new THREE.ConeGeometry(.11,.42,4),b=new THREE.BoxGeometry(1,1,1),r=SB830.rasgele(12);for(let i=0;i<5;i++){const x=(i%2?.26:-.26)+(r()-.5)*.24,z=-.38+i*.19,h=1.5+r()*.8;Y.ekle(k,mat(x,h/2-.2,z,1,h,1,(r()-.5)*.14,0,(r()-.5)*.14),0x2c2521);Y.ekle(u,mat(x,h-.02,z,1,1,1),0xff6a2a);}Y.ekle(b,mat(0,.72,0,.98,.07,.07,0,.3,0),0x3a2e26);Y.ekle(b,mat(0,.72,0,.07,.07,.98,0,.3,0),0x3a2e26);return gM=Y.geo();};
   const _bs=bossSeal;bossSeal=function(z){const r=_bs.apply(this,arguments);try{if(r&&AK&&SB830.on()&&!LOW&&z.sealM&&z.sealed){if(!mM){/* bütün ışıkları piksel başına toplayan malzeme arenanın üçte birini yiyordu: kaya gölgelendiricisinin ucuz hâli */mM=UCR832.kaya().clone();mM.uniforms=UCR832.kaya().uniforms;mM.vertexColors=true;SB830.boya(mM);}const L=z.sealed,im=new THREE.InstancedMesh(cit(),mM,L.length),q=new THREE.Quaternion(),v=new THREE.Vector3(),s=new THREE.Vector3(),m=new THREE.Matrix4(),Y=new THREE.Vector3(0,1,0);L.forEach((i,k)=>{const x=i%z.W+.5,y=Math.floor(i/z.W)+.5;v.set(x,0,y);q.setFromAxisAngle(Y,(i*7%4)*Math.PI/2);s.set(1,.85+hash2(i,3,5)*.5,1);m.compose(v,q,s);im.setMatrixAt(k,m);});im.name='muhur838';im.userData.keep12=1;im.userData.dyn=1;im.frustumCulled=false;im.position.y=-2.4;z.group.add(im);for(const o of z.sealM)o.visible=false;z.sealM.push(im);let t=0;const yuk=()=>{if(!im.parent)return;t+=.033;im.position.y=-2.4*Math.pow(1-Math.min(1,t/.55),2);if(t<.6)after(.033,yuk);else im.position.y=0;};yuk();}}catch(e){console.warn('838m',e);}return r;};}
  /* kadraj: patrona doğru kay, geri açıl */
  {const _uc=updateCamera;updateCamera=function(dt,snap){const r=_uc.apply(this,arguments);try{const z=Z,b=MODE==='play'&&uygun(z)&&patron(z),v=b&&!b.dead&&Math.hypot(b.x-P.x,b.z-P.z)<16?1:0,a=1-Math.exp(-(dt||.016)*2.4);S.kk+=(v-S.kk)*a;if(v){const l=.24;S.kx+=(Math.max(-3,Math.min(3,(b.x-P.x)*l))-S.kx)*a;S.kz+=(Math.max(-4.3,Math.min(2,(b.z-P.z)*l-1.6))-S.kz)*a;}else{S.kx-=S.kx*a;S.kz-=S.kz*a;}
     if(S.kk>.004){const k=.17*S.kk,tx=cam.x,tz=cam.z;camera.position.x=tx+(camera.position.x-tx)*(1+k)+S.kx;camera.position.y*=1+k;camera.position.z=tz+(camera.position.z-tz)*(1+k)+S.kz;}}catch(e){}return r;};}
 }
 return{S,basla,hepsi,patron};
})();
