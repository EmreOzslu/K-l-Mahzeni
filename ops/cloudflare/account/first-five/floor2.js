/* Mahzen 2 · ters kül. Tek görsel geçiş; hasar, panel, kapı ve kayıt akışına dokunmaz. */
function ashFloor2GustRoom(z){
 const rooms=z.rooms||[];
 return rooms.filter(q=>q!==rooms[0]&&q!==z.exitRoom&&q!==z.safe268?.r&&q.w>=7&&q.h>=7&&Number.isFinite(q.cx)&&Number.isFinite(q.cy))
  .sort((a,b)=>b.w*b.h-a.w*a.h||a.cx-b.cx||a.cy-b.cy)[0];
}
{
 const f2={zone:null,points:null,uniforms:null,net:false};
 function floor2Place(z){
  if(z.kind!=='dungeon'||z.floor!==2||z.boss||z.train||z.pvp||!realFloor(z)||!z.rooms?.length)return null;
  // Keep the tell and gust in the same chamber in solo. Ambient-only rooms remain valid online.
  if(!NET.on){const hazard=ashFloor2GustRoom(z);if(hazard)return hazard;}
  const first=z.rooms[0],last=z.exitRoom||z.rooms.at(-1),safe=z.safe268?.r;
  return z.rooms.filter(r=>r!==first&&r!==last&&r!==safe&&r.w>=6&&r.h>=6&&Number.isFinite(r.cx)&&Number.isFinite(r.cy))
   .sort((a,b)=>b.w*b.h-a.w*a.h||a.cx-b.cx||a.cy-b.cy)[0]||null;
 }
 function floor2Build(){
  const pts=new Float32Array(72*3);
  for(let i=0;i<72;i++){
   pts[i*3]=((i*.61803398875)%1-.5)*1.6;
   pts[i*3+1]=(i*.754877666)%1;
   pts[i*3+2]=((i*.569840291)%1-.5)*1.6;
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pts,3));
  const u={at:{value:0},span:{value:new THREE.Vector2(4,4)}};
  const mat=new THREE.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
   vertexShader:`uniform float at;uniform vec2 span; varying float a;void main(){
    float y=fract(position.y+at*.29);
    vec3 p=vec3(position.x*span.x+sin(at+position.y*17.)*y*.28,.23+y*3.35,position.z*span.y);
    a=smoothstep(0.,.24,y)*(1.-smoothstep(.65,1.,y));
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=clamp(38./gl_Position.w,1.2,3.8);
   }`,
   fragmentShader:`varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.89,.85,.77,a*(1.-smoothstep(.04,.5,d))*.18);}`});
  const o=new THREE.Points(geo,mat);o.frustumCulled=false;o.visible=false;scene.add(o);
  f2.points=o;f2.uniforms=u;
 }
 XTICK.push(dt=>{
  if(MODE!=='play'||!P||!Z||P.dead){if(f2.points)f2.points.visible=false;return;}
  if(f2.zone!==Z||f2.net!==!!NET.on){
   f2.zone=Z;f2.net=!!NET.on;f2.room=floor2Place(Z);
   if(f2.room){
    if(!f2.points)floor2Build();
    const r=f2.room;
    f2.points.position.set(r.cx+.5,0,r.cy+.5);
    f2.uniforms.span.value.set(Math.min(5,r.w*.38),Math.min(5,r.h*.38));
   }
  }
  if(!f2.points)return;
  const r=f2.room,safe=Z.safe268?.r,inSafe=!!safe&&P.x>=safe.x&&P.x<=safe.x+safe.w&&P.z>=safe.y&&P.z<=safe.y+safe.h;
  const show=!!r&&!inSafe&&Math.abs(P.x-r.cx)<17&&Math.abs(P.z-r.cy)<17;
  f2.points.visible=show;
  if(show)f2.uniforms.at.value=(f2.uniforms.at.value+Math.max(0,dt))%1200;
 });
}

/* A readable gust crosses the selected chamber in solo runs; walls block it. */
{
 const state=new WeakMap(),tr=(a,b)=>T16(a,b);
 const f2z=z=>z?.kind==='dungeon'&&z.floor===2&&!z.train&&!z.pvp&&!z.boss&&realFloor(z);
 const inside=(r,x,z,m=.55)=>x>=r.x+m&&z>=r.y+m&&x<=r.x+r.w-m&&z<=r.y+r.h-m;
 function prepare(z){
  const r=ashFloor2GustRoom(z);
  const s={r,t:0,said:false,won:false};state.set(z,s);return s;
 }
 function gust(z,s){
  const r=s.r,along=r.w>=r.h;
  const x=along?r.x+1:r.cx+.5,w=along?r.cy+.5:r.y+1,ang=along?Math.PI/2:0;
  const len=Math.min(9,(along?r.w:r.h)-2),width=1.65;
  if(blocked(x,w,.45))return;
  if(!s.said){s.said=true;const edge=width*.5+.55,stem=Math.max(0,Math.min(len,along?P.x-x:P.z-w));const ux=along?x+stem:x,uz=along?w:w+stem;function clear(side){const ex=ux+(along?0:side)*edge,ez=uz+(along?side:0)*edge;if(!inside(r,ex,ez))return false;for(let i=0;i<=4;i++){const t=i/4;if(blocked(P.x+(ex-P.x)*t,P.z+(ez-P.z)*t,.38))return false;}return true;}msg(clear(-1)&&clear(1)?tr('Kül akımı · İki yan açık. Çizgiden dışarı çık.','Ash gust · Both flanks are clear. Step out of the line.'):tr('Kül akımı · Çizgiden çık. Taş siper rüzgârı keser.','Ash gust · Step clear. Stone cover breaks the wind.'));}
  sfx('clang');
  tele({shape:'line',x,z:w,ang,len,w:width,delay:1.18,own:'e',src:null,el:'phys',dmg:ST.maxHp*.065,col:0xd5a765,los545:true,onRes:()=>{
   if(Z!==z||NET.on||P.dead)return;
   for(const e of z.enemies){
    if(e.dead||e.boss||e.guard||!inside(r,e.x,e.z))continue;
    const forward=along?e.x-x:e.z-w,across=along?e.z-w:e.x-x;
    if(forward<0||forward>len||Math.abs(across)>width*.5||!losClear(x,w,e.x,e.z))continue;
    e.cd=Math.max(e.cd||0,1.05);e.flash=Math.max(e.flash||0,.15);
    if(!s.won){s.won=true;msg(tr('Rüzgâr düşmanın gardını bozdu.','The gust broke the enemy’s guard.'));}
   }
  }});
 }
 XTICK.push(dt=>{
  if(!dt||MODE!=='play'||!f2z(Z)||!P||P.dead||PANEL||NET.on)return;
  const z=Z,s=state.get(z)||prepare(z),r=s.r;
  if(r&&s.said&&!s.rest&&z.safe268?.r&&inside(z.safe268.r,P.x,P.z)){s.rest=true;msg(tr('Güvenli oda · Kül burada diner.','Safe room · The ash settles here.'));}
  if(!r||!inside(r,P.x,P.z)||!z.enemies.some(e=>!e.dead&&e.aggro&&inside(r,e.x,e.z))){s.t=0;return;}
  s.t+=dt;if(s.t>=(s.said?10:2.2)){s.t=0;gust(z,s);}
 });
}
