/* ===== x154 · Kuyu 3 · zindan girişi kalite denemesi: kuyunun taşı ve demiri kendi PBR malzemesine geçer (normal haritalı kesme taş + paslı demir), çevresine CC0 Poly Haven donatısı (sandık, fıçı, kova, alet) =====
 Kale yüklenirken (bu modülden önce) kurulur: kuyu çevresindeki (R154) üçgenler birleşik kale taşı/demiri ağlarından ayrılıp kendi ağına alınır (+2 çizim çağrısı);
 kafes, makara ve zincir aynı demiri alır. build21 yeniden koşarsa sarmalayıcı yine uygular.
 MID: Phong + normal haritası (GLB'lerle aynı yol), HIGH: Standard + pürüzlülük haritası, LOW: dokunulmaz. Yeni dinamik ışık yok, gölge yok. */
const K154={m:null,st:null,mt:null},R154=6.4;
function mats154(){if(K154.m)return K154.m;const M=mats21();
 const sd=pbr('nw_stone_1','diff'),sn=pbr('nw_stone_1','nor'),md=pbr('rusty_metal_02','diff'),mn=pbr('rusty_metal_02','nor');
 let stone,metal;
 if(HIGH){stone=new THREE.MeshStandardMaterial({map:sd,normalMap:sn,roughnessMap:pbr('nw_stone_1','rough'),roughness:1,metalness:0,vertexColors:true});
  metal=new THREE.MeshStandardMaterial({map:md,normalMap:mn,roughnessMap:pbr('rusty_metal_02','rough'),roughness:1,metalness:.7,vertexColors:true});}
 else{stone=new THREE.MeshPhongMaterial({map:sd,normalMap:sn,vertexColors:true,shininess:6,specular:0x0c0b0a});
  metal=new THREE.MeshPhongMaterial({map:md,normalMap:mn,vertexColors:true,shininess:34,specular:0x3a342c});metal.color.setScalar(1.1);}
 stone.normalScale.set(1.2,1.2);metal.normalScale.set(.8,.8);
 return K154.m={stone,metal,old:M.metal};}
/* birleşik (indekssiz) ağdan merkezi kuyuya R'den yakın üçgenleri ayır: dış kısım eski ağda kalır, iç kısım yeni malzemeyle yeni ağ olur */
function split154(mesh,mat){if(!mesh||!mesh.geometry||mesh.geometry.index)return null;const g=mesh.geometry,P=g.attributes.position,n=P.count,cx=K21.cx,cz=K21.cz,R2=R154*R154;
 const keys=Object.keys(g.attributes),inT=new Uint8Array(n/3|0);let ni=0;
 for(let t=0;t<n/3;t++){const i=t*3,x=(P.getX(i)+P.getX(i+1)+P.getX(i+2))/3-cx,z=(P.getZ(i)+P.getZ(i+1)+P.getZ(i+2))/3-cz;if(x*x+z*z<R2){inT[t]=1;ni++;}}
 if(!ni)return null;const mk=(sel,cnt)=>{const G=new THREE.BufferGeometry();for(const k of keys){const A=g.attributes[k],s=A.itemSize,src=A.array,dst=new src.constructor(cnt*3*s);let o=0;
   for(let t=0;t<inT.length;t++)if(inT[t]===sel){dst.set(src.subarray(t*3*s,t*3*s+3*s),o);o+=3*s;}G.setAttribute(k,new THREE.BufferAttribute(dst,s));}G.computeBoundingSphere();return G;};
 const Gi=mk(1,ni),Go=mk(0,inT.length-ni);mesh.geometry=Go;g.dispose();
 const m=new THREE.Mesh(Gi,mat);Object.assign(m.userData,mesh.userData);m.receiveShadow=mesh.receiveShadow;mesh.parent.add(m);return m;}
function remat154(o){const M=mats154();if(o)o.traverse(m=>{if(m.isMesh&&m.material===M.old)m.material=M.metal;});}
/* donatı: güney yaklaşımı (oyuncu girişi, kafes kapısı) boş kalır; dört çapraz kule ayağının dışına küçük iş kümeleri */
const DR154=[
 ['wooden_crate_01',4.9,-4.7,{h:.85,ry:.3}],['wooden_crate_02',4.95,-4.65,{h:.55,ry:-.25,y:.85}],['wooden_bucket_01',6.0,-3.7,{h:.45}],
 ['wooden_barrels_01',-5.4,-4.6,{h:1.1,ry:.8}],['wine_barrel_01',-6.3,-3.2,{h:.9,ry:1.9}],
 ['worn_metal_rack',-5.6,4.2,{h:1.7,ry:-.8}],['rusted_spade_01',-4.6,5.3,{len:1.1,ry:.4}],['sledgehammer_01',-6.4,3.1,{len:.9,ry:2.2}],
 ['wine_barrel_01',5.7,4.2,{h:.95,ry:-2.3}],['wooden_bucket_02',4.6,5.4,{h:.42,ry:-.5}],['crowbar_01',6.5,3.3,{len:.8,ry:1.2}]];
function dress154(z){if(typeof placeGLB!=='function'||!z.group)return;const cx=K21.cx,cz=K21.cz;
 for(const[n,x,y,o]of DR154){const g=new THREE.Group();g.position.set(cx+x,0,cz+y);g.userData.k21=1;z.group.add(g);placeGLB(g,n,Object.assign({hide:false},o));}}
function apply154(z){if(LOW||!z||z.k154||!z.k21||typeof pbr!=='function'||!K21.st)return;z.k154=1;const M=mats154();
 try{K154.st=split154(K21.st,M.stone);K154.mt=split154(K21.mt,M.metal);remat154(K21.cage);remat154(K21.wheel);remat154(K21.chain);dress154(z);}catch(e){console.warn('k154',e);}}
{const _b=build21;build21=function(z){const r=_b.apply(this,arguments);try{apply154(z);}catch(e){}return r;};}
try{if(typeof TOWN!=='undefined'&&TOWN)apply154(TOWN);}catch(e){console.warn('k154',e);}
