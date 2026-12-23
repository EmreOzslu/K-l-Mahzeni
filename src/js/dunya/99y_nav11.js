/* Ana mahzen yönü: kalede Kül Kuyusu simgesi; yalnız mahzende çıkışa ışık sütunu. */
const NAV11={beams:[]};
// Native zone disposer owns meshes/materials. Drop only navigation's obsolete references.
{const oldDispose11=disposeZone;disposeZone=function(z){const out=oldDispose11.apply(this,arguments);
 if(z&&z!==TOWN)for(let i=NAV11.beams.length-1;i>=0;i--)if(NAV11.beams[i].z===z)NAV11.beams.splice(i,1);
 return out;};}
const BEAMG11=new THREE.CylinderGeometry(.32,.5,14,14,1,true);
function beamAt11(z,x,y,col){const m=new THREE.Mesh(BEAMG11,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,7,y);z.group.add(m);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.1,40),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.08,y);z.group.add(ring);
 NAV11.beams.push({z,m,ring,ph:Math.random()*6});}
/* Kat lordlarında çizgi duvara saplanmasın: var olan yol bulucudan yalnız ilk açık ayağı göster.
   Kullanılmamış hedefi yanlış inişle değiştirme; rota çizim ve kayıt verisine dokunmaz. */
function lordNav11(z){
 if(z!==Z||z.lordArena||!P||P.dead)return null;
 const l=z.lord,now=performance.now(),guarding=!!z.exitIt?.hidden,door=l.doorIt;
 let target=null,marker='gate',name=T16('Mühürlü Kapı','Sealed Door');
 if(guarding){
  target=z.inter.find(i=>i.kind==='gchest'&&!i.used&&!i.hidden);
  if(target){marker='chest';name=T16('Bekçi Sandığı','Guard Chest');}
  else{
   target=z.enemies.find(e=>e.guard&&!e.dead&&!e.hidden&&!e.gone);
   marker='sword';name=T16('Kat Bekçisi','Floor Guard');
  }
 }else target=door&&!door.used&&!door.hidden?door:l;
 const old=l.nav11route;
 if(old&&now<old.at&&old.guarding===guarding&&old.door===door&&old.target===target&&
    (!target||(Math.abs(old.tx-target.x)<.5&&Math.abs(old.tz-target.z)<.5))&&
    Math.abs(P.x-old.px)<.5&&Math.abs(P.z-old.pz)<.5&&
    !(target?.used||target?.hidden||target?.dead||target?.gone))return old.pin;
 let point=target;
 if(point&&!walkLine(P.x,P.z,point.x,point.z)){
  const path=astar(P.x,P.z,point.x,point.z);
  point=path?.[0]||null;
  if(point&&!walkLine(P.x,P.z,point.x,point.z))point=null;
 }
 const pin=point?{x:point.x,z:point.z,target,name,marker,lordRoute11:true,guide96:1}:null;
 l.nav11route={at:now+520,guarding,door,target,pin,px:P.x,pz:P.z,tx:target?.x,tz:target?.z};
 return pin;
}
function navGoal11(z){
 if(!z||!z.inter||z.kind==='town')return null;
 if(lordStopsDescent46(z))return lordNav11(z);
 return z.inter.find(i=>i.kind==='portal'&&(i.pk==='exit'||i.pk==='bossexit')&&!i.hidden)||null;
}
XTICK.push(dt=>{for(const b of NAV11.beams){if(b.z!==Z)continue;b.ph+=dt;b.m.material.opacity=.14+.08*Math.sin(b.ph*2);b.ring.scale.setScalar(1+.15*Math.sin(b.ph*3));b.m.rotation.y+=dt*.4;}
 /* çıkış portalı bölgeye geçişten sonra eklenir (ya da patron ölünce görünür): bulunca sütun */if(Z&&Z.kind==='dungeon'){const g=navGoal11(Z);if(g&&!g.guide96&&Z.nav11g!==g){Z.nav11g=g;beamAt11(Z,g.x,g.z,0x3fe0cc);}}});
