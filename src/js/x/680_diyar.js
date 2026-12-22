/* 680 · Dünya dokunuşları (V9-A04, A05, A08) · tek sahip: Z.group içindeki var olan örnekli çizimler
 ot: zemindeki küçük siyah koniler gerçek ot demetine döner (aynı örnek sayısı, yeni çizim yok).
 parla: ışıkta bembeyaz patlayan etkileşim taşları kendi rengini korur.
 golge: sandık, fıçı, varil gibi eşyaların altına tek çizimlik yumuşak temas gölgesi.
 LOW'da gölge kapalı. Kapatma: ?c680=0. */
const DIYAR680=(()=>{
 const off=/[?&]c680=0\b/.test(location.search),S={z:null,t:0,n:{ot:0,parla:0,golge:0},err:0};
 let OT=null,GT=null;
 function otGeo(){if(OT)return OT;const P=[],N=[],C=[];for(let i=0;i<7;i++){const a=i*2.4,b=a+1.5708,r=.02+.05*(i%3)/2,h=.2+.16*((i*5)%7)/6,w=.022,l=.08+.05*(i%2),x=Math.cos(a)*r,z=Math.sin(a)*r,X=Math.cos(b)*w,Zz=Math.sin(b)*w,tx=x+Math.cos(a)*l,tz=z+Math.sin(a)*l;
   P.push(x-X,-.12,z-Zz,x+X,-.12,z+Zz,tx,h,tz);for(let k=0;k<3;k++)N.push(Math.cos(a)*.3,.95,Math.sin(a)*.3);C.push(.45,.45,.45,.45,.45,.45,1.25,1.2,1);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.computeBoundingSphere();return OT=g;}
 const OM=new Map();
 function otMat(hex){let m=OM.get(hex);if(!m){m=new THREE.MeshLambertMaterial({color:hex,vertexColors:true,side:THREE.DoubleSide});m.userData.ot680=1;OM.set(hex,m);}return m;}
 function golTex(){if(GT)return GT;const n=64,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,4,32,32,31);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.55,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,n,n);return GT=new THREE.CanvasTexture(c);}
 /* kaya duvarlar kesme taşla aynı malzemeyi paylaşıyordu: kendi malzemesi, kendi yüzeyi (671 'kaya') */
 const KM=new Map();
 function kayaMat(M){let m=KM.get(1);if(!m){m=new THREE.MeshStandardMaterial({color:0x8b8a84,roughness:.96,metalness:0,flatShading:true});KM.set(1,m);yama671(m,'kaya');}return m;}
 /* harita kıyısı: yukarıdan kırık çokgen gibi görünen koniler tek parça kaya kütlesine döner; gövde ve ikinci koni çizimi kalkar */
 let KG=null;
 function kayaGeo(){if(KG)return KG;const g=new THREE.IcosahedronGeometry(1,1);{const q=g.attributes.position.array,A=[];for(let i=0;i<q.length;i+=9)if(q[i+1]+q[i+4]+q[i+7]>-1.5)for(let k=0;k<9;k++)A.push(q[i+k]);g.setAttribute('position',new THREE.Float32BufferAttribute(A,3));g.deleteAttribute('uv');g.deleteAttribute('normal');g.setIndex(null);}/* yere bakan yüzler hiç görünmez */
  const p=g.attributes.position,h=(x,y,z)=>{const s=Math.sin(x*12.9+y*78.2+z*37.7)*43758.5;return s-Math.floor(s);};
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.82+.42*h(Math.round(x*50),Math.round(y*50),Math.round(z*50));p.setXYZ(i,x*k*1.12,y>0?Math.min(.62,y*k*.75):y*1.25,z*k*1.12);}
  g.computeVertexNormals();g.computeBoundingSphere();return KG=g;}
 /* açık hücreye iki kareden uzak kayalar zaten karanlıkta: çizilmez */
 function seyrelt(z,m){const a=m.instanceMatrix.array,c=m.instanceColor&&m.instanceColor.array;let n=0;
  for(let i=0;i<m.count;i++){const x=Math.floor(a[i*16+12]),y=Math.floor(a[i*16+14]);let yakin=0;for(let j=-2;j<3&&!yakin;j++)for(let k=-2;k<3;k++){const v=cellAt(z,x+k,y+j);if(v===0||v===2){yakin=1;break;}}
   if(!yakin)continue;if(n!==i){a.copyWithin(n*16,i*16,i*16+16);if(c)c.copyWithin(n*3,i*3,i*3+3);}n++;}
  S.n.atlanan=(S.n.atlanan||0)+m.count-n;m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;}
 function kur(z){
  const T=CEHRE678.profil(z)===CEHRE678.PR.bahce?0x6f8f45:0x5b6648;
  z.group.traverse(m=>{if(!m.isMesh)return;const M=Array.isArray(m.material)?m.material[0]:m.material;if(!M)return;const p=m.geometry.parameters;
   if(m.isInstancedMesh&&m.geometry.type==='ConeGeometry'&&p.radius<.12&&p.height<.6){m.geometry=otGeo();m.material=otMat(T);m.castShadow=false;S.n.ot++;return;}
   if(z.kind==='dungeon'&&m.isInstancedMesh&&!LOW&&on671()&&M.isMeshStandardMaterial){const c=m.geometry.type;
    if(c==='ConeGeometry'&&p.radius===1&&p.height===1&&p.radialSegments===7){if(M.color.g<.32){seyrelt(z,m);m.geometry=kayaGeo();m.material=kayaMat(M);S.n.kiyi=(S.n.kiyi||0)+m.count;}else m.count=0;return;}
    if(c==='CylinderGeometry'&&p.radiusTop===.12&&p.radiusBottom===.2&&p.height===1&&m.count>7){m.count=0;return;}}
   if(!LOW&&on671()&&m.isInstancedMesh&&/^Dodeca/.test(m.geometry.type)&&M.isMeshStandardMaterial&&M.map&&(M.map.image?.width||0)>=512){m.material=kayaMat(M);S.n.kaya=(S.n.kaya||0)+m.count;return;}
   if(m.geometry===RG.oct&&M.emissive&&M.emissiveIntensity>1&&!M.userData.p680){M.userData.p680=1;M.emissiveIntensity=.45;S.n.parla++;}});
  if(LOW||z.kind!=='dungeon'||!z.inter)return;
  /* temas gölgesi: etkileşimli eşyalar ve z.props kökleri */
  const L=[];for(const i of z.inter)if(i.g&&!i.hidden&&isFinite(i.x)&&isFinite(i.z))L.push([i.x,i.z,1.5]);for(const c of z.chests||[])if(isFinite(c.x)&&isFinite(c.z))L.push([c.x,c.z,1.7]);
  if(!L.length)return;const o=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:golTex(),transparent:true,opacity:.62,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),L.length),m=new THREE.Matrix4();
  L.forEach((v,i)=>{m.makeScale(v[2],1,v[2]);m.setPosition(v[0],(typeof gY10==='function'?gY10(v[0],v[1]):0)+.035,v[1]);o.setMatrixAt(i,m);});o.name='golge680';o.renderOrder=1;o.castShadow=o.receiveShadow=false;o.userData.keep12=1;o.frustumCulled=false;z.group.add(o);S.n.golge=L.length;
 }
 XTICK.push(dt=>{if(off||!Z||!Z.group||Z===S.z&&S.t<0)return;if(S.z!==Z){S.z=Z;S.t=.05;}S.t-=dt;if(S.t<0)try{kur(Z);}catch(e){if(!S.err){S.err=1;console.warn('680',e);}}});
 return {S};
})();
