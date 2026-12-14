/* ================= Diablo-style mouse control: click-to-move / attack / interact ================= */
const CLK={kind:null,tgt:null,o:null,path:null,pi:0,goal:null,repath:0,atkT:0};
let HOV=null,HOVI=null,HOVRING=null;
INP.cx=-1;INP.cy=-1;
const ASTAR10b_DIR=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.41],[1,-1,1.41],[-1,1,1.41],[-1,-1,1.41]];
// A* is synchronous and returns only copied path points. Scratch never escapes.
let astarScratch10b=null;
function astar(sx,sz,gx,gz){const W=Z.W,H=Z.H,g=Z.grid;const s0=Math.floor(sz)*W+Math.floor(sx);let goal=Math.floor(gz)*W+Math.floor(gx);
 if(gx<0||gz<0||gx>=W||gz>=H)return null;
 if(g[goal]!==0){let best=-1,bd=99;const cx=Math.floor(gx),cz=Math.floor(gz);for(let dz=-3;dz<=3;dz++)for(let dx=-3;dx<=3;dx++){const x=cx+dx,z=cz+dz;if(x<0||z<0||x>=W||z>=H)continue;const k=z*W+x;if(g[k]===0){const d=Math.hypot(dx,dz);if(d<bd){bd=d;best=k;}}}if(best<0)return null;goal=best;}
 if(s0===goal)return[{x:gx,z:gz}];
 const N=W*H;if(!astarScratch10b||astarScratch10b.gs.length!==N)astarScratch10b={gs:new Float32Array(N),from:new Int32Array(N),closed:new Uint8Array(N),fs:new Float32Array(N),open:[]};
 const {gs,from,closed,fs,open}=astarScratch10b;gs.fill(1e9);from.fill(-1);closed.fill(0);open.length=1;open[0]=s0;gs[s0]=0;const gxC=goal%W,gzC=(goal/W)|0;
 const hf=k=>{const dx=Math.abs(k%W-gxC),dz=Math.abs(((k/W)|0)-gzC);return Math.max(dx,dz)+.41*Math.min(dx,dz);};fs[s0]=hf(s0);let it=0;
 while(open.length&&it++<6000){let bi=0;for(let i=1;i<open.length;i++)if(fs[open[i]]<fs[open[bi]])bi=i;const c=open[bi];open[bi]=open[open.length-1];open.pop();if(c===goal)break;if(closed[c])continue;closed[c]=1;
  const cx=c%W,cz=(c/W)|0;for(const[dx,dz,w]of ASTAR10b_DIR){const x=cx+dx,z=cz+dz;if(x<0||z<0||x>=W||z>=H)continue;const k=z*W+x;if(g[k]!==0||closed[k])continue;if(dx&&dz&&(g[cz*W+x]!==0||g[z*W+cx]!==0))continue;
   const ng=gs[c]+w;if(ng<gs[k]){gs[k]=ng;from[k]=c;fs[k]=ng+hf(k);open.push(k);}}}
 if(from[goal]<0)return null;const pts=[];for(let k=goal;k!==s0&&k>=0;k=from[k])pts.push({x:k%W+.5,z:((k/W)|0)+.5});pts.reverse();
 if(g[Math.floor(gz)*W+Math.floor(gx)]===0)pts[pts.length-1]={x:gx,z:gz};
 const out=[];let ax=sx,az=sz,i=0;while(i<pts.length){let j=pts.length-1;while(j>i&&!walkLine(ax,az,pts[j].x,pts[j].z))j--;out.push(pts[j]);ax=pts[j].x;az=pts[j].z;i=j+1;}return out;}
function walkLine(ax,az,bx,bz){const d=dist(ax,az,bx,bz),n=Math.ceil(d/.25);for(let i=1;i<=n;i++){const t=i/n;if(blocked(lerp(ax,bx,t),lerp(az,bz,t),.3))return false;}return true;}
function setGoal(x,z){CLK.goal={x,z};CLK.path=astar(P.x,P.z,x,z);CLK.pi=0;CLK.repath=.28;}
function basicRange(){const k=P.load[0];const s=k&&SKILLS[k];if(!s)return 1.8;if(['proj','chain','rain','ground','curse','totem','trap','summon','orbit'].includes(s.a))return 9;if(s.a==='line')return (s.p&&s.p.len||4)*.8;if(s.a==='cone')return (s.p&&s.p.r||4)*.85;return Math.max(1.5,(s.p&&s.p.r||2)*.8);}
function clickWorld(e){INP.forceAtk=e.shiftKey;if(e.shiftKey){CLK.kind=null;return;}
 if(HOV&&!HOV.dead){CLK.kind='enemy';CLK.tgt=HOV;CLK.path=null;CLK.repath=0;CLK.atkT=0;return;}
 if(HOVI&&!HOVI.used){CLK.kind='inter';CLK.o=HOVI;setGoal(HOVI.x,HOVI.z);return;}
 CLK.kind='move';setGoal(INP.mw.x,INP.mw.z);ringFx(INP.mw.x,INP.mw.z,0xffd080,.12,.55,.35);}
