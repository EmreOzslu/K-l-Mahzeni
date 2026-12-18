export function patchSilhouette25(s){
function one(a,b){if(s.split(a).length!==2)throw Error('staff silhouette anchor: '+a);s=s.replace(a,b);}
one("  const w=d.make(it);w.kor182.kit=d;return w;","  const w=d.make(it);if(w.kor182)w.kor182.kit=d;return w;");
one("return w?.kor182?null:ornament.apply(this,arguments);","return w?.kor182||w?.userData?.ashStormStaff25?null:ornament.apply(this,arguments);");
const anchor='/* 187 · Kıyamet Arbaleti: parçalı tutulma, iki tunç kanat, kehribar göz.';
one(anchor,String.raw`// 25 · Fırtına Asası: mat ocak demiri, açık ve asimetrik iki çatal. Yalnız yerel eldeki model.
{
 const geometry=(()=>{
  let g=null;
  return ()=>{
   if(g)return g;
   const parts=[],metal=0x737985,edge=0x96806b,wood=0x42332f,wrap=0x302927;
   function part(c,geo,...pose){const p=PT(geo,...pose);parts.push({...p,c});}
   function band(c,z,len,a,b){part(c,new THREE.CylinderGeometry(b,a,len,7),0,0,z,Math.PI/2);}
   function blade(c,points,r){
    const line=new THREE.CatmullRomCurve3(points.map(v=>new THREE.Vector3(...v)));
    part(c,new THREE.TubeGeometry(line,8,r,5,false),0,0,0);
   }
   band(wood,.182,.99,.03,.025);band(wrap,.018,.225,.034,.034);
   for(const z of [-.289,-.091,.11,.61])band(edge,z,.029,.041,.037);
   band(metal,.709,.24,.037,.068);
   // One tall outward prong, one hooked shorter prong. Negative space stays unfilled.
   blade(metal,[[0,0,.69],[.12,0,.815],[.191,.003,.983],[.162,.008,1.133],[.136,.014,1.198]],.032);
   blade(metal,[[0,0,.68],[-.12,-.015,.803],[-.164,-.008,.9],[-.137,0,.987],[-.082,.01,1.016]],.03);
   blade(edge,[[.116,.012,.818],[.17,.018,.974],[.144,.019,1.127]],.01);
   blade(edge,[[-.114,.005,.802],[-.141,.007,.905],[-.114,.012,.967]],.011);
   const die=new THREE.OctahedronGeometry(1);
   part(metal,die,.137,.014,1.19,0,-.26,0,.028,.032,.10);
   part(metal,die,-.077,.01,1.015,0,.68,0,.027,.035,.076);
   part(edge,die,0,.012,.762,0,0,0,.049,.035,.076);
   g=mergeParts(parts).rotateZ(.03);
   const rgb=new Float32Array(g.attributes.position.count*3),col=new THREE.Color();let idx=0;
   for(const p of parts){
    col.setHex(p.c).convertSRGBToLinear().multiplyScalar(.72);
    const n=p.g.index?p.g.index.count:p.g.attributes.position.count;
    for(let j=0;j<n;j++)col.toArray(rgb,(idx++)*3);
   }
   g.setAttribute('color',new THREE.BufferAttribute(rgb,3));
   // Merged meshes own the only retained geometry. Shared octahedron disposed once.
   for(const v of new Set(parts.map(p=>p.g)))v.dispose();
   return g;
  };
 })();
 KIT182.set('Fırtına Asası',{base:'Fırtına Asası',m:'staff',cls:'cadi',make(it){
  const w=new THREE.Group();w.name=it.base;w.userData.silah72=1;w.userData.ashStormStaff25=true;
  const material=new THREE.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:12,specular:0x15171b});
  material.userData.tx13=1;
  const o=mesh(geometry(),material,w);o.name='ashStormStaff25';o.userData.ol=1;
  o.castShadow=false;o.receiveShadow=false;return w;
 }});
}

`+anchor);
return s;
}
