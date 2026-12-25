/* Kâşif defteri · keşif yalnız o oturum ve bölge içindir. */
const KASIF782=(()=>{
 const M=MAP114, tr=t18, gold='#e8dfcb', mint='#c2532f', ember='#d8542c', ink='#1a1712';
 const tiles=['#c0b69f','#c4baa3','#beb49c','#c2b8a1'];
 const books=new WeakMap(), disabled=/(?:^|[?&])(?:c782|kasif782)=0(?:&|$)/.test(location.search);
 let book,zone,owner,ui,choice,path=[],target,active,guard=false,pinning=false,zoom=1,center,drag,points=[],replay=0,frame;
 const cell=(x,z)=>Math.floor(z)*Z.W+Math.floor(x);
 const pos=k=>({x:k%Z.W+.5,z:Math.floor(k/Z.W)+.5});
 const known=(x,z)=>x>=0&&z>=0&&x<Z.W&&z<Z.H&&(Z===TOWN||Z.seen[cell(x,z)]);
 const floor=k=>Z.grid[k]===0&&(Z===TOWN||Z.seen[k]);
 const near=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
 const here=()=>({x:P.x,z:P.z});
 function record(){
  if(MODE!=='play'||!P||!Z?.grid||!Z.seen||P.dead||IN27.on||P.x<0||P.x>=Z.W||P.z<0||P.z>=Z.H)return false;
  if(zone!==Z||owner!==P||book?.grid!==Z.grid){
   if(active&&CLK.path===active)CLK.kind=null;
   if(M.on&&(M.owner!==P||M.zone!==Z||zone&&zone!==Z||book&&book.grid!==Z.grid))mapClose114();
   zone=Z;owner=P;active=null;M.dest=null;
   book=books.get(Z);
   if(!book||book.owner!==P||book.grid!==Z.grid){
    book={owner:P,grid:Z.grid,start:here(),trail:[],pins:[],distance:0,kills:0,events:[],rooms:new Map(),streak:0,best:0,elites:0};books.set(Z,book);
   }
  }
  const a=book.trail,last=a[a.length-1];
  if(!last||near(last,P)>1.25){
   const p=here();p.at=performance.now();p.break=last&&near(last,p)>5;
   if(last&&!p.break)book.distance+=near(last,p);
   roomStamp(p);a.push(p);if(a.length>160)a.shift();
   if(active&&guard&&CLK.path===active){
    // Yalnız öndeki kısa parçayı izle, hareketli tehlikede kontrolü oyuncuya ver.
    for(const e of Z.enemies)if(visible(e)){
     for(let j=CLK.pi;j<Math.min(CLK.pi+5,active.length);j++){
      if(near(e,active[j])<(e.boss||e.lord?6:3)){
       stop();msg(tr('Yolda düşman var','Enemy ahead'));return true;
      }
     }
    }
   }
  }
  if(active&&(CLK.kind!=='move'||CLK.path!==active)){active=null;M.dest=null;}
  return true;
 }
 function visible(e){return !e.dead&&!e.hidden&&!e.gone&&!e.ally&&near(P,e)<18&&known(e.x,e.z)}
 // Karar anında hesapla. Güvenli rota düşman çevresindeki kareleri geçmez.
 function search(dest,avoid){
  const W=Z.W,N=W*Z.H,start=cell(P.x,P.z),prev=new Int32Array(N),q=new Int32Array(N);
  prev.fill(-1);prev[start]=start;q[0]=start;
  const risk=new Uint8Array(N);
  if(avoid)for(const e of Z.enemies)if(visible(e)){
   const r=e.boss||e.lord?6:3;
   for(let z=Math.max(0,Math.floor(e.z)-r);z<Math.min(Z.H,e.z+r+1);z++)
    for(let x=Math.max(0,Math.floor(e.x)-r);x<Math.min(W,e.x+r+1);x++)
     if((x+.5-e.x)**2+(z+.5-e.z)**2<=r*r)risk[z*W+x]=1;
  }
  let head=0,end=1,best=-1,dist2=dest?6.26:Infinity;
  while(head<end){
   const k=q[head++],x=k%W,z=(k/W)|0;
   if(dest){
    const d=(x+.5-dest.x)**2+(z+.5-dest.z)**2;
    if(d<dist2){best=k;dist2=d;if(k===cell(dest.x,dest.z))break;}
   }
   let edge=false;
   for(const [dx,dz] of ASTAR10b_DIR){
    const X=x+dx,Y=z+dz;if(X<0||X>=W||Y<0||Y>=Z.H)continue;
    const n=Y*W+X;
    if(!dest&&!Z.seen[n]&&Z.grid[n]===0&&!(dx&&dz))edge=true;
    if(prev[n]!==-1||risk[n]||!floor(n))continue;
    if(dx&&dz&&(!floor(k+dx)||!floor(k+dz*W)||risk[k+dx]||risk[k+dz*W]))continue;
    prev[n]=k;q[end++]=n;
   }
   if(edge&&k!==start){best=k;break;}
  }
  if(best<0||best===start)return [];
  const out=[];
  for(let k=best;k!==start;k=prev[k])out.push(pos(k));
  return out.reverse();
 }
 function roomStamp(p){
  if(Z.kind!=='dungeon'||!Z.rooms)return;
  for(const r of Z.rooms){
   if(book.rooms.has(r)||p.x<r.x||p.z<r.y||p.x>=r.x+r.w||p.z>=r.y+r.h)continue;
   if(r.circ&&((p.x-r.x)/r.w-.5)**2+((p.z-r.y)/r.h-.5)**2>.25)continue;
   book.rooms.set(r,{x:p.x,z:p.z,name:r.n557||r.n||tr('Oda ','Room ')+(book.rooms.size+1),text:r.l557});
  }
 }
 function journal(){
  const log=ui.journal;
  log.replaceChildren();
  function entry(label,body,done){
   const row=document.createElement('section'),h=document.createElement('b'),t=document.createElement('small');
   h.textContent=label;t.textContent=body;row.append(h,t);if(done)row.className='won782';log.append(row);
  }
  if(Z.kind==='dungeon'){
   const count=Math.min(3,Z.rooms?.length||0);
   const quests=[
    [tr('İzci','Scout'),tr('Odaya gir','Visit rooms'),book.rooms.size,count],
    [tr('Dokunulmaz','Untouched'),tr('Hasarsız seri','Kills without damage'),book.best,5],
    [tr('Avcı','Hunter'),tr('Seçkin yen','Slay an elite'),book.elites,1]
   ].filter(q=>q[3]);
   const won=quests.filter(q=>q[2]>=q[3]).length;
   entry(won===quests.length?tr('Mahzen Ustası','Vault Master'):tr('Kat nişanları','Floor honours'),
    won+' / '+quests.length+'  ·  '+tr('Bu sefer','This expedition'),won===quests.length);
   for(const [name,goal,n,max] of quests){
    entry((n>=max?'◆ ':'◇ ')+name,goal+'  '+Math.min(n,max)+' / '+max,n>=max);
   }
   for(const p of book.rooms.values()){
    entry(p.name,tr(p.text||'Keşfedildi','Explored'),false);
   }
  }else{
   entry(tr('Kale yolları','Keep routes'),Math.round(book.distance)+' m',true);
   entry(tr('Kişisel işaretler','Personal pins'),book.pins.length+' / 3',false);
  }
  entry(tr('İz kaydı','Trail log'),tr('Son 160 adım. Çarpılar avlarını gösterir.','Last 160 samples. Crosses mark kills.'),false);
  log.parentNode.scrollTop=0;
 }
 function replayTrail(){
  replay=replay?0:performance.now();
  if(replay){journal();pinning=false;choice=target=null;path=[];zoom=1;center=here();}
  refresh();mapDraw114();
 }
 // A marker can disappear while an online map is open. Revalidate the actual
 // object rather than treating its old coordinates as a live destination.
 function validPoint(p){
  return !!p&&(!p.drop||Z.ground.includes(p.drop)&&p.drop.g?.visible!==false)&&(!p.it||Z.inter.includes(p.it)&&!p.it.hidden&&!p.it.used);
 }
 function plan(p){
  if(!validPoint(p)){choice=target=null;path=[];collect();refresh();return;}
  replay=0;
  pinning=false;choice=p;
  path=search(p.edge?null:p,guard);target=path.at(-1);
  if(zoom>1&&target)center=target;
  refresh();mapDraw114();
 }
 // En çok 12 çift kanat. Hareket eden kamera için yeni ışık veya çizim döngüsü kurma.
 let runes,step=-1;
 function hide(){if(runes)runes.visible=false;step=-1;}
 function guide(){
  if(LOW||!active||CLK.kind!=='move'||active!==CLK.path||owner!==P||zone!==Z||P.dead||MODE!=='play'){
   if(runes?.visible)hide();
   return;
  }
  if(!runes){
   const g=new THREE.BufferGeometry(),v=new Float32Array(12*6*3);
   g.setAttribute('position',new THREE.BufferAttribute(v,3).setUsage(THREE.DynamicDrawUsage));
   const mat=new THREE.MeshBasicMaterial({color:0xe6d8bd,depthWrite:false,transparent:true,opacity:.7,side:THREE.DoubleSide,toneMapped:false});
   mat.forceSinglePass=true;
   runes=new THREE.Mesh(g,mat);runes.name='iz782';runes.frustumCulled=false;runes.renderOrder=1;
   scene.add(runes);
  }
  if(step===CLK.pi)return;
  step=CLK.pi;
  const g=runes.geometry,b=g.attributes.position;
  let n=0;
  for(let i=step;i<active.length&&i<step+12;i++){
   const p=active[i],q=active[i+1]||p,r=active[i+1]?p:active[i-1]||P;
   const len=near(q,r)||1,dx=(q.x-r.x)/len,dz=(q.z-r.z)/len;
   for(let j=-1;j<=1;j+=2){
    b.setXYZ(n++,p.x+dx*.22,.075,p.z+dz*.22);
    b.setXYZ(n++,p.x-dx*.12+dz*.2*j,.075,p.z-dz*.12-dx*.2*j);
    b.setXYZ(n++,p.x+dx*.03,.075,p.z+dz*.03);
   }
  }
  b.needsUpdate=true;g.setDrawRange(0,n);runes.visible=n>0;
 }
 function walk(){
  if(!choice||!target||P.dead||zone!==Z||owner!==P)return;
  if(!validPoint(choice)){choice=target=null;path=[];collect();refresh();return;}
  const next=search(target,guard);
  if(!next.length||near(next.at(-1),target)>.1){path=[];target=null;refresh();return;}
  CLK.kind='move';CLK.goal=target;CLK.path=active=next;CLK.pi=0;CLK.repath=.28;
  M.dest=target;mapClose114();step=-1;guide();ringFx(target.x,target.z,0xe7be77,.12,.7,.6);
 }
 function stop(){hide();if(active&&CLK.path===active)CLK.kind=null;active=null;M.dest=null;}
 function bounds(){
  const W=Z.W,H=Z.H;
  let l=P.x,r=P.x,t=P.z,b=P.z,total=0,seen=0;
  for(let k=0;k<W*H;k++){
   if(Z.grid[k]!==0)continue;
   total++;if(!floor(k))continue;
   seen++;const x=k%W,y=(k/W)|0;
   if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y;
  }
  return {x:(l+r+1)/2,z:(t+b+1)/2,size:Math.max(23,r-l+6,b-t+6),seen,pct:Math.floor(100*seen/Math.max(1,total))};
 }
 function collect(){
  points=[];
  const names={shrine:tr('Sunak','Shrine'),wp:tr('Geçit taşı','Waypoint'),chest:tr('Sandık','Chest'),portal:tr('Geçit','Portal'),bossexit:tr('Çıkış','Exit'),stash:tr('Depo','Stash')};
  const g=tkGoal115();
  if(g?.k==='goal'&&known(g.x,g.z))points.push({...g,icon:'◎',color:mint});
  if(Z!==TOWN)points.push({edge:true,n:tr('Keşif sınırı','Frontier'),icon:'➤',color:mint});
  points.push({...book.start,n:tr('Girişe dön','Return to entry'),icon:'↶',color:gold});
  for(const p of book.pins)points.push(p);
  if(Z===TOWN)for(const l of Z.labels||[]){
   const a=markLabel16(l);
   if(a.key&&a.name&&known(l.x,l.z))points.push({x:l.x,z:l.z,n:a.name,key:a.key,icon:'✧',color:gold});
  }
  for(const o of Z.ground||[]){
   if(o.kind!=='item'||o.it?.kind!=='gear'||!(o.it.rar>=3)||!known(o.x,o.z)||o.g?.visible===false)continue;
   points.push({x:o.x,z:o.z,n:labelText(o.it)||tr('Ganimet','Loot'),icon:'✧',color:'#e9b06a',drop:o});
  }
  for(const o of Z.inter){
   if(o.hidden||o.used||!known(o.x,o.z)||!names[o.kind]||points.some(p=>!p.edge&&near(p,o)<1))continue;
   points.push({x:o.x,z:o.z,it:o,n:names[o.kind],icon:o.kind==='chest'?'▣':o.kind==='shrine'?'✦':'◇',color:o.kind==='portal'?mint:gold});
  }
  ui.list.replaceChildren();
  for(const p of points){
   const b=document.createElement('button');b.type='button';
   b.textContent=p.icon+'  '+p.n;b.title=p.n;b.onclick=()=>plan(p);
   ui.list.append(b);
  }
 }
 function refresh(){
  ui.box.classList.toggle('replay782',!!replay);
  ui.log.setAttribute('aria-pressed',String(!!replay));
  ui.pin.setAttribute('aria-pressed',String(pinning));ui.safe.setAttribute('aria-pressed',String(guard));
  ui.go.disabled=!target||pinning;
  ui.del.hidden=!choice?.pin||pinning;
  ui.zoom.textContent=zoom===1?'2×':zoom===2?'3×':'1×';
  let d=0,last=P;for(const p of path){d+=near(p,last);last=p;}
  ui.info.textContent=replay?Math.round(book.distance)+' m  ·  '+book.kills+tr(' av',' kills'):pinning?tr('Zemine dokun · en çok 3 işaret','Tap ground · 3 pins max'):
   choice?choice.n+' · '+(target?Math.ceil(d)+' m':tr('Ulaşılır yol yok','No route')):tr('Bir nokta seç','Select a point');
 }
 function zoomTo(p){
  zoom=zoom===3?1:zoom+1;center=p||target||here();refresh();mapDraw114();
 }
 // Açık demo 114'ün sabit boyutlu sürümünü içerir.
 function size(){
  if(typeof mapSize114==='function'){mapSize114();return;}
  const c=M.cv;
  c.style.width=c.style.height='';
  const px=Math.max(1,Math.round(c.getBoundingClientRect().width*Math.min(2,devicePixelRatio||1)));
  if(c.width!==px||c.height!==px)c.width=c.height=px;
 }
 function build(){
  const box=M.el.querySelector('.m114');box.classList.add('atlas782');
  const aside=document.createElement('aside');aside.className='side782';
  aside.innerHTML='<strong></strong><div class="tools782"></div><div class="scroll782"><article></article><nav></nav></div>';
  const foot=box.querySelector('.m114f'),tools=aside.querySelector('.tools782');
  aside.lastChild.append(box.querySelector('.m114t'));box.append(aside);
  function btn(parent,label,fn){
   const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;parent.append(b);return b;
  }
  ui={box,journal:aside.querySelector('article'),list:aside.querySelector('nav'),info:aside.firstChild,title:box.querySelector('.m114h b'),sub:box.querySelector('.m114h small'),
   zoom:btn(tools,'2×',()=>zoomTo()),pin:btn(tools,tr('İşaret','Pin'),()=>{replay=0;pinning=!pinning;refresh()}),
   log:btn(tools,tr('İz','Trail'),replayTrail),
   safe:btn(tools,tr('Temkin','Caution'),()=>{guard=!guard;if(choice)plan(choice);else refresh()}),
   del:btn(foot,tr('Sil','Delete'),()=>{book.pins=book.pins.filter(p=>p!==choice);choice=target=null;path=[];collect();refresh();mapDraw114()}),
   go:btn(foot,tr('Yürü','Walk'),walk)};
  ui.info.setAttribute('aria-live','polite');ui.safe.title=tr('Yakındaki düşmanlardan kaçın','Avoid nearby enemies');
  ui.log.title=tr('Sefer defteri ve kat nişanları','Expedition log and honours');ui.del.className='del782';ui.go.className='go782';ui.zoom.setAttribute('aria-label',tr('Yakınlaştır','Zoom'));
  foot.querySelector('[data-m114=stop]').textContent=tr('Dur','Stop');
  const cv=M.cv;
  cv.addEventListener('pointerdown',e=>{
   // Haritacı kendi imlecini ve onayını kullanır.
   if(M.el.classList.contains('cart854')){drag=null;return;}
   if(e.isPrimary===false||e.button!==0){e.stopImmediatePropagation();return;}
   // Birinci ölçekte normal dokunuş 114'ün hızlı yürüme davranışında kalır.
   // Yakınlaştırırken sürükleme bitmeden veya işaret koyarken yürütme.
   if(zoom===1&&!pinning&&!replay&&!guard&&!book.pins.length){drag=null;return;}
   if(M.pad){M.pad=null;M.el.classList.remove('pad');}
   e.preventDefault();e.stopImmediatePropagation();
   drag={x:e.clientX,y:e.clientY,c:center,id:e.pointerId};cv.setPointerCapture(e.pointerId);
  },true);
  cv.addEventListener('pointermove',e=>{
   if(!drag||e.pointerId!==drag.id||zoom===1)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
   if(!drag.pan&&Math.hypot(dx,dy)<7)return;
   drag.pan=true;const k=cv.width/cv.getBoundingClientRect().width/M.s;
   center={x:Math.max(0,Math.min(Z.W,drag.c.x-dx*k)),z:Math.max(0,Math.min(Z.H,drag.c.z-dy*k))};mapDraw114();
  });
  cv.addEventListener('pointercancel',e=>{if(drag?.id===e.pointerId)drag=null});
  cv.addEventListener('lostpointercapture',e=>{if(drag?.id===e.pointerId)drag=null});
  cv.addEventListener('pointerup',e=>{
   if(!drag||e.pointerId!==drag.id)return;
   const a=drag;drag=null;
   if(a.pan||!M.on||Math.hypot(e.clientX-a.x,e.clientY-a.y)>12)return;
   const r=cv.getBoundingClientRect(),k=cv.width/r.width;
   const x=((e.clientX-r.left)*k-M.ox)/M.s,z=((e.clientY-r.top)*k-M.oy)/M.s;
   const p={x,z,n:tr('Hedef','Target')};
   if(pinning){
    if(!known(x,z)||!floor(cell(x,z))){ui.info.textContent=tr('Görülen bir yol seç','Choose explored ground');return;}
    if(book.pins.length>=3){ui.info.textContent=tr('Önce bir işaret sil','Delete a pin first');return;}
    const id=[1,2,3].find(n=>!book.pins.some(v=>v.pin===n));
    Object.assign(p,{pin:id,n:tr('İşaret ','Pin ')+id,icon:'⚑',color:mint});book.pins.push(p);collect();plan(p);return;
   }
   const close=points.filter(v=>!v.edge&&near(v,p)*M.s<12*k).sort((u,v)=>near(u,p)-near(v,p))[0];
   if(!replay&&!guard&&known(x,z)&&floor(cell(x,z))&&!close?.pin){
    plan(p);if(target&&cell(target.x,target.z)===cell(x,z))walk();
   }
   else if(close)plan(close);
   else if(known(x,z))plan(p);
   else{replay=0;choice=target=null;path=[];refresh();ui.info.textContent=tr('Henüz keşfedilmedi','Unexplored');mapDraw114();}
  });
 }
 function line(c,pts,i,s,ox,oy,color,width,from){
  c.beginPath();if(from)c.moveTo(ox+from.x*s,oy+from.z*s);
  for(;i<pts.length;i++){
   const p=pts[i],x=ox+p.x*s,y=oy+p.z*s;
   if(p.break)c.moveTo(x,y);else c.lineTo(x,y);
  }
  c.strokeStyle=color;c.lineWidth=width;c.stroke();
 }
 function circle(c,x,y,r,fill,stroke){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();
  if(stroke){c.strokeStyle=stroke;c.stroke();}
 }
 function route(c,a,i,s,ox,oy,d){
  if(!a.length)return;
  line(c,a,i,s,ox,oy,'#e9e0cc',4.4*d,P);line(c,a,i,s,ox,oy,mint,2*d,P);
  const p=a.at(-1);circle(c,ox+p.x*s,oy+p.z*s,4*d,mint,ink);
 }
 function mini(){
  if(!record())return;
  const s=4.2*(cam.zoom>1.1?.8:1),x=100-P.x*s,z=100-P.z*s;
  mmc.save();mmc.beginPath();mmc.arc(100,100,91,0,Math.PI*2);mmc.clip();
  // Gümüş yön çentikleri, canavar ve etkileşim simgelerinin dışında kalır.
  mmc.strokeStyle='#e6bd7790';mmc.lineWidth=1.2;mmc.beginPath();
  for(let j=0;j<24;j++){
   const u=j*Math.PI/12,a=Math.sin(u),b=Math.cos(u),r=j%6?88:83;
   mmc.moveTo(100+r*a,100+r*b);mmc.lineTo(100+91*a,100+91*b);
  }
  mmc.stroke();
  const a=book.trail;
  if(a.length>2)line(mmc,a,Math.max(0,a.length-28),s,x,z,'#ffe1a697',1.6);
  for(const p of book.pins)circle(mmc,x+p.x*s,z+p.z*s,4,mint,ink);
  if(Z!==TOWN)for(const e of Z.enemies){
   if(!(e.boss||e.lord||e.rar>=2)||!visible(e))continue;
   const X=x+e.x*s,Y=z+e.z*s;
   mmc.strokeStyle=e.boss||e.lord?ember:gold;mmc.beginPath();
   mmc.moveTo(X,Y-7);mmc.lineTo(X+7,Y);mmc.lineTo(X,Y+7);mmc.lineTo(X-7,Y);mmc.closePath();mmc.stroke();
  }
  if(active){
   route(mmc,active,CLK.pi,s,x,z,1.3);
   let p=active[CLK.pi];if(p){
    for(let j=CLK.pi+1;j<active.length&&near(P,p)<15;j++)p=active[j];
    if(near(P,p)>14){
     mmc.translate(100,100);mmc.rotate(Math.atan2(p.z-P.z,p.x-P.x));
     mmc.beginPath();mmc.moveTo(86,0);mmc.lineTo(73,-7);mmc.lineTo(76,0);mmc.lineTo(73,7);mmc.closePath();
     mmc.fillStyle=mint;mmc.fill();mmc.strokeStyle=ink;mmc.stroke();
    }
   }
  }
  mmc.restore();
 }
 let paper=null;
 /* 1090: loncanın kesit defteri. Kâğıt, kuru mürekkep, elle çekilmiş duvar; kırmızı kalem yalnız gerçek duvarın üstünden ikinci kez geçer, yanlış yer göstermez. */
 const h1090=(k,n)=>((Math.imul(k*31+n,2654435761)>>>8)%1000)/1000;
 function terrain(c,w,W,H,s,ox,oy,d){
  c.fillStyle='#8d8573';c.fillRect(0,0,w,w);
  for(let i=0;i<150;i++){const r=(.02+h1090(i,3)*.07)*w;c.fillStyle=i%2?'#a69d8812':'#5f594c14';c.beginPath();c.arc(h1090(i,1)*w,h1090(i,2)*w,r,0,7);c.fill();}
  // basılı satırlar ve iki kat izi
  c.beginPath();for(let y=14*d;y<w;y+=14*d){c.moveTo(0,y);c.lineTo(w,y);}c.strokeStyle='#3f3a301c';c.lineWidth=d;c.stroke();
  for(const f of[.335,.668]){c.fillStyle='#4a443826';c.fillRect(w*f,0,1.2*d,w);c.fillStyle='#cdc4ae2e';c.fillRect(w*f+1.2*d,0,1.6*d,w);}
  const x0=Math.max(0,Math.floor(-ox/s)),x1=Math.min(W,Math.ceil((w-ox)/s));
  const z0=Math.max(0,Math.floor(-oy/s)),z1=Math.min(H,Math.ceil((w-oy)/s));
  const ac=(x,z)=>x>=0&&z>=0&&x<W&&z<H&&floor(z*W+x);
  // kaya: duvarın dibinde sık, uzağında seyrek eğik tarama
  c.beginPath();
  for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++){
   const k=z*W+x;if(floor(k))continue;
   const yakin=ac(x-1,z)||ac(x+1,z)||ac(x,z-1)||ac(x,z+1);
   if(!yakin&&!(ac(x-2,z)||ac(x+2,z)||ac(x,z-2)||ac(x,z+2)))continue;
   const X=ox+x*s,Y=oy+z*s,ad=(yakin?3:7)*d;
   for(let a=h1090(k,5)*ad;a<s;a+=ad){c.moveTo(X+a,Y);c.lineTo(X,Y+a);c.moveTo(X+s,Y+a);c.lineTo(X+a,Y+s);}
  }
  c.strokeStyle='#26221bb0';c.lineWidth=.9*d;c.stroke();
  for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++){
   const k=z*W+x;if(!floor(k))continue;
   c.fillStyle=tiles[(Math.imul(k^(k>>>5),2654435761)>>>29)&3];c.fillRect(ox+x*s,oy+z*s,s+.6,s+.6);
  }
  // duvar çizgisi: her parça hafif taşar
  const kalem=(renk,en,sec,kay)=>{c.beginPath();
   for(let z=z0;z<z1;z++)for(let x=x0;x<x1;x++){
    const k=z*W+x;if(!floor(k)||!sec(k))continue;const X=ox+x*s,Y=oy+z*s,t=(h1090(k,7)-.5)*1.4*d+kay,u=(h1090(k,8)-.5)*1.4*d+kay;
    if(!ac(x,z-1)){c.moveTo(X-d,Y+t);c.lineTo(X+s+d,Y+u);}
    if(!ac(x,z+1)){c.moveTo(X-d,Y+s-t);c.lineTo(X+s+d,Y+s-u);}
    if(!ac(x-1,z)){c.moveTo(X+t,Y-d);c.lineTo(X+u,Y+s+d);}
    if(!ac(x+1,z)){c.moveTo(X+s-t,Y-d);c.lineTo(X+s-u,Y+s+d);}
   }
   c.strokeStyle=renk;c.lineWidth=en;c.stroke();};
  c.lineCap='round';kalem('#1a1712',Math.max(1.6*d,Math.min(2.6*d,s*.2)),()=>true,0);
  kalem('#a63f22c4',1.5*d,k=>h1090(((k%W)/9|0)*131+((k/W|0)/9|0),11)<.1,2.6*d);
  c.lineCap='butt';
 }
 function draw(){
  // Open map only (4 Hz): use actual surveyed cells, not distance travelled, to
  // invalidate the cached terrain. A reveal can occur without a trail sample.
  const next=bounds(),changed=!frame||next.seen!==frame.seen;
  frame=next;
  const stale=points.some(p=>!validPoint(p));
  if(stale||changed){if(choice&&!validPoint(choice)){choice=target=null;path=[];}collect();refresh();}
  const c=M.cx,w=M.cv.width,W=Z.W,H=Z.H;
  const d=w/Math.max(1,M.cv.clientWidth),s=M.s=w*.91*zoom/frame.size;
  const ox=M.ox=w/2-(zoom>1?center.x:frame.x)*s,oy=M.oy=w/2-(zoom>1?center.z:frame.z)*s;
  c.save();c.lineWidth=d;
  // Önbellek yalnız panel açıkken yaşar. Gezinti sırasında görünür alan değişirse yenilenir.
  if(!paper||paper.width!==w||paper.ox!==ox||paper.oy!==oy||paper.unit!==s||paper.d!==d||paper.seen!==frame.seen){
   if(!paper)paper=document.createElement('canvas');
   paper.width=paper.height=w;paper.unit=s;paper.ox=ox;paper.oy=oy;paper.d=d;paper.seen=frame.seen;
   terrain(paper.getContext('2d'),w,W,H,s,ox,oy,d);
  }
  c.drawImage(paper,0,0);
  c.lineCap='round';c.lineJoin='round';
  c.setLineDash([2*d,4*d]);line(c,book.trail,0,s,ox,oy,'#4a4234',1.8*d);c.setLineDash([]);
  for(const e of Z.enemies)if(visible(e)){
   const X=ox+e.x*s,Y=oy+e.z*s,b=e.lord||e.boss;
   if(guard)circle(c,X,Y,(b?6:3)*s,'#ee492b26','#f47b5755');
   circle(c,X,Y,(b?6:e.rar>=2?4:2.5)*d,ember,ink);
   if(b)circle(c,X,Y,9*d,'transparent',ember);
  }
  for(const p of points){
   if(p.edge||!validPoint(p))continue;
   const X=ox+p.x*s,Y=oy+p.z*s,r=Math.max(6,Math.min(10,s/d))*d;
   if(p.key)c.drawImage(mmIco16(p.key),X-r,Y-r,r*2,r*2);
   else{
    circle(c,X,Y,r,ink,p.color);c.fillStyle=p.color;c.textAlign='center';c.textBaseline='middle';
    c.font='bold '+(r*1.45)+'px system-ui';c.fillText(p.pin||p.icon,X,Y);
   }
  }
  if(replay){
   let indexRoom=0;
   for(const room of book.rooms.values()){
    const X=ox+room.x*s,Y=oy+room.z*s;
    circle(c,X,Y,9*d,ink,gold);c.fillStyle=gold;c.textBaseline='middle';c.textAlign='center';
    c.font='bold '+(11*d)+'px Georgia,serif';c.fillText(++indexRoom,X,Y);
   }
   const sample=book.trail,phase=Math.min(1,(performance.now()-replay)/6000);
   const index=Math.floor(phase*(sample.length-1)),p=sample[index];
   if(p){
    line(c,sample.slice(0,index+1),0,s,ox,oy,gold,3*d);
    for(const e of book.events)if((phase===1||e.at<=p.at)&&e.at>=sample[0].at){
     const x=ox+e.x*s,y=oy+e.z*s;
     c.beginPath();c.moveTo(x-3*d,y-3*d);c.lineTo(x+3*d,y+3*d);c.moveTo(x+3*d,y-3*d);c.lineTo(x-3*d,y+3*d);
     c.strokeStyle=ember;c.lineWidth=2*d;c.stroke();
    }
    circle(c,ox+p.x*s,oy+p.z*s,5*d,gold,ink);
   }
  }
  if(path.length)route(c,path,0,s,ox,oy,d);
  else if(active)route(c,active,CLK.pi,s,ox,oy,d);
  if(choice&&target){
   const x=ox+target.x*s,y=oy+target.z*s;
   circle(c,x,y,9*d,'transparent',mint);
  }
  c.save();c.translate(ox+P.x*s,oy+P.z*s);c.rotate(-P.face+Math.PI);
  circle(c,0,0,10*d,'#7a2c18',ink);
  c.beginPath();c.moveTo(0,-8*d);c.lineTo(6*d,6*d);c.lineTo(0,3*d);c.lineTo(-6*d,6*d);c.closePath();c.fillStyle='#fff8dc';c.fill();c.restore();
  if(M.pad&&M.cur)circle(c,ox+M.cur.x*s,oy+M.cur.z*s,10*d,'transparent',gold);
  {
   const label=Z===TOWN?tr('KÜL KALESİ','ASH KEEP'):tr('KAT ','FLOOR ')+(Z.floor||1)+'   ·   '+tr('KEŞİF','EXPLORED')+'  '+frame.pct+'%';
   c.save();c.scale(d,d);c.font='bold 12px Georgia,serif';c.textAlign='left';
   const size=c.measureText(label).width+22;
   c.fillStyle='#1a1712ee';c.fillRect(7,7,size,27);c.fillStyle=gold;c.fillText(label,17,25);
   c.fillStyle='#4c4435';c.fillRect(7,34,size,2);c.fillStyle=mint;c.fillRect(7,34,size*frame.pct/100,2);
   c.restore();
  }
  // Mürekkep pusula: kuzey kırmızı
  c.translate(w-25*d,25*d);c.scale(d,d);
  for(let i=0;i<8;i++){
   c.beginPath();c.moveTo(0,i%2?-9:-16);c.lineTo(-3,0);c.lineTo(3,0);c.closePath();
   c.fillStyle=i===0?mint:i%2?'#4a4234':ink;c.fill();c.rotate(Math.PI/4);
  }
  circle(c,0,0,3,ink,gold);c.restore();
 }
 if(!disabled){
  if(typeof mapSize114!=='function')addEventListener('resize',()=>{if(M.on&&ui){size();mapDraw114();}});
  XTICK.push(()=>{if(active||runes?.visible)guide();});
  const oldMini=drawMap,oldOpen=mapOpen114,oldDraw=mapDraw114;
  drawMap=function(){const r=oldMini.apply(this,arguments);mini();return r;};
  const close=mapClose114;
  mapClose114=function(){
   paper=null;drag=null;replay=0;
   return close.apply(this,arguments);
  };
  mapDraw114=function(){
   if(!ui||!M.on)return oldDraw.apply(this,arguments);
   if(!record()||!M.on){mapClose114();return;}
   draw();
  };
  mapOpen114=function(){
   if(!record())return;
   mapBuild114();if(!ui)build();
   frame=bounds();zoom=1;center=here();replay=0;pinning=false;choice=target=drag=null;path=[];
   ui.title.textContent=Z===TOWN?tr('Kül Kalesi','Ash Keep'):tr('Mahzen','Dungeon')+'  ·  '+(Z.floor??P.floor??'');
   ui.sub.textContent='';
   collect();refresh();const r=oldOpen.apply(this,arguments);
   if(M.on){size();draw();ui.list.parentElement.scrollTop=0;}
   return r;
  };
  // Önceki mini harita pointerdown hareketi ile pointerup açılışı çakışmasın.
  document.getElementById('mm')?.addEventListener('pointerdown',e=>{
   if(MODE==='play'&&!PANEL&&!M.on&&Z&&!P.dead){e.stopImmediatePropagation();e.preventDefault();}
  },true);
  ON.add('kill',e=>{
   if(!book||zone!==Z||owner!==P||!e||!known(e.x,e.z))return;
   if(e.summon||e.ally)return;
   book.kills++;book.best=Math.max(book.best,++book.streak);
   if(e.rar>=2||e.boss||e.lord)book.elites++;
   book.events.push({x:e.x,z:e.z,at:performance.now()});
   if(book.events.length>64)book.events.shift();
  },-40,'av782');
  ON.add('hurt',n=>{
   if(n>0){if(book&&zone===Z&&owner===P)book.streak=0;if(active)stop();if(M.on&&Z!==TOWN)mapClose114();}
  },-40,'rota782');
 }
 return {search,record,get book(){return book},get path(){return path},get active(){return active},get points(){return points},plan,walk,stop};
})();
