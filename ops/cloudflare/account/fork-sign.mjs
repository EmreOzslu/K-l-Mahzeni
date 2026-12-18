/* #5 · Diegetic Mahzen 2 fork, purely visual. Protected build only. */
export function patchForkSign5(s){
 const anchor="ON.add('floor',()=>{EL557.want=0;},1e6,'el557-temiz');";
 if(s.split(anchor).length!==2)throw Error('Mine fork sign anchor mismatch');
 return s.replace(anchor,()=>anchor+`
/* Gallery fork: reading the offer changes no floor topology or loot. */
const ASHFORK05=(()=>{
 let visuals=null;
 function material(en){
  const c=document.createElement('canvas');c.width=1024;c.height=512;
  const g=c.getContext('2d');if(!g)return null;
  function plate(y,upper,title,sub){
   const x=26,w=972,h=upper?234:194;
   g.save();g.translate(x,y);
   g.beginPath();g.moveTo(22,0);g.lineTo(w-36,0);g.lineTo(w,22);g.lineTo(w-11,h-22);
   g.lineTo(w-49,h);g.lineTo(9,h-5);g.lineTo(0,32);g.closePath();g.clip();
   const fill=g.createLinearGradient(0,0,0,h);
   fill.addColorStop(0,upper?'#412b24':'#354041');fill.addColorStop(.45,upper?'#30211b':'#263135');fill.addColorStop(1,'#1b1918');
   g.fillStyle=fill;g.fillRect(0,0,w,h);
   for(let i=0;i<13;i++){
    g.strokeStyle=i%2?'#d9aa7327':'#07070754';g.lineWidth=1+i%3;g.beginPath();
    g.moveTo(9,i*18+8);g.bezierCurveTo(281,i*18-13,553,i*18+19,w,i*18-1);g.stroke();
   }
   g.strokeStyle=upper?'#c39464':'#a5afaa';g.lineWidth=4;g.strokeRect(9,9,w-28,h-20);
   g.fillStyle='#161415';for(const r of [26,w-32])for(const v of [23,h-23]){g.beginPath();g.arc(r,v,7,0,Math.PI*2);g.fill();}
   g.fillStyle=upper?'#ffd6a6':'#e9f0df';g.textBaseline='middle';
   g.font='bold '+(upper?'99px':'104px')+' Georgia,serif';
   g.fillText(title,174,upper?78:98,759);
   if(sub){g.fillStyle='#f6cd9d';g.font='bold 75px Georgia,serif';g.fillText(sub,178,171,746);}
   g.strokeStyle=upper?'#ffd6a6':'#e9f0df';g.lineWidth=12;g.lineJoin='round';g.lineCap='round';
   g.beginPath();
   if(upper){g.moveTo(91,160);g.lineTo(91,74);g.lineTo(57,106);g.moveTo(91,74);g.lineTo(125,106);}
   else{g.moveTo(48,99);g.lineTo(133,99);g.lineTo(101,66);g.moveTo(133,99);g.lineTo(101,132);}
   g.stroke();g.restore();
  }
  plate(20,true,en?'Diggers’ Den':'Kazıcı İni',en?'Cursed chest':'Lanetli sandık');
  plate(277,false,en?'Way to the Well':'Kuyu yolu','');
  const map=new THREE.CanvasTexture(c);map.encoding=THREE.sRGBEncoding;map.anisotropy=4;
  return new THREE.MeshBasicMaterial({map,alphaTest:.42,depthWrite:true});
 }
 function set(z){
  if(!z||z.ashFork05||z.hand557!==2||!realFloor(z)||z.boss||
    !z.rooms.some(r=>r.k557==='g')||cellAt(z,18,58)!==0||cellAt(z,11,42)!==0||
    !z.inter.some(it=>it.kind==='cchest'&&Math.abs(it.x-15.2)<.05&&Math.abs(it.z-37.3)<.05))return;
  const en=T16('tr','en')==='en';
  if(!visuals)visuals={mat:{},geo:new THREE.PlaneGeometry(1,1)};
  const mat=visuals.mat[en?1:0]||(visuals.mat[en?1:0]=material(en));
  if(!mat)return;
  const m=propMats(),sign=new THREE.Group();sign.name='ashFork05-gallery';
  sign.position.set(18.65,0,58.6);
  mesh(RG.box,m.woodD,sign,0,.97,-.07,.15,1.94,.17);
  mesh(RG.box,m.stoneD,sign,0,.10,-.07,.32,.20,.28);
  mesh(RG.box,m.wood,sign,0,1.85,-.03,3.42,1.77,.10);
  const board=mesh(visuals.geo,mat,sign,0,1.85,.04,3.57,1.85,1);
  board.name='ashFork05-board';
  const crest=new THREE.Group();crest.name='ashFork05-chained-coffer';
  crest.position.set(12.8,1.3,42.42);
  mesh(RG.box,m.woodD,crest,0,-.65,-.045,.10,1.3,.11);
  mesh(RG.box,m.woodD,crest,0,0,0,.62,.57,.09);
  mesh(RG.box,m.metal,crest,0,-.025,.07,.46,.23,.095);
  mesh(RG.box,m.gold,crest,0,.11,.085,.49,.055,.10);
  for(const d of [-1,1]){
   const n=mesh(RG.box,m.iron||m.metal,crest,0,0,.135,.055,.57,.023);n.rotation.z=d*.58;
  }
  z.group.add(sign,crest);z.ashFork05={board,sign,crest};
 }
 ON.add('floor',n=>{if(n===2&&Z?.floor===2)set(Z);},-1e5,'ash-fork05');
 return {set};
})();
`);
}
