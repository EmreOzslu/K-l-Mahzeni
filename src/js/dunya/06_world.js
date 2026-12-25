/* ================= DÜNYA: bölge (newZone), ızgara çarpışması ve görüş, zindan üretimi (genDungeon), kasaba, karo çizimi (buildTiles), dekor, portal/sandık/sunak ================= */
let ZID=0;
function newZone(kind,o){o=o||{};return{id:++ZID,kind,act:o.act||0,alvl:o.alvl||1,floor:o.floor||0,mods:o.mods||null,boss:!!o.boss,tier:o.tier||0,W:0,H:0,grid:null,rooms:[],pil:new Set(),
 start:{x:0,z:0},group:new THREE.Group(),enemies:[],ground:[],inter:[],lights:[],hazards:[],tele:[],brk:[],decals:[],anim:[],emit:[],seen:null,ev:{},name:'',labels:[],allies:[],corpses:[]};}
const cellAt=(z,x,y)=>(x<0||y<0||x>=z.W||y>=z.H)?1:z.grid[y*z.W+x];
const solid=(x,y)=>{const c=cellAt(Z,Math.floor(x),Math.floor(y));return c!==0;};
/* Corners may occupy the same tile. Read each tile once, in the
   original top-left/top-right/bottom-left/bottom-right order. */
const blocked=(x,y,r)=>{
 const z=Z,x0=Math.floor(x-r),y0=Math.floor(y-r);
 if(cellAt(z,x0,y0)!==0)return true;
 const x1=Math.floor(x+r);
 if(x1!==x0&&cellAt(z,x1,y0)!==0)return true;
 const y1=Math.floor(y+r);
 return y1!==y0&&(cellAt(z,x0,y1)!==0||(x1!==x0&&cellAt(z,x1,y1)!==0));
};
const projWall=(x,y)=>cellAt(Z,Math.floor(x),Math.floor(y))===1;
function moveEnt(o,dx,dz,r){const n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.25));dx/=n;dz/=n;let hit=false;
 for(let i=0;i<n;i++){if(!blocked(o.x+dx,o.z,r))o.x+=dx;else hit=true;if(!blocked(o.x,o.z+dz,r))o.z+=dz;else hit=true;}return hit;}
/* Keep the exact 0.4-unit samples (and endpoint exclusions); consecutive
   samples in one immutable-for-this-call cell give the same wall result. */
function losClear(ax,az,bx,bz){const n=Math.ceil(dist(ax,az,bx,bz)/.4);if(!(n>1))return true;
 const {W,H,grid}=Z,dx=bx-ax,dz=bz-az;let px=NaN,pz=NaN;
 for(let i=1;i<n;i++){const t=i/n,x=Math.floor(ax+dx*t),z=Math.floor(az+dz*t);
  if(x===px&&z===pz)continue;
  if(x<0||z<0||x>=W||z>=H||grid[z*W+x]===1)return false;
  px=x;pz=z;
 }
 return true;}
function randIn(z,r,m){m=m==null?1:m;for(let t=0;t<30;t++){const x=R(r.x+m,r.x+r.w-m),y=R(r.y+m,r.y+r.h-m);if(cellAt(z,Math.floor(x),Math.floor(y))===0&&cellAt(z,Math.floor(x+.4),Math.floor(y))===0&&cellAt(z,Math.floor(x-.4),Math.floor(y))===0&&cellAt(z,Math.floor(x),Math.floor(y+.4))===0&&cellAt(z,Math.floor(x),Math.floor(y-.4))===0)return{x,z:y};}return null;}
function edgeSpot(z,r){for(let t=0;t<30;t++){const x=RI(r.x,r.x+r.w-1),y=RI(r.y,r.y+r.h-1);if(cellAt(z,x,y)!==0)continue;
 const n=[[0,-1],[1,0],[0,1],[-1,0]].find(([a,b])=>cellAt(z,x+a,y+b)===1);if(n)return{x:x+.5-n[0]*.05,z:y+.5-n[1]*.05,nx:n[0],nz:n[1]};}return null;}

