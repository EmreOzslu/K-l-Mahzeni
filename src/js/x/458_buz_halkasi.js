/* 458 · Buz Halkası'nın alçak kırağı dalgası ve doğrulanmış donma işareti.
   Yalnız sunum; hasar, donma eşiği/süresi, zarlar ve düşman AI aynı. */
{
 const tau458=Math.PI*2;
 function crystal458(count,shallow){
  const p=[],c=[],alpha=[],sky=[.61,.89,1],blue=[.16,.42,.66],snow=[.88,.97,1];
  const tri=(a,b,d,A,B,C)=>{for(const [v,col] of [[a,A],[b,B],[d,C]]){p.push(v[0],v[1],v[2]);c.push(...col);alpha.push(v[3]);}};
  const v=(a,r,y,o)=>[Math.sin(a)*r,y,Math.cos(a)*r,o];
  for(let i=0;i<count;i++){
   const a=tau458*i/count,da=tau458/count,h=shallow?.18+(i%4)*.054:.58+(i%3)*.23;
   const L=v(a-da*.39,.99,.045,0),R=v(a+da*.43,1,.064,0),B=v(a-da*.23,.72,.04,0);
   const K=v(a+da*.10,.89,h*.43,.89),T=v(a+da*.23,1.02,h,shallow?.52:.81);
   tri(L,B,K,blue,blue,sky);tri(L,K,T,blue,sky,snow);tri(K,R,T,sky,blue,snow);
   const split=v(a-da*.23,.94,h*.67,.58);tri(B,split,K,blue,snow,sky);
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));
  g.setAttribute('alpha458',new THREE.Float32BufferAttribute(alpha,1));return g;
 }
 const ring458=crystal458(17,true),shell458=crystal458(9,false);
 function pool458(n,geom,name){return Array.from({length:n},()=>{
  const m=fadeMat(0xffffff,1,false);m.vertexColors=true;
  m.onBeforeCompile=s=>{
   s.vertexShader='attribute float alpha458; varying float iceAlpha458;\n'+s.vertexShader.replace('#include <color_vertex>','#include <color_vertex>\niceAlpha458=alpha458;');
   s.fragmentShader='varying float iceAlpha458;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a*=iceAlpha458;');
  };
  const o=new THREE.Mesh(geom,m);o.name=name;return o;
 });}
 const wave458=pool458(3,ring458,'buz458-dalga'),freeze458=pool458(7,shell458,'buz458-dondu'),source458=new WeakMap();
 function show458(){return FX13.on&&!SET.nf12&&!KOR182.reduce.matches&&fxl.length<(LOW?30:56);}
 const oldDraw458=ICE328.draw;
 ICE328.draw=function(k,x,z,r){
  const old=oldDraw458.apply(this,arguments);
  if(k!==1||!show458()||!Number.isFinite(x+z+r)||r<=0)return old;
  const m=wave458.find(q=>!q.parent);if(!m)return old;
  m.position.set(x,.15,z);m.rotation.y=(x*.71+z*.36)%tau458;
  function step(o,t){const spread=.24+.76*(1-(1-Math.min(1,t*1.8))**2);
   o.scale.set(r*spread,.68+Math.sin(Math.PI*t)*.25,r*spread);
   o.material.opacity=(LOW?.32:.48)*(typeof ALAN03==='undefined'?.7:ALAN03)/* 1075 */*Math.min(1,.54+t*6)*(1-t)**1.3;}
  step(m,0);addFx(m,.32,step);return old;
 };
 const oldHit458=dealHit;
 dealHit=function(e,s,m,o){
  const prior=e?.ail?.frz,active=!!(e&&!e.dead&&!e.dummy10&&s&&!s.cosm&&!s.call&&!NET.cosm&&Number.isFinite(prior));
  const r=oldHit458.apply(this,arguments);
  if(active&&!e.dead&&r>0&&e.ail.frz>prior){
   if(s.key==='c_buzhalka'&&P?.cls==='cadi'&&o?.cue262)source458.set(e,{zone:Z,until:T+4.7});
   else if(s.sk?.el==='cold')source458.delete(e);
  }
  return r;
 };
 const oldAil458=ailTick;
 ailTick=function(e,dt){
  const mark=source458.get(e),incoming=e?.ail?.frz;
  const r=oldAil458.apply(this,arguments);
  if(!mark)return r;
  if(e.dead||mark.zone!==Z||T>mark.until||e.ail.frz<=0)source458.delete(e);
  // Native ailTick commits freeze only after the freeze buildup crosses its real threshold.
  if(!(incoming>=1)||e.dead||mark.zone!==Z||T>mark.until||!(e.ail.frozen>0)||e.ail.frz!==0||!show458())return r;
  const m=freeze458.find(q=>!q.parent);if(!m)return r;
  const z0=Z,life=Math.min(.64,e.ail.frozen),width=clamp((e.r||.32)+.25,.44,1.08);
  m.rotation.y=(e.x*.15+e.z*.18)%tau458;
  function step(o,t){
   if(Z!==z0||e.dead||!(e.ail.frozen>0)){o.material.opacity=0;return;}
   o.position.set(e.x,.26,e.z);o.scale.set(width*(.89+t*.18),Math.min(1.25,.73+width*.35),width*(.89+t*.18));
   o.material.opacity=(LOW?.48:.72)*Math.min(1,.61+t*8)*(1-t)**1.25;
  }
  step(m,0);addFx(m,life,step);return r;
 };
}
