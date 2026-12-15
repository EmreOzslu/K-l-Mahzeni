/* Mahzen 2 · ters kül. Tek görsel geçiş; hasar, panel, kapı ve kayıt akışına dokunmaz. */
{
 const f2={zone:null,points:null,uniforms:null};
 function floor2Place(z){
  if(z.kind!=='dungeon'||z.floor!==2||z.boss||z.train||z.pvp||!realFloor(z)||!z.rooms?.length)return null;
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
   fragmentShader:`varying float a;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(.89,.85,.77,a*(1.-smoothstep(.04,.5,d))*.23);}`});
  const o=new THREE.Points(geo,mat);o.frustumCulled=false;o.visible=false;scene.add(o);
  f2.points=o;f2.uniforms=u;
 }
 XTICK.push(dt=>{
  if(MODE!=='play'||!P||!Z||P.dead){if(f2.points)f2.points.visible=false;return;}
  if(f2.zone!==Z){
   f2.zone=Z;f2.room=floor2Place(Z);
   if(f2.room){
    if(!f2.points)floor2Build();
    const r=f2.room;
    f2.points.position.set(r.cx+.5,0,r.cy+.5);
    f2.uniforms.span.value.set(Math.min(5,r.w*.38),Math.min(5,r.h*.38));
   }
  }
  if(!f2.points)return;
  const r=f2.room,show=!!r&&Math.abs(P.x-r.cx)<17&&Math.abs(P.z-r.cy)<17;
  f2.points.visible=show;
  if(show)f2.uniforms.at.value=(f2.uniforms.at.value+Math.max(0,dt))%1200;
 });
}
