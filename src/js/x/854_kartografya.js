/* x854 · Haritacı: optional surveyed route planning and discovered landmark directory.
   No new world information, progress, save, or interaction action is created.
   Native map's quick tap-to-walk is unchanged outside this optional view. */
const CART854={on:false,zone:null,graph:null,bounds:null,rows:[],selected:null,path:null,travel:null,ui:null};
const cartDirs854=[[1,0],[-1,0],[0,1],[0,-1]];
const cartT854=(tr,en)=>typeof LANG12!=='undefined'&&LANG12==='en'?en:tr;
function cartCell854(z,x,y){return x>=0&&x<z.W&&y>=0&&y<z.H&&!!z.seen[y*z.W+x]&&z.grid[y*z.W+x]===0;}
function cartPoint854(z,k){return{x:k%z.W+.5,z:Math.floor(k/z.W)+.5};}
/* Town's native 149 prop pass pushes the player out of live circles,
   independent of the wall grid. Route against the same circles, plus the
   native click mover's waypoint acceptance margin (.32 m; .04 spare).
   This is a fresh read-only graph snapshot; hidden/off props are excluded,
   actors retain their moving native collision and no grid/fog is written. */
function cartTownProps854(z){
 if(z?.kind!=='town'||!z.col10?.length||typeof liveCol149!=='function'||typeof NC149==='undefined')return null;
 const props=[],W=z.W,H=z.H,mask=new Uint8Array(W*H),pad=NC149.pr*.85+.36;
 for(const c of z.col10){
  if(!c||!liveCol149(z,c)||!Number.isFinite(c.x)||!Number.isFinite(c.z)||!Number.isFinite(c.r)||c.r<=0)continue;
  const r=c.r+pad,r2=r*r;props.push({x:c.x,z:c.z,r,r2});
  // Centre bit 16; four outgoing edge bits follow cartDirs854.
  // Mark only this circle's small footprint, not every cell x every prop.
  const lx=Math.max(0,Math.floor(c.x-r-1)),hx=Math.min(W-1,Math.ceil(c.x+r+1)),ly=Math.max(0,Math.floor(c.z-r-1)),hy=Math.min(H-1,Math.ceil(c.z+r+1));
  for(let y=ly;y<=hy;y++)for(let x=lx;x<=hx;x++){
   const k=y*W+x,dx=x+.5-c.x,dz=y+.5-c.z,dx2=dx*dx,dz2=dz*dz;
   if(dx2+dz2<r2)mask[k]|=16;
   if(x+1<W){const d=Math.max(0,Math.abs(x+1-c.x)-.5);if(d*d+dz2<r2){mask[k]|=1;mask[k+1]|=2;}}
   if(y+1<H){const d=Math.max(0,Math.abs(y+1-c.z)-.5);if(dx2+d*d<r2){mask[k]|=4;mask[k+W]|=8;}}
  }
 }
 return props.length?{props,mask}:null;
}
function cartPropLine854(town,ax,az,bx,bz,escape){
 if(!town)return true;
 const dx=bx-ax,dz=bz-az,l2=dx*dx+dz*dz,x0=Math.min(ax,bx),x1=Math.max(ax,bx),z0=Math.min(az,bz),z1=Math.max(az,bz);
 for(const c of town.props){
  if(c.x+c.r<x0||c.x-c.r>x1||c.z+c.r<z0||c.z-c.r>z1)continue;
  const sx=ax-c.x,sz=az-c.z,inside=sx*sx+sz*sz<c.r2;
  // Standing close to a prop is legal. Allow the first step out of its
  // clearance band only when moving monotonically away to a safe endpoint.
  if(inside&&escape){
   const ex=bx-c.x,ez=bz-c.z;
   if(sx*dx+sz*dz<0||ex*ex+ez*ez<c.r2)return false;
   continue;
  }
  const t=l2?Math.max(0,Math.min(1,-(sx*dx+sz*dz)/l2)):0,x=sx+t*dx,y=sz+t*dz;
  if(x*x+y*y<c.r2)return false;
 }
 return true;
}
/* Four-connected surveyed cells only; never query unknown tiles for a route. */
function cartGraph854(z,x,y){
 if(!z?.grid||!z.seen||!Number.isFinite(x+y)||!cartCell854(z,Math.floor(x),Math.floor(y)))return null;
 const n=z.W*z.H,st=Math.floor(y)*z.W+Math.floor(x),prev=new Int32Array(n),d=new Int32Array(n),q=new Int32Array(n),town=cartTownProps854(z);
 prev.fill(-1);d.fill(-1);d[st]=0;let h=0,t=1;q[0]=st;
 while(h<t){const k=q[h++],cx=k%z.W,cy=Math.floor(k/z.W);
  for(let dir=0;dir<cartDirs854.length;dir++){const [dx,dy]=cartDirs854[dir],tx=cx+dx,ty=cy+dy;if(!cartCell854(z,tx,ty))continue;const j=ty*z.W+tx;
   if(d[j]!==-1)continue;
   if(town){
    if(town.mask[j]&16)continue;
    if(k===st){if(!cartLine854(z,x,y,tx+.5,ty+.5,town,true))continue;}
    else if(town.mask[k]&(1<<dir))continue;
   }
   d[j]=d[k]+1;prev[j]=k;q[t++]=j;}
 }
 return{zone:z,st,d,prev,x,y,town};
}
/* Same quarter-unit spacing and clearance as native walkLine; each corner must
   also be surveyed. Collinear simplification never shortcuts through fog.
   Props use continuous closest-point checks, not sample gaps. */