function genDungeon(z){
 const isBoss=z.boss,W=isBoss?50:ACTS[z.act].outdoor?RI(66,74):RI(66,78),H=W;z.W=W;z.H=H;const g=new Uint8Array(W*H).fill(1);z.grid=g;const rooms=[];
 const setc=(x,y,v)=>{if(x>0&&y>0&&x<W-1&&y<H-1)g[y*W+x]=v;};
 const carveRoom=r=>{for(let x=r.x;x<r.x+r.w;x++)for(let y=r.y;y<r.y+r.h;y++){if(r.circ){const dx=(x+.5-(r.x+r.w/2))/(r.w/2),dy=(y+.5-(r.y+r.h/2))/(r.h/2);if(dx*dx+dy*dy>1)continue;}setc(x,y,0);}};
 const cor=(x1,y1,x2,y2,w)=>{const c=(x,y)=>{for(let a=0;a<w;a++)for(let b=0;b<w;b++)setc(x+a,y+b,0);};const sx=Math.sign(x2-x1)||1,sy=Math.sign(y2-y1)||1;
  if(chance(.5)){for(let x=x1;x!==x2+sx;x+=sx)c(x,y1);for(let y=y1;y!==y2+sy;y+=sy)c(x2,y);}else{for(let y=y1;y!==y2+sy;y+=sy)c(x1,y);for(let x=x1;x!==x2+sx;x+=sx)c(x,y2);}};
 const mk=(x,y,w,h,circ)=>({x,y,w,h,circ,cx:Math.floor(x+w/2),cy:Math.floor(y+h/2)});
 if(isBoss){const s=mk(4,21,7,8),a=mk(20,12,27,27,1);rooms.push(s,a);carveRoom(s);carveRoom(a);cor(s.cx,s.cy,a.cx,a.cy,3);z.arena={x:a.cx+.5,z:a.cy+.5,r:12.5};
  for(let i=0;i<6;i++){const an=i/6*6.283+.5,x=Math.floor(a.cx+Math.cos(an)*9),y=Math.floor(a.cy+Math.sin(an)*9);setc(x,y,1);z.pil.add(y*W+x);}}
 else if(ACTS[z.act].outdoor){
  const W2=W;for(let i=0;i<W*H;i++)g[i]=chance(.44)?1:0;for(let x=0;x<W;x++){g[x]=1;g[(H-1)*W+x]=1;}for(let y=0;y<H;y++){g[y*W]=1;g[y*W+W-1]=1;}
  for(let it=0;it<5;it++){const n=g.slice();for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){let c=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)c+=n[(y+b)*W+x+a];g[y*W+x]=c>=5?1:0;}}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(x<2||y<2||x>W-3||y>H-3)g[y*W+x]=1;
  // keep largest region
  const lab=new Int32Array(W*H).fill(-1);let best=-1,bs=0,id=0;for(let i=0;i<W*H;i++){if(g[i]!==0||lab[i]>=0)continue;const q=[i];lab[i]=id;let n=0;while(q.length){const c2=q.pop();n++;const cx=c2%W,cy=(c2/W)|0;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const nn=(cy+b)*W+cx+a;if(g[nn]===0&&lab[nn]<0){lab[nn]=id;q.push(nn);}});}if(n>bs){bs=n;best=id;}id++;}
  for(let i=0;i<W*H;i++)if(g[i]===0&&lab[i]!==best)g[i]=1;
  // pseudo rooms via spaced sampling
  const pts=[];for(let t=0;t<2000&&pts.length<15;t++){const x=RI(4,W-5),y=RI(4,H-5);if(g[y*W+x]!==0)continue;let open=0;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)open+=g[(y+b)*W+x+a]===0?1:0;if(open<20)continue;if(pts.some(p=>dist(p[0],p[1],x,y)<9))continue;pts.push([x,y]);}
  pts.sort((a,b)=>(a[0]+a[1])-(b[0]+b[1]));pts.forEach(([x,y])=>rooms.push(mk(x-4,y-4,8,8)));
  let far=rooms[1],fd=0;rooms.forEach(r=>{const d=dist(r.cx,r.cy,rooms[0].cx,rooms[0].cy);if(d>fd){fd=d;far=r;}});z.exitRoom=far;
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)setc(far.cx+a,far.cy+b,0);
  // ponds in open pockets away from paths
  rooms.forEach((r,i)=>{if(i===0||r===far||chance(.6))return;const px=r.cx+RI(-2,2),py=r.cy+RI(-2,2);let ok=true;for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(g[(py+b)*W+px+a]!==0)ok=false;if(!ok)return;
   for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)if(a*a+b*b<=4)setc(px+a,py+b,2);r.pool={x:px+.5,z:py+.5,w:5,h:5,round:1};r.cx=px+3;});
 }
 else{
  for(let t=0;t<600&&rooms.length<16;t++){const w=RI(8,15),h=RI(8,15),x=RI(2,W-w-3),y=RI(2,H-h-3);
   if(rooms.some(r=>x<r.x+r.w+2&&x+w+2>r.x&&y<r.y+r.h+2&&y+h+2>r.y))continue;const r=mk(x,y,w,h,w>=9&&h>=9&&chance(.3));rooms.push(r);carveRoom(r);if(w>=11&&h>=11&&chance(.6)){for(const[fx,fy]of[[.3,.3],[.7,.3],[.3,.7],[.7,.7]]){const px=Math.floor(x+w*fx),py=Math.floor(y+h*fy);g[py*W+px]=1;z.pil.add(py*W+px);}}}
  rooms.sort((a,b)=>(a.cx+a.cy*.35)-(b.cx+b.cy*.35));
  const liq=ACTS[z.act].liquid;
  if(liq)rooms.forEach((r,i)=>{if(i===0||r.w<8||r.h<8||chance(.4))return;const cx=r.x+r.w/2,cy=r.y+r.h/2,rx=r.w/2-2.1,ry=r.h/2-2.1;
   for(let x=r.x;x<r.x+r.w;x++)for(let y=r.y;y<r.y+r.h;y++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<1)setc(x,y,2);}r.pool={x:cx,z:cy,w:r.w,h:r.h};});
  for(let i=1;i<rooms.length;i++)cor(rooms[i-1].cx,rooms[i-1].cy,rooms[i].cx,rooms[i].cy,chance(.4)?4:3);
  for(let k=0;k<3;k++){const a=pick(rooms),b=pick(rooms);if(a!==b)cor(a.cx,a.cy,b.cx,b.cy,3);}
  rooms.forEach((r,i)=>{if(i===0||r.pool||r.circ||r.w<9||r.h<9||chance(.4))return;[[r.x+2,r.y+2],[r.x+r.w-3,r.y+2],[r.x+2,r.y+r.h-3],[r.x+r.w-3,r.y+r.h-3]].forEach(([x,y])=>{if(g[y*W+x]===0){setc(x,y,1);z.pil.add(y*W+x);}});});
  let far=rooms[1],fd=0;rooms.forEach(r=>{const d=dist(r.cx,r.cy,rooms[0].cx,rooms[0].cy);if(d>fd){fd=d;far=r;}});z.exitRoom=far;
  for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)setc(far.cx+a,far.cy+b,0);
 }
 z.rooms=rooms;z.start={x:rooms[0].cx+.5,z:rooms[0].cy+.5};z.seen=new Uint8Array(W*H);
}
const HOUSES=[[4,4,7,5],[13,3,5,5],[30,3,6,5],[38,4,5,6],[4,31,7,5],[36,31,6,5],[3,15,5,6],[39,13,4,7],[12,33,7,4],[27,33,6,4],[20,3,5,4]];
function genTown(z){const W=60,H=52;z.W=W;z.H=H;const g=new Uint8Array(W*H).fill(1);z.grid=g;z.bld=new Set();z.houses=[];
 for(let x=2;x<W-2;x++)for(let y=2;y<H-2;y++)g[y*W+x]=0;
 HOUSES.forEach(([x,y,w,h])=>{for(let i=x;i<x+w;i++)for(let j=y;j<y+h;j++){g[j*W+i]=1;z.bld.add(j*W+i);}z.houses.push({x,y,w,h});});
 [[18,16],[42,16],[18,36],[42,36]].forEach(([x,y])=>{g[y*W+x]=1;z.pil.add(y*W+x);});
 // stable fence block
 for(let x=46;x<56;x++){g[28*W+x]=0;}
 z.rooms=[{x:6,y:8,w:48,h:36,cx:30,cy:26}];z.start={x:30,z:32.8};z.seen=new Uint8Array(W*H).fill(1);}
/* ---------- shared prop materials ---------- */
let PM=null;
function propMats(){if(PM)return PM;const SM=HIGH?THREE.MeshStandardMaterial:THREE.MeshLambertMaterial;PM={wood:new SM({map:TEX.wood}),woodD:new SM({map:TEX.wood,color:0x705848}),
 metal:mkMat(0x4a4642,{m:.75,r:.4}),gold:mkMat(0xc89a40,{m:.85,r:.3}),bone:mkMat(0xd8ccb0),clay:mkMat(0x8a5a3a),stone:mkMat(0x8a847a,{r:.95}),stoneD:mkMat(0x4a4640,{r:.95}),
 wax:mkMat(0xe8dcc0),flame:new THREE.MeshBasicMaterial({color:0xffb050}),web:new THREE.MeshBasicMaterial({map:TEX.web,transparent:true,depthWrite:false,side:THREE.DoubleSide,opacity:.7}),
 coal:new THREE.MeshBasicMaterial({color:0xff5a10}),swirl:new THREE.MeshBasicMaterial({map:TEX.swirl,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}),
 rune:new THREE.MeshBasicMaterial({map:TEX.rune,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})};return PM;}
