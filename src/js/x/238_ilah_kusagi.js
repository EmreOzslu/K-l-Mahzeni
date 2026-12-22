/* 238 · İlahlıkta dövülmüş sırt kuşağı: bir opak ağ, parçacık/ışık yok. Karakterin teçhizatı değişmez. */
const IK238={mesh:null,def:null,phase:0,lean:0,pitch:0,motion:matchMedia('(prefers-reduced-motion: reduce)')};
/* İç bağlantı, omuz ve sırt hattı aynı. Dış plakaların biçimi imzaya göre ayrılır. */
const IS238={
 forge:[[[.18,.03,-.04],[.39,-.16,-.09],[.58,.06,-.14],[.58,.23,-.16],[.36,.18,-.10]],
        [[.15,-.11,-.02],[.29,-.33,-.05],[.50,-.20,-.12],[.45,-.08,-.11],[.30,-.04,-.07]]],
 storm:[[[.17,.01,-.04],[.36,-.15,-.07],[.66,.37,-.19],[.47,.30,-.14],[.27,.16,-.08]],
        [[.18,-.15,-.04],[.29,-.32,-.05],[.58,.16,-.14],[.44,.13,-.13],[.30,-.02,-.06]],
        [[.16,-.25,-.02],[.24,-.43,-.05],[.43,-.18,-.12],[.33,-.15,-.09],[.24,-.18,-.06]]],
 prism:[[[.16,.01,-.04],[.36,-.17,-.09],[.59,.12,-.16],[.43,.36,-.14],[.28,.17,-.09]],
        [[.16,-.13,-.01],[.28,-.42,-.08],[.51,-.18,-.14],[.38,-.06,-.11],[.26,-.08,-.04]]],
 veil:[[[.16,.04,-.03],[.34,-.15,-.10],[.53,-.48,-.14],[.54,-.09,-.15],[.36,.17,-.12]],
       [[.16,-.12,-.01],[.24,-.28,-.07],[.40,-.48,-.15],[.32,-.12,-.11],[.24,-.03,-.06]]]
};
function ilahKusakGeo238(kind,tone){
 const pos=[],col=[],accent=new THREE.Color(tone),bronze=new THREE.Color(0x725535),iron=new THREE.Color(0x141c1e);
 const edge=bronze.clone().lerp(accent,.10),face=iron.clone().lerp(accent,.018);
 const patina=iron.clone().lerp(new THREE.Color(0x293e39),.24),shade=iron.clone().multiplyScalar(.64);
 const pin=accent.clone().lerp(bronze,.66),mount=shade.clone().lerp(bronze,.08);
 function tri(a,b,c,cl){pos.push(...a,...b,...c);for(let k=0;k<3;k++)col.push(cl.r,cl.g,cl.b);}
 function plate(points,rim,mark=false){
  const c=[0,0,0];for(const p of points)for(let k=0;k<3;k++)c[k]+=p[k]/points.length;
  const inset=points.map(p=>[p[0]+(c[0]-p[0])*.12,p[1]+(c[1]-p[1])*.12,p[2]+(c[2]-p[2])*.12-.006]);
  c[2]-=.019;
  for(let i=0;i<points.length;i++){
   const j=(i+1)%points.length,a=points[i],b=points[j],u=inset[i],v=inset[j];
   tri(u,v,c,mark?pin:[face,patina,face,shade,patina,face][i]);
   tri(a,b,v,i===1?mount:rim);tri(a,v,u,i===1?mount:rim);
   const af=[a[0],a[1],a[2]+.026],bf=[b[0],b[1],b[2]+.026];
   tri(a,b,bf,mount);tri(a,bf,af,mount);
  }
 }
 // Omuz bağlantıları pelerinin üstüne oturur; dış plakalar arka demire perçinlenir.
 for(const side of [-1,1]){
  const a=[.08*side,.06,.105],b=[.19*side,.13,.076],c=[.47*side,.02,-.092],d=[.44*side,-.105,-.087],e=[.16*side,-.06,.075];
  tri(a,b,e,mount);tri(b,c,e,mount);tri(c,d,e,mount);
  tri(b,[.20*side,.105,.068],c,edge);
  for(const f of IS238[kind])plate(f.map(v=>[v[0]*side*.91,v[1],v[2]]),edge);
 }
 plate([[-.26,.075,-.064],[-.11,-.17,-.080],[0,-.27,-.096],[.11,-.17,-.080],[.26,.075,-.064],[0,.14,-.084]],mount);
 plate([[-.032,-.04,-.123],[0,-.097,-.126],[.032,-.04,-.123],[0,.026,-.123]],mount,true);
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
 g.computeVertexNormals();g.computeBoundingSphere();return g;
}
function ilahKusakStep238(dt){
 const player=P,A=IK238,r=player?.rig,g=player?.yol18?.g;
 const def=MODE==='play'&&Z?.kind==='dungeon'&&player?.lvl>=100&&g>=2&&g<=5&&!player.dead&&!player.riding&&r?.yaw?YOLD18[player.cls]?.[g]:null;
 if(!def){if(A.mesh)A.mesh.visible=false;return;}
 if(def!==A.def){
  const s=def[6],kind=s==='storm'||s==='rain'?'storm':s==='shard'?'prism':s==='void'||s==='drain'||s==='shade'?'veil':'forge';
  const geom=ilahKusakGeo238(kind,def[1]);
  if(A.mesh){A.mesh.geometry.dispose();A.mesh.geometry=geom;}
  else{
   const mat=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,metalness:.28,roughness:.81});
   A.mesh=new THREE.Mesh(geom,mat);A.mesh.name='İlahi sırt kuşağı';A.mesh.position.set(0,1.45,-.27);
  }
  A.mesh.userData.form238=kind;A.def=def;
 }
 const m=A.mesh;if(m.parent!==r.yaw){r.yaw.add(m);A.phase=A.lean=A.pitch=0;}m.visible=true;
 if(A.motion.matches||LOW||(typeof FGOV!=='undefined'&&FGOV.lv>=2)){
  if(m.rotation.x||m.rotation.z)m.rotation.set(0,0,0);return;
 }
 const move=Math.min(1,Math.max(0,(player.moving||0)*.28));
 A.phase=(A.phase+dt*(2+4*move))%6.283185307;
 const f=Math.min(1,9*dt);
 A.lean+=(Math.sin(A.phase)*move*.045-A.lean)*f;
 A.pitch+=((player.act?.075:.015*move)-A.pitch)*f;
 m.rotation.set(A.pitch,0,A.lean);
}
{const base=updatePlayerVisual;updatePlayerVisual=function(dt){
 const r=base.apply(this,arguments);ilahKusakStep238(dt);return r;
};}
