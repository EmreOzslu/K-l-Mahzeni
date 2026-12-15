/* 620 · Small-screen scene grade. Work in post-ACES linear light before sRGB
   encoding and fog, equally for direct Android, the existing 138 pass and
   desktop composer. No extra target, texture lookup, sharpening pass or CSS. */
const READ620=(()=>{
 // r147 clones plain arrays in ShaderLib, but keeps typed buffers by reference.
 // One vec2 for all programs; the scope is the gameplay draw, not the renderer.
 const gain=new Float32Array(2),anchor='#include <tonemapping_fragment>';
 const tweak=`
#ifdef TONE_MAPPING
 if(ashGrade620.x>0.){
  vec3 c620=gl_FragColor.rgb;
  float y620=dot(c620,vec3(.2126,.7152,.0722));
  float peak620=max(c620.r,max(c620.g,c620.b));
  // Detail just above black gets the largest slope. Keep the black point;
  // protect bright, especially strongly coloured, pixels by their peak channel.
  float body620=smoothstep(.001,.035,y620)*(1.-smoothstep(.055,.62,peak620));
  float top620=smoothstep(.56,1.,peak620);
  vec3 accent620=(c620-vec3(y620))*(.13*ashGrade620.y);
  gl_FragColor.rgb=max(vec3(0.),c620*(1.-.025*top620)+body620*(.49*c620+accent620));
 }
#endif`;
 // Do not touch custom particles, UI sprites, depth, environment maps or VFX.
 // These are the built-in surfaces used by the 3D world. Preserve all local
 // onBeforeCompile callbacks (equipment, skin, wear, 619 brass and cutouts).
 const families=['basic','lambert','phong','standard','physical','toon'];
 const eligible=families.map(k=>THREE.ShaderLib[k]).filter(lib=>lib?.fragmentShader?.includes(anchor));
 for(const lib of eligible){
  lib.uniforms.ashGrade620={value:gain};
  lib.fragmentShader='uniform vec2 ashGrade620;\n'+lib.fragmentShader.replace(anchor,anchor+tweak);
 }
 const enabled=()=>SET.read620==null?MOBILE&&!TV10:SET.read620===true;
 let active=false;
 const original=renderer.render;
 renderer.render=function(sc,cam){
  if(sc!==scene||cam!==camera)return original.apply(this,arguments);
  const target=this.getRenderTarget();
  if(target&&target!==KL138.rt&&target!==composer?.readBuffer&&target!==composer?.writeBuffer)return original.apply(this,arguments);
  active=enabled()&&MODE==='play'&&!!Z&&!PRO10.on&&!IN27.on&&!SHIP176.active;
  const a=gain[0],b=gain[1];
  gain[0]=active?1:0;gain[1]=SET.cb12||P?.opt?.cb?0:1;
  try{return original.apply(this,arguments);}
  finally{gain[0]=a;gain[1]=b;}
 };
 function set(v,persist=false){
  if(v==null)delete SET.read620;else SET.read620=!!v;
  if(persist)saveSet();
  return enabled();
 }
 function state(){return {enabled:enabled(),active,families:eligible.length,profile:'post-aces',mode:composer?'composer':on138()&&KL138.ok?'cas':'direct'};}
 const label=()=>enabled()?T16('Belirgin','Enhanced'):T16('Özgün','Original');
 const name=()=>T16('Sahne kontrastı','Scene contrast');
 const html=setHTML,bind=bindSet;
 setHTML=function(){
  return html.apply(this,arguments)+'<div class="grup138"><div class="li"><span>'+name()+'</span><button type="button" class="btn sm" data-read620 aria-label="'+name()+'" aria-pressed="'+enabled()+'">'+label()+'</button></div></div>';
 };
 bindSet=function(body){
  const r=bind.apply(this,arguments),btn=body.querySelector('[data-read620]');
  if(btn)btn.onclick=()=>{set(!enabled(),true);btn.textContent=label();btn.setAttribute('aria-pressed',String(enabled()));};
  return r;
 };
 return {set,state};
})();