function cartLine854(z,ax,az,bx,bz,town=null,escape=false){
 if(!cartPropLine854(town,ax,az,bx,bz,escape))return false;
 const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,bz-az)/.25));
 for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,y=az+(bz-az)*i/n;
  for(const dx of [-.3,.3])for(const dy of [-.3,.3])if(!cartCell854(z,Math.floor(x+dx),Math.floor(y+dy)))return false;}
 return true;
}
function cartRoute854(g,k,x=g?.x,y=g?.y){
 if(!g||!Number.isInteger(k)||g.d[k]==null||g.d[k]<0)return null;
 const z=g.zone,chain=[k],town=g.town;while(chain[chain.length-1]!==g.st){const j=g.prev[chain[chain.length-1]];if(j<0)return null;chain.push(j);}
 chain.reverse();const out=[],pts=chain.map(c=>cartPoint854(z,c));let ax=x,az=y,i=town&&pts.length>1?1:0,distance=0,first=true;
 if(town&&k===g.st&&(town.mask[k]&16))return {points:[],distance:0,end:{x,z:y},key:k};
 // Start within the actual player tile, not at a fictitious tile centre.
 // The first town edge was already validated from the real position.
 while(i<pts.length){let j=i;
  if(!cartLine854(z,ax,az,pts[i].x,pts[i].z,town,first))return null;
  // Check bounded longer segments to keep a large surveyed floor responsive.
  for(let e=i+1;e<Math.min(pts.length,i+24);e++){if(!cartLine854(z,ax,az,pts[e].x,pts[e].z,town,first))break;j=e;}
  const p=pts[j],d=Math.hypot(p.x-ax,p.z-az);if(d>.02){out.push(p);distance+=d;}ax=p.x;az=p.z;i=j+1;first=false;
 }
 return{points:out,distance,end:cartPoint854(z,k),key:k};
}
// Fit the atlas to surveyed ground instead of shrinking the early route into
// an almost-black full-level map. The underlying quick map keeps its old scale.
function cartBounds854(z,x,y){
 let x0=Math.floor(x),x1=x0,y0=Math.floor(y),y1=y0;
 for(let j=0;j<z.H;j++)for(let i=0;i<z.W;i++)if(cartCell854(z,i,j)){x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,j);y1=Math.max(y1,j);}
 return{x0,x1,y0,y1};
}
function cartType854(it){
 if(it.well21||it.kind==='portal'||it.kind==='bossexit'||it.kind==='wp')return'gate';
 if(/chest|stash|vault/.test(it.kind||''))return'chest';
 if(it.kind==='shrine'||it.pactAltar13)return'shrine';
 if(/^npc[23]?$/.test(it.kind||''))return'service';
 return'place';
}
const cartNames854=()=>({all:cartT854('Tümü','All'),gate:cartT854('Geçit','Gate'),chest:cartT854('Sandık','Cache'),shrine:cartT854('Sunak','Shrine'),service:cartT854('Hizmet','Service'),place:cartT854('Mekân','Site')});
const cartColors854={gate:'#78bcb4',chest:'#d6b578',shrine:'#bc99c8',service:'#c1c7d8',place:'#d8c9b4'};
/* For a non-floor landmark, choose a known walkable approach within its native
   interaction radius. It may be visible yet unreachable on the surveyed grid. */