const urnGeo=new THREE.LatheGeometry([[0,0],[.16,0],[.24,.12],[.26,.28],[.18,.46],[.12,.52],[.15,.6],[0,.6]].map(p=>new THREE.Vector2(p[0],p[1])),12);
function propMesh(kind,z,x,y,nx,nz){const M=propMats(),g=new THREE.Group();g.position.set(x,0,y);
 switch(kind){
  case'urn':{mesh(urnGeo,M.clay,g);g.rotation.y=R(0,6);break;}
  case'barrel':{mesh(RG.cyl,M.wood,g,0,.38,0,.3,.76,.3);mesh(RG.tor,M.metal,g,0,.18,0,.31,.31,.4).rotation.x=Math.PI/2;mesh(RG.tor,M.metal,g,0,.58,0,.31,.31,.4).rotation.x=Math.PI/2;break;}
  case'crate':{mesh(RG.box,M.wood,g,0,.3,0,.6,.6,.6);g.rotation.y=R(0,1.5);break;}
  case'coffin':{mesh(RG.box,M.woodD,g,0,.2,0,.62,.4,1.5);const l=mesh(RG.box,M.wood,g,R(-.15,.15),.43,R(-.2,.2),.64,.06,1.52);l.rotation.y=R(-.25,.25);if(chance(.4)){mesh(RG.sph,M.bone,g,0,.45,.5,.12);}g.rotation.y=chance(.5)?0:Math.PI/2;break;}
  case'bones':{for(let i=0;i<RI(3,6);i++){const b=mesh(RG.cyl,M.bone,g,R(-.35,.35),.04,R(-.35,.35),.03,R(.25,.5),.03);b.rotation.set(Math.PI/2,0,R(0,3));}mesh(RG.sph,M.bone,g,R(-.2,.2),.1,R(-.2,.2),.11,.12,.13);break;}
  case'candles':{const n=RI(3,6);for(let i=0;i<n;i++){const h=R(.12,.4),cx=R(-.25,.25),cz=R(-.25,.25);mesh(RG.cyl,M.wax,g,cx,h/2,cz,.035,h,.035);const f=mesh(RG.sph,M.flame,g,cx,h+.05,cz,.03,.06,.03);z.anim.push({t:'flick',o:f,p:R(0,6)});}
   z.lights.push({x,y:.8,z:y,c:0xffb060,i:1.1,r:5.5,fl:1});break;}
  case'banner':{const m=new THREE.Mesh(FXG.plane,new (HIGH?THREE.MeshStandardMaterial:THREE.MeshLambertMaterial)({map:clothTex(ACTS[z.act]?ACTS[z.act].ban:'#5a1a14',RI(0,99)),transparent:true,alphaTest:.3,side:THREE.DoubleSide}));
   m.scale.set(.7,1.4,1);m.position.set(0,1.05,0);g.add(m);g.rotation.y=Math.atan2(-nx,-nz);g.position.set(x+nx*.46,0,y+nz*.46);z.anim.push({t:'sway',o:m,p:R(0,6)});break;}
  case'statue':{mesh(RG.box,M.stoneD,g,0,.2,0,.7,.4,.7);mesh(RG.cone,M.stone,g,0,.95,0,.32,1.1,.32);mesh(RG.sph,M.stone,g,0,1.6,0,.16);mesh(RG.sph,M.stone,g,0,1.62,-.02,.19,.18,.2);
   const a=mesh(RG.box,M.stone,g,-.22,1.15,.12,.1,.5,.1);a.rotation.x=-.8;const b=mesh(RG.box,M.stone,g,.22,1.15,.12,.1,.5,.1);b.rotation.x=-.8;g.rotation.y=R(0,6);break;}
  case'web':{const w=mesh(FXG.plane,M.web,g,0,1.2,0,1.6,1.6,1);w.rotation.set(0,Math.atan2(-nx,-nz)+Math.PI/4,0);g.position.set(x+nx*.4,0,y+nz*.4);break;}
  case'anvil':{mesh(RG.box,M.stoneD,g,0,.2,0,.4,.4,.4);mesh(RG.box,M.metal,g,0,.5,0,.36,.18,.7);mesh(RG.cone,M.metal,g,0,.5,.45,.09,.25,.09).rotation.x=Math.PI/2;break;}
  case'crystal':{const cm=mkMat(0x8a50e0,{e:0x6a30c0,ei:1.4,r:.2});for(let i=0;i<RI(3,5);i++){const c=mesh(RG.oct,cm,g,R(-.25,.25),R(.3,.5),R(-.25,.25),R(.12,.22),R(.4,.7),R(.12,.22));c.rotation.set(R(-.3,.3),R(0,3),R(-.3,.3));}
   z.lights.push({x,y:.8,z:y,c:0xa060ff,i:1.3,r:6});break;}
 }
 z.group.add(g);return g;}
function brazier(z,x,y,col){const M=propMats(),g=new THREE.Group();g.position.set(x,0,y);
 mesh(RG.cyl,M.metal,g,0,.4,0,.06,.8,.06);mesh(RG.cyl,M.metal,g,0,.04,0,.22,.08,.22);const bowl=mesh(RG.cyl,M.metal,g,0,.85,0,.26,.16,.26);mesh(RG.cyl,M.coal,g,0,.93,0,.21,.02,.21);
 const fm=new THREE.MeshBasicMaterial({color:col});const f=mesh(RG.cone,fm,g,0,1.12,0,.15,.4,.15);z.anim.push({t:'flame',o:f,p:R(0,6)});
 z.group.add(g);z.lights.push({x,y:1.3,z:y,c:col,i:2.2,r:8.5,fl:1});z.emit.push({x,y:1.05,z:y,k:'flame',c:hexArr(col),a:0});}
