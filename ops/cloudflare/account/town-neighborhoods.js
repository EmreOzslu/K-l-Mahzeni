function kmTownSignAtlas(){
 const services={han:["Görevler · Sandık","Quests · Stash"],demir:["Eşya üret · Efsunla","Craft · Enchant gear"],simya:["İksir · Küre takası","Potions · Orb trade"],muhur:["Rünler · Atlas","Runes · Atlas"],carsi:["Eşya takas et · Görünüm","Trade gear · Appearance"],talim:["Antrenman · Binek","Training · Mounts"]};
  if(SIGN21)return SIGN21;
  const c=document.createElement('canvas'), width=384,height=144;c.width=width*KB21.length;c.height=height;
  const ctx=c.getContext('2d');if(!ctx)return null;
  KB21.forEach((b,i)=>{
   const x=i*width;const tone='#'+b.col.toString(16).padStart(6,'0');
   const grd=ctx.createLinearGradient(x,0,x,height);grd.addColorStop(0,'#27211b');grd.addColorStop(1,'#12100e');
   ctx.fillStyle=grd;ctx.fillRect(x,0,width,height);
   ctx.strokeStyle='#bb9e70';ctx.lineWidth=4;ctx.strokeRect(x+6,6,width-12,height-12);
   ctx.fillStyle=tone;ctx.fillRect(x+14,14,62,height-28);
   ctx.strokeStyle='#ead2a1';ctx.lineWidth=2;ctx.strokeRect(x+16,16,58,height-32);
   ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillStyle='#f5e3ba';ctx.font='44px Georgia,serif';ctx.fillText(b.ic,x+45,72,52);
   ctx.textAlign='left';ctx.font='bold 33px Georgia,serif';ctx.fillText(tk21(b.n,b.en),x+89,49,width-102);
   ctx.font='600 22px system-ui,sans-serif';ctx.fillStyle='#e4cf9f';ctx.fillText(tk21(...services[b.id]),x+89,94,width-105);
  });
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=2;
  return SIGN21=new THREE.MeshLambertMaterial({map:t});
 }
