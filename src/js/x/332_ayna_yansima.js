/* 332 · Ayna Adımı: gidilen yeri değil iki gerçek ucu göster.
   Kapanan eski yansıma, varışta açılan yeni yansıma. Zemine iz yazılmaz. */
const ADIM332={
 G:null,
 pick(s){return MODE==='play'&&Z?.kind==='dungeon'&&P.cls==='dansci'&&s?.sk===SKILLS.y_ayna&&
   !s.cosm&&!SET.nf12&&!KOR182.reduce.matches&&fxl.length<58;},
 profile(t,arrival,out){
  const u=unit180(t);
  out[0]=arrival?.19+.81*ease180(u/.54):1-.86*ease180(u/.91);
  out[1]=arrival?.61+.46*ease180(u/.58):.93+.23*ease180(u/.95);
  out[2]=arrival?.46*ease180((u+.06)/.22)*(1-ease180((u-.37)/.63)):.43*(1-ease180((u-.08)/.92));
 },
 geom(){
  if(this.G)return this.G;
  const p=[],c=[],d=new THREE.Color(0x4e849f),f=new THREE.Color(0x8bb7d3),h=new THREE.Color(0xd9eef6);
  const tri=(a,b,s,A,B,C)=>{p.push(...a,...b,...s);for(const i of [A,B,C])c.push(i.r,i.g,i.b);};
  for(const side of [-1,1]){
   const low=[side*.20,.22,-.022],mid=[side*.47,.74,.051],top=[side*.25,1.55,-.03],inner=[side*.12,.83,.008];
   tri(low,mid,inner,d,f,d);tri(inner,mid,top,d,h,f);
   tri([side*.44,.46,-.018],[side*.62,1.04,.024],[side*.47,1.24,.010],d,f,d);
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return (this.G=g);
 },
 draw(s,x0,z0,x1,z1){
  if(!this.pick(s)||Math.hypot(x1-x0,z1-z0)<.65)return;
  const zone=Z,yaw=Math.atan2(x1-x0,z1-z0);
  for(let i=0;i<2;i++){
   const m=new THREE.Mesh(this.geom(),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,opacity:0,depthWrite:false}));
   m.name=i?'ayna-varis332':'ayna-cikis332';m.position.set(i?x1:x0,.045,i?z1:z0);
   const v=new Float64Array(3),angle=yaw+(i?.39:-.39);
   const tick=(o,k)=>{
    if(Z!==zone){o.visible=false;return;}
    ADIM332.profile(k,i,v);o.scale.set(v[0],v[1],1);o.rotation.y=angle+(i?-.37:.29)*k;
    o.material.opacity=v[2]*(LOW?.84:1);
   };
   tick(m,0);addFx(m,i?.30:.20,tick);
  }
 }
};
