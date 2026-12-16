/* #14 · Protected solo Mahzen 1: Kül Şapeli's existing side brazier. */
export function patchChapelBrazier14(s){
 const edit=(a,b)=>{if(s.split(a).length!==2)throw Error('Chapel brazier anchor mismatch');s=s.replace(a,()=>b);};
 const oldEnd=" z.group.add(g);z.lights.push({x,y:1.3,z:y,c:col,i:2.2,r:8.5,fl:1});z.emit.push({x,y:1.05,z:y,k:'flame',c:hexArr(col),a:0});}";
 edit(oldEnd,` z.group.add(g);const light={x,y:1.3,z:y,c:col,i:2.2,r:8.5,fl:1},emit={x,y:1.05,z:y,k:'flame',c:hexArr(col),a:0};
 z.lights.push(light);z.emit.push(emit);return {g,f,light,emit};}`);
 const start='function brk557(z,kind,x,y){';
 edit(start,`const ASHCOAL14=(()=>{
 const CELL=254,ix=18,iz=39,x=18.5,y=39.5,duration=2400;
 let live=null;
 const solo=()=>!NET.on&&!NET.cosm&&!NET.tg;
 function valid(z,room){
  return z?.hand557===1&&realFloor(z)&&!z.boss&&!z.mid&&!z.lordArena&&z.floor===1&&room?.k557==='f'&&solo()&&
   !DIN457.camps(z).some(o=>o.r===room);
 }
 function refresh(z){
  z.coal14Rev=(z.coal14Rev||0)+1;
  if(z!==Z)return;
  flowT=0;
  const g=CLK.goal;
  if(g&&CLK.path&&(CLK.kind==='move'||CLK.kind==='inter'||CLK.kind==='ground')){
   try{CLK.path=astar(P.x,P.z,g.x,g.z);}catch(_){CLK.path=null;}
   CLK.pi=0;CLK.repath=0;
  }
 }
 function clear(q){
  clearTimeout(q.timer);
  if(q.grid&&q.z.grid===q.grid&&q.grid[q.i]===CELL){q.grid[q.i]=0;refresh(q.z);}
  q.embers?.removeFromParent();q.mat?.dispose();
  q.g.rotation.z=-1.32;q.g.position.y=.05;
  if(live===q)live=null;
 }
 function protectedCell(z,b){
  const r=b.room,i=iz*z.W+ix;
  if(ix<=r.x||ix>=r.x+r.w-1||iz<=r.y||iz>=r.y+r.h-1||z.grid[i]!==0)return false;
  for(const it of z.inter)if(it!==b.it&&!it.used&&!it.hidden&&Math.hypot(it.x-x,it.z-y)<2)return false;
  const touches=(a,r=.55)=>a&&!a.dead&&!a.gone&&a.x+r>ix&&a.x-r<ix+1&&a.z+r>iz&&a.z-r<iz+1;
  if(touches(P)||z.enemies.some(e=>touches(e,Math.max(.55,e.r||0)))||
     z.allies?.some(e=>touches(e,Math.max(.55,e.r||0))))return false;
  // In a 3x3 block, every walkable neighbor that used the center must still
  // join every other through existing floor. This preserves arbitrary
  // entry-to-exit routes without running an entire zone BFS on interaction.
  const cuts=new Set([i]),adj=[[1,0],[-1,0],[0,1],[0,-1]];
  const via=adj.filter(([a,c])=>sealLine57(z,null,x,y,x+a,y+c,.34));
  if(via.length<2)return true;
  const q=[via[0]],seen=new Set([via[0][0]+3*via[0][1]]);
  for(let j=0;j<q.length;j++){
   const [a,c]=q[j];
   for(const [da,dc] of adj){
    const na=a+da,nc=c+dc,k=na+3*nc;
    if(Math.abs(na)>1||Math.abs(nc)>1||(!na&&!nc)||seen.has(k)||
       !sealLine57(z,cuts,x+a,y+c,x+na,y+nc,.34))continue;
    seen.add(k);q.push([na,nc]);
   }
  }
  return via.every(([a,c])=>seen.has(a+3*c));
 }
 function spill(q){
  q.embers=new THREE.Group();q.embers.position.set(x,.048,y);q.mat=new THREE.MeshBasicMaterial({color:0xde682f,transparent:true,opacity:.85,depthWrite:false});
  // Limned edge and small low-glowing pieces, not another combat AoE.
  const ash=propMats().coal;
  mesh(RG.cyl,ash,q.embers,0,0,0,.47,.042,.47);
  for(let i=0;i<6;i++){
   const a=i*2.4,r=.10+i*.047;
   const m=mesh(RG.oct,q.mat,q.embers,Math.cos(a)*r,.02+i%2*.045,Math.sin(a)*r,.07+i*.012,.08,.085);
   m.rotation.y=a;
  }
  q.z.group.add(q.embers);
 }
 function use(z,b){
  if(b.it.used||Z!==z||MODE!=='play'||!P||P.dead||!valid(z,b.room)||LOADCARD297.paused()||
     Math.hypot(P.x-b.it.x,P.z-b.it.z)>b.it.r||!losClear(P.x,P.z,b.it.x,b.it.z))return;
  b.it.used=true;
  const q={z,g:b.g,room:b.room,i:iz*z.W+ix,at:performance.now()};live=q;
  const remove=(list,item)=>{const i=list.indexOf(item);if(i>=0)list.splice(i,1);};
  b.f.visible=false;remove(z.emit,b.emit);remove(z.lights,b.light);
  if(protectedCell(z,b)){
   try{spill(q);q.grid=z.grid;q.grid[q.i]=CELL;refresh(z);}
   catch(e){q.embers?.removeFromParent();q.mat?.dispose();q.embers=q.mat=null;}
  }
  q.timer=setTimeout(()=>clear(q),duration);
  sfx('clang');
 }
 function install(z,room,b){
  if(!b||!valid(z,room))return;
  const it={kind:'chapelBrazier14',r:1.38,x:b.g.position.x,z:b.g.position.z,g:b.g,
   get hidden(){return !valid(z,room);},
   get label(){return T16('Mangalı devir','Tip the brazier');},
   act(){use(z,b);}};
  b.room=room;b.it=it;z.inter.push(it);
 }
 {const before=switchZone;switchZone=function(z){
  if(live&&Z!==z)clear(live);
  return before.apply(this,arguments);
 };}
 XTICK.push(()=>{
  const q=live;if(!q)return;
  if(q.z!==Z||P.dead||!valid(q.z,q.room)||(q.grid&&(q.z.grid!==q.grid||q.grid[q.i]!==CELL))){clear(q);return;}
  const t=performance.now()-q.at;
  if(t>=duration){clear(q);return;}
  const step=Math.min(1,t/240);
  q.g.rotation.z=-1.32*step*step;
  q.g.position.y=.05*step;
  if(q.mat)q.mat.opacity=.85-.57*(t/duration)**2;
 });
 return {install};
})();
`+start);
 const scene='addShrine(z,12.5,31.6);dc(TEX.rune,12.5,34.5,4,0x8a2a14,.25);brz(7.5,39.2);brz(17.5,39.2);';
 edit(scene,"addShrine(z,12.5,31.6);dc(TEX.rune,12.5,34.5,4,0x8a2a14,.25);brz(7.5,39.2);if(cellAt(z,17,39)===0)ASHCOAL14.install(z,Rm('f'),brazier(z,17.5,39.2,fc));");
 const water=' let zone=null,goal=null,owner=null,last=0,px=0,pz=0,points=[],halo=null;';
 edit(water,water+'let coalRev=0;');
 const changed='  const changed=zone!==Z||owner!==P||goal?.x!==g.x||goal?.z!==g.z;';
 edit(changed,'  const changed=zone!==Z||owner!==P||goal?.x!==g.x||goal?.z!==g.z||coalRev!==(Z.coal14Rev||0);');
 const assign='  zone=Z;owner=P;goal=g;px=P.x;pz=P.z;last=now+700;';
 edit(assign,assign+'coalRev=Z.coal14Rev||0;');
 return s;
}