function makePortal(col,big){const M=propMats(),g=new THREE.Group();const s=big?1.25:1;
 const tor=mesh(new THREE.TorusGeometry(.8*s,.07,8,40),new THREE.MeshBasicMaterial({color:col}),g,0,1.05*s,0);
 const sw=new THREE.Mesh(new THREE.CircleGeometry(.78*s,32),M.swirl.clone());sw.material.color.setHex(col);sw.position.y=1.05*s;g.add(sw);
 const sw2=new THREE.Mesh(new THREE.CircleGeometry(.78*s,32),M.swirl.clone());sw2.material.color.setHex(col);sw2.position.y=1.05*s;sw2.position.z=.01;sw2.rotation.y=Math.PI;g.add(sw2);
 const rn=new THREE.Mesh(FXG.plane,M.rune.clone());rn.material.color.setHex(col);rn.rotation.x=-Math.PI/2;rn.position.y=.02;rn.scale.setScalar(2.4*s);g.add(rn);
 g.userData={tor,sw,sw2,rn};return g;}
function shrineMesh(sh){const M=propMats(),g=new THREE.Group();mesh(RG.box,M.stoneD,g,0,.15,0,.9,.3,.9);const ob=mesh(new THREE.CylinderGeometry(.18,.32,1.8,4),M.stone,g,0,1.15,0);ob.rotation.y=Math.PI/4;
 const gl=new THREE.Mesh(FXG.plane,M.rune.clone());gl.material.color.setHex(sh.c);gl.position.set(0,1.2,.25);gl.scale.setScalar(.5);g.add(gl);
 const rn=new THREE.Mesh(FXG.plane,M.rune.clone());rn.material.color.setHex(sh.c);rn.material.opacity=.6;rn.rotation.x=-Math.PI/2;rn.position.y=.32;rn.scale.setScalar(1.6);g.add(rn);g.userData={gl,rn};return g;}
function chestMesh(cursed){const M=propMats(),g=new THREE.Group();mesh(RG.box,cursed?M.woodD:M.wood,g,0,.22,0,.8,.44,.5);const lid=new THREE.Group();lid.position.set(0,.44,-.25);g.add(lid);
 mesh(RG.box,cursed?M.woodD:M.wood,lid,0,.07,.25,.82,.14,.52);mesh(RG.box,M.gold,g,0,.22,.26,.84,.06,.02);mesh(RG.box,M.gold,lid,0,.09,.51,.12,.12,.03);if(cursed){mesh(RG.box,mkMat(0x8a1010,{e:0x600000}),g,0,.3,.26,.86,.04,.03);}
 g.userData.lid=lid;return g;}

