/* 718 · V9-B09 · Kırılan mahzen: her odada silaha dönen en az bir parça.
     Zincirli avize  makarasına vur, ortaya düşer, altındakini ezer ve serer      Yağ fıçısı   vurduğun yöne yuvarlanır, çarptığında patlar
     Çatlak duvar    kır, taşlar odaya boşalır, bazen arkasında gizli göz vardır   Taş heykel   senden uzağa devrilir, hattını ezer
   Hepsi Z.brk nesnesi: her vuruş, beceri ve patlama kırar, biri ötekini tetikler. Parça başına tek geometri, tek çizim. Yeni ışık yok. Kapatma: ?c718=0 */
const KIR718=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(718);
 /* boyalı tek geometri: [geometri, x,y,z, sx,sy,sz, renk, rx, rz] */
 const paint=L=>{const P0=[],N0=[],C0=[],m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),n3=new THREE.Matrix3(),c=new THREE.Color();
  for(const[g,x,y,z,a,b,d,col,rx,rz,ry]of L){const h=g.index?g.toNonIndexed():g;e.set(rx||0,ry||0,rz||0);q.setFromEuler(e);m.compose(new THREE.Vector3(x,y,z),q,new THREE.Vector3(a,b,d));n3.getNormalMatrix(m);c.setHex(col);const p=h.attributes.position,n=h.attributes.normal;
   for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);P0.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(n3).normalize();N0.push(v.x,v.y,v.z);const s=.86+((i*37)%17)/60;C0.push(c.r*s,c.g*s,c.b*s);}}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N0,3));G.setAttribute('color',new THREE.Float32BufferAttribute(C0,3));G.computeBoundingSphere();return G;};
 let G=null;const geo=()=>{if(G)return G;const b=new THREE.BoxGeometry(1,1,1),c=new THREE.CylinderGeometry(1,1,1,12),c6=new THREE.CylinderGeometry(1,1,1,6),r=new THREE.TorusGeometry(1,.07,5,20),s=new THREE.SphereGeometry(1,9,7),d=new THREE.DodecahedronGeometry(1);
  const av=[[r,0,0,0,1.15,1.15,1.6,0x4a3b28,1.5708],[r,0,.35,0,.6,.6,1.2,0x4a3b28,1.5708]];for(let i=0;i<8;i++){const a=i*.7854;av.push([c6,Math.sin(a)*1.15,.16,Math.cos(a)*1.15,.06,.26,.06,0xd8cba8],[s,Math.sin(a)*1.15,.36,Math.cos(a)*1.15,.05,.09,.05,0xffb060]);if(i%2)av.push([c6,Math.sin(a)*.58,.7,Math.cos(a)*.58,.02,1,.02,0x3a3632,Math.cos(a)*-.5,Math.sin(a)*.5]);}
  const mk=[[b,0,.55,0,.18,1.1,.18,0x4a3624],[c,0,1,.0,.24,.34,.24,0x6a4d30,0,1.5708],[r,.26,1,0,.27,.27,.7,0x5b5650,0,0,1.5708],[c6,0,1.95,-.1,.022,1.7,.022,0x5b5650]];
  const fc=[[c,0,0,0,.36,.95,.36,0x5c3218,0,1.5708],[c,.3,0,0,.385,.07,.385,0x3b3a38,0,1.5708],[c,-.3,0,0,.385,.07,.385,0x3b3a38,0,1.5708],[c,0,0,0,.39,.05,.39,0xa03018,0,1.5708]];
  const dv=[[b,0,.9,0,1.5,1.8,.16,0x4c463e]];for(let i=0;i<9;i++)dv.push([d,((i%3)-1)*.45,.35+Math.floor(i/3)*.52,.1,.27,.22,.12,i%2?0x7a7164:0x655c50,i*.7,i]);dv.push([b,.1,.95,.2,.05,1.5,.05,0x0a0806,0,.35],[b,-.25,.7,.2,.04,.8,.05,0x0a0806,0,-.7]);
  const hk=[[b,0,.16,0,.8,.32,.8,0x4a4640],[c,0,1,0,.3,1.4,.26,0x7a746a],[b,0,1.55,0,.8,.3,.32,0x7a746a],[s,0,1.98,0,.2,.25,.21,0x867f74],[b,.34,1.05,.2,.08,1.5,.05,0x5f594f],[b,0,1.95,-.12,.5,.6,.1,0x625c52]];
  const tas=[];for(let i=0;i<11;i++)tas.push([d,Math.sin(i*2.4)*(.3+i*.09),.12,Math.cos(i*2.4)*(.3+i*.09),.18+(i%3)*.07,.14,.2,i%2?0x6a6358:0x554e45,i,i*2]);
  return G={avize:paint(av),makara:paint(mk),fici:paint(fc),duvar:paint(dv),heykel:paint(hk),tas:paint(tas)};};
 let MM=null;const mt=()=>MM||(MM=new THREE.MeshLambertMaterial({vertexColors:true}));
 const ob=(z,g,x,y,q)=>{const m=new THREE.Mesh(g,mt());m.position.set(x,y,q);m.userData.keep12=1;if(z.town||z===TOWN)m.userData.k21=1;/* kale21 temizliği işaretsiz nesneyi kaldırır */z.group.add(m);return m;};
 const sk=()=>Object.assign({},skillInst(P.load[0]||CLASSES[P.cls].load[0]),{call:1});
 const dmg=(x,z,r,m,st)=>{if(guestNet())return;const s=sk();for(const e of Z.enemies.slice())if(!e.dead&&dist(e.x,e.z,x,z)<r+e.r){dealHit(e,s,m*(typeof INS720!=='undefined'?INS720.tasMul():1),{fx:x,fz:z,kb:4,noLuck:1});if(st&&!e.dead&&!e.boss)e.ail.stunned=Math.max(e.ail.stunned||0,st);}after(.1,()=>breakAt(x,z,r*.8));};
 /* ---------- yerleştirme ---------- */
 const isW=b=>!b.dead&&(b.boom||/718$|sutun499|713$/.test(b.kind||''));
 const inRoom=(r,x,y)=>x>=r.x&&x<=r.x+r.w&&y>=r.y&&y<=r.y+r.h;
 function wallSpot(z,r,rnd){for(let i=0;i<30;i++){const side=Math.floor(rnd()*3),x=side===0?r.x+1+Math.floor(rnd()*(r.w-2)):side===1?r.x:r.x+r.w-1,y=side===0?r.y:r.y+1+Math.floor(rnd()*(r.h-2)),n=side===0?[0,1]:side===1?[1,0]:[-1,0];
   if(cellAt(z,x,y)===0&&cellAt(z,x-n[0],y-n[1])===1&&cellAt(z,x+n[0],y+n[1])===0&&!(z.pil&&z.pil.has((y-n[1])*z.W+x-n[0]))&&!z.brk.some(b=>dist(b.x,b.z,x+.5,y+.5)<1.3)&&!z.inter.some(b=>dist(b.x,b.z,x+.5,y+.5)<1.8))return{x:x+.5-n[0]*.36,z:y+.5-n[1]*.36,n};}return null;}
 function put(z,r,k,rnd){const g=geo(),mid=()=>{for(let i=0;i<44;i++){const w=i<18?1:.5,x=r.x+1.8*w+rnd()*(r.w-3.6*w),y=r.y+1.8*w+rnd()*(r.h-3.6*w);if(!blocked(x,y,.6*w)&&!z.inter.some(b=>dist(b.x,b.z,x,y)<2*w)&&!z.brk.some(b=>dist(b.x,b.z,x,y)<1.2*w)&&dist(x,y,z.start.x,z.start.z)>4)return{x,z:y};}return null;};
  if(k==='avize'){if(r.w<6||r.h<6)return 0;const w=wallSpot(z,r,rnd),c=mid();if(!w||!c)return 0;const lamp=ob(z,g.avize,c.x,3.7,c.z),m=ob(z,g.makara,w.x+w.n[0]*.15,0,w.z+w.n[1]*.15);m.rotation.y=Math.atan2(w.n[0],w.n[1]);
   const sh=new THREE.Mesh(FXG.plane,SH());sh.rotation.x=-Math.PI/2;sh.position.set(c.x,.03,c.z);sh.scale.setScalar(3);z.group.add(sh);z.brk.push({x:w.x+w.n[0]*.3,z:w.z+w.n[1]*.3,r:.5,g:m,kind:'avize718',lamp,sh,cx:c.x,cz:c.z});return 1;}
  if(k==='duvar'){const w=wallSpot(z,r,rnd);if(!w)return 0;const m=ob(z,g.duvar,w.x,0,w.z);m.rotation.y=Math.atan2(w.n[0],w.n[1]);z.brk.push({x:w.x+w.n[0]*.2,z:w.z+w.n[1]*.2,r:.7,g:m,kind:'duvar718',n:w.n,oda:rnd()<.3});return 1;}
  const c=mid();if(!c)return 0;if(k==='fici'){const m=ob(z,g.fici,c.x,.4,c.z);m.rotation.y=rnd()*6.28;m.userData.dyn=1;z.brk.push({x:c.x,z:c.z,r:.45,g:m,kind:'fici718'});return 1;}
  const m=ob(z,g.heykel,c.x,0,c.z);m.rotation.y=rnd()*6.28;z.brk.push({x:c.x,z:c.z,r:.45,g:m,kind:'heykel718'});return 1;}
 let shm=null;const SH=()=>shm||(shm=new THREE.MeshBasicMaterial({map:TEX.scorch,color:0x000000,transparent:true,opacity:.5,depthWrite:false}));
 const K=['avize','fici','duvar','heykel'];
 function dress(z){if(!z.brk||!z.rooms)return;const rnd=RNG718((z.seed||1)^0x718);let i=Math.floor(rnd()*4),n=0;
  for(const r of z.rooms){if(r===z.rooms[0]||r.k713==='v'||r.w<4||r.h<4)continue;if(z.brk.some(b=>isW(b)&&inRoom(r,b.x,b.z))&&rnd()>.35){n++;continue;}let ok=0;for(let t=0;t<4&&!ok;t++)ok=put(z,r,K[(i+t)%4],rnd);i++;if(ok)n++;}z.silah718=n;}
 function RNG718(a){a=a>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
 ON.add('floor',()=>{const z=Z;if(!AK||!z||z.kind!=='dungeon'||!realFloor(z)||z.boss||z.train||z.pvp||z.prolog10||z.hand557)return;try{dress(z);}catch(e){console.warn('718',e);}
  if(!(P.gor718>2)&&(z.ff||0)>=2){P.gor718=(P.gor718||0)+1;if(P.gor718===1)after(6,()=>{if(Z===z)msg(`<b style="color:#e8c890">${T('Mahzen de silah.','The dungeon is a weapon too.')}</b> ${T('Makara, fıçı, çatlak duvar, heykel: vur.','Winch, barrel, cracked wall, statue: strike them.')}`);});}},-80,'kirik718');
 /* ---------- kırılma ---------- */
 const roll=[];
 const rubble=(z,x,q)=>{const m=ob(z,geo().tas,x,0,q);m.rotation.y=x*3;};
 function burst(b){const z=Z;b.dead=1;const a=Math.atan2(b.x-P.x,b.z-P.z);
  if(b.kind==='avize718'){sfx('clang');sparks(b.x,1,b.z,[[1,.8,.5]],8,3,.3,.08);const L=b.lamp;let v=0;tele({shape:'circle',x:b.cx,z:b.cz,r:2.5,delay:.42,own:'p',s:sk(),mult:0,col:0xffc060});
   let t=0;roll.push({z,up(dt){t+=dt;v+=dt*42;L.position.y=Math.max(.12,L.position.y-v*dt);L.rotation.z=Math.sin(t*9)*.08;if(L.position.y<=.12){L.rotation.z=.12;b.sh.visible=false;sfx('boom');sfx('break');shake(.45);smoke(b.cx,.2,b.cz,LOW?4:9,[.2,.17,.13],.9,1.4);ringFx(b.cx,b.cz,0xffb060,.4,2.7,.35);dmg(b.cx,b.cz,2.5,4.2,1.6);for(let i=0;i<3;i++){const q=i*2.1;hazard({kind:'fire',own:'p',x:b.cx+Math.sin(q)*1.1,z:b.cz+Math.cos(q)*1.1,r:.8,t:3,s:sk(),mult:.5,el:'fire'});}return 1;}}});return;}
  if(b.kind==='fici718'){let s=9.5,t=0;sfx('hit');b.g.rotation.y=a+1.5708;const dx=Math.sin(a),dz=Math.cos(a);roll.push({z,up(dt){t+=dt;const nx=b.x+dx*s*dt,nz=b.z+dz*s*dt;let hit=blocked(nx,nz,.38)||t>1.6;if(!hit)for(const e of z.enemies)if(!e.dead&&dist(e.x,e.z,nx,nz)<e.r+.45){hit=1;break;}
    if(!hit){b.x=nx;b.z=nz;b.g.position.set(nx,.4,nz);b.g.rotation.x+=dt*s*2.4;return 0;}z.group.remove(b.g);fireBurst(b.x,.6,b.z,1.7);ringFx(b.x,b.z,0xff7020,.3,3,.4);sfx('boom');shake(.4);dmg(b.x,b.z,2.8,3.4,0);hazard({kind:'fire',own:'p',x:b.x,z:b.z,r:1.4,t:3.5,s:sk(),mult:.6,el:'fire'});return 1;}});return;}
  z.group.remove(b.g);sfx('break');shake(.3);
  if(b.kind==='duvar718'){const x=b.x+b.n[0]*1.5,q=b.z+b.n[1]*1.5;sfx('slam');smoke(x,.4,q,LOW?5:12,[.24,.21,.18],1,1.6);dmg(x,q,2.2,3.6,1);rubble(z,b.x+b.n[0]*.7,b.z+b.n[1]*.7);if(b.oda){dropGold(Math.round(30*(1+z.alvl*.5)),x,q);if(chance(.25))dropItem(makeGear(z.alvl,Math.max(1,rollRarity(.3))),x,q);msg(`<i>${T('Duvarın içinde birinin birikimi varmış.','Someone had hidden their savings in the wall.')}</i>`);}return;}
  const L=3.8;sfx('slam');tele({shape:'line',x:b.x,z:b.z,ang:a,len:L,w:1.4,delay:.3,own:'p',s:sk(),mult:0,col:0xc8c0b0});rubble(z,b.x,b.z);
  after(.3,()=>{for(let i=1;i<=3;i++){const x=b.x+Math.sin(a)*i*1.2,q=b.z+Math.cos(a)*i*1.2;smoke(x,.2,q,LOW?1:3,[.24,.21,.18],.8,1.1);if(i<3)rubble(z,x,q);}
   if(!guestNet()){const s=sk();for(const e of z.enemies.slice()){if(e.dead)continue;const ex=e.x-b.x,ez=e.z-b.z,al=ex*Math.sin(a)+ez*Math.cos(a),pe=Math.abs(ex*Math.cos(a)-ez*Math.sin(a));if(al>-.3&&al<L+e.r&&pe<.8+e.r){dealHit(e,s,3.8,{fx:b.x,fz:b.z,kb:3,noLuck:1});if(!e.dead&&!e.boss)e.ail.stunned=Math.max(e.ail.stunned||0,1.2);}}}shake(.25);});}
 {const _bp=breakProp;breakProp=function(b){if(b&&b.kind&&/718$/.test(b.kind)){if(b.dead)return;P.kir718=(P.kir718||0)+1;burst(b);return;}return _bp.apply(this,arguments);};}
 XTICK.push(dt=>{if(!roll.length||!(dt>0))return;for(let i=roll.length-1;i>=0;i--)if(roll[i].z!==Z||roll[i].up(dt))roll.splice(i,1);});
 return{paint,mt,ob,dress,isW,put,RNG:RNG718,inRoom,roll,geo};
})();
