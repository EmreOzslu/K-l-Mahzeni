/* 597 · Kafes Ağzı'nın ilk zaferi: Hask → gerçek ganimet → açık iniş. Sunum dışında durum değiştirmez. */
;(()=>{
 const seen=new WeakMap(),motion=matchMedia('(prefers-reduced-motion: reduce)');
 const L=T16,tag='hask-payoff597',mark='HaskEmberTrail597';
 let live=null,ui=null;
 const calm=()=>motion.matches||!!(SET.nf12||SET.bat||LOW||SET.q==='low');
 const first=z=>z===Z&&MODE==='play'&&!!P&&!P.dead&&SET.haskPayoff597!==false&&
  z?.act===0&&z.floor===1&&z.hand557===1&&z.g557?.e?.k557===1&&
  !z.prolog10&&realFloor(z)&&!guestNet();
 const open=z=>z.exitIt?.kind==='portal'&&z.exitIt.pk==='exit'&&!z.exitIt.hidden&&!z.exitIt.used;
 const shelf=[
  ['Normal','Normal'],['Büyülü','Magic'],['Nadir','Rare'],['Efsanevi','Legendary'],['Eşsiz','Unique'],['Mitik','Mythic']
 ];
 const slot={
  weapon:['Silah','Weapon'],armor:['Zırh','Armour'],helm:['Başlık','Headgear'],gloves:['Eldiven','Gloves'],
  boots:['Çizme','Boots'],belt:['Kemer','Belt'],amulet:['Kolye','Amulet'],ring:['Yüzük','Ring']
 };
 function use(it){
  if(it.cls&&it.cls!==P.cls){
   const c=CLASSES[it.cls]?.n;
   if(c)return L(c+' için','For a different class');
   return L('Farklı sınıf için','Different class');
  }
  if(it.unid)return L('Topla, çantada incele','Collect and inspect in the bag');
  for(const [k,tr,en] of [['armor','zırh','armour'],['es','enerji kalkanı','energy shield'],['eva','kaçınma','evasion']]){
   const n=it.def?.[k];
   if(Number.isFinite(n)&&n>0)return L(n+' '+tr,n+' '+en);
  }
  return slot[it.slot]?L(...slot[it.slot]):L('Çantada karşılaştır','Compare in the bag');
 }
 function getUI(){
  if(ui)return ui;
  const e=document.createElement('section');e.id=tag;e.hidden=true;e.setAttribute('role','status');e.setAttribute('aria-atomic','true');
  e.innerHTML='<i class="hp597Seal" aria-hidden="true"><svg viewBox="0 0 36 36" fill="none"><path d="M18 2l14 8v16l-14 8-14-8V10zM18 6l10 6v12l-10 6-10-6V12z" stroke="currentColor"/><path d="M16 8v8l-3 4 5 2 2 6 2-8-4-3 3-9M10 15h3m10 8h3" stroke="currentColor" stroke-width="1.25"/></svg></i><div class="hp597Copy"><span class="hp597Eyebrow"></span><b></b><span class="hp597Hint"></span><div class="hp597Loot" hidden><i aria-hidden="true"></i><div><strong></strong><small></small></div></div></div>';
  document.body.appendChild(e);
  return ui={e,top:e.querySelector('.hp597Eyebrow'),title:e.querySelector('b'),hint:e.querySelector('.hp597Hint'),
   loot:e.querySelector('.hp597Loot'),icon:e.querySelector('.hp597Loot i'),name:e.querySelector('strong'),kind:e.querySelector('small')};
 }
 function card(a,phase,it){
  const v=getUI(),e=v.e;
  v.top.textContent=L('KAFES AĞZI · MAHZEN I','CAGE MOUTH · CRYPT I');
  v.title.textContent=phase==='victory'?L('Hask düştü','Hask has fallen'):L('Mahzen II açıldı','Crypt II is open');
  v.hint.textContent=phase==='victory'?L('İniş anahtarı Bekçi Sandığı’nda.','The Warden’s Chest holds the key.'):
   (a.route?L('Köz izleri açık geçidi gösterir.','The embers lead to the open passage.'):
    L('Açık geçitten ikinci kata in.','Take the open passage to the next floor.'));
  v.loot.hidden=phase==='victory';
  if(it){
   v.loot.style.setProperty('--hp597Rarity',itemCol(it)||'#e1bc81');
   v.icon.innerHTML=iconSVG(it);v.name.textContent=labelText(it);
   v.kind.textContent=L(...(shelf[it.rar]||shelf[0]))+' · '+use(it);
  }else if(phase==='descent'){
   v.loot.style.setProperty('--hp597Rarity','#e1bc81');
   v.icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 4a4.5 4.5 0 1 1-3.4 7.45L5 17.1V20H2.2v-4l6.4-6.4A4.5 4.5 0 0 1 14 4Z"/><circle cx="14.5" cy="8.5" r="1.2"/></svg>';
   v.name.textContent=L('+1 Mühür Anahtarı','+1 Seal Key');
   v.kind.textContent=L('Bekçi Sandığı açıldı','Warden’s Chest opened');
  }
  if(e.dataset.phase!==phase||e.hidden)e.dataset.phase=phase;
  e.dataset.quiet=calm()?'1':'0';e.hidden=false;
  a.cardUntil=performance.now()+(phase==='victory'?4250:5700);
 }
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
  if(ui)ui.e.hidden=true;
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
  const a={z,p:P,ch,opened:false,item:null};
  seen.set(z,a);live=a;card(a,'victory');
 },-68,'haskVictory597');
 ON.add('wardenChestOpen',(z,ch)=>{
  const a=seen.get(z);
  if(!a||live!==a||a.p!==P||a.opened||ch!==a.ch||!ch.used||!first(z)||!open(z))return;
  a.opened=true;card(a,'descent');
  // Audio is an existing short stone-and-brass asset, under the 583 mixer budget.
  // Delay separates the seal tone from the original chest latch and coin falls.
  after(.49,()=>{if(live===a&&a.p===P&&first(z)&&open(z))sfx('warden_release597');});
 },0,'haskDescent597');
 ON.add('wardenChestLoot',(z,ch,it)=>{
  const a=seen.get(z);
  if(!a||live!==a||a.p!==P||!a.opened||a.item||ch!==a.ch||!first(z)||!open(z)||
   it?.kind!=='gear'||!(z.ground.some(o=>o.it===it)||P.inv.includes(it)))return;
  a.item=it;card(a,'descent',it);
 },0,'haskLoot597');
 XTICK.push(()=>{
  const a=live;if(!a)return;
  const z=a.z;
  if(!first(z)||a.p!==P||(a.opened&&!open(z))){retire(a);return;}
  const now=performance.now(),q=calm();
  if(ui&&!ui.e.hidden){
   const quiet=q?'1':'0';if(ui.e.dataset.quiet!==quiet)ui.e.dataset.quiet=quiet;
   if(now>=a.cardUntil)ui.e.hidden=true;
  }
  if(!a.opened||z.gateShut557)return;
  if(!a.routeReady){
   a.routeReady=true;a.route=geometry(z,a.ch,z.exitIt);
   if(a.route&&ui&&!ui.e.hidden)ui.hint.textContent=L('Köz izleri açık geçidi gösterir.','The embers lead to the open passage.');
  }
  const r=a.route;if(!r)return;
  const age=(now-r.start)/1000,k=q?r.n:Math.min(r.n,1+Math.floor(age*10));
  if(k!==r.shown){r.shown=k;r.geo.setDrawRange(0,k*18);}
  const alpha=q?.4:.44+.15*Math.max(0,1-age/1.4);
  if(r.mat.opacity!==alpha)r.mat.opacity=alpha;
 });
})();
