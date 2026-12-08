/* ================= Alfa 1.1 · Yön bulma: mahzen girişi (kalede Geçit Taşı, zindanda çıkış portalı) uzaktan görünen ışık sütunu + mini haritada nabız atan işaret ve kenar oku;
   kalede 5 bölge arasında ışınlayan stilize dikili taşlar ================= */
const NAV11={beams:[],stones:[]};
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
setInterval(()=>{try{if(MODE!=='play'||!P||Z!==TOWN||(P.maxFloor||1)>1||panelOpen())return;if((NAV11.hn||0)<2&&(!NAV11.hint||performance.now()-NAV11.hint>40000)){NAV11.hint=performance.now();NAV11.hn=(NAV11.hn||0)+1;msg('<b style="color:#7fe0ff">➤ Mahzene inmek için ışık sütunlu Geçit Taşı\'na git (haritada ⬇)</b>');}}catch(e){}},5000);
/* dikili taşlar: kale bölgeleri arası ışınlanma */
const STN11=[['Meydan',23,24.5],['Çarşı Mahallesi',61,21],['Kül Bahçeleri',18,52],['Kanal Rıhtımı',60,54],['Kervan Kapısı',40,31]];
function stoneMesh11(){const g=new THREE.Group();const M=propMats();const ob=new THREE.Mesh(new THREE.CylinderGeometry(.22,.42,2.4,4),M.stoneD);ob.position.y=1.2;ob.rotation.y=Math.PI/4;g.add(ob);
 const cap=new THREE.Mesh(new THREE.ConeGeometry(.24,.45,4),M.stoneD);cap.position.y=2.62;cap.rotation.y=Math.PI/4;g.add(cap);
 const glow=new THREE.MeshBasicMaterial({color:0x7fe0ff,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false});
 const band=new THREE.Mesh(new THREE.TorusGeometry(.38,.03,6,24),glow);band.rotation.x=Math.PI/2;band.position.y=1.5;g.add(band);
 const cr=new THREE.Mesh(new THREE.OctahedronGeometry(.16),glow);cr.position.y=3.1;g.add(cr);
 const base=new THREE.Mesh(new THREE.CylinderGeometry(.75,.85,.18,8),M.stoneD);base.position.y=.09;g.add(base);g.userData.cr=cr;g.userData.band=band;return g;}
function stoneTp11(i){const s=NAV11.stones[i];if(!s)return;modalClose();try{flashFx(P.x,1,P.z,0x7fe0ff,2,.3);sfx('portal');}catch(e){}P.x=s.x+1.2;P.z=s.z+.6;try{updateCamera(0,true);flashFx(P.x,1,P.z,0x7fe0ff,2,.3);}catch(e){}msg('<b style="color:#7fe0ff">◆ '+s.n+'</b>');}
function stoneOpen11(cur){modal(`<div class="rcw"><small>DİKİLİ TAŞ</small><h3>Nereye gideceksin?</h3><div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center">${NAV11.stones.map((s,i)=>`<button class="btn${i===cur?'':' pri'}" data-st11="${i}" ${i===cur?'disabled':''}>${s.n}</button>`).join('')}<button class="btn" data-st11x="1">Kapat</button></div></div>`,
 o=>{o.querySelectorAll('[data-st11]').forEach(b=>b.onclick=()=>stoneTp11(+b.dataset.st11));const x=o.querySelector('[data-st11x]');if(x)x.onclick=()=>modalClose();});}
function stonesBuild11(z){if(!z||z.st11)return;z.st11=1;STN11.forEach(([n,x,y],i)=>{const fp=freeSpot(z,x,y);if(!fp)return;const g=stoneMesh11();g.position.set(fp.x,0,fp.z);z.group.add(g);z.lights.push({x:fp.x,y:2,z:fp.z,c:0x7fe0ff,i:1.2,r:5,fl:1});
 z.labels.push({x:fp.x,y:3.5,z:fp.z,t:'Işınlanma Taşı',sub:n});NAV11.stones.push({n,x:fp.x,z:fp.z,g});z.inter.push({kind:'npc3',x:fp.x,z:fp.z,r:1.8,label:'Işınlanma Taşı · '+n,g,act(){stoneOpen11(i);}});});}
try{if(typeof TOWN!=='undefined'&&TOWN)stonesBuild11(TOWN);}catch(e){console.warn('st11',e);}
XTICK.push(dt=>{if(Z!==TOWN)return;for(const s of NAV11.stones){const u=s.g.userData;u.cr.rotation.y+=dt*1.5;u.cr.position.y=3.1+Math.sin(T*2+s.x)*.08;u.band.rotation.z+=dt*.8;}});