/* Tanınır taş ağız + iniş çentiği; portal rengi ve darbeli halka yok. */
function wellMark11(x,y){
 mmc.fillStyle='#211812';mmc.strokeStyle='#e6c58e';mmc.lineWidth=1.8;
 mmc.beginPath();mmc.ellipse(x,y,12,9,0,0,Math.PI*2);mmc.fill();mmc.stroke();
 mmc.strokeStyle='#b4966b';mmc.lineWidth=1.2;mmc.beginPath();mmc.ellipse(x,y,8,5.7,0,0,Math.PI*2);mmc.stroke();
 mmc.strokeStyle='#e6c58e';mmc.lineWidth=1.7;mmc.lineCap='round';
 mmc.beginPath();mmc.moveTo(x,y-3.5);mmc.lineTo(x,y+3);mmc.moveTo(x-3,y+.3);mmc.lineTo(x,y+3.3);mmc.lineTo(x+3,y+.3);mmc.stroke();
}
/* yazı bir kez boyanır (kontur çizimi her harita karesinde pahalıydı); yazı tipi sonradan gelirse yenilenir */
const ETK11={c:null,k:''};
function etiket11(t,col){const f='700 13px KMCinzel, Cinzel, serif',h=ETK11.h||(ETK11.h=!document.fonts||document.fonts.check(f)),k=t+col+h;if(ETK11.k===k)return ETK11.c;
 const c=document.createElement('canvas'),g=c.getContext('2d');g.font=f;c.width=Math.ceil((g.measureText(t).width+10)*3);c.height=72;g.scale(3,3);g.font=f;g.textAlign='center';g.textBaseline='middle';
 g.strokeStyle='#241a13';g.lineWidth=3.3;g.strokeText(t,c.width/6,12);g.fillStyle=col;g.fillText(t,c.width/6,12);ETK11.k=k;return ETK11.c=c;}
{const _dm=drawMap;drawMap=function(){const out=_dm.apply(this,arguments);try{
 const town=Z?.kind==='town',g=town?Z.wellEntry21:navGoal11(Z);if(!g||!P)return out;
 const s=4.2*(cam.zoom>1.1?.8:1),X=100+((town?K21.cx:g.x)-P.x)*s,Y=100+((town?K21.cz:g.z)-P.z)*s,d=Math.hypot(X-100,Y-100);
 const col=town?'#e6c58e':'#3fe0cc';
 mmc.save();try{
 if(town){
  const edge=d>71,dx=X-100,dy=Y-100,x=edge?100+dx/d*71:X,y=edge?100+dy/d*71:Y;

  wellMark11(x,y);
  // Bilerek kısa: 75 px mini haritada da simgeye yapışmayan Cinzel etiketi.
  if(!edge){const label=tk21('Kuyu','Well'),ty=y>145?y-17:y+17,c=etiket11(label,col);mmc.drawImage(c,x-c.width/6,ty-c.height/6,c.width/3,c.height/3);}
 }else if(d<84){mmc.strokeStyle=col;mmc.lineWidth=2;mmc.beginPath();mmc.arc(X,Y,6+2*Math.sin(performance.now()/250),0,7);mmc.stroke();markCanvas16(mmc,g.marker||'down',X,Y,11,col);}

 }finally{mmc.restore();}}catch(e){}return out;};}
/* yeni oyuncuya kalede yön: ilk inişe kadar üst ipucu */
setInterval(()=>{try{if(MODE!=='play'||!P||Z!==TOWN||(P.maxFloor||1)>1||panelOpen())return;if((NAV11.hn||0)<2&&(!NAV11.hint||performance.now()-NAV11.hint>40000)){NAV11.hint=performance.now();NAV11.hn=(NAV11.hn||0)+1;/* V7-35: üst ortada Geçit Taşı mesajı gösterilmez */}}catch(e){}},5000);