function decorate(z){
 const A=z.kind==='town'?TOWNPAL:ACTS[z.act],fc=A.flame;
 if(z.kind==='town'){decorateTown(z);return;}
 z.rooms.forEach((r,i)=>{
  if(r.circ){brazier(z,r.cx+.5,r.cy+.5-Math.min(r.h/2-2,3),fc);}
  else{const c=[[r.x+1.3,r.y+1.3],[r.x+r.w-1.3,r.y+r.h-1.3],[r.x+r.w-1.3,r.y+1.3],[r.x+1.3,r.y+r.h-1.3]];const n=i===0?2:chance(.6)?2:1;for(let k=0;k<n;k++){const[x,y]=c[k];if(cellAt(z,Math.floor(x),Math.floor(y))===0)brazier(z,x,y,fc);}}
  const np=z.boss&&i===1?6:RI(2,5);for(let k=0;k<np;k++){const kind=pick(A.props);const s=edgeSpot(z,r);if(!s)continue;
   if(kind==='urn'||kind==='barrel'||kind==='crate'){const g=propMesh(kind,z,s.x-s.nx*.3,s.z-s.nz*.3);z.brk.push({x:g.position.x,z:g.position.z,r:.35,g,kind});}
   else propMesh(kind,z,s.x,s.z,s.nx,s.nz);}
  for(let k=0;k<RI(0,2);k++){const p=randIn(z,r);if(p)decal(pick(TEX.blood),p.x,p.z,R(.8,1.8),0xffffff,.75,1e9,false,z);}
  if(chance(.3)){const p=randIn(z,r);if(p)decal(TEX.crack,p.x,p.z,R(1.2,2.2),0xffffff,.6,1e9,false,z);}
  if(r.pool){const lq=ACTS[z.act].liquid;const pw=r.pool.round?5:r.w-3.6,ph=r.pool.round?5:r.h-3.6;
   const mat=lq==='lava'?new THREE.MeshBasicMaterial({map:TEX.lava.clone(),color:0xffffff}):new THREE.MeshStandardMaterial({map:TEX.water.clone(),color:0x2f7470,transparent:true,opacity:.88,roughness:.12,metalness:.45,emissive:0x041a1a});
   mat.map.needsUpdate=true;mat.map.wrapS=mat.map.wrapT=THREE.RepeatWrapping;mat.map.repeat.set(pw/3,ph/3);
   const pl=new THREE.Mesh(r.pool.round?disc148():FXG.plane,mat);pl.rotation.x=-Math.PI/2;pl.position.set(r.pool.x,lq==='lava'?-.28:-.2,r.pool.z);pl.scale.set(pw,ph,1);z.group.add(pl);z.anim.push({t:'liquid',o:mat.map,s:lq==='lava'?.03:.05});
   const dk=new THREE.Mesh(r.pool.round?disc148():FXG.plane,new THREE.MeshBasicMaterial({color:lq==='lava'?0x300800:0x020606}));dk.rotation.x=-Math.PI/2;dk.position.set(r.pool.x,-.6,r.pool.z);dk.scale.set(pw,ph,1);z.group.add(dk);
   if(lq==='lava'){z.lights.push({x:r.pool.x,y:.6,z:r.pool.z,c:0xff5a10,i:2.6,r:9,fl:1});z.emit.push({x:r.pool.x,y:-.2,z:r.pool.z,k:'lava',w:pw/2,h:ph/2,a:0});}
   else z.emit.push({x:r.pool.x,y:-.1,z:r.pool.z,k:'mist',w:pw/2,h:ph/2,a:0});}
 });
 // exit / arena
 if(!z.boss){const er=z.exitRoom;const ex=addExit(z,er.cx+.5,er.cy+.5,z.kind==='map'?'mapboss':'exit');if(z.kind==='dungeon'){ex.hidden=true;ex.g.visible=false;z.exitIt=ex;
  const sl=new THREE.Mesh(FXG.plane,propMats().rune.clone());sl.material.color.setHex(0xff3a20);sl.material.opacity=.55;sl.rotation.x=-Math.PI/2;sl.position.set(er.cx+.5,.035,er.cy+.5);sl.scale.setScalar(2.6);z.group.add(sl);z.anim.push({t:'rot',o:sl});z.seal=sl;}}
 // shrines, chests, events
 const others=z.rooms.slice(1).filter(r=>r!==z.exitRoom);shuffle(others);let oi=0;const nextRoom=()=>others[oi++%Math.max(1,others.length)];
 if(!z.boss){
  const ns=(chance(.6)?1:0)+(chance(.25)?1:0)+(z.mods&&z.mods.shrines||0);for(let i=0;i<ns&&others.length;i++){const r=nextRoom(),p=randIn(z,r,2);if(p)addShrine(z,p.x,p.z);}
  const nc=RI(1,3);for(let i=0;i<nc&&others.length;i++){const r=nextRoom(),s=edgeSpot(z,r);if(s)addChest(z,s.x-s.nx*.5,s.z-s.nz*.5,false);}
  if(z.floor>=2&&chance(.35)&&others.length){const r=nextRoom(),p=randIn(z,r,2);if(p)addChest(z,p.x,p.z,true);}
  if((z.floor>=3&&chance(.28))||(z.mods&&z.mods.breach)){const r=nextRoom(),p=randIn(z,r,2);if(p)addBreach(z,p.x,p.z);}
 }
}
function decorateTown(z){const fc=TOWNPAL.flame,M=propMats();
 // houses
 const roofM=[mkMat(0x5a2418),mkMat(0x3a2a22),mkMat(0x2a3440)],wallM=actMats('town').wall,winM=new THREE.MeshBasicMaterial({color:0xffc060}),doorM=mkMat(0x3a2414);
 z.houses.forEach((hs,i)=>{const g=new THREE.Group(),hh=R(2.2,3.2);g.position.set(hs.x+hs.w/2,0,hs.y+hs.h/2);
  mesh(RG.box,wallM,g,0,hh/2,0,hs.w-.1,hh,hs.h-.1);const rf=mesh(new THREE.ConeGeometry(1,1,4),roofM[i%3],g,0,hh+.9,0,Math.max(hs.w,hs.h)*.78,1.8,Math.max(hs.w,hs.h)*.78);rf.rotation.y=Math.PI/4;rf.scale.z=rf.scale.x*hs.h/hs.w;
  const fz=hs.h/2+.02;mesh(RG.box,doorM,g,0,.7,fz,.8,1.4,.06);for(let k=-1;k<=1;k+=2){const wn=mesh(FXG.plane,winM,g,k*Math.min(hs.w/2-.7,1.6),1.5,fz+.01,.45,.55);}
  mesh(RG.box,M.woodD,g,0,hh+.05,0,hs.w+.2,.15,hs.h+.2);if(chance(.6))mesh(RG.box,M.stoneD,g,hs.w*.25,hh+1.4,-hs.h*.15,.4,1.2,.4);
  z.group.add(g);z.lights.push({x:hs.x+hs.w/2,y:1.6,z:hs.y+hs.h+.6,c:0xffb050,i:.9,r:5,fl:1});});
 // lanterns
 [[14,14],[46,14],[14,38],[46,38],[22,12],[38,12],[22,40],[38,40],[10,26],[50,26]].forEach(([x,y])=>{const g=new THREE.Group();g.position.set(x,0,y);mesh(RG.cyl,M.metal,g,0,1.2,0,.05,2.4,.05);mesh(RG.box,M.metal,g,0,2.45,0,.3,.08,.3);
  mesh(RG.box,new THREE.MeshBasicMaterial({color:0xffc070}),g,0,2.25,0,.18,.28,.18);z.group.add(g);z.lights.push({x,y:2.3,z:y,c:0xffb060,i:1.5,r:7,fl:1});});
 // central bonfire
 const cf=new THREE.Group();cf.position.set(30,0,26);for(let i=0;i<6;i++){const l=mesh(RG.cyl,M.woodD,cf,0,.12,0,.08,1,.08);l.rotation.set(Math.PI/2,i*1.05,0);}
 for(let i=0;i<10;i++){const a=i/10*6.28;mesh(RG.sph,M.stoneD,cf,Math.cos(a)*.8,.06,Math.sin(a)*.8,.18,.12,.18);}z.group.add(cf);
 z.lights.push({x:30,y:1.2,z:26,c:0xff8a30,i:3.4,r:12,fl:1});z.emit.push({x:30,y:.3,z:26,k:'fire',a:0});
 decal(TEX.rune,30,26,10.5,0x806040,.32,1e9,false,z);
 // stalls & props
 [[20,19,0x6a2a1a],[40,19,0x1a4a3a],[20,33,0x3a1a4a],[40,33,0x5a4a1a]].forEach(([x,y,c])=>{const g=new THREE.Group();g.position.set(x,0,y);const cl=mkMat(c,{ds:1});
  for(const[a,b] of [[-1,-.6],[1,-.6],[-1,.6],[1,.6]])mesh(RG.cyl,M.woodD,g,a,1,b,.05,2,.05);const aw=mesh(RG.box,cl,g,0,2.05,0,2.3,.06,1.5);aw.rotation.x=.12;mesh(RG.box,M.wood,g,0,.5,.5,2,.9,.4);z.group.add(g);});
 const anv=propMesh('anvil',z,21.5,17.4);z.lights.push({x:19,y:.8,z:17,c:0xff5010,i:1.8,r:5,fl:1});z.emit.push({x:19,y:.6,z:17,k:'flame',c:[1,.4,.1],a:0});
 const cau=new THREE.Group();cau.position.set(41.5,0,17.6);mesh(RG.sph,M.metal,cau,0,.4,0,.45,.4,.45);mesh(RG.cyl,new THREE.MeshBasicMaterial({color:0x60ff90}),cau,0,.72,0,.38,.02,.38);z.group.add(cau);z.lights.push({x:41.5,y:1,z:17.6,c:0x60ff90,i:1.2,r:4});
 for(let i=0;i<10;i++){const x=R(6,54),y=R(6,46);if(dist(x,y,30,26)>9&&cellAt(z,Math.floor(x),Math.floor(y))===0)propMesh(pick(['crate','barrel','bones']),z,x,y);}
 // banners on city walls
 for(let i=0;i<8;i++){const x=RI(6,54);propMesh('banner',z,x+.5,2.5,0,-1);}
 // npcs
 const npcP={smith:[20,17.5],alch:[40,17.5],occ:[20,34.5],gam:[40,34.5],stab:[50,31]};
 for(const k in NPCS){const N=NPCS[k],[x,y]=npcP[k];const rig=buildRig({rig:'hum',col:N.col,skin:N.skin,eye:0x222222,hood:k==='occ'?0x2a1240:null,cloak:k==='occ'?0x2a1240:k==='stab'?0x4a3a22:null,pads:k==='smith'?0x5a5a60:null,wpn:k==='smith'?'hammer':k==='occ'?'staff':null});
  rig.root.position.set(x,0,y);rig.yaw.rotation.y=Math.atan2(30-x,26-y);z.group.add(rig.root);z.anim.push({t:'npc',r:rig});
  z.inter.push({kind:'npc',npc:k,x,z:y,r:2.2,label:N.n,act:()=>openNpc(k)});z.labels.push({x,y:2.3,z:y,t:N.n,sub:N.d});}
 // stable: fence + displayed mounts
 for(let x=46;x<56;x+=1.1){mesh(RG.box,M.wood,z.group,x,.55,28.2,.08,1.1,.08);}mesh(RG.box,M.wood,z.group,51,.8,28.2,10,.07,.07);
 Object.keys(MOUNTS).forEach((k,i)=>{const r=buildMount(k);r.root.position.set(47.5+i*2.6,0,34.5);r.yaw.rotation.y=Math.PI;z.group.add(r.root);z.anim.push({t:'npc',r});});
 // stash, waypoint, tier, device
 const st=chestMesh(false);st.position.set(26,0,17);st.scale.setScalar(1.3);z.group.add(st);z.inter.push({kind:'stash',x:26,z:17,r:1.8,label:'Sandık',act:()=>openNpc('stash')});z.labels.push({x:26,y:1.2,z:17,t:'Sandık'});
 const wp=new THREE.Group();wp.position.set(34,0,17);mesh(new THREE.CylinderGeometry(.25,.4,2.4,5),M.stone,wp,0,1.2,0);const cr=mesh(RG.oct,mkMat(0xf0c890,{e:0xd08a40,ei:1.5}),wp,0,2.65,0,.22,.35,.22);z.anim.push({t:'spin',o:cr});z.group.add(wp);
 z.lights.push({x:34,y:2.6,z:17,c:0xffb060,i:1.4,r:6});z.inter.push({kind:'wp',x:34,z:17,r:1.8,label:'Geçit Taşı',act:()=>openNpc('wp')});z.labels.push({x:34,y:3.2,z:17,t:'Geçit Taşı',sub:'Bölgelere yolculuk'});
 const al=new THREE.Group();al.position.set(24,0,35.5);mesh(RG.box,M.stoneD,al,0,.45,0,1.1,.9,.7);mesh(RG.sph,M.bone,al,0,1.05,0,.16,.18,.17);const af=mesh(RG.cone,new THREE.MeshBasicMaterial({color:0xff3020}),al,.35,1.1,0,.08,.25,.08);z.anim.push({t:'flame',o:af,p:1});z.group.add(al);
 z.lights.push({x:24,y:1.3,z:35.5,c:0xff3020,i:1.3,r:5});z.inter.push({kind:'tier',x:24,z:35.5,r:1.8,label:'Kademe Sunağı',act:()=>openNpc('tier')});z.labels.push({x:24,y:1.9,z:35.5,t:'Dünya Kademesi'});
 const md=new THREE.Group();md.position.set(36,0,35.5);mesh(RG.cyl,M.stoneD,md,0,.08,0,1.6,.16,1.6);for(let i=0;i<4;i++){const a=i/4*6.28+.78;mesh(new THREE.CylinderGeometry(.1,.16,1,4),M.stone,md,Math.cos(a)*1.4,.5,Math.sin(a)*1.4);}
 const mr=new THREE.Mesh(FXG.plane,M.rune.clone());mr.material.color.setHex(0xd8c090);mr.rotation.x=-Math.PI/2;mr.position.y=.18;mr.scale.setScalar(2.6);md.add(mr);z.anim.push({t:'rot',o:mr});z.group.add(md);
 const deviceLabel={x:36,y:1.4,z:35.5,t:'Harita Cihazı'};
 z.inter.push({kind:'device',x:36,z:35.5,r:2.2,label:'Harita Cihazı',act:()=>openNpc('device'),stationVisual:md,stationLabel:deviceLabel});z.labels.push(deviceLabel);
 // preview pedestal
 const pd=new THREE.Group();pd.position.set(30,0,20.5);mesh(RG.cyl,M.stoneD,pd,0,.12,0,1.1,.24,1.1);mesh(RG.cyl,M.stone,pd,0,.28,0,.9,.1,.9);z.group.add(pd);
}
function addExit(z,x,y,kind){const col=kind==='town'||kind==='back'?0xffa040:0xd8cdb4;const g=makePortal(col,kind==='exit'||kind==='bossexit');g.position.set(x,0,y);z.group.add(g);z.anim.push({t:'portal',g});
 z.lights.push({x,y:1.2,z:y,c:col,i:1.8,r:7});z.emit.push({x,y:1.05,z:y,k:'portal',c:hexArr(col),a:0});
 const lab={exit:'Alt kata in',mapboss:'',town:'Kasabaya dön',back:'Mahzene dön',bossexit:'Devam et'}[kind];
 const it={kind:'portal',pk:kind,x,z:y,r:1.7,label:lab,g,act:()=>portalAct(kind)};if(kind==='mapboss'){it.hidden=true;g.visible=false;}z.inter.push(it);return it;}
