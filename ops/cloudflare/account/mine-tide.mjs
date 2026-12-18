export function patchMineTide(s){
 const edit=(old,next)=>{const i=s.indexOf(old);if(i<0||s.indexOf(old,i+old.length)!==-1)throw new Error('mine tide unique anchor: '+old);s=s.slice(0,i)+next+s.slice(i+old.length);};
 const point='/* 607 · Su rotası: noktalı mini harita ve tek uçlu şeffaf yön halkası. */';
 edit(point,String.raw`/* Ashbelow · #17 Kazıcı İni: kıyıdan önceden okunabilen kısa yerel taşkın. */
const ASHMINE17=(()=>{
 const x=11.5,z=33.4, radius=2.5, tell=1.15, crest=3.65, end=4.25, cooldown=9;
 let q=null;
 const solo=()=>!NET.on&&!NET.cosm&&!NET.tg;
 const scope=()=>Z?.hand557===2&&realFloor(Z)&&Z.floor===2&&Z.act===0&&!Z.boss&&!Z.mid&&!Z.lordArena&&solo();
 function clear(){
  if(!q)return;
  if(q.m){q.m.removeFromParent();q.m.geometry.dispose();q.m.material.dispose();}
  q=null;
 }
 function make(){
  const u={rise:{value:0},level:{value:0}};
  const mat=new THREE.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform float rise;uniform float level;varying vec2 v;void main(){vec2 p=v*2.-1.;float d=length(p);float r=mix(.21,.91,rise);float edge=1.-smoothstep(.014,.043,abs(d-r));float wet=1.-smoothstep(r-.05,r,d);float bank=(1.-smoothstep(.008,.028,abs(d-.91)))*.43;float wave=.83+.17*sin(d*39.+p.x*3.-level*5.);vec3 c=mix(vec3(.08,.33,.39),vec3(.57,.83,.83),max(edge*.86,bank*.65));gl_FragColor=vec4(c,max(bank,max(edge*.86,wet*.48*wave)));}'});
  const geo=new THREE.PlaneGeometry(5.5,5.5,11,11),pos=geo.attributes.position;
  // Reuse terrain heights once. A flat zero-height decal disappears below raised crypt tiles.
  for(let i=0;i<pos.count;i++){const xx=x+pos.getX(i),zz=z-pos.getY(i);pos.setZ(i,.088+gY10(xx,zz,Z));}
  geo.computeBoundingSphere();
  const m=new THREE.Mesh(geo,mat);
  m.name='Kazıcı İni · rising waterline';m.position.set(x,0,z);m.rotation.x=-Math.PI/2;
  Z.group.add(m);return m;
 }
 const sq=()=> (P.x-x)**2+(P.z-z)**2;
 function update(dt){
  if(!scope()||!P||P.dead){if(q)clear();return;}
  if(q&&(q.zone!==Z||q.owner!==P))clear();
  if(!q){
   if(sq()>25)return;
   const r=Z.rooms?.find(r=>r.k557==='g'&&r.x===6&&r.y===30&&r.w===11&&r.h===9);
   if(!r||DIN457.camps(Z).some(c=>c.r===r))return;
   for(let iz=30;iz<=36;iz++)for(let ix=8;ix<=14;ix++){
    if((ix+.5-x)**2+(iz+.5-z)**2<=radius**2&&cellAt(Z,ix,iz)!==0)return;
   }
   q={zone:Z,owner:P,t:-1,m:null,r};
  }
  if(LOADCARD297.paused()||PANEL||document.hidden||P.dead)return;
  const inRoom=P.x>=6&&P.x<17&&P.z>=30&&P.z<39;
  if(q.t<0||q.t>=cooldown){
   if(!inRoom||sq()>3.8**2||!losClear(P.x,P.z,x,z))return;
   q.t=0;if(!q.m)q.m=make();
   // Short, submerged stone groan: original procedural native audio, no new asset.
   if(AU.ctx?.state==='running'&&SET.sound){tone(88,.58,'sine',.11,62);nz(.65,490,.085,.68,145,'lowpass');}
  }else q.t+=Math.max(0,Math.min(.055,dt));
  if(q.m){
   q.m.visible=inRoom&&q.t<end;
   if(q.m.visible){
    const u=q.m.material.uniforms;
    u.rise.value=q.t<tell?q.t/tell:q.t<crest?1:1-(q.t-crest)/(end-crest);
    u.level.value=SET.rm?0:q.t;
   }
  }
 }
 function factor(){
  return q?.zone===Z&&q.owner===P&&!P.dead&&q.t>=tell&&q.t<crest&&scope()&&sq()<radius**2?.82:1;
 }
 {const before=switchZone;switchZone=function(z){
  if(q&&q.zone!==z)clear();
  return before.apply(this,arguments);
 };}
 {const before=playerDie;playerDie=function(){
  const out=before.apply(this,arguments);if(q&&P?.dead)clear();return out;
 };}
 {const before=render;render=function(){
  // Ghost expiry can call a captured earlier death function before updatePlayer runs.
  if(q&&(q.zone!==Z||q.owner!==P||P.dead))clear();
  return before.apply(this,arguments);
 };}
 XTICK.push(update);
 return {factor};
})();
`+point);
 const speed=' if(SPR608.run(spd))spd*=1.25;';
 edit(speed,speed+'\n spd*=ASHMINE17.factor();');
 return s;
}
