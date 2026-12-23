/* 706a · Noktalar (kıvılcım, toz, kül) piksel cinsinden boyutlanır; 706 sahneyi daha küçük alana çizince ekranda büyürlerdi.
   Her THREE.Points malzemesine ortak bir ölçek eklenir. Değer 1 iken görüntü bire bir aynıdır. */
const NOKTA706={value:1};
if(!/[?&]c706=0/.test(location.search)&&typeof THREE!=='undefined'&&THREE.Points){const Eski=THREE.Points,gor=new WeakSet();
 const yama=m=>{if(!m||Array.isArray(m)||gor.has(m)||typeof m.onBeforeCompile!=='function')return;gor.add(m);const f=m.onBeforeCompile,k=m.customProgramCacheKey;
  m.onBeforeCompile=function(s){f.apply(this,arguments);const i=s.vertexShader.lastIndexOf('}');if(i<0||s.vertexShader.indexOf('gl_PointSize')<0||s.vertexShader.indexOf('n706')>=0)return;
   s.uniforms.n706=NOKTA706;s.vertexShader='uniform float n706;\n'+s.vertexShader.slice(0,i)+'\ngl_PointSize*=n706;'+s.vertexShader.slice(i);};
  m.customProgramCacheKey=function(){return'706'+(k===THREE.Material.prototype.customProgramCacheKey?f.toString():k.call(this));};};
 try{class Points extends Eski{constructor(g,m){super(g,m);yama(this.material);}}THREE.Points=Points;}catch(e){console.warn('706a',e);}}
