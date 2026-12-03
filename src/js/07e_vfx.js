/* ================= Kenney Particle Pack (CC0) sprite VFX ================= */
const VT={};{const L=new THREE.TextureLoader();for(const k in VFXIMG){VT[k]=L.load(VFXIMG[k]);}}
function vMat(k,col,op){return new THREE.MeshBasicMaterial({map:VT[k],color:col,transparent:true,opacity:op==null?1:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});}
const VPL=new THREE.PlaneGeometry(1,1);
function slashFx(x,z,ang,col,size,flip,k){if(LOW&&chance(.4))return;size*=.8;const m=new THREE.Mesh(VPL,vMat(k||pick(['slash_01','slash_02','slash_03','slash_04']),col,.78));m.rotation.x=-Math.PI/2;m.rotation.z=ang+(flip?Math.PI:0);
 m.position.set(x+Math.sin(ang)*size*.25,.95,z+Math.cos(ang)*size*.25);m.scale.set(size*(flip?-1:1),size,1);m.renderOrder=6;scene.add(m);
 addFx(m,.26,(o,kk)=>{o.material.opacity=.78*(1-kk)*(1-kk);const s=size*(.8+kk*.45);o.scale.set(s*(flip?-1:1),s,1);if(kk>=1){scene.remove(o);o.material.dispose();}});}
function vSprite(x,y,z,k,col,size,life,spin){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:VT[k],color:col,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));sp.position.set(x,y,z);sp.scale.setScalar(size*.6);sp.renderOrder=7;scene.add(sp);
 addFx(sp,life,(o,kk)=>{o.material.opacity=1-kk;o.scale.setScalar(size*(.6+kk*.6));if(spin)o.material.rotation=kk*spin;if(kk>=1){scene.remove(o);o.material.dispose();}});}
function vRune(x,z,k,col,size,life,spin){const m=new THREE.Mesh(VPL,vMat(k,col,.95));m.rotation.x=-Math.PI/2;m.position.set(x,.06,z);m.scale.setScalar(size*.3);m.renderOrder=5;scene.add(m);
 addFx(m,life,(o,kk)=>{o.material.opacity=.95*(1-kk*kk);o.scale.setScalar(size*(.3+easeOut(Math.min(1,kk*3))*.7));o.rotation.z=kk*(spin||0);if(kk>=1){scene.remove(o);o.material.dispose();}});}
