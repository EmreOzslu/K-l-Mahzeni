/* ================= Alfa 1.1 · Yön bulma: mahzen girişi (kalede Geçit Taşı, zindanda çıkış portalı) uzaktan görünen ışık sütunu + mini haritada nabız atan işaret ve kenar oku ================= */
const NAV11={beams:[]};
const BEAMG11=new THREE.CylinderGeometry(.32,.5,14,14,1,true);
function beamAt11(z,x,y,col){const m=new THREE.Mesh(BEAMG11,new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.position.set(x,7,y);z.group.add(m);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.1,40),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(x,.08,y);z.group.add(ring);
 NAV11.beams.push({z,m,ring,ph:Math.random()*6});}
function navGoal11(z){if(!z||!z.inter)return null;if(z.kind==='town')return z.inter.find(i=>i.kind==='wp');return z.inter.find(i=>i.kind==='portal'&&(i.pk==='exit'||i.pk==='bossexit')&&!i.hidden)||null;}
{const _sz=switchZone;switchZone=function(z,pos){const r=_sz.apply(this,arguments);try{if(z&&z.kind==='town'&&!z.nav11){z.nav11=1;const g=navGoal11(z);if(g)beamAt11(z,g.x,g.z,0x7fe0ff);}}catch(e){}return r;};}
XTICK.push(dt=>{for(const b of NAV11.beams){if(b.z!==Z)continue;b.ph+=dt;b.m.material.opacity=.14+.08*Math.sin(b.ph*2);b.ring.scale.setScalar(1+.15*Math.sin(b.ph*3));b.m.rotation.y+=dt*.4;}
 /* çıkış portalı bölgeye geçişten sonra eklenir (ya da patron ölünce görünür): bulunca sütun */if(Z&&Z.kind==='dungeon'){const g=navGoal11(Z);if(g&&Z.nav11g!==g){Z.nav11g=g;beamAt11(Z,g.x,g.z,0x3fe0cc);}}});
/* mini harita: hedef işareti ve kenar oku */
{const _dm=drawMap;drawMap=function(){_dm.apply(this,arguments);try{const g=navGoal11(Z);if(!g)return;const s=Math.min(200/30,4.2)*(cam.zoom>1.1?.8:1),X=100+(g.x-P.x)*s,Y=100+(g.z-P.z)*s,d=Math.hypot(X-100,Y-100),t=performance.now()/1000;
  const col=Z.kind==='town'?'#7fe0ff':'#3fe0cc';mmc.save();if(d<84){mmc.strokeStyle=col;mmc.lineWidth=2;mmc.beginPath();mmc.arc(X,Y,6+2*Math.sin(t*4),0,7);mmc.stroke();mmc.fillStyle=col;mmc.font='bold 11px sans-serif';mmc.textAlign='center';mmc.fillText('⬇',X,Y+4);}
  else{const a=Math.atan2(Y-100,X-100);mmc.translate(100+Math.cos(a)*84,100+Math.sin(a)*84);mmc.rotate(a);mmc.fillStyle=col;mmc.strokeStyle='#000';mmc.beginPath();mmc.moveTo(9,0);mmc.lineTo(-5,-6);mmc.lineTo(-5,6);mmc.closePath();mmc.fill();mmc.stroke();}mmc.restore();}catch(e){}};}
/* yeni oyuncuya kalede yön: ilk inişe kadar üst ipucu */
setInterval(()=>{try{if(MODE!=='play'||!P||Z!==TOWN||(P.maxFloor||1)>1||panelOpen())return;if((NAV11.hn||0)<2&&(!NAV11.hint||performance.now()-NAV11.hint>40000)){NAV11.hint=performance.now();NAV11.hn=(NAV11.hn||0)+1;/* V7-35: üst ortada Geçit Taşı mesajı gösterilmez */}}catch(e){}},5000);
