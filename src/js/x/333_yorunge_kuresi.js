/* 333 · Yörünge Küreleri: kapalı kristal çekirdek ve kısa elektrik damarları.
   Her küre iki eski yüzey yerine tek mesh; merkez/çarpışma aynen kalır. */
const ORBIT333={
 G:null,
 pick(o){return MODE==='play'&&Z?.kind==='dungeon'&&P.cls==='cadi'&&o?.kind==='bolt'&&
   o.s?.sk===SKILLS.c_yorunge&&!o.s.cosm&&!SET.nf12&&!KOR182.reduce.matches;},
 geom(){
  if(this.G)return this.G;
  const p=[],c=[],light=new THREE.Color(0xf2ebff),shell=new THREE.Color(0x846fc5),glow=new THREE.Color(0xc4a8ff),dark=new THREE.Color(0x5a4389);
  const tri=(a,b,d,A,B,C)=>{p.push(...a,...b,...d);for(const x of [A,B,C])c.push(x.r,x.g,x.b);};
  const pts=[[.115,0,0],[0,0,.115],[-.115,0,0],[0,0,-.115]];
  for(let i=0;i<4;i++){
   const a=pts[i],b=pts[(i+1)%4];
   tri([0,.136,0],a,b,light,shell,glow);
   tri([0,-.128,0],b,a,dark,glow,shell);
  }
  // Two jagged interrupted arcs on crossed planes; never point to a target.
  for(let j=0;j<2;j++){
   const plane=(a,r,w)=>j===0?[Math.cos(a)*r,w,Math.sin(a)*r]:[w,Math.cos(a)*r,Math.sin(a)*r];
   for(let m=0;m<2;m++){
    const start=(m*Math.PI)+(j?.53:.15);
    for(let i=0;i<5;i++){
     const a=start+i*.25,b=a+.25,ra=i%2?.29:.18,rb=i%2?.18:.29,w=.018;
     const lo=plane(a,ra-w,0),hi=plane(a,ra+w,.007),lo2=plane(b,rb-w,0),hi2=plane(b,rb+w,.007);
     tri(lo,hi,lo2,i===0?dark:glow,light,glow);tri(hi,hi2,lo2,light,i===4?dark:glow,shell);
    }
   }
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return (this.G=g);
 },
 mesh(o){
  if(!this.pick(o))return null;
  const m=new THREE.Mesh(this.geom(),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));
  m.name='yorunge-kuresi333';m.userData.yorunge333=true;return m;
 },
 tick(m,o,i){
  if(!m.userData.yorunge333)return;
  const calm=LOW||SET.nf12||KOR182.reduce.matches;
  m.rotation.x=calm?.40:Math.sin(o.ang*.71+i*2.09)*.53;
  m.rotation.z=calm?.18:o.ang*1.46+i*.72;
  const k=calm?1:.91+.09*Math.cos(o.ang*3.1+i*2.08);
  m.scale.setScalar(k);
 }
};