function cartApproach854(g,it){
 if(!g)return -1;const z=g.zone,cx=Math.floor(it.x),cy=Math.floor(it.z),direct=cy*z.W+cx;
 if(cartCell854(z,cx,cy)&&g.d[direct]>=0)return direct;
 const radius=Math.min(4,Math.max(.8,Number(it.r)||1.6)),r=Math.ceil(radius+1);let best=-1,score=Infinity;
 for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++){
  if(!cartCell854(z,x,y))continue;const k=y*z.W+x,offset=Math.hypot(x+.5-it.x,y+.5-it.z);
  if(g.d[k]<0||offset>radius-.05)continue;const s=offset+g.d[k]*.08;if(s<score){score=s;best=k;}
 }
 return best;
}
function cartRows854(z,g){
 const items=z?.inter||[],rows=[];
 for(let n=0;n<items.length;n++){
  const it=items[n],x=Math.floor(it.x),y=Math.floor(it.z);
  if(it.used||it.hidden||!it.label||!Number.isFinite(x+y)||x<0||y<0||x>=z.W||y>=z.H||!z.seen[y*z.W+x])continue;
  const kind=cartType854(it),k=cartApproach854(g,it),d=k<0?-1:g.d[k];
  const locked=it.kind==='portal'&&typeof lordExitBlocked46==='function'&&lordExitBlocked46(z,it);
  rows.push({id:String(n),it,kind,k,d,locked,label:String(it.label)});
 }
 rows.sort((a,b)=>(a.d<0)-(b.d<0)||a.d-b.d||a.label.localeCompare(b.label));
 return rows;
}
function cartEligible854(){return MODE==='play'&&P&&!P.dead&&Z?.seen&&Z.grid&&(Z===TOWN||Z.kind==='dungeon');}
function cartStatus854(s){if(CART854.ui?.status.textContent!==s)CART854.ui.status.textContent=s;}
function cartRenderRows854(){
 const ui=CART854.ui;if(!ui)return;const names=cartNames854(),filter=ui.filter.value||'all';
 const rows=CART854.rows.filter(r=>filter==='all'||r.kind===filter);
 const sig=JSON.stringify([filter,...rows.map(r=>[r.id,r.label,r.kind,r.d,r.locked])]);
 if(sig!==ui.sig){ui.sig=sig;const frag=document.createDocumentFragment();
  const count=document.createElement('small');count.className='cartCount854';count.textContent=cartT854('Haritada bilinen ','Known on map: ')+rows.length;frag.appendChild(count);
  if(!rows.length){const p=document.createElement('p');p.textContent=cartT854('Bu türde keşfedilmiş bir yer yok.','No discovered sites of this type.');frag.appendChild(p);}
  for(const row of rows){const b=document.createElement('button'),glyph=document.createElement('i'),words=document.createElement('span'),name=document.createElement('b'),meta=document.createElement('small');b.type='button';b.dataset.cart854=row.id;
   glyph.className='cartGlyph854 '+row.kind;glyph.setAttribute('aria-hidden','true');name.textContent=row.label;
   meta.textContent=names[row.kind]+' · '+(row.locked?cartT854('Mühürlü','Sealed')+' · ':'')+(row.d<0?cartT854('Bilinen yol yok','No known route'):'~'+row.d+' m');
   words.append(name,meta);b.append(glyph,words);b.disabled=row.d<0;frag.appendChild(b);}
  const scroll=ui.list.scrollTop;ui.list.replaceChildren(frag);ui.list.scrollTop=scroll;
 }
 for(const b of ui.list.querySelectorAll('button')){const row=CART854.rows.find(r=>r.id===b.dataset.cart854);const pressed=row?.it===CART854.selected?.it?'true':'false';if(b.getAttribute('aria-pressed')!==pressed)b.setAttribute('aria-pressed',pressed);}
}
function cartSelect854(k,it=null){
 const c=CART854,g=c.graph;c.selected={k,it};c.path=cartRoute854(g,k,P.x,P.z);if(c.ui)c.ui.go.disabled=!c.path||c.path.distance<.2;
 const label=it?String(it.label):cartT854('İşaretli nokta','Marked point');
 if(!c.path)cartStatus854(cartT854('Buraya keşfedilmiş bir yol yok.','No surveyed route to this point.'));
 else if(c.path.distance<.2)cartStatus854(cartT854('Zaten bu noktadasın.','You are already here.'));
 else cartStatus854(label+' · '+c.path.distance.toFixed(1)+' m · '+cartT854('Bilinen rota','Surveyed route')+(typeof dev131==='function'&&dev131()==='pad'?cartT854(' · A / × ile izle',' · Press A / × to follow'):''));
 cartRenderRows854();
}
function cartRefresh854(){
 const c=CART854;if(!cartEligible854()||c.zone!==Z){cartToggle854(false);return;}
 c.graph=cartGraph854(Z,P.x,P.z);c.bounds=cartBounds854(Z,P.x,P.z);c.rows=cartRows854(Z,c.graph);
 if(c.selected){let {k,it}=c.selected;if(it){const row=c.rows.find(r=>r.it===it);if(!row){c.selected=null;c.path=null;c.ui.go.disabled=true;cartStatus854(cartT854('Bu yer artık etkin değil.','This destination is no longer active.'));}
  else{k=row.k;cartSelect854(k,it);}}
  else cartSelect854(k);}
 cartRenderRows854();
}
function cartTap854(x,z){
 const g=CART854.graph;if(!g||!Number.isFinite(x+z)){cartSelect854(-1);return;}
 const cx=Math.floor(x),cy=Math.floor(z);
 if(!cartCell854(Z,cx,cy)){cartSelect854(-1);return;}
 cartSelect854(cy*Z.W+cx);
}
function cartToggle854(on){
 const c=CART854,ui=c.ui;if(!ui)return;
 c.on=!!on&&cartEligible854()&&MAP114.on;c.zone=c.on?Z:null;c.path=null;c.selected=null;c.graph=null;c.bounds=null;c.rows=[];
 MAP114.el.classList.toggle('cart854',c.on);ui.panel.hidden=!c.on;ui.go.hidden=!c.on;ui.go.disabled=true;
 ui.toggle.setAttribute('aria-pressed',String(c.on));
 ui.toggle.textContent=(c.on?cartT854('Hızlı harita','Quick map'):cartT854('Haritacı','Cartographer'))+(typeof dev131==='function'&&dev131()==='pad'?' · X / □':'');
 ui.hint.textContent=c.on?cartT854('Bilinen bir noktayı seç, rotayı incele.','Choose a known point; inspect the route.'):ui.originalHint;
 ui.sig='';if(c.on){ui.filter.value='all';cartStatus854(cartT854('Haritaya veya listeden bir yere dokun.','Tap the map or select a listed destination.'));cartRefresh854();c.next=performance.now()+1000;}
 if(MAP114.on){mapSize114();mapDraw114();}
}
function cartUI854(){
 const c=CART854;if(c.ui?.root===MAP114.el)return;
 const root=MAP114.el,h=root.querySelector('.m114h'),f=root.querySelector('.m114f'),card=root.querySelector('.m114');
 const toggle=document.createElement('button');toggle.type='button';toggle.className='btn sm cartToggle854';toggle.textContent=cartT854('Haritacı','Cartographer');toggle.setAttribute('aria-pressed','false');
 h.insertBefore(toggle,h.querySelector('[data-m114="x"]'));
 const panel=document.createElement('section');panel.className='cartPanel854';panel.hidden=true;panel.setAttribute('aria-label',cartT854('Keşfedilmiş yerler','Discovered landmarks'));
 const head=document.createElement('div');head.className='cartHead854';
 const title=document.createElement('b');title.textContent=cartT854('Yol Defteri','Wayfinder');
 const filter=document.createElement('select');filter.setAttribute('aria-label',cartT854('Yer türü','Landmark type'));
 for(const [kind,name] of Object.entries(cartNames854())){const o=document.createElement('option');o.value=kind;o.textContent=name;filter.appendChild(o);}
 head.append(title,filter);
 const status=document.createElement('p');status.className='cartStatus854';status.setAttribute('role','status');
 const list=document.createElement('div');list.className='cartList854';list.setAttribute('aria-label',cartT854('Bilinen yerler','Known sites'));
 panel.append(head,status,list);card.insertBefore(panel,MAP114.cv);
 const go=document.createElement('button');go.type='button';go.className='btn sm cartGo854';go.hidden=true;go.disabled=true;go.textContent=cartT854('Rotayı izle','Follow route');f.prepend(go);
 const hint=h.querySelector('small');c.ui={root,toggle,panel,filter,status,list,go,hint,originalHint:hint?.textContent||'',sig:''};
 toggle.addEventListener('click',()=>cartToggle854(!c.on));filter.addEventListener('change',()=>{cartRenderRows854();if(c.on)mapDraw114();});
 list.addEventListener('click',ev=>{const b=ev.target.closest('[data-cart854]');if(!b||b.disabled||!c.on)return;
  // Resolve again on the live zone: a used/vanished target must not survive.
  const old=c.rows.find(r=>r.id===b.dataset.cart854)?.it;if(!old)return;cartRefresh854();const row=c.rows.find(r=>r.it===old);if(row)cartSelect854(row.k,row.it);mapDraw114();});
 go.addEventListener('click',cartConfirm854);
}
function cartGlyphDraw854(ctx,kind,x,y,r,col){
 ctx.save();ctx.translate(x,y);ctx.fillStyle='#191512';ctx.strokeStyle=col;ctx.lineWidth=1.8;ctx.lineCap='round';ctx.lineJoin='round';
 ctx.beginPath();
 if(kind==='gate'){ctx.moveTo(-r,r);ctx.lineTo(-r,-r*.1);ctx.quadraticCurveTo(0,-r*1.7,r,-r*.1);ctx.lineTo(r,r);ctx.closePath();}
 else if(kind==='chest'){ctx.rect(-r,-r*.7,r*2,r*1.4);}
 else if(kind==='service'){ctx.arc(0,0,r,0,Math.PI*2);}
 else if(kind==='shrine'){ctx.moveTo(0,-r);ctx.lineTo(r,0);ctx.lineTo(0,r);ctx.lineTo(-r,0);ctx.closePath();}
 else{ctx.moveTo(0,-r);ctx.lineTo(r,r);ctx.lineTo(-r,r);ctx.closePath();}
 ctx.fill();ctx.stroke();
 if(kind==='chest'){ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(r,0);ctx.moveTo(0,-r*.15);ctx.lineTo(0,r*.25);ctx.stroke();}
 if(kind==='service'){ctx.beginPath();ctx.arc(0,0,r*.3,0,Math.PI*2);ctx.fillStyle=col;ctx.fill();}
 ctx.restore();
}
function cartBase854(){
 const c=CART854,b=c.bounds;if(!b)return;
 const cv=MAP114.cv,ctx=MAP114.cx,w=cv.width,s=w/Math.max(16,b.x1-b.x0+7,b.y1-b.y0+7),ox=w/2-(b.x0+b.x1+1)/2*s,oy=w/2-(b.y0+b.y1+1)/2*s;
 MAP114.s=s;MAP114.ox=ox;MAP114.oy=oy;
 ctx.save();ctx.fillStyle='#0b0806';ctx.fillRect(0,0,w,w);
 ctx.fillStyle='#76664c';
 for(let y=b.y0;y<=b.y1;y++){let run=-1;for(let x=b.x0;x<=b.x1+1;x++){
  const known=x<=b.x1&&cartCell854(Z,x,y);
  if(known&&run<0)run=x;else if(!known&&run>=0){ctx.fillRect(ox+run*s,oy+y*s,(x-run)*s+.35,s+.35);run=-1;}
 }}
 // Survey contours: unknown and solid borders use the same stroke, so
 // neither geometry nor a doorway in the fog is telegraphed.
 ctx.strokeStyle='#b49b72';ctx.lineWidth=Math.max(1,s*.045);ctx.beginPath();
 for(let y=b.y0;y<=b.y1;y++)for(let x=b.x0;x<=b.x1;x++){
  if(!cartCell854(Z,x,y))continue;const a=ox+x*s,d=oy+y*s;
  if(!cartCell854(Z,x-1,y)){ctx.moveTo(a,d);ctx.lineTo(a,d+s);}
  if(!cartCell854(Z,x+1,y)){ctx.moveTo(a+s,d);ctx.lineTo(a+s,d+s);}
  if(!cartCell854(Z,x,y-1)){ctx.moveTo(a,d);ctx.lineTo(a+s,d);}
  if(!cartCell854(Z,x,y+1)){ctx.moveTo(a,d+s);ctx.lineTo(a+s,d+s);}
 }
 ctx.stroke();
 // Honest metres-to-pixel scale, useful even after discovery changes the fit.
 const m=w/s>30?10:5,bx=Math.max(9,w*.035),by=w-Math.max(11,w*.035);ctx.strokeStyle='#a89470';ctx.fillStyle='#a89470';ctx.lineWidth=1;
 ctx.beginPath();ctx.moveTo(bx,by-4);ctx.lineTo(bx,by);ctx.lineTo(bx+m*s,by);ctx.lineTo(bx+m*s,by-4);ctx.stroke();
 ctx.font=Math.max(9,Math.min(14,w*.035))+'px sans-serif';ctx.textBaseline='bottom';ctx.fillText(m+' m',bx,by-5);ctx.restore();
}
function cartPaint854(){
 const c=CART854;if(!c.on||c.zone!==Z)return;
 const ctx=MAP114.cx,s=MAP114.s,ox=MAP114.ox,oy=MAP114.oy,px=x=>ox+x*s,py=y=>oy+y*s;
 ctx.save();
 if(c.path?.points.length){ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();ctx.moveTo(px(P.x),py(P.z));for(const p of c.path.points)ctx.lineTo(px(p.x),py(p.z));
  ctx.strokeStyle='#241a13';ctx.lineWidth=5;ctx.stroke();ctx.setLineDash([5,4]);ctx.strokeStyle='#f0c77e';ctx.lineWidth=2.5;ctx.stroke();ctx.setLineDash([]);
  const p=c.path.end;ctx.strokeStyle='#f9e4b7';ctx.lineWidth=2;ctx.beginPath();ctx.arc(px(p.x),py(p.z),Math.max(5,s*.7),0,Math.PI*2);ctx.stroke();}
 const filter=c.ui.filter.value;
 for(const row of c.rows){if(filter!=='all'&&filter!==row.kind)continue;
  cartGlyphDraw854(ctx,row.kind,px(row.it.x),py(row.it.z),Math.max(3.4,Math.min(8,s*.9)),row.d<0?'#72675a':cartColors854[row.kind]);}
 // Current position remains prominent above route and landmarks.
 ctx.translate(px(P.x),py(P.z));ctx.rotate(-P.face+Math.PI);ctx.fillStyle='#fff4d8';ctx.strokeStyle='#211a11';ctx.lineWidth=1.5;
 const r=Math.max(5,Math.min(10,s*.7));ctx.beginPath();ctx.moveTo(0,-r);ctx.lineTo(r*.75,r*.7);ctx.lineTo(0,r*.35);ctx.lineTo(-r*.75,r*.7);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore();
 if(MAP114.pad&&MAP114.cur&&c.bounds){const b=c.bounds,p=MAP114.cur;p.x=Math.max(b.x0-.5,Math.min(b.x1+1.5,p.x));p.z=Math.max(b.y0-.5,Math.min(b.y1+1.5,p.z));
  ctx.save();ctx.strokeStyle='#efdba6';ctx.lineWidth=1.5;const a=px(p.x),d=py(p.z);ctx.beginPath();ctx.moveTo(a-8,d);ctx.lineTo(a+8,d);ctx.moveTo(a,d-8);ctx.lineTo(a,d+8);ctx.stroke();ctx.restore();}
}
{const b=mapBuild114;mapBuild114=function(){const ret=b.apply(this,arguments);cartUI854();return ret;};}
{const o=mapOpen114;mapOpen114=function(){const ret=o.apply(this,arguments);if(MAP114.on){cartToggle854(false);CART854.ui.toggle.hidden=!cartEligible854();}return ret;};}
{const cl=mapClose114;mapClose114=function(){const ret=cl.apply(this,arguments);if(CART854.on)cartToggle854(false);return ret;};}
{const draw=mapDraw114;mapDraw114=function(){const c=CART854;if(!c.on)return draw.apply(this,arguments);
 if(c.zone!==Z){cartToggle854(false);return;}
 if(performance.now()>=c.next){c.next=performance.now()+1000;cartRefresh854();}
 if(c.on){cartBase854();cartPaint854();}
};}
const cartNativeGo854=mapGo114;
mapGo114=function(x,z){if(CART854.on&&MAP114.on){
 cartRefresh854();const tile=Math.floor(z)*Z.W+Math.floor(x);
 if(typeof dev131==='function'&&dev131()==='pad'&&CART854.path&&CART854.selected?.k===tile){cartConfirm854();return;}
 cartTap854(x,z);mapDraw114();return;}return cartNativeGo854.apply(this,arguments);};
