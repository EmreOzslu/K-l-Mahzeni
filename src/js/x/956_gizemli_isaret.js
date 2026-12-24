/* 956 · Gizemli İşaretler. 916'nın zaten oluşturduğu tek çatlak üzerindeki
   taş ustası damgası. Yakın, görülmüş, erişilebilir ve görüş hattındaki
   gerçek ipuçları dışında hiçbir işaret/harita/ödül/düğme oluşturulmaz.
   Bir statik ağ; özel kozmetik seed, oyun RNG'sine dokunmaz. ?c956=0 */
const ISARET956=(()=>{
 const off=/(?:^|[?&])c956=0(?:&|$)/.test(location.search);
 const S={mesh:null,z:null,it:null,c:null,t:1,shown:false,ground:false},V=new THREE.Vector3();
 const ok=()=>!off&&SET.gizem956!==false&&MODE==='play'&&P&&!P.dead&&Z?.kind==='dungeon'&&!LOW&&FGOV.lv<3&&!PANEL&&!BOON_OPEN;
 function seen(z,x,y){const a=Math.floor(x),b=Math.floor(y);return a>=0&&b>=0&&a<z.W&&b<z.H&&!!z.seen?.[b*z.W+a]&&z.grid[b*z.W+a]===0;}
 function eligible(o,z,p,los){
  const it=o?.it,c=it?.g?.userData?.c;
  if(o?.z!==z||!it||it.kind!=='giz916'||it.used||it.hidden||!c||!c.visible||it.g.visible===false||
   !z.inter.includes(it)||!seen(z,it.x,it.z)||Math.hypot(p.x-it.x,p.z-it.z)>5.6)return null;
  return los(p.x,p.z,it.x,it.z)?c:null;
 }
 function geometry(){
  const a=[];function stroke(ax,ay,bx,by,w=.028){
   const dx=bx-ax,dy=by-ay,n=Math.hypot(dx,dy)||1,x=-dy/n*w,y=dx/n*w;
   a.push(ax+x,ay+y,0,ax-x,ay-y,0,bx+x,by+y,0,bx+x,by+y,0,ax-x,ay-y,0,bx-x,by-y,0);
  }
  /* İki kırık yan damga: ortadaki gerçek çatlak kapatılmaz; yontuk uçlar. */
  for(const s of [-1,1]){
   stroke(s*.30,.53,s*.61,.85);stroke(s*.61,.85,s*.30,1.17);
   stroke(s*.38,.79,s*.51,.85,.020);stroke(s*.51,.85,s*.38,.91,.020);
   stroke(s*.44,.40,s*.52,.50,.018);stroke(s*.44,1.30,s*.52,1.20,.018);
  }
  stroke(-.26,1.28,-.14,1.42,.022);stroke(.14,1.42,.26,1.28,.022);
  stroke(-.23,.42,-.13,.33,.022);stroke(.13,.33,.23,.42,.022);
  // Aynı çizimde yaklaşma taşına açık uçlu ikinci işaret: yan duvar
  // kameraya kenarıyla baktığında bile görülebilir, çatlağın uzağına taşmaz.
  const wall=a.length/3;
  function ground(ax,az,bx,bz,w=.027){const d=bx-ax,e=bz-az,n=Math.hypot(d,e)||1,x=-e/n*w,z=d/n*w;
   a.push(ax+x,.035,az+z-.4,ax-x,.035,az-z-.4,bx+x,.035,bz+z-.4,bx+x,.035,bz+z-.4,ax-x,.035,az-z-.4,bx-x,.035,bz-z-.4);}
  ground(-.22,-.76,0,-.52);ground(0,-.52,.22,-.76);
  ground(-.22,-.76,-.04,-.96);ground(.04,-.96,.22,-.76);
  ground(0,-.87,0,-.77,.020);ground(0,-.70,0,-.61,.020);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(a,3));g.userData.wall956=wall;g.computeBoundingSphere();return g;
 }
 function make(){return seeded(0x956a1,()=>{
  const m=new THREE.Mesh(geometry(),new THREE.MeshBasicMaterial({color:0xc8b18a,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}));
  m.name='tasDamgasi956';m.userData.keep12=1;m.renderOrder=31/* zemin 30'da çizilir */;m.visible=false;return m;});}
 function groundOn(z,c){
  const g=S.mesh.geometry,a=g.attributes.position,w=g.userData.wall956;c.updateWorldMatrix(true,false);
  // Sadece tamamı keşfedilmiş yürünebilir zemin ve gerçek yüzey yüksekliği.
  // Dünya konumu dört köşeden doğrulanır; sonra küçük ağ bir kez yüzeye uyar.
  for(const x of [-.27,.27])for(const v of [-1.41,-.87]){
   V.set(x,0,v-.035);c.localToWorld(V);
   if(!seen(z,V.x,V.z)){g.setDrawRange(0,w);return false;}
  }
  for(let i=w;i<a.count;i++){
   V.set(a.getX(i),0,a.getZ(i)-.035);c.localToWorld(V);
   a.setY(i,(gY10(V.x,V.z,z)||0)-V.y+.045);
  }
  a.needsUpdate=true;g.computeBoundingSphere();g.setDrawRange(0,a.count);return true;
 }
 function hide(){if(S.mesh)S.mesh.visible=false;S.shown=false;S.it=S.c=null;S.ground=false;}
 function clear(){hide();if(S.mesh?.parent)S.mesh.parent.remove(S.mesh);S.z=null;S.t=1;}
 function tick(dt){
  if(!ok()){if(S.shown)hide();return;}
  if(S.z!==Z){clear();S.z=Z;}
  /* Native kırma eyleminden sonra gecikmeden gizle; pahalı kontrol yalnız 8 Hz. */
  if(S.it?.used||S.it?.hidden||S.c?.visible===false)hide();
  S.t+=dt;if(S.t<.12)return;S.t=0;
  const o=OLAY916.S.giz,c=eligible(o,Z,P,losClear);
  if(!c){if(S.shown)hide();return;}
  if(!S.mesh)S.mesh=make();
  if(S.c!==c||S.mesh.parent!==c){
   /* Damga duvarın doğal düzleminde, çatlağın ön yüzüne 3 cm çıkık. */
   c.add(S.mesh);S.mesh.position.set(0,0,-.035);S.mesh.rotation.set(0,0,0);S.mesh.scale.set(1,1,1);S.c=c;S.it=o.it;S.ground=groundOn(Z,c);
  }else if(!S.ground)S.ground=groundOn(Z,c);
  S.mesh.visible=true;S.shown=true;
 }
 if(!off){XTICK.push(tick);ON.add('preFloor',clear,0,'gizem956-temiz');ON.add('die',clear,0,'gizem956-olum');}
 return {S,seen,eligible,geometry,tick,clear};
})();
