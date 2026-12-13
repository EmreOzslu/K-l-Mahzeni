/* 454 · Kıvılcım Oku; kısa ve yönlü şimşek kırığı. Gerçek temas, görsel katman. */
{
 const seen454=new WeakMap(),pos454=[],col454=[];
 const points454=[[-.06,0,-.55],[.1,.03,-.35],[-.05,-.03,-.12],[0,0,0],[.10,.05,.16],[-.06,.09,.31],[.10,-.07,.50],[0,-.105,.68]];
 const white454=[.88,.91,1],purple454=[.31,.22,.74],blue454=[.38,.54,1];
 const edge454=(a,b,c,d)=>{pos454.push(...a,...b);col454.push(...c,...d);};
 for(let i=0;i<points454.length-1;i++)edge454(points454[i],points454[i+1],i===3?white454:blue454,(i===0||i===6)?purple454:white454);
 edge454(points454[2],[-.22,.22,.03],white454,blue454);edge454([-.22,.22,.03],[-.37,.30,.13],blue454,purple454);
 edge454(points454[3],[.25,-.19,.19],white454,blue454);edge454([.25,-.19,.19],[.35,-.24,.32],blue454,purple454);
 edge454(points454[4],[.29,.20,.19],white454,purple454);
 const geom454=new THREE.BufferGeometry();
 geom454.setAttribute('position',new THREE.Float32BufferAttribute(pos454,3));
 geom454.setAttribute('color',new THREE.Float32BufferAttribute(col454,3));
 // A pool avoids Three.js UUID generation and game RNG use during a hit.
 const pool454=Array.from({length:4},()=>new THREE.LineSegments(geom454,
  new THREE.LineBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})));
 function sparkContact454(e,s,o){
  if(!FX13.on||fxl.length>=(LOW?26:48))return;
  const m=pool454.find(q=>!q.parent);if(!m)return;
  let targets=seen454.get(s);if(!targets){targets=new WeakSet();seen454.set(s,targets);}
  if(targets.has(e))return;targets.add(e);
  const dx=Number.isFinite(o.fx)?e.x-o.fx:0,dz=Number.isFinite(o.fz)?e.z-o.fz:0,alpha=LOW?.58:.77;
  m.name='kivilcim-temasi454';m.position.set(e.x,Math.min(1.55,.88*(e.d?.sc||1)),e.z);
  m.rotation.y=dx||dz?Math.atan2(dx,dz):(P.face||0);m.scale.setScalar(.82);m.material.opacity=alpha;
  addFx(m,LOW?.145:.185,(q,k)=>{q.scale.setScalar(.82+.30*Math.min(1,k*2));q.material.opacity=alpha*(1-k)*(1-k*.40);});
 }
 const hit454=dealHit;
 dealHit=function(e,s,mult,o){
  const valid=e&&s&&!e.dead&&e.hp>0&&!e.dummy10&&e.pvp==null&&Number.isFinite(e.x)&&Number.isFinite(e.z)&&MODE==='play'&&
   (Z?.kind==='dungeon'||Z?.kind==='map')&&P?.cls==='cadi'&&!s.cosm&&!s.call&&!NET.cosm&&s.key==='c_kivilcim'&&
   o?.cue262&&o.arrow281==='bolt'&&!SET.nf12&&!KOR182.reduce.matches;
  const hp=valid?e.hp:null,result=hit454.apply(this,arguments);
  if(hp!==null&&result>0&&e.hp<hp){try{sparkContact454(e,s,o);}catch(_){}}
  return result;
 };
}