function addShrine(z,x,y){const k=pick(Object.keys(SHRINES)),sh=SHRINES[k],g=shrineMesh(sh);g.position.set(x,0,y);z.group.add(g);z.anim.push({t:'shrine',g});
 const L={x,y:1.4,z:y,c:sh.c,i:1.6,r:6};z.lights.push(L);z.inter.push({kind:'shrine',sk:k,x,z:y,r:1.7,label:sh.n,g,L,act:function(){useShrine(this);}});}
function addChest(z,x,y,cursed){const g=chestMesh(cursed);g.position.set(x,0,y);g.rotation.y=R(-.4,.4);z.group.add(g);
 if(cursed){const rn=new THREE.Mesh(FXG.plane,propMats().rune.clone());rn.material.color.setHex(0xff2020);rn.material.opacity=.5;rn.rotation.x=-Math.PI/2;rn.position.set(x,.03,y);rn.scale.setScalar(3);z.group.add(rn);z.anim.push({t:'rot',o:rn});z.lights.push({x,y:.8,z:y,c:0xff2020,i:1,r:5});}
 z.inter.push({kind:cursed?'cchest':'chest',x,z:y,r:1.6,label:cursed?'Lanetli Sandık':'Sandığı aç',g,act:function(){cursed?startCursed(this):openChest(this);}});}
