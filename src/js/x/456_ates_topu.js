/* 456 · Ateş Topu: uçuştaki akkor çekirdek ve temastaki yükselen alev.
   Native mermi, hasar, zaman, ses ve RNG değiştirilmez. */
{
 const fireVert456=`
 varying vec2 v;
 void main(){v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
 `;
 const fireFrag456=`
 uniform float alan;
 varying vec2 v;
 uniform float t,life,seed,burst;
 float torn(vec2 p){
  return .50 + .23*sin(10.5*p.x+6.*p.y+seed)+.16*sin(19.*p.y-9.*p.x+seed*.6)
             +.10*sin(24.*p.x+14.*p.y+seed*2.);
 }
 void main(){
  vec2 q=v*2.-1.;
  float a=0.,heat=0.;
  if(burst<.5){
   vec2 p=vec2(q.x*.94,q.y*1.22);
   float d=length(p),n=torn(vec2(p.x-t*.4,p.y-t));
   float skin=1.-smoothstep(.55,.95,d+(n-.5)*.23);
   float core=1.-smoothstep(.21,.63,length(p+vec2(.14,.025))+(n-.5)*.09);
   a=max(core*.88,skin*.72);
   heat=core*.75+.27*skin*n;
  }else{
   float y=v.y, fade=(1.-smoothstep(.26,1.,life));
   float lift=.32*life+.16;
   for(int i=0;i<5;i++){
    float n=float(i), j=n-2.;
    float h=.42+.25*fract(sin(n*18.2+seed)*5381.6);
    float z=(y-lift*.23)/h;
    float bend=j*(.19+.16*life)+.17*sin(6.*z+t*5.+n)*max(z,0.);
    float w=(.26-.11*life)*pow(max(0.,1.-z),.72)+.022;
    float f=(1.-smoothstep(w*.38,w,abs(q.x-bend)))*
      smoothstep(0.,.17,z)*(1.-smoothstep(.66,1.,z));
    f*=smoothstep(.18,.52,torn(vec2(q.x+seed*.14,y-t*.75))+.21*(1.-y));
    a=max(a,fade*f);
    heat=max(heat,f*(1.-smoothstep(.26,.84,z))*.74);
   }
   float flash=(1.-smoothstep(.06,.29,life))*(1.-smoothstep(.12,.48,length(vec2(q.x,v.y*2.6-.52))));
   a=max(a,flash*.77);
   heat=max(heat,flash);
   for(int i=0;i<6;i++){
    float n=float(i), d=n-2.5;
    vec2 p=vec2(d*(.07+.31*life)+.055*sin(n*17.+t*6.),.12+(.40+fract(n*3.73)*.36)*life);
    float ember=(1.-smoothstep(.010,.035,length((vec2(q.x,y)-p)*vec2(1.,1.6))))*
      smoothstep(0.,.14,life)*(1.-smoothstep(.58,1.,life))*.69;
    a=max(a,ember);heat=max(heat,ember*.9);
   }
  }
  if(a<.015)discard;
  vec3 c=mix(vec3(.43,.035,.009),vec3(.99,.24,.024),smoothstep(.03,.55,heat));
  c=mix(c,vec3(1.,.84,.48),smoothstep(.42,.86,heat));
  gl_FragColor=vec4(c,a*(burst<.5?.83:.83*alan));/* 1075: patlama %30 saydam, uçan top aynı */
  #include <tonemapping_fragment>
  #include <encodings_fragment>
 }`;
 const plane456=new THREE.PlaneGeometry(2,2);
 function reserve456(n,burst){return Array.from({length:n},()=>{
  const mat=new THREE.ShaderMaterial({uniforms:{t:{value:0},life:{value:0},seed:{value:0},burst:{value:burst},alan:typeof UA1036==='undefined'?{value:.7}:UA1036},vertexShader:fireVert456,fragmentShader:fireFrag456,transparent:true,depthWrite:false,side:THREE.DoubleSide});
  const m=new THREE.Mesh(plane456,mat);m.name=burst?'ates456-patlama':'ates456-cekirdek';return {m,p:null};
 });}
 const flight456=reserve456(5,0),impact456=reserve456(4,1),flightBy456=new WeakMap(),inv456=new THREE.Quaternion();
 const valid456=p=>p?.own==='p'&&p.kind==='fireball'&&p.s?.key==='c_atestopu'&&
    !p.s.cosm&&!NET.cosm&&FX13.on&&!SET.nf12&&!KOR182.reduce.matches;
 function clear456(q){q.m.removeFromParent();if(q.p)flightBy456.delete(q.p);q.p=null;}
 const spawn456=spawnProj;
 spawnProj=function(){
  const p=spawn456.apply(this,arguments);
  if(!p?.m||!valid456(p))return p;
  for(const q of flight456)if(q.p&&!q.p.m.parent)clear456(q);
  const q=flight456.find(v=>!v.p);if(!q)return p;
  q.p=p;flightBy456.set(p,q);q.m.scale.set(LOW?.245:.27,LOW?.245:.27,1);
  const u=q.m.material.uniforms;u.t.value=0;u.seed.value=(p.x*.71+p.z*.63)%12;
  p.m.add(q.m);q.m.quaternion.copy(inv456.copy(p.m.quaternion).invert()).multiply(camera.quaternion);
  return p;
 };
 const track456=SPELL282.track;
 SPELL282.track=function(p,dt){
  const r=track456.apply(this,arguments),q=flightBy456.get(p);if(!q)return r;
  if(!valid456(p)){clear456(q);return r;}
  q.m.quaternion.copy(inv456.copy(p.m.quaternion).invert()).multiply(camera.quaternion);
  q.m.material.uniforms.t.value+=dt;return r;
 };
 const kill456=killProj;
 killProj=function(i){const q=flightBy456.get(PROJ[i]);if(q)clear456(q);return kill456.apply(this,arguments);};
 const explode456=explode;
 explode=function(p,direct){
  const r=explode456.apply(this,arguments);
  if(!valid456(p)||fxl.length>=(LOW?24:47))return r;
  const q=impact456.find(v=>!v.m.parent);if(!q)return r;
  const life=LOW?.29:.40,area=clamp(Math.sqrt(p.s.area||1),.72,1.42),m=q.m,u=m.material.uniforms;
  m.position.set(p.x,.75,p.z);m.quaternion.copy(camera.quaternion);m.scale.set(.62*area,.58*area,1);
  u.t.value=0;u.life.value=0;u.seed.value=(p.x*.71+p.z*.63)%12;
  addFx(m,life,(o,k)=>{o.position.y=.75+k*.55;o.quaternion.copy(camera.quaternion);
   o.scale.set(area*(.62+k*.31),area*(.58+k*.55),1);u.t.value=k*life;u.life.value=k;});
  return r;
 };
}
