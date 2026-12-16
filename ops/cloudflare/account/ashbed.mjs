export function patchAshBed(s){
 const a='/* 607 · Su rotası: noktalı mini harita ve tek uçlu şeffaf yön halkası. */',i=s.indexOf(a);
 if(i<0||s.indexOf(a,i+a.length)!==-1)throw new Error('ash bed insertion anchor');
 return s.slice(0,i)+String.raw`/* Ashbelow #11 · Hazine Mahzeni: kavgada biriken kuru kül; görsel zemin tepkisi. */
const ASHBED11=(()=>{
 const x=56,z=28.75,radius=1.65,life=2.15,onAt=1.05;
 let q=null,seen=null,visualSerial=0;
 const solo=()=>!NET.on&&!NET.cosm&&!NET.tg;
 const scope=()=>Z?.hand557===1&&Z.floor===1&&Z.act===0&&realFloor(Z)&&!Z.boss&&!Z.mid&&!Z.lordArena&&solo();
 const inside=(a,r)=>a.x>=r.x&&a.x<r.x+r.w&&a.z>=r.y&&a.z<r.y+r.h;
 const isFoe=e=>e&&!e.dead&&!e.gone&&!e.boss&&!e.guard&&!e.lord&&!e.k557&&!e.summon&&!e.ally&&!e.owner&&!e.dummy10&&e.pvp==null;
 const range2=(a)=>(a.x-x)**2+(a.z-z)**2;
 function clear(){
  if(!q)return;
  if(q.mesh){q.mesh.removeFromParent();q.mesh.geometry.dispose();q.mesh.material.dispose();}
  q=null;
 }
 function find(){
  if(!scope()||!P||P.dead||range2(P)>11**2)return null;
  const room=Z.rooms?.find(r=>r.k557==='g'&&r.x===50&&r.y===24&&r.w===12&&r.h===10);
  if(!room||DIN457.camps(Z).some(c=>c.r===room))return null;
  if(Z.inter.some(it=>(it.x-x)**2+(it.z-z)**2<2.17**2))return null;
  for(let iz=27;iz<=30;iz++)for(let ix=54;ix<=57;ix++){
   if((ix+.5-x)**2+(iz+.5-z)**2<radius**2&&cellAt(Z,ix,iz)!==0)return null;
  }
  const foes=Z.enemies.filter(e=>isFoe(e)&&inside(e,room));
  return {room,z:Z,p:P,foes,mesh:null,t:0,lit:0,used:false};
 }
 function make(){
  const geo=new THREE.PlaneGeometry(3.8,3.8,8,8),pos=geo.attributes.position;
  for(let j=0;j<pos.count;j++)pos.setZ(j,.062+gY10(x+pos.getX(j),z-pos.getY(j),Z));
  geo.computeBoundingSphere();
  const m=new THREE.Mesh(geo,new THREE.ShaderMaterial({
   uniforms:{mass:{value:0},lit:{value:0}},transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 v;uniform float mass;uniform float lit;void main(){vec2 p=(v*2.-1.)*vec2(1.,1.25);float a=atan(p.y,p.x);float n=fract(sin(dot(floor(v*72.),vec2(12.98,67.23)))*437.58);float edge=length(p)+sin(a*5.85)*.065+sin(a*9.)*.055;float mask=1.-smoothstep(.26+.41*mass,.44+.43*mass,edge);float ash=mask*(.21+n*.44)*mass;float arc=(1.-smoothstep(.027,.067,abs(p.y+.11*sin(p.x*20.)+.16*p.x)))*(1.-smoothstep(.45,.79,abs(p.x)))*lit;gl_FragColor=vec4(mix(vec3(.80,.76,.68),vec3(.37,.81,.90),arc),max(ash,arc*.86));}'
  }));
  m.name='Hazine Mahzeni · loose ash';m.position.set(x,0,z);m.rotation.x=-Math.PI/2;Z.group.add(m);return m;
 }
 function tick(dt){
  if(seen!==Z){clear();seen=Z;}
  if(q&&(q.z!==Z||q.p!==P||!scope()||P.dead)){clear();return;}
  if(!q)q=find();
  if(!q||LOADCARD297.paused()||PANEL||document.hidden)return;
  const here=inside(P,q.room);
  if(q.lit>0){q.lit=Math.max(0,q.lit-dt);if(q.mesh){q.mesh.material.uniforms.lit.value=q.lit/.28;q.mesh.visible=here&&q.lit>0;}}
  if(q.used)return;
  if(!here||!q.foes.some(e=>isFoe(e)&&e.aggro&&inside(e,q.room))){
   q.t=Math.max(0,q.t-dt*.8);
   if(q.mesh){q.mesh.visible=here&&q.t>.04;q.mesh.material.uniforms.mass.value=q.t/life;}
   return;
  }
  if(!q.mesh)q.mesh=seeded((Z.seed|0)^0x3ab6d811^++visualSerial,make);
  q.t=Math.min(life,q.t+Math.min(.055,dt));
  q.mesh.visible=true;q.mesh.material.uniforms.mass.value=q.t/life;
 }
 function accept(e,s,dmg,crit,o){
  if(!q||q.used||q.t<onAt||!(dmg>0)||!o||!scope()||q.z!==Z||q.p!==P||P.dead||
    !q.foes.includes(e)||!inside(P,q.room)||!inside(e,q.room)||range2(e)>radius**2||
    s?.cosm||s?.call||!losClear(P.x,P.z,e.x,e.z))return;
  const knight=P.cls==='sovalye'&&s?.sk===SKILLS.s_ezici&&o.local272===true&&o.cue262===true&&o.kb===5&&o.arrow281==null;
  const witch=P.cls==='cadi'&&s?.sk===SKILLS.c_kivilcim&&o.arrow281==='bolt'&&o.kb===3&&o.cue262===true&&
   PROJ.some(p=>p.s===s&&p.own==='p'&&p.kind==='bolt'&&p.hit.has(e)&&o.fx===p.x-p.vx&&o.fz===p.z-p.vz);
  if(!knight&&!witch)return;
  q.used=true;q.mesh.material.uniforms.mass.value=0;
  if(witch){q.lit=.28;q.mesh.material.uniforms.lit.value=1;return;}
  q.mesh.visible=false;
  if(KOR182.reduce.matches||PA.alive>PA.n*.6)return;
  const h=gY10(x,z,Z)+.09,ivory=[.76,.72,.65];
  for(let j=0,n=LOW?5:9;j<n;j++){
   const a=j*2.39996,d=.27+(j%3)*.25,dx=Math.cos(a),dz=Math.sin(a);
   PA.emit(x+dx*d,h,z+dz*d,dx*1.15,.62+(j%4)*.11,dz*1.15,.32+j*.011,.13,ivory,0,2.5,-.2);
  }
 }
 XTICK.push(tick);
 ON.add('hit',accept,-55,'ashbed11');
 {const before=switchZone;switchZone=function(z){if(Z!==z){clear();seen=null;}return before.apply(this,arguments);};}
 {const before=render;render=function(){if(q&&(q.z!==Z||q.p!==P||P.dead||!solo()))clear();return before.apply(this,arguments);};}
 return { };
})();
`+s.slice(i);
}