function addBreach(z,x,y){const g=new THREE.Group();g.position.set(x,0,y);const hm=mkMat(0x40104a,{e:0xa030d0,ei:1.2});
 for(let i=0;i<5;i++){const f=mesh(RG.cone,hm,g,Math.cos(i*1.25)*.15,.5,Math.sin(i*1.25)*.15,.06,.9,.06);f.rotation.set(Math.sin(i)*.4,0,Math.cos(i)*.4);}
 mesh(RG.sph,new THREE.MeshBasicMaterial({color:0xd070ff}),g,0,.25,0,.18);z.group.add(g);z.lights.push({x,y:1,z:y,c:0xb050ff,i:1.6,r:6});z.emit.push({x,y:.6,z:y,k:'breach',a:0});
 z.inter.push({kind:'breach',x,z:y,r:1.7,label:'Yarığa dokun',g,act:function(){startBreach(this);}});}

/* ---------- tiles ---------- */
const ACTMAT={};
function actMats(a){if(ACTMAT[a])return ACTMAT[a];const A=a==='town'?TOWNPAL:ACTS[a],sd=(a==='town'?9:a)*10;
 const f1=A.outdoor?grassTex(Object.assign({seed:sd+1},A.floor)):stoneTex(Object.assign({seed:sd+1},A.floor)),f2=A.outdoor?grassTex(Object.assign({seed:sd+2},A.floor2)):stoneTex(Object.assign({seed:sd+2},A.floor2)),w=brickTex(Object.assign({seed:sd+3},A.wall));
 const SM=HIGH?THREE.MeshStandardMaterial:THREE.MeshPhongMaterial,sp=HIGH?{roughness:.9}:{shininess:6,specular:0x111111};
 const fm=t=>{const m=new SM(Object.assign({map:t.map,bumpMap:t.bump,bumpScale:HIGH?.045:.6},sp));if(t.em){m.emissiveMap=t.em;m.emissive=new THREE.Color(0xffffff);m.emissiveIntensity=1.1;}return m;};
 ACTMAT[a]={floor:[fm(f1),fm(f2)],wall:new SM(Object.assign({map:w.map,bumpMap:w.bump,bumpScale:HIGH?.05:.7},sp)),cap:new SM(Object.assign({map:w.map,color:0xd8ccc0,emissive:0x1a1410},sp))};return ACTMAT[a];}
