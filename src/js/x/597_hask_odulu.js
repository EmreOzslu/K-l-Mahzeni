/* 597 · Kafes Ağzı: sandık ipucu ve açık iniş izi. Sunum dışında durum değiştirmez. */
;(()=>{
 const seen=new WeakMap(),motion=matchMedia('(prefers-reduced-motion: reduce)');
 const L=T16,mark='HaskEmberTrail597';
 let live=null;
 const calm=()=>motion.matches||!!(SET.nf12||SET.bat||LOW||SET.q==='low');
 const first=z=>z===Z&&MODE==='play'&&!!P&&!P.dead&&SET.haskPayoff597!==false&&
  z?.act===0&&z.floor===1&&z.hand557===1&&z.g557?.e?.k557===1&&
  !z.prolog10&&realFloor(z)&&!guestNet();
 const open=z=>z.exitIt?.kind==='portal'&&z.exitIt.pk==='exit'&&!z.exitIt.hidden&&!z.exitIt.used;
 function geometry(z,ch,ex){
  const [x,y,w,h]=z.fl557.gate;
  const tip={x:x+w/2,z:y+h+2.2};
  // Actual path uses the opened collision grid. No arrow can lead across a solid tile.
  const from=Math.hypot(ch.x-tip.x,ch.z-tip.z)<21&&!blocked(ch.x,ch.z,.3)?ch:tip;
  const points=walkLine(from.x,from.z,ex.x,ex.z)?[ex]:astar(from.x,from.z,ex.x,ex.z);
  if(!points?.length)return null;
  const positions=[],colors=[];
  const dull=new THREE.Color(0xa65b28),mid=new THREE.Color(0xe79650),bright=new THREE.Color(0xffd49b);
  function stamp(px,pz,dx,dz,s){
   const py=.075+gY10(px,pz,z);
   function at(a,b,c){positions.push(px+dx*a*s-dz*b*s,py,pz+dz*a*s+dx*b*s);colors.push(c.r,c.g,c.b);}
   // Uneven cut tips and tiny cinders sit against the stone, rather than a bright arrow decal.
   for(const side of [-1,1]){
    at(.31,0,bright);at(-.24,.35*side,dull);at(-.09,.10*side,mid);
    at(.31,0,bright);at(-.09,.10*side,mid);at(.06,.025*side,bright);
    at(-.22,.47*side,mid);at(-.34,.39*side,dull);at(-.37,.44*side,dull);
   }
  }
  let ax=from.x,az=from.z,gap=1.05,n=0;
  for(const p of points){
   const d=Math.hypot(p.x-ax,p.z-az);
   if(d<.01)continue;
   const dx=(p.x-ax)/d,dz=(p.z-az)/d;
   while(gap<d&&n<14){
    const px=ax+dx*gap,pz=az+dz*gap;
    if(!blocked(px,pz,.31))stamp(px,pz,dx,dz,.85+(n++%3)*.075);
    gap+=1.32;
   }
   if(n>=14)break;
   gap-=d;ax=p.x;az=p.z;
  }
  if(!positions.length)return null;
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  const mat=new THREE.MeshBasicMaterial({color:0xffffff,vertexColors:true,side:THREE.DoubleSide,transparent:true,
   opacity:.52,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  const m=new THREE.Mesh(geo,mat);m.name=mark;m.userData.dyn=1;z.group.add(m);
  return {m,geo,mat,n,start:performance.now(),shown:-1};
 }
 function retire(a){
  if(a?.route){
   const {m,geo,mat}=a.route;m.parent?.remove(m);geo.dispose();mat.dispose();a.route=null;
  }
  live=null;
 }
 // Player update stops at death; leaving a panel/death overlay must not replay a beat.
 const die=playerDie,changeZone=switchZone,home=showTitle;
 playerDie=function(){
  const r=die.apply(this,arguments);
  if(live&&P?.dead)retire(live);
  return r;
 };
 switchZone=function(z){
  if(live&&z!==live.z)retire(live);
  return changeZone.apply(this,arguments);
 };
 showTitle=function(){
  if(live)retire(live);
  return home.apply(this,arguments);
 };
 ON.add('kill',e=>{
  const z=Z;
  if(!first(z)||!e?.dead||e!==z.g557.e||!e.guard||seen.has(z)||z.exitIt?.hidden!==true)return;
  const ch=z.inter.find(i=>i?.kind==='gchest'&&!i.used&&!i.hidden);
  if(!ch)return;
  const a={z,p:P,ch,opened:false};
  seen.set(z,a);live=a;
  msg(L('İniş anahtarı Bekçi Sandığı’nda.','The Warden’s Chest holds the key.'));
 },-68,'haskVictory597');
 ON.add('wardenChestOpen',(z,ch)=>{
  const a=seen.get(z);
  if(!a||live!==a||a.p!==P||a.opened||ch!==a.ch||!ch.used||!first(z)||!open(z))return;
  a.opened=true;
  // Audio is an existing short stone-and-brass asset, under the 583 mixer budget.
  // Delay separates the seal tone from the original chest latch and coin falls.
  after(.49,()=>{if(live===a&&a.p===P&&first(z)&&open(z))sfx('warden_release597');});
 },0,'haskDescent597');
 XTICK.push(()=>{
  const a=live;if(!a)return;
  const z=a.z;
  if(!first(z)||a.p!==P||(a.opened&&!open(z))){retire(a);return;}
  const now=performance.now(),q=calm();
  if(!a.opened||z.gateShut557)return;
  if(!a.routeReady){
   a.routeReady=true;a.route=geometry(z,a.ch,z.exitIt);
  }
  const r=a.route;if(!r)return;
  const age=(now-r.start)/1000,k=q?r.n:Math.min(r.n,1+Math.floor(age*10));
  if(k!==r.shown){r.shown=k;r.geo.setDrawRange(0,k*18);}
  const alpha=q?.4:.44+.15*Math.max(0,1-age/1.4);
  if(r.mat.opacity!==alpha)r.mat.opacity=alpha;
 });
})();