function walkToGround(o){CLK.kind='ground';CLK.o=o;setGoal(o.x,o.z);}
function clickSteer(dt){INP.auto0=false;INP.lockE=null;if(!CLK.kind)return null;
 if(CLK.kind==='move'&&INP.mDown&&!INP.forceAtk){CLK.repath-=dt;if(CLK.repath<=0){const d=dist(INP.mw.x,INP.mw.z,P.x,P.z);if(d>.6)setGoal(INP.mw.x,INP.mw.z);}}
 if(CLK.kind==='enemy'){const e=CLK.tgt;if(!e||e.dead||e.gone){CLK.kind=null;return null;}INP.lockE=e;const d=dist(e.x,e.z,P.x,P.z),rng=basicRange()+(e.r||.4);
  if(d<=rng&&(rng<3||losClear(P.x,P.z,e.x,e.z))){if(INP.mDown||CLK.atkT<.35){INP.auto0=true;CLK.atkT+=dt;}else CLK.kind=null;P.face=Math.atan2(e.x-P.x,e.z-P.z);return null;}
  CLK.repath-=dt;if(CLK.repath<=0||!CLK.path){CLK.path=astar(P.x,P.z,e.x,e.z);CLK.pi=0;CLK.repath=.35;}}
 if(CLK.kind==='inter'){const o=CLK.o;if(!o||o.used){CLK.kind=null;return null;}if(o.well21?wellNear21(P.x,P.z):dist(o.x,o.z,P.x,P.z)<Math.max(1.2,(o.r||1.6)*.85)){CLK.kind=null;try{o.act();}catch(e){}return null;}}
 if(CLK.kind==='ground'){const o=CLK.o;if(!o||Z.ground.indexOf(o)<0){CLK.kind=null;return null;}if(dist(o.x,o.z,P.x,P.z)<1.1){CLK.kind=null;pickup(o,true);return null;}}
 const p=CLK.path;let tx,tz;
 if(p&&CLK.pi<p.length){const w=p[CLK.pi];if(dist(w.x,w.z,P.x,P.z)<.32){CLK.pi++;if(CLK.pi>=p.length){if(CLK.kind==='move'&&!INP.mDown)CLK.kind=null;return null;}}const w2=p[Math.min(CLK.pi,p.length-1)];tx=w2.x;tz=w2.z;}
 else if(CLK.goal&&CLK.kind!=='enemy'){tx=CLK.goal.x;tz=CLK.goal.z;if(dist(tx,tz,P.x,P.z)<.3){if(!INP.mDown)CLK.kind=null;return null;}}
 else if(CLK.kind==='enemy'){tx=CLK.tgt.x;tz=CLK.tgt.z;}else return null;
 const dx=tx-P.x,dz=tz-P.z,l=Math.hypot(dx,dz)||1;return[dx/l,dz/l];}
/* hover pick in screen space; numeric coordinates are copied before any second projection. */
const hoverProjection10b=[0,0,false];
function clearHoverClick(){HOV=null;HOVI=null;if(HOVRING)HOVRING.visible=false;setCur('');}
function hoverUpdate(){HOV=null;HOVI=null;if(!INP.mouse||INP.cx<0||PANEL||MODE!=='play'||!Z||!P||P.dead){clearHoverClick();return;}
 let bd=1e9;for(const e of Z.enemies){if(e.dead||e.gone||e.ally)continue;if(dist(e.x,e.z,P.x,P.z)>22)continue;const h=(e.d&&e.d.sc||1)*(e.boss?1.4:.9);toScreen(e.x,h,e.z,hoverProjection10b);const sx=hoverProjection10b[0],sy=hoverProjection10b[1];if(!hoverProjection10b[2])continue;
  const rad=Math.max(26,46*(e.d&&e.d.sc||1)*(e.boss?1.6:1));const d=Math.hypot(sx-INP.cx,(sy-INP.cy)*.8);if(d<rad&&d<bd){bd=d;HOV=e;}}
 if(!HOV){for(const it of Z.inter){if(it.used||it.hidden)continue;if(dist(it.x,it.z,P.x,P.z)>20)continue;toScreen(it.well21?K21.cx:it.x,it.well21?.98:.8,it.well21?K21.cz:it.z,hoverProjection10b);const sx=hoverProjection10b[0],sy=hoverProjection10b[1];if(!hoverProjection10b[2])continue;
  const dx=sx-INP.cx,dy=sy-INP.cy;
  if(it.well21){
   toScreen(K21.cx+3.6,.98,K21.cz,hoverProjection10b);const rx=clamp(Math.abs(hoverProjection10b[0]-sx),33,92),d=Math.hypot(dx,dy*1.6);
   if(d<rx&&d<bd){bd=d;HOVI=it;}
  }else{const d=Math.hypot(dx,dy);if(d<44&&d<bd){bd=d;HOVI=it;}}}}
 setCur(HOV?'atk':HOVI?'use':'');
 const t=HOV||(CLK.kind==='enemy'&&CLK.tgt&&!CLK.tgt.dead&&!CLK.tgt.gone?CLK.tgt:null);if(!t&&!HOVRING)return;
 if(!HOVRING){HOVRING=new THREE.Mesh(new THREE.RingGeometry(.78,1,40),new THREE.MeshBasicMaterial({color:0xff3a20,transparent:true,opacity:.85,depthWrite:false,blending:THREE.AdditiveBlending}));HOVRING.rotation.x=-Math.PI/2;HOVRING.renderOrder=5;scene.add(HOVRING);}
 HOVRING.visible=!!t;if(t){HOVRING.position.set(t.x,.05,t.z);const r=(t.r||.45)*1.5+.15+Math.sin(T*8)*.04;HOVRING.scale.setScalar(r);HOVRING.material.color.setHex(t.rar===3?0xff7a20:t.rar===2?0xffd040:0xff3a20);}}
let CURK=null;function setCur(k){if(CURK===k)return;CURK=k;document.body.classList.toggle('cur-atk',k==='atk');document.body.classList.toggle('cur-use',k==='use');}
