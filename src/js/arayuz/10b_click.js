/* ================= Diablo-style mouse control: click-to-move / attack / interact ================= */
const CLK={kind:null,tgt:null,o:null,path:null,pi:0,goal:null,repath:0,atkT:0};
let HOV=null,HOVI=null,HOVRING=null;
INP.cx=-1;INP.cy=-1;
const ASTAR10b_DIR=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.41],[1,-1,1.41],[-1,1,1.41],[-1,-1,1.41]];
// A* is synchronous and returns only copied path points. Scratch never escapes.
let astarScratch10b=null;
function astar(sx,sz,gx,gz){if(!Z?.grid||!Number.isFinite(sx)||!Number.isFinite(sz)||!Number.isFinite(gx)||!Number.isFinite(gz))return null;const W=Z.W,H=Z.H,g=Z.grid;const s0=Math.floor(sz)*W+Math.floor(sx);let goal=Math.floor(gz)*W+Math.floor(gx);
 if(sx<0||sz<0||sx>=W||sz>=H||gx<0||gz<0||gx>=W||gz>=H)return null;
 if(g[goal]!==0){let best=-1,bd=99;const cx=Math.floor(gx),cz=Math.floor(gz);for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++){const x=cx+dx,z=cz+dz;if(x<0||z<0||x>=W||z>=H)continue;const k=z*W+x;if(g[k]===0){const d=Math.hypot(dx,dz);if(d<bd){bd=d;best=k;}}}if(best<0)return null;goal=best;}
 if(s0===goal)return[{x:gx,z:gz}];
 const N=W*H;if(!astarScratch10b||astarScratch10b.gs.length!==N)astarScratch10b={gs:new Float32Array(N),from:new Int32Array(N),closed:new Uint8Array(N),fs:new Float32Array(N),open:[],touched:[]};
 const {gs,from,closed,fs,open,touched}=astarScratch10b;
 if(!astarScratch10b.ready||touched.length*16>N){gs.fill(1e9);from.fill(-1);closed.fill(0);astarScratch10b.ready=true;}
 else for(let j=0;j<touched.length;j++){const k=touched[j];gs[k]=1e9;from[k]=-1;closed[k]=0;}
 touched.length=1;touched[0]=s0;open.length=1;open[0]=s0;gs[s0]=0;const gxC=goal%W,gzC=(goal/W)|0;
 const hf=k=>{const dx=Math.abs(k%W-gxC),dz=Math.abs(((k/W)|0)-gzC);return Math.max(dx,dz)+.41*Math.min(dx,dz);};fs[s0]=hf(s0);let it=0;
 while(open.length&&it++<6000){let bi=0,bf=fs[open[0]];for(let i=1;i<open.length;i++){const f=fs[open[i]];if(f<bf){bi=i;bf=f;}}const c=open[bi];open[bi]=open[open.length-1];open.pop();if(c===goal)break;if(closed[c])continue;closed[c]=1;
  const cx=c%W,cz=(c/W)|0;for(const[dx,dz,w]of ASTAR10b_DIR){const x=cx+dx,z=cz+dz;if(x<0||z<0||x>=W||z>=H)continue;const k=z*W+x;if(g[k]!==0||closed[k])continue;if(dx&&dz&&(g[cz*W+x]!==0||g[z*W+cx]!==0))continue;
   const ng=gs[c]+w;if(ng<gs[k]){if(gs[k]===1e9)touched.push(k);gs[k]=ng;from[k]=c;fs[k]=ng+hf(k);open.push(k);}}}
 if(from[goal]<0)return null;const pts=[];for(let k=goal;k!==s0&&k>=0;k=from[k])pts.push({x:k%W+.5,z:((k/W)|0)+.5});pts.reverse();
 if(g[Math.floor(gz)*W+Math.floor(gx)]===0)pts[pts.length-1]={x:gx,z:gz};
 const out=[];let ax=sx,az=sz,i=0;while(i<pts.length){let j=pts.length-1;while(j>i&&!walkLine(ax,az,pts[j].x,pts[j].z))j--;out.push(pts[j]);ax=pts[j].x;az=pts[j].z;i=j+1;}return out;}