const nearOpen=(z,x,y)=>{for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const c=cellAt(z,x+a,y+b);if(c===0||c===2)if(!(a===0&&b===0))return true;}return false;};
function buildTiles(z){const M=actMats(z.kind==='town'?'town':z.act),W=z.W,H=z.H;const fl=[[],[],[],[]],wl=[];const MG=(z.gr9||z.tr9)?actMats(2):null;
 const OUT=z.kind!=='town'&&ACTS[z.act]&&ACTS[z.act].outdoor,trees=[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,c=z.grid[i];if(c===0)fl[(MG&&z.gr9&&z.gr9[i]?2:0)+(hash2(x,y,z.id)<.68?0:1)].push([x,y]);else if(c===1&&!(z.bld&&z.bld.has(i))){const OC=z.tr9?z.tr9[i]:OUT;if(OC&&!z.pil.has(i)){if(nearOpen2(z,x,y,3))trees.push([x,y]);}else if(nearOpen(z,x,y))wl.push([x,y]);}}
 const m=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(),p=new THREE.Vector3(),c=new THREE.Color(),Y=new THREE.Vector3(0,1,0);
 const warm=(x,y)=>{let w=0;for(const l of z.lights){const d=dist(l.x,l.z,x,y);if(d<4.5)w+=(1-d/4.5)*.6;}return Math.min(1,w);};
 const fg=new THREE.BoxGeometry(1,.6,1);
 fl.forEach((arr,v)=>{if(!arr.length)return;const im=new THREE.InstancedMesh(fg,v>=2?MG.floor[v-2]:M.floor[v],arr.length);arr.forEach(([x,y],k)=>{q.setFromAxisAngle(Y,RI(0,3)*Math.PI/2);p.set(x+.5,-.3+R(-.012,.012),y+.5);s.set(1,1,1);m.compose(p,q,s);im.setMatrixAt(k,m);
  const w=warm(x+.5,y+.5),b=R(.82,1.04);c.setRGB(b*(1+w*.5),b*(1+w*.22),b*(1+w*.02));im.setColorAt(k,c);});z.group.add(im);});
 // Kapalı mahzenlerde duvar gövdesi koyu, üst taşları soğuk gri.
 // Mevcut örnek renkleri kullanılır, tohum ve hücre boyutları korunur.
 const crypt=z.kind==='dungeon'&&!OUT;
 const wim=new THREE.InstancedMesh(RG.box,M.wall,wl.length),cim=new THREE.InstancedMesh(RG.box,M.cap,wl.length);
 wl.forEach(([x,y],k)=>{const pl=z.pil.has(y*W+x),h=pl?2.6:(z.kind==='town'||(z.hs9&&z.hs9.has(y*W+x))?R(2.2,2.6)+(x%3===0?.4:0):R(.95,1.4)),sw=pl?.78:1;q.identity();p.set(x+.5,h/2-.05,y+.5);s.set(sw,h,sw);m.compose(p,q,s);wim.setMatrixAt(k,m);
  const w=warm(x+.5,y+.5),b=R(.75,1.05);c.setRGB(b*(1+w*.45),b*(1+w*.2),b);if(crypt)c.multiplyScalar(.53);wim.setColorAt(k,c);p.set(x+.5,h,y+.5);s.set(sw+.08,.1,sw+.08);m.compose(p,q,s);cim.setMatrixAt(k,m);if(crypt)c.setRGB(b*(.39+w*.22),b*(.43+w*.12),b*.56);cim.setColorAt(k,c);});
 z.group.add(wim,cim);
 if(trees.length){const tr=new THREE.InstancedMesh(new THREE.CylinderGeometry(.12,.2,1,6),mkMat(0x3a2a1c),trees.length),fo1=new THREE.InstancedMesh(new THREE.ConeGeometry(1,1,7),mkMat(0x2a4a2a,{r:.95}),trees.length),fo2=new THREE.InstancedMesh(new THREE.ConeGeometry(1,1,7),mkMat(0x325a30,{r:.95}),trees.length);
  const rk=[];trees.forEach(([x,y],k)=>{const near=nearOpen(z,x,y);const isRock=near&&hash2(x,y,7)<.22;const ox=R(-.3,.3),oz=R(-.3,.3);const h=isRock?0:R(2.4,4.4)*(near?.6:1);
   q.setFromAxisAngle(Y,R(0,6));p.set(x+.5+ox,h*.25,y+.5+oz);s.set(1,isRock?.001:h*.5,1);m.compose(p,q,s);tr.setMatrixAt(k,m);
   const fw=R(.9,1.4);p.set(x+.5+ox,isRock?-5:h*.55,y+.5+oz);s.set(fw,h*.6,fw);m.compose(p,q,s);fo1.setMatrixAt(k,m);p.set(x+.5+ox,isRock?-5:h*.85,y+.5+oz);s.set(fw*.7,h*.45,fw*.7);m.compose(p,q,s);fo2.setMatrixAt(k,m);
   const v=R(.75,1.15);c.setRGB(v,v*R(.9,1.1),v*.9);fo1.setColorAt(k,c);fo2.setColorAt(k,c);if(isRock)rk.push([x+.5+ox,y+.5+oz]);});
  z.group.add(tr,fo1,fo2);
  if(rk.length){const ri=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1,0),M.wall,rk.length);rk.forEach(([x,y],k)=>{q.setFromEuler(new THREE.Euler(R(0,3),R(0,3),R(0,3)));p.set(x,.3,y);const sc=R(.5,.8);s.set(sc,sc*R(.6,1),sc);m.compose(p,q,s);ri.setMatrixAt(k,m);});z.group.add(ri);}
  // grass tufts
  const tufts=[];(MG?fl[2].concat(fl[3]):fl.flat()).forEach(([x,y])=>{if(hash2(x,y,3)<.35)tufts.push([x+R(.1,.9),y+R(.1,.9)]);});
  const gi=new THREE.InstancedMesh(new THREE.ConeGeometry(.08,.35,4),mkMat(0x5a7a3a),tufts.length);tufts.forEach(([x,y],k)=>{q.setFromEuler(new THREE.Euler(R(-.3,.3),R(0,3),R(-.3,.3)));p.set(x,.12,y);s.set(1,R(.6,1.3),1);m.compose(p,q,s);gi.setMatrixAt(k,m);c.setRGB(R(.7,1.1),R(.8,1.1),R(.6,.9));gi.setColorAt(k,c);});z.group.add(gi);}
}
const nearOpen2=(z,x,y,r)=>{for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++){const c=cellAt(z,x+a,y+b);if(c===0||c===2)return true;}return false;};
function updateZoneAnim(dt){if(!Z)return;for(const a of Z.anim){switch(a.t){
 case'flick':a.o.scale.y=.06*(.8+.3*Math.sin(T*14+a.p));break;
 case'flame':{const s=1+Math.sin(T*12+a.p)*.12+Math.sin(T*29+a.p)*.06;a.o.scale.set(.15*(2-s),.4*s,.15*(2-s));break;}
 case'sway':a.o.rotation.y=Math.sin(T*.8+a.p)*.06;a.o.rotation.x=Math.sin(T*1.1+a.p)*.04;break;
 case'liquid':a.o.offset.x+=dt*a.s;a.o.offset.y+=dt*a.s*.6;break;
 case'spin':a.o.rotation.y+=dt*1.2;a.o.position.y=2.65+Math.sin(T*2)*.08;break;
 case'rot':a.o.rotation.z+=dt*.3;break;
 case'portal':{const u=a.g.userData;u.sw.rotation.z+=dt*1.6;u.sw2.rotation.z-=dt*1.1;u.rn.rotation.z+=dt*.4;u.tor.scale.setScalar(1+Math.sin(T*3)*.03);break;}
 case'shrine':{const u=a.g.userData;u.rn.rotation.z+=dt*.5;u.gl.material.opacity=a.used?.15:.7+Math.sin(T*3)*.3;break;}
 case'npc':animRig(a.r,dt,{spd:0,act:null,hurt:0,T});break;
}}
 for(const e of Z.emit){if(Math.abs(e.x-P.x)>16||Math.abs(e.z-P.z)>14)continue;e.a+=dt;
  switch(e.k){
   case'flame':while(e.a>.07/QF){e.a-=.07/QF;PA.emit(e.x+R(-.08,.08),e.y,e.z+R(-.08,.08),R(-.1,.1),R(.8,1.6),R(-.1,.1),R(.3,.6),R(.16,.3),chance(.5)?e.c:[1,.8,.4],-.5,1,-.6);if(chance(.25))PA.emit(e.x,e.y+.2,e.z,R(-.3,.3),R(1,2.5),R(-.3,.3),R(.8,1.6),.05,[1,.7,.3],-.2,.5,0);}break;
   case'fire':while(e.a>.03/QF){e.a-=.03/QF;PA.emit(e.x+R(-.3,.3),e.y,e.z+R(-.3,.3),R(-.15,.15),R(1,2),R(-.15,.15),R(.4,.8),R(.3,.55),pick(C_FIRE),-.6,1,-.5);if(chance(.2))smoke(e.x,e.y+1,e.z,1,[.06,.05,.05],.8,2);}break;
   case'portal':while(e.a>.05/QF){e.a-=.05/QF;const an=R(0,6.28);PA.emit(e.x+Math.cos(an)*.9,e.y+Math.sin(an)*.9,e.z,-Math.cos(an)*.6,-Math.sin(an)*.6,R(-.1,.1),R(.6,1),R(.06,.12),e.c,0,0,0);}break;
   case'lava':while(e.a>.12/QF){e.a-=.12/QF;PA.emit(e.x+R(-e.w,e.w),e.y,e.z+R(-e.h,e.h),R(-.2,.2),R(.5,2),R(-.2,.2),R(.6,1.4),R(.05,.12),[1,R(.3,.6),.1],-.1,.3,0);}break;
   case'mist':while(e.a>.2/QF){e.a-=.2/QF;PN.emit(e.x+R(-e.w,e.w),e.y,e.z+R(-e.h,e.h),R(-.1,.1),R(.05,.2),R(-.1,.1),R(2,4),R(.8,1.4),[.25,.45,.45],0,.2,1);}break;
   case'breach':while(e.a>.05/QF){e.a-=.05/QF;const an=R(0,6.28);PA.emit(e.x+Math.cos(an)*.6,e.y,e.z+Math.sin(an)*.6,-Math.cos(an)*.4,R(.3,1),-Math.sin(an)*.4,R(.5,1),R(.08,.16),[.8,.3,1],0,0,0);}break;
  }}
 // ambient motes near player
 if(chance(.25*QF)){const an=R(0,6.28),d=R(2,9);PA.emit(P.x+Math.cos(an)*d,R(.3,2.5),P.z+Math.sin(an)*d,R(-.1,.1),R(-.05,.15),R(-.1,.1),R(2,4),R(.025,.05),Z.act===2&&Z.kind!=='town'?[1,.5,.2]:[.8,.75,.6],0,0,0);}
}