// Only ambient residents change their rounds. Named merchants, quests, well
// interactions and save identifiers keep their authored positions and logic.
const AshDistricts=(()=>{
 const service={
  han:['Görevler · Sandık','Quests · Stash'],
  demir:['Eşya üret · Efsunla','Craft · Enchant gear'],
  simya:['İksir · Küre takası','Potions · Orb trade'],
  muhur:['Rünler · Atlas','Runes · Atlas'],
  carsi:['Eşya takas et · Görünüm','Trade gear · Appearance'],
  talim:['Antrenman · Binek','Training · Mounts']
 };
 const districts=[
  ['Çarşı Mahallesi','Market Quarter','Tezgâhlar · Zanaatkârlar','Stalls · Artisans'],
  ['Kül Bahçeleri & Mezarlık','Ash Gardens & Graveyard','Mezarcı · Bahçıvan','Gravedigger · Gardener'],
  ['Kanal Rıhtımı','Canal Docks','Kayıkçı · Yük iskelesi','Boatman · Freight pier']
 ];
 const centers={han:[33,18.8],demir:[10,16],simya:[48,15],muhur:[19.5,23],carsi:[16.5,41],talim:[47,37],
  pazar:[80,29],bahce:[25,63],rihtim:[77,78],kamp:[12,57],kapi:[56.5,30],ikamet:[69,19]};
 const roles={asci:'han',garson:'han',sig:'han',kumar:'han',avci:'han',cirakd:'demir',odun:'demir',ciraks:'simya',otaci:'simya',
  yazman:'muhur',vaiz:'muhur',mumin:'muhur',katip:'muhur',konsey:'muhur',deger:'carsi',tellal:'pazar',tuccar:'pazar',firin:'pazar',
  nobet:'talim',talim:'talim',seyis:'talim',kafes:'demir',defter:'kapi',derin:'demir',hamal:'rihtim',balik:'rihtim',camasir:'rihtim',kacak:'rihtim',
  yasli:'bahce',dilenci:'kamp',multeci:'kamp'};
 const priority=new Set('kafes defter tellal vaiz mumin dilenci yasli cocuk supur konsey multeci nobet hamal avci derin'.split(' '));
 let marked=-1;
 const dist=(x,z)=>Math.hypot(x-K21.cx,z-K21.cz);
 function safe(z,x,y,gap=.32){
  if(!Number.isFinite(x+y)||x<2||y<2||x>=z.W-2||y>=z.H-2||dist(x,y)<13.5)return false;
  return colOk10(z,x,y,gap)&&[[-gap,0],[gap,0],[0,-gap],[0,gap]].every(([a,b])=>cellAt(z,Math.floor(x+a),Math.floor(y+b))===0);
 }
 function district(o){
  const job=o.job;if(o.home==='cadir')return 'kamp';
  if(job==='nobet'&&/^(Haldor|Nessa)$/.test(o.n))return 'kapi';
  if(roles[job])return roles[job];
  if(centers[o.home])return o.home;
  if(/^h(?:7|8|9|10)$/.test(o.home))return 'bahce';
  if(/^h(?:11|12|13|14|15|16)$/.test(o.home))return 'rihtim';
  return 'ikamet';
 }
 function designate(z){
  if(!z||marked===z.id||!HK29.list.length)return;
  marked=z.id;let total=0;
  const candidates=HK29.list.slice().sort((a,b)=>Number(priority.has(b.job))-Number(priority.has(a.job))||((a.i*37)%101)-((b.i*37)%101));
  const selected=new Set(candidates.slice(0,Math.round(candidates.length*.60)));
  const placed=[];
  for(const o of HK29.list){
   if(!selected.has(o)){delete o.kmDistrict;continue;}
   const zone=district(o),hub=centers[zone];let point=null;
   for(let i=0;i<72;i++){
    const a=(i+o.i%17)*2.399963,r=1.6+.125*i,x=hub[0]+Math.cos(a)*r,y=hub[1]+Math.sin(a)*r;
    if(safe(z,x,y)&&!placed.some(p=>Math.hypot(p[0]-x,p[1]-y)<1.65)&&!z.inter.some(it=>!it.hidden&&Math.hypot(it.x-x,it.z-y)<1.55)){point=[x,y];break;}
   }
   if(!point)continue;
   placed.push(point);o.kmDistrict={zone,hub,point};o.pd=null;total++;
  }
  z.kmDistrictStats={total:HK29.list.length,moved:total};
 }
 function position(o,x,y){
  const d=o.kmDistrict;if(!d)return [x,y];
  return safe(TOWN,x,y)&&Math.hypot(x-d.hub[0],y-d.hub[1])<=12?[x,y]:d.point;
 }
 function schedule(o,s){
  if(!o.kmDistrict||!s)return s;
  const d=o.kmDistrict,[x,z]=d.point;
  const rest=a=>({t:'at',x,z,a,fx:d.hub[0],fz:d.hub[1],pl:d.zone});
  if(s.t==='home'||s.t==='out')return s;
  if(s.t==='down')return {t:'district-down'};
  if(s.t==='at'){
   const p=position(o,s.x,s.z);return p===d.point?{...rest(s.a==='rim'?'idle':s.a),cry:s.cry}:s;
  }
  if((s.t==='serve'||s.t==='han')&&d.zone==='han')return s;
  if(s.t==='camp'&&d.zone==='kamp')return s;
  if(s.t==='shop'&&d.zone==='pazar')return s;
  if(s.t==='carry'){
   const a=position(o,...s.a),b=position(o,...s.b);return Math.hypot(a[0]-b[0],a[1]-b[1])<1?rest('work'):{...s,a,b};
  }
  if(s.t==='visit'||s.t==='route'){
   const pts=s.pts.filter(p=>position(o,...p)!==d.point);
   return pts.length>=2?{...s,pts}:rest(s.a||'idle');
  }
  return rest(s.t==='chat'?'talk':'idle');
 }
 function labelCopy(z){
  const well=z.wellEntry21;
  const entry=well&&z.labels.find(l=>Math.abs(l.x-well.x)<1.6&&Math.abs(l.z-well.z)<1.6&&
    (l.kmRoute==='crypt'||l.t==='Kül Kuyusu'||l.t==='Ash Well'));
  for(const l of z.labels){
   if(l===entry&&!l.kmRoute){
    l.kmRoute='crypt';l.kmGuide=true;l.kmTone='#b89456';
    l.t=tk21('Kül Kuyusu','Ash Well');l.sub=tk21('Mahzene in','Enter the Crypt');
    if(l.el){l.el.remove();l.el=null;}
    continue;
   }
   if(l.kmGuide)continue;
   const b=KB21.find(b=>l.k21&&l.t===b.ic+' '+tk21(b.n,b.en));
   const other=districts.find(d=>l.t===d[0]||l.t===d[1]);
   if(!b&&!other)continue;
   l.kmGuide=true;
   if(b){if(b.id==='demir'||b.id==='carsi')l.kmRoute=b.id;l.sub=tk21(...service[b.id]);l.kmTone='#'+b.col.toString(16).padStart(6,'0');}
   else {l.t=tk21(other[0],other[1]);l.sub=tk21(other[2],other[3]);l.kmTone='#876d4e';}
   if(l.el){l.el.remove();l.el=null;}
  }
 }
 if(typeof K21==='undefined')return {schedule};
 const initBase=init29;init29=function(){const r=initBase.apply(this,arguments);designate(TOWN);return r;};
 const homeBase=home29;home29=function(o){return o.kmDistrict?.point||homeBase(o);};
 const planBase=plan29;plan29=function(o,d){return planBase(o,d).map(([a,b,s])=>[a,b,schedule(o,s)]);};
 const beginBase=begin29;begin29=function(o,s,snap){
  if(s?.t==='district-down'){
   const r=beginBase.call(this,o,{t:'home'},snap);
   if(snap){o.hid=true;o.m='hid';o.hidAt='home';}return r;
  }
  if(o.kmDistrict&&o.hid&&o.hidAt==='well')o.hidAt='home';
  return beginBase.apply(this,arguments);
 };
 const goalBase=goal29;goal29=function(o,x,z){return goalBase(o,...position(o,x,z));};
 const oldBuild=build21;build21=function(z){const r=oldBuild.apply(this,arguments);if(z?.kind==='town')labelCopy(z);return r;};
 const oldArea=w6Town;w6Town=function(z){const r=oldArea.apply(this,arguments);if(z?.kind==='town')labelCopy(z);return r;};
 const guardBase=buildGuards145;buildGuards145=function(z){
  const r=guardBase.apply(this,arguments);
  SEH145.guards.forEach((g,i)=>{
   const spots=i?[[50,33],[49,35],[53,31],[55,31]]:[[22,43],[24,45],[20,42],[20,39]];
   let p=null,rad=1.35;
   for(const q of spots){if(Array.from({length:16},(_,k)=>k*Math.PI/8).every(a=>safe(z,q[0]+Math.cos(a)*rad,q[1]+Math.sin(a)*rad))){p=q;break;}}
   if(!p){p=spots.find(q=>safe(z,...q));rad=0;}if(!p)return;
   g.cx=p[0];g.cz=p[1];g.rad=rad;g.x=p[0]+Math.cos(g.ang)*rad;g.z=p[1]+Math.sin(g.ang)*rad;
   g.root.position.set(g.x,0,g.z);g.inter.x=g.x;g.inter.z=g.z;
  });return r;
 };
 return {designate,district,position,safe,labelCopy};
})();