function walkLine(ax,az,bx,bz){if(!Number.isFinite(ax)||!Number.isFinite(az)||!Number.isFinite(bx)||!Number.isFinite(bz))return false;const d=dist(ax,az,bx,bz),n=Math.ceil(d/.25);for(let i=1;i<=n;i++){const t=i/n;if(blocked(lerp(ax,bx,t),lerp(az,bz,t),.3))return false;}return true;}
// Click-only destination safety; shared A* also rejects invalid coordinates.
function clickPath10b(x,z){
 if(!Z?.grid||!Number.isFinite(x)||!Number.isFinite(z)||!Number.isFinite(P.x)||!Number.isFinite(P.z)||x<0||z<0||x>=Z.W||z>=Z.H||P.x<0||P.z<0||P.x>=Z.W||P.z>=Z.H)return null;
 const path=astar(P.x,P.z,x,z);if(!path?.length)return null;
 const end=path[path.length-1];if(!blocked(end.x,end.z,.3))return path;
 // A same-cell shortcut or a fractional point beside a wall can end inside collision.
 // Resolve that single invalid destination to a walkable cell center, not the raw click.
 const cx=Math.floor(end.x)+.5,cz=Math.floor(end.z)+.5;
 if(!blocked(cx,cz,.3)){const safe=astar(P.x,P.z,cx,cz);if(safe?.length)return safe;}
 let bx=0,bz=0,best=Infinity;
 for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++){
  const tx=Math.floor(x)+dx+.5,tz=Math.floor(z)+dz+.5;
  if(tx<0||tz<0||tx>=Z.W||tz>=Z.H||blocked(tx,tz,.3))continue;
  const d=(tx-x)**2+(tz-z)**2;if(d<best){best=d;bx=tx;bz=tz;}
 }
 if(best===Infinity)return null;
 const safe=astar(P.x,P.z,bx,bz);return safe?.length&&!blocked(safe[safe.length-1].x,safe[safe.length-1].z,.3)?safe:null;
}
function setGoal(x,z){CLK.goal={x,z};CLK.path=clickPath10b(x,z);CLK.pi=0;CLK.repath=.28;}
function clearClick10b(){
 CLK.kind=null;CLK.tgt=null;CLK.o=null;CLK.path=null;CLK.pi=0;CLK.goal=null;CLK.manualGoal=null;
 INP.auto0=false;INP.lockE=null;
}
function manualClick10b(){return CLK.kind==='enemy'||CLK.kind==='inter'||CLK.kind==='ground'||CLK.kind==='move'&&!!CLK.goal&&CLK.manualGoal===CLK.goal;}
function interruptClick10b(all){if(all||manualClick10b())clearClick10b();INP.mDown=INP.rDown=INP.forceAtk=false;clearHoverClick();}
function basicRange(){const k=P.load[0];const s=k&&SKILLS[k];if(!s)return 1.8;if(['proj','chain','rain','ground','curse','totem','trap','summon','orbit'].includes(s.a))return 9;if(s.a==='line')return (s.p&&s.p.len||4)*.8;if(s.a==='cone')return (s.p&&s.p.r||4)*.85;return Math.max(1.5,(s.p&&s.p.r||2)*.8);}
function clickWorld(e){INP.forceAtk=e.shiftKey;if(e.shiftKey){clearClick10b();return;}
 if(HOV&&!HOV.dead&&!HOV.gone&&!HOV.hidden&&!HOV.ally){CLK.kind='enemy';CLK.tgt=HOV;CLK.path=null;CLK.repath=0;CLK.atkT=0;return;}
 if(HOVI&&!HOVI.used&&!HOVI.hidden){CLK.kind='inter';CLK.o=HOVI;setGoal(HOVI.x,HOVI.z);return;}
 CLK.kind='move';setGoal(INP.mw.x,INP.mw.z);CLK.manualGoal=CLK.goal;
 if(CLK.path?.length){const end=CLK.path[CLK.path.length-1];ringFx(end.x,end.z,0xffd080,.12,.55,.35);}
}
function walkToGround(o){if(!o||!Z?.ground.includes(o))return;CLK.kind='ground';CLK.o=o;setGoal(o.x,o.z);}
function clickSteer(dt){INP.auto0=false;INP.lockE=null;if(!CLK.kind)return null;
 if(PANEL&&manualClick10b()){interruptClick10b(false);return null;}
 const mouseMove=CLK.kind==='move'&&!!CLK.goal&&CLK.manualGoal===CLK.goal;
 if(mouseMove&&INP.mDown&&!INP.forceAtk){
  CLK.repath-=dt;if(CLK.repath<=0){
   const changed=!Number.isFinite(CLK.goal.x)||!Number.isFinite(CLK.goal.z)||(INP.mw.x-CLK.goal.x)**2+(INP.mw.z-CLK.goal.z)**2>.0225;
   // A boss barrier can change the live grid. Only probe the immediate next step
   // if a stored path is still running; an unchanged clear path needs no A*.
   const w=CLK.path?.[CLK.pi],d=w?dist(w.x,w.z,P.x,P.z):0,step=d>0?Math.min(1,.45/d):0;
   const obstructed=step>0&&blocked(lerp(P.x,w.x,step),lerp(P.z,w.z,step),.3);
   if((changed||obstructed)&&dist(INP.mw.x,INP.mw.z,P.x,P.z)>.6){setGoal(INP.mw.x,INP.mw.z);CLK.manualGoal=CLK.goal;}
   else CLK.repath=.28;
  }
 }
 if(CLK.kind==='enemy'){const e=CLK.tgt;if(!e||e.dead||e.gone||e.hidden||e.ally||!Z.enemies.includes(e)){clearClick10b();return null;}INP.lockE=e;const d=dist(e.x,e.z,P.x,P.z),rng=basicRange()+(e.r||.4);
  if(d<=rng&&(rng<3||losClear(P.x,P.z,e.x,e.z))){if(INP.mDown||CLK.atkT<.35){INP.auto0=true;CLK.atkT+=dt;}else CLK.kind=null;P.face=Math.atan2(e.x-P.x,e.z-P.z);return null;}
  // A failed path must not trigger A* on every simulation tick.
  CLK.repath-=dt;if(CLK.repath<=0){CLK.path=clickPath10b(e.x,e.z);CLK.pi=0;CLK.repath=.35;}
 }
 if(CLK.kind==='inter'){const o=CLK.o;if(!o||o.used||o.hidden||!Z.inter.includes(o)){clearClick10b();return null;}if(o.well21?wellNear21(P.x,P.z):dist(o.x,o.z,P.x,P.z)<Math.max(1.2,(o.r||1.6)*.85)){clearClick10b();try{o.act();}catch(e){}return null;}}
 if(CLK.kind==='ground'){const o=CLK.o;if(!o||!Z.ground.includes(o)){clearClick10b();return null;}if(dist(o.x,o.z,P.x,P.z)<1.1){clearClick10b();pickup(o,true);return null;}}
 const p=CLK.path;
 if(p&&CLK.pi<p.length){
  let w=p[CLK.pi];if(dist(w.x,w.z,P.x,P.z)<.32){CLK.pi++;if(CLK.pi<p.length)w=p[CLK.pi];else w=null;}
  if(w){const dx=w.x-P.x,dz=w.z-P.z,l=Math.hypot(dx,dz)||1;return[dx/l,dz/l];}
 }
 // Never push into the raw target when the path is impossible or its safe end reached.
 // A held manual pointer may supply a new destination; an actively chased enemy may move.
 if(CLK.kind==='enemy'){if(!p&&!INP.mDown)clearClick10b();return null;}
 if(!mouseMove||!INP.mDown)clearClick10b();
 return null;
}
/* hover pick in screen space; numeric coordinates are copied before any second projection. */
const hoverProjection10b=[0,0,false];let hoverSurface10b=true;
// A pointer in HUD/panels or outside the window must not select the world through them.
function hoverSurfaceEvent10b(e){if(e.pointerType==='mouse'&&e.target?.nodeType===1){const on=e.target.id==='touch'||!!e.target.closest?.('#touch');if(on!==hoverSurface10b){hoverSurface10b=on;if(!on)clearHoverClick();}}}
addEventListener('pointermove',hoverSurfaceEvent10b,true);addEventListener('pointerdown',hoverSurfaceEvent10b,true);
addEventListener('pointerout',e=>{if(e.pointerType==='mouse'&&!e.relatedTarget){hoverSurface10b=false;clearHoverClick();}},true);
function clearHoverClick(){HOV=null;HOVI=null;if(HOVRING)HOVRING.visible=false;setCur('');}
function hoverUpdate(){HOV=null;HOVI=null;if(!hoverSurface10b||!INP.mouse||INP.cx<0||PANEL||MODE!=='play'||!Z||!P||P.dead){clearHoverClick();return;}
 let bd=1e9;for(const e of Z.enemies){if(e.dead||e.gone||e.hidden||e.ally)continue;if(dist(e.x,e.z,P.x,P.z)>22)continue;const h=(e.d&&e.d.sc||1)*(e.boss?1.4:.9);toScreen(e.x,h,e.z,hoverProjection10b);const sx=hoverProjection10b[0],sy=hoverProjection10b[1];if(!hoverProjection10b[2])continue;
  const rad=Math.max(26,46*(e.d&&e.d.sc||1)*(e.boss?1.6:1));const d=Math.hypot(sx-INP.cx,(sy-INP.cy)*.8);if(d<rad&&d<bd){bd=d;HOV=e;}}
 if(!HOV){for(const it of Z.inter){if(it.used||it.hidden)continue;if(dist(it.x,it.z,P.x,P.z)>20)continue;toScreen(it.well21?K21.cx:it.x,it.well21?.98:.8,it.well21?K21.cz:it.z,hoverProjection10b);const sx=hoverProjection10b[0],sy=hoverProjection10b[1];if(!hoverProjection10b[2])continue;
  const dx=sx-INP.cx,dy=sy-INP.cy;
  if(it.well21){
   toScreen(K21.cx+3.6,.98,K21.cz,hoverProjection10b);const rx=clamp(Math.abs(hoverProjection10b[0]-sx),33,92),d=Math.hypot(dx,dy*1.6);
   if(d<rx&&d<bd){bd=d;HOVI=it;}
  }else{const d=Math.hypot(dx,dy);if(d<44&&d<bd){bd=d;HOVI=it;}}}}
 setCur(HOV?'atk':HOVI?'use':'');
 const t=HOV||(CLK.kind==='enemy'&&CLK.tgt&&!CLK.tgt.dead&&!CLK.tgt.gone&&!CLK.tgt.hidden&&!CLK.tgt.ally&&Z.enemies.includes(CLK.tgt)?CLK.tgt:null);if(!t&&!HOVRING)return;
 if(!HOVRING){HOVRING=new THREE.Mesh(new THREE.RingGeometry(.78,1,40),new THREE.MeshBasicMaterial({color:0xff3a20,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));HOVRING.rotation.x=-Math.PI/2;HOVRING.renderOrder=5;scene.add(HOVRING);}
 HOVRING.visible=!!t;if(t){HOVRING.position.set(t.x,.05,t.z);const r=(t.r||.45)*1.5+.15+Math.sin(T*8)*.04;HOVRING.scale.setScalar(r);HOVRING.material.color.setHex(t.rar===3?0xff7a20:t.rar===2?0xffd040:0xff3a20);}}
let CURK=null;function setCur(k){if(CURK===k)return;CURK=k;document.body.classList.toggle('cur-atk',k==='atk');document.body.classList.toggle('cur-use',k==='use');}

// Native panel/zone transitions are explicit cancellation boundaries; an intentionally
// plotted map itinerary survives ordinary panel toggles, but never a new zone.
{const _sz=switchZone;switchZone=function(){interruptClick10b(true);return _sz.apply(this,arguments);};}
{const _op=openPanel;openPanel=function(){interruptClick10b(false);return _op.apply(this,arguments);};}
{const _m=modal;modal=function(){interruptClick10b(false);return _m.apply(this,arguments);};}
