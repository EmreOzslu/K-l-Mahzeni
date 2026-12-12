/* Ana mahzen yönü: kalede Kül Kuyusu simgesi; yalnız mahzende çıkışa ışık sütunu. */
const NAV11={beams:[]};
const BEAMG11=new THREE.CylinderGeometry(.32,.5,14,14,1,true);
function beamAt11(z,x,y,col){const m=new THREE.Mesh(BEAMG11,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,7,y);z.group.add(m);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.1,40),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.08,y);z.group.add(ring);
 NAV11.beams.push({z,m,ring,ph:Math.random()*6});}
function navGoal11(z){if(!z||!z.inter||z.kind==='town')return null;return z.inter.find(i=>i.kind==='portal'&&(i.pk==='exit'||i.pk==='bossexit')&&!i.hidden)||null;}
XTICK.push(dt=>{for(const b of NAV11.beams){if(b.z!==Z)continue;b.ph+=dt;b.m.material.opacity=.14+.08*Math.sin(b.ph*2);b.ring.scale.setScalar(1+.15*Math.sin(b.ph*3));b.m.rotation.y+=dt*.4;}
 /* çıkış portalı bölgeye geçişten sonra eklenir (ya da patron ölünce görünür): bulunca sütun */if(Z&&Z.kind==='dungeon'){const g=navGoal11(Z);if(g&&Z.nav11g!==g){Z.nav11g=g;beamAt11(Z,g.x,g.z,0x3fe0cc);}}});
/* Tanınır taş ağız + iniş çentiği; portal rengi ve darbeli halka yok. */
function wellMark11(x,y){
 mmc.fillStyle='#211812';mmc.strokeStyle='#e6c58e';mmc.lineWidth=1.8;
 mmc.beginPath();mmc.ellipse(x,y,12,9,0,0,Math.PI*2);mmc.fill();mmc.stroke();
 mmc.strokeStyle='#b4966b';mmc.lineWidth=1.2;mmc.beginPath();mmc.ellipse(x,y,8,5.7,0,0,Math.PI*2);mmc.stroke();
 mmc.strokeStyle='#e6c58e';mmc.lineWidth=1.7;mmc.lineCap='round';
 mmc.beginPath();mmc.moveTo(x,y-3.5);mmc.lineTo(x,y+3);mmc.moveTo(x-3,y+.3);mmc.lineTo(x,y+3.3);mmc.lineTo(x+3,y+.3);mmc.stroke();
}
{const _dm=drawMap;drawMap=function(){const out=_dm.apply(this,arguments);try{
 const town=Z?.kind==='town',g=town?Z.wellEntry21:navGoal11(Z);if(!g||!P)return out;
 const s=4.2*(cam.zoom>1.1?.8:1),X=100+((town?K21.cx:g.x)-P.x)*s,Y=100+((town?K21.cz:g.z)-P.z)*s,d=Math.hypot(X-100,Y-100);
 const col=town?'#e6c58e':'#3fe0cc';
 mmc.save();
 if(town){
  const edge=d>71,dx=X-100,dy=Y-100,x=edge?100+dx/d*71:X,y=edge?100+dy/d*71:Y;
  if(edge){mmc.save();mmc.translate(x,y);mmc.rotate(Math.atan2(dy,dx));mmc.fillStyle=col;mmc.beginPath();mmc.moveTo(18,0);mmc.lineTo(13,-3.5);mmc.lineTo(13,3.5);mmc.closePath();mmc.fill();mmc.restore();}
  wellMark11(x,y);
  // Bilerek kısa: 75 px mini haritada da simgeye yapışmayan Cinzel etiketi.
  if(!edge){const label=tk21('Kuyu','Well'),ty=y>145?y-17:y+17;mmc.font='700 13px KMCinzel, Cinzel, serif';mmc.textAlign='center';mmc.textBaseline='middle';
   mmc.strokeStyle='#241a13';mmc.lineWidth=3.3;mmc.strokeText(label,x,ty);mmc.fillStyle=col;mmc.fillText(label,x,ty);}
 }else if(d<84){mmc.strokeStyle=col;mmc.lineWidth=2;mmc.beginPath();mmc.arc(X,Y,6+2*Math.sin(performance.now()/250),0,7);mmc.stroke();mmc.fillStyle=col;mmc.font='bold 11px sans-serif';mmc.textAlign='center';mmc.fillText('⬇',X,Y+4);}
 else{mmc.translate(100+(X-100)*84/d,100+(Y-100)*84/d);mmc.rotate(Math.atan2(Y-100,X-100));mmc.fillStyle=col;mmc.strokeStyle='#000';mmc.beginPath();mmc.moveTo(9,0);mmc.lineTo(-5,-6);mmc.lineTo(-5,6);mmc.closePath();mmc.fill();mmc.stroke();}
 mmc.restore();}catch(e){}return out;};}
/* yeni oyuncuya kalede yön: ilk inişe kadar üst ipucu */
setInterval(()=>{try{if(MODE!=='play'||!P||Z!==TOWN||(P.maxFloor||1)>1||panelOpen())return;if((NAV11.hn||0)<2&&(!NAV11.hint||performance.now()-NAV11.hint>40000)){NAV11.hint=performance.now();NAV11.hn=(NAV11.hn||0)+1;/* V7-35: üst ortada Geçit Taşı mesajı gösterilmez */}}catch(e){}},5000);
