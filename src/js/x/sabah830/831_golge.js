/* 831 · Gerçek gölge: elindeki meşale ve yanındaki ateşler duvarları, sütunları, düşmanları ve seni aydınlatır; arkaları karanlık kalır, gölgeler sen yürüdükçe döner.
   Yöntem: ışık başına 512 yönlük tek boyutlu uzaklık haritası (ızgarada ışın yürüyüşü + gövde yayları), hepsi 512×8'lik TEK dokuda. Gölge geçişi, ek çizim ve ek ışık yok;
   yerleşik malzemeler nokta ışığını bu haritaya sorar (READ620 gibi ShaderLib üstünden, bütün onBeforeCompile ekleri korunur).
   Karanlıkta kalan düşmanın yalnız gözleri görünür (tek Points). Kapatma: ?d831=0 */
const GLG831=(()=>{const API={dur:0};
 const AK=SB830.acik(831),N=512,ROW=8,MENZIL=16,W4=new Float32Array(4),CW=new Float32Array(16),OR=new Float32Array(16),UC=new Float32Array(4);
 const data=new Uint8Array(N*ROW*4).fill(255),tex=new THREE.DataTexture(data,N,ROW,THREE.RGBAFormat);
 tex.wrapS=THREE.RepeatWrapping;tex.wrapT=THREE.ClampToEdgeWrapping;tex.magFilter=tex.minFilter=THREE.LinearFilter;tex.generateMipmaps=false;tex.isTexture=false;tex.needsUpdate=true;/* isTexture=false: UniformsUtils.clone kopyalamasın, tek doku paylaşılsın */
 const S={L:[],rows:[],t:0,z:null,on:0,dx:new Float32Array(N),dz:new Float32Array(N)};
 for(let i=0;i<N;i++){const p=(i+.5)/N*4,x=p<2?1-p:p-3,z=p<2?1-Math.abs(x):-(1-Math.abs(x)),l=Math.hypot(x,z)||1;S.dx[i]=x/l;S.dz[i]=z/l;}
 if(AK){
  const FEN=1+LP.length;/* sahne sırası: meşale, havuz ışıkları, oyuncu feneri. Fener meşaleyle aynı yerde: gölgesi yeniden sorulmaz */
  const PAR=`
#define GOLGE831 1
uniform sampler2D uG831;uniform vec4 uP831;uniform mat4 uC831;uniform float uO831[16];uniform vec4 uU831;
float golge831(vec3 w,float ox,float oz,float row){
 vec2 d=w.xz-vec2(ox,oz);float r=length(d),s=abs(d.x)+abs(d.y)+1e-4,p=d.y>=0.?1.-d.x/s:3.+d.x/s;
 vec4 t=texture2D(uG831,vec2(p*.25,(row+.5)*.125));float D=t.r*16.,B=t.g*16.;
 float duvar=1.-smoothstep(D+.2,D+.62+.05*r,r);
 float ust=clamp((w.y-.72)*1.5,0.,.8);
 float govde=t.b<.01?0.:t.b*smoothstep(B,B+.22,r)*(1.-smoothstep(B+t.a*3.5,B+.4+t.a*8.,r))*(1.-clamp((w.y-.5)*.8,0.,.8));
 return mix(1.,max(duvar,ust)*(1.-.86*govde),uP831.x);}
`;
  THREE.ShaderChunk.lights_fragment_begin=THREE.ShaderChunk.lights_fragment_begin
   .replace('IncidentLight directLight;','IncidentLight directLight;\n#ifdef GOLGE831\n vec3 w831=(uC831*vec4(geometry.position,1.)).xyz;float o831=1.,p831=1.;\n#endif')
   .replace('getPointLightInfo( pointLight, geometry, directLight );','getPointLightInfo( pointLight, geometry, directLight );\n#if defined( GOLGE831 ) && ( UNROLLED_LOOP_INDEX < 8 )\n if(uP831.x>0.&&directLight.color.r>.0025){\n#if UNROLLED_LOOP_INDEX == '+FEN+'\n directLight.color*=p831;\n#else\n o831=golge831(w831,uO831[UNROLLED_LOOP_INDEX*2],uO831[UNROLLED_LOOP_INDEX*2+1],float(UNROLLED_LOOP_INDEX));directLight.color*=o831;\n#if UNROLLED_LOOP_INDEX == 0\n p831=o831;\n#endif\n#endif\n}\n#endif')
   /* menzil dışındaki ışık sıfırdır: yansıma hesabı hiç yapılmaz. Görüntü aynı, piksel başına 6-8 ışığın çoğu atlanır */
   .replace('RE_Direct( directLight, geometry, material, reflectedLight );','if(directLight.color.r+directLight.color.g+directLight.color.b>.0008){RE_Direct( directLight, geometry, material, reflectedLight );}');
  /* sıfırın altı: uçurumun ışığı aşağıdan vurur, derinlik sise karışır */
  THREE.ShaderChunk.output_fragment='#ifdef GOLGE831\n if(uU831.w>0.&&w831.y<-.12){float k831=clamp((-w831.y-.1)/12.,0.,1.);outgoingLight=outgoingLight*(1.-.55*k831)+(diffuseColor.rgb+.012)*uU831.rgb*(.16+2.5*k831+1.2*k831*k831);}\n else if(uU831.w>0.&&w831.y>.05)outgoingLight+=diffuseColor.rgb*vec3(.034,.030,.028);\n#endif\n'+THREE.ShaderChunk.output_fragment;
  for(const k of['lambert','phong','standard','physical','toon']){const l=THREE.ShaderLib[k];if(!l||!l.fragmentShader.includes('#include <lights_fragment_begin>'))continue;
   Object.assign(l.uniforms,{uG831:{value:tex},uP831:{value:W4},uC831:{value:CW},uO831:{value:OR},uU831:{value:UC}});l.fragmentShader=PAR+l.fragmentShader;}
 }
 const iz=(z,x,y)=>{const i=Math.floor(x),j=Math.floor(y);return i<0||j<0||i>=z.W||j>=z.H?1:z.grid[j*z.W+i];};
 /* bir satır: duvar uzaklıkları (ışık yer değiştirince) */
 function duvarlar(z,ox,oz,r){const D=r.D,W=z.W,H=z.H,g=z.grid;for(let i=0;i<N;i++){const dx=S.dx[i],dz=S.dz[i];let cx=Math.floor(ox),cz=Math.floor(oz);const sx=dx>0?1:-1,sz=dz>0?1:-1,ax=dx?Math.abs(1/dx):1e9,az=dz?Math.abs(1/dz):1e9;
   let tx=dx?(dx>0?cx+1-ox:ox-cx)*ax:1e9,tz=dz?(dz>0?cz+1-oz:oz-cz)*az:1e9,t=0;
   while(t<MENZIL){if(tx<tz){t=tx;tx+=ax;cx+=sx;}else{t=tz;tz+=az;cz+=sz;}if(cx<0||cz<0||cx>=W||cz>=H||g[cz*W+cx]===1)break;}
   D[i]=t>=MENZIL?255:Math.max(1,Math.min(254,t*16));}}
 const yer=(dx,dz)=>{const s=Math.abs(dx)+Math.abs(dz)+1e-5;return(dz>=0?1-dx/s:3+dx/s)/4*N;};
 function govde(k,ox,oz,h,x,z,r,boy){const dx=x-ox,dz=z-oz,c=Math.hypot(dx,dz);if(c<r+.12||c>11)return;
  const a=Math.asin(Math.min(.95,r/c)),b=Math.atan2(dz,dx),p0=yer(Math.cos(b+a),Math.sin(b+a)),p1=yer(Math.cos(b-a),Math.sin(b-a));let n=p0-p1;/* yer() açıyla azalıp artabilir */
  if(n<-N/2)n+=N;if(n>N/2)n-=N;const s=n<0?p0:p1;n=Math.abs(n);const L=Math.min(8,boy>=h-.15?8:c*boy/(h-boy)),g=Math.min(254,(c+r*.55)*16),al=Math.min(255,L/8*255),e=Math.max(1.5,n*.16);
  for(let i=-2;i<=n+2;i++){const o=(k*N+(((Math.floor(s+i))%N)+N)%N)*4,w=Math.max(0,Math.min(1,Math.min(i+1,n-i+1)/e));if(data[o+2]===0||data[o+1]>g){data[o+1]=g;data[o+3]=al;}const q=w*255|0;if(q>data[o+2])data[o+2]=q;}}
 function isikBul(){S.L.length=0;scene.traverseVisible(o=>{if(o.isPointLight&&S.L.length<ROW)S.L.push(o);});while(S.rows.length<S.L.length)S.rows.push({D:new Uint8Array(N).fill(255),x:1e9,z:1e9,g:null});}
 const _w=new THREE.Vector3();
 function guncelle(){const z=Z;if(S.z!==z||performance.now()>S.t){S.z=z;S.t=performance.now()+4000;isikBul();for(const r of S.rows)r.x=1e9;}
  const canli=[];for(const e of z.enemies){if(e.dead||e.gone||e.rise||!e.rig)continue;const dx=e.x-P.x,dz=e.z-P.z;if(dx*dx+dz*dz<200)canli.push(e);}
  const kir=[];for(const b of z.brk)if(!b.dead&&!b.broken&&b.g&&b.g.visible&&Math.abs(b.x-P.x)<11&&Math.abs(b.z-P.z)<11)kir.push(b);
  for(let k=0;k<S.L.length;k++){const l=S.L[k],r=S.rows[k];let x,y;l.getWorldPosition(_w);if(l===torch){const o=typeof HAMLE980!=='undefined'&&HAMLE980.isikYer||P;x=o.x;y=o.z;}else{x=_w.x;y=_w.z;}
   const bas=k*N*4;if(!(l.intensity>.02)){if(!r.bos){r.bos=1;data.fill(255,bas,bas+N*4);for(let i=0;i<N;i++)data[bas+i*4+2]=0;}continue;}r.bos=0;
   if(iz(z,x,y)===1){let bul=0;for(let h=.35;h<1.3&&!bul;h+=.3)for(let a=0;a<8;a++){const X=x+Math.cos(a*.785)*h,Y=y+Math.sin(a*.785)*h;if(iz(z,X,Y)!==1){x=X;y=Y;bul=1;break;}}}
   if(Math.abs(r.x-x)+Math.abs(r.z-y)>.015||r.g!==z.sur831){r.x=x;r.z=y;r.g=z.sur831;duvarlar(z,x,y,r);}
   OR[k*2]=r.x;OR[k*2+1]=r.z;for(let i=0;i<N;i++){const o=bas+i*4;data[o]=r.D[i];data[o+1]=255;data[o+2]=0;data[o+3]=0;}
   const h=Math.max(1.2,_w.y);for(const e of canli)govde(k,r.x,r.z,h,e.x,e.z,.34*(e.sc||e.d&&e.d.sc||1),1.55*(e.sc||e.d&&e.d.sc||1));
   if((l!==torch||typeof HAMLE980!=='undefined'&&HAMLE980.isikYer)&&!P.dead)govde(k,r.x,r.z,h,P.x,P.z,.33,1.6);for(const b of kir)govde(k,r.x,r.z,h,b.x,b.z,b.r||.35,.75);}
  tex.needsUpdate=true;return canli;}
 /* ışık, oyuncunun bulunduğu ışından görüyor mu (0 karanlık, 1 aydınlık): göz ve başka modüller için */
 function gorur(x,z){const dx=x-P.x,dz=z-P.z,r=Math.hypot(dx,dz);const i=(Math.floor(yer(dx,dz))%N+N)%N,k=S.L.indexOf(torch);if(k<0||!S.rows[k])return 1;const d=S.rows[k].D[i]/16;return r<d+.3?Math.max(0,1-Math.max(0,r-7.5*MES999.erim())/4):0;}
 /* karanlıkta gözler */
 let goz=null;const GN=48,gp=new Float32Array(GN*6),gc=new Float32Array(GN*8);
 function gozKur(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(gp,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('renk',new THREE.BufferAttribute(gc,4).setUsage(THREE.DynamicDrawUsage));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{o:PA.mat.uniforms.scale},vertexShader:'attribute vec4 renk;varying vec4 v;uniform float o;void main(){v=renk;vec4 p=modelViewMatrix*vec4(position,1.);p.z+=.35;gl_PointSize=max(3.,.17*o/-p.z);gl_Position=projectionMatrix*p;}',
   fragmentShader:'varying vec4 v;void main(){vec2 q=(gl_PointCoord-.5)*vec2(1.,1.5);float r=length(q)*2.;float c=1.-smoothstep(.12,.34,r),h=pow(max(0.,1.-r),2.5);if(c+h<.02)discard;gl_FragColor=vec4(v.rgb*(h*.55)+(v.rgb*.6+.4)*c,(c+h)*v.a);}'});
  goz=new THREE.Points(g,m);goz.frustumCulled=false;goz.renderOrder=6;goz.name='goz831';scene.add(goz);}
 const ec=new THREE.Color();
 function gozler(L){if(!goz)gozKur();let n=0;for(const e of L){if(n>=GN)break;const k=e.g831=lerp(e.g831==null?0:e.g831,1-gorur(e.x,e.z),.12);if(k<.04||e.d&&e.d.eye==null)continue;
   let x=e.x,y=1.5*(e.d.sc||1),z=e.z;const h=e.rig.head;if(h&&h.getWorldPosition){h.updateWorldMatrix(true,false);_w.setFromMatrixPosition(h.matrixWorld);x=_w.x;y=_w.y+.06;z=_w.z;}
   const f=e.rig.yaw?e.rig.yaw.rotation.y:0,s=.075*(e.d.sc||1),fx=Math.sin(f)*.13,fz=Math.cos(f)*.13,rx=Math.cos(f)*s,rz=-Math.sin(f)*s;ec.setHex(e.d.eye);const kp=(Math.sin(T*.9+e.x*7)>.985)?0:1,o=n*6,c=n*8;
   gp[o]=x+fx+rx;gp[o+1]=y;gp[o+2]=z+fz+rz;gp[o+3]=x+fx-rx;gp[o+4]=y;gp[o+5]=z+fz-rz;for(let i=0;i<2;i++){gc[c+i*4]=ec.r;gc[c+i*4+1]=ec.g;gc[c+i*4+2]=ec.b;gc[c+i*4+3]=k*kp;}n++;}
  goz.geometry.setDrawRange(0,n*2);goz.visible=n>0;if(n){goz.geometry.attributes.position.needsUpdate=true;goz.geometry.attributes.renk.needsUpdate=true;}}
 const gec=()=>AK&&!API.dur&&SB830.on()&&!LOW&&MODE==='play'&&!!Z&&!!P&&!!Z.grid&&!Z.pvp&&!IN27.on&&!SHIP176.active;
 if(AK){const _rn=render;render=function(){const g=gec();try{if(g){const L=guncelle();if(Z.kind==='dungeon')gozler(L);else if(goz)goz.visible=false;}else if(goz)goz.visible=false;}catch(e){if(!S.err){S.err=1;console.warn('831',e);}}return _rn.apply(this,arguments);};
  const _rr=renderer.render;renderer.render=function(sc,cm){if(sc!==scene||cm!==camera||W4[0]||!gec())return _rr.apply(this,arguments);
   const hi=hemi.intensity,ti=torch.intensity,td=torch.distance,zn=Z.kind==='dungeon';camera.updateMatrixWorld();CW.set(camera.matrixWorld.elements);W4[0]=zn?.94:.62;
   if(zn){hemi.intensity=hi*.66;torch.intensity=ti*1.42;torch.distance=td*1.22;const u=Z.uc832;if(u){UC[0]=u.r;UC[1]=u.g;UC[2]=u.b;UC[3]=1;}else UC[3]=0;}else UC[3]=0;
   try{return _rr.apply(this,arguments);}finally{W4[0]=0;UC[3]=0;hemi.intensity=hi;torch.intensity=ti;torch.distance=td;}};}
 Object.assign(API,{S,gorur,tex,yenile:z=>{z.sur831=(z.sur831||0)+1;},acik:()=>AK&&SB830.on()&&!LOW});return API;
})();