function cartConfirm854(){
 const c=CART854;if(!c.on||!MAP114.on||!cartEligible854()||Z!==c.zone||!c.selected)return;
 cartRefresh854();const path=c.path,zone=Z;
 if(!path||path.distance<.2)return;
 cartNativeGo854(path.end.x,path.end.z);
 if(Z!==zone||CLK.kind!=='move'||!CLK.goal||Math.hypot(CLK.goal.x-path.end.x,CLK.goal.z-path.end.z)>.05)return;
 // Native mover retains cancellation, collision and arrival behaviour. Only
 // supply the vetted itinerary in place of its unrestricted minimap shortcut.
 CLK.path=path.points;CLK.pi=0;CART854.travel={zone,goal:CLK.goal};
}
addEventListener('keydown',e=>{if(!CART854.on||!MAP114.on||e.code!=='Enter'||/BUTTON|SELECT|INPUT|TEXTAREA/.test(e.target?.tagName||''))return;
 e.preventDefault();e.stopImmediatePropagation();cartConfirm854();
},true);
// Existing map A/B and cursor remain authoritative. X/□ opens the optional view;
// the unused shoulders cycle reachable directory entries. A twice confirms.
{let last=[true,true,true];XTICK.push(()=>{
 if(!MAP114.on){last[0]=last[1]=last[2]=true;return;}
 const g=typeof padGet==='function'?padGet():null;if(!g)return;
 const down=[2,4,5].map(i=>!!g.buttons[i]?.pressed),press=down.map((v,n)=>v&&!last[n]);last=down;
 if(press[0]&&cartEligible854())cartToggle854(!CART854.on);
 if(!CART854.on||press[1]===press[2])return;
 cartRefresh854();const rows=CART854.rows.filter(r=>r.d>=0);if(!rows.length)return;
 const i=rows.findIndex(r=>r.it===CART854.selected?.it),next=i<0?0:(i+(press[2]?1:-1)+rows.length)%rows.length,row=rows[next];
 cartSelect854(row.k,row.it);if(CART854.path){MAP114.pad=1;MAP114.cur={...CART854.path.end};MAP114.el.classList.add('pad');}mapDraw114();
});}
{const draw=drawMap;drawMap=function(){const ret=draw.apply(this,arguments),c=CART854,t=c.travel;if(!t)return ret;
 if(Z!==t.zone||CLK.kind!=='move'||CLK.goal!==t.goal||P.dead){c.travel=null;return ret;}
 const path=CLK.path;if(!path?.length||CLK.pi>=path.length)return ret;
 const s=4.2*(cam.zoom>1.1?.8:1),ox=100-P.x*s,oy=100-P.z*s;
 mmc.save();mmc.beginPath();mmc.arc(100,100,72,0,Math.PI*2);mmc.clip();mmc.beginPath();mmc.moveTo(100,100);
 for(let i=CLK.pi;i<path.length;i++)mmc.lineTo(ox+path[i].x*s,oy+path[i].z*s);
 mmc.strokeStyle='#251b13';mmc.lineWidth=4;mmc.stroke();mmc.setLineDash([3,3]);mmc.strokeStyle='#f0c77e';mmc.lineWidth=2;mmc.stroke();mmc.restore();
 return ret;};}
