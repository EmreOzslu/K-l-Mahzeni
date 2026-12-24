/* ================= ZİNDAN ÇEŞİTLİLİĞİ: 8 farklı yerleşim + kat havası ================= */
const LAYOUTS={rooms:'Oda ve Koridor',cave:'Doğal Mağara',hub:'Göbek Salonu',gauntlet:'Yılan Geçit',cloister:'Sütunlu Manastır',ring:'Halka Kuyu',chasm:'Uçurum Adaları',maze:'Kemik Labirenti',crypt:'Mezar Galerisi'};
function LG(z,W){z.W=W;z.H=W;const g=new Uint8Array(W*W).fill(1);z.grid=g;const set=(x,y,v)=>{if(x>0&&y>0&&x<W-1&&y<W-1)g[y*W+x]=v;};const get=(x,y)=>(x<0||y<0||x>=W||y>=W)?1:g[y*W+x];
 const mk=(x,y,w,h,circ)=>({x,y,w,h,circ,cx:Math.floor(x+w/2),cy:Math.floor(y+h/2)});
 const rect=(r,v)=>{if(!r.circ&&(v==null||typeof v==='number')&&Number.isSafeInteger(r.x)&&Number.isSafeInteger(r.y)&&Number.isSafeInteger(r.w)&&Number.isSafeInteger(r.h)&&Number.isSafeInteger(r.x+r.w)&&Number.isSafeInteger(r.y+r.h)){
   /* Normal odalarda iç sınırı kes ve bir kerede satırı doldur. Dairesel/kırık kesirli girişler eski örneklemeyi kullanır. */
   const x0=Math.max(1,r.x),x1=Math.min(W-1,r.x+r.w),y0=Math.max(1,r.y),y1=Math.min(W-1,r.y+r.h),val=v==null?0:v;if(x1<=x0||y1<=y0)return;for(let y=y0;y<y1;y++)g.fill(val,y*W+x0,y*W+x1);return;}
  for(let x=r.x;x<r.x+r.w;x++)for(let y=r.y;y<r.y+r.h;y++){if(r.circ){const dx=(x+.5-(r.x+r.w/2))/(r.w/2),dy=(y+.5-(r.y+r.h/2))/(r.h/2);if(dx*dx+dy*dy>1)continue;}set(x,y,v==null?0:v);}};
 const disk=(cx,cy,rad,v)=>{for(let x=Math.floor(cx-rad);x<=cx+rad;x++)for(let y=Math.floor(cy-rad);y<=cy+rad;y++)if((x+.5-cx)**2+(y+.5-cy)**2<=rad*rad)set(x,y,v==null?0:v);};
 const line=(x1,y1,x2,y2,w,v)=>{const n=Math.ceil(Math.max(Math.abs(x2-x1),Math.abs(y2-y1)))+1;for(let i=0;i<=n;i++){const t=i/n,x=x1+(x2-x1)*t,y=y1+(y2-y1)*t;for(let a=0;a<w;a++)for(let b=0;b<w;b++)set(Math.floor(x-w/2+a+.5),Math.floor(y-w/2+b+.5),v==null?0:v);}};
 const cor=(x1,y1,x2,y2,w)=>{if(chance(.5)){line(x1,y1,x2,y1,w);line(x2,y1,x2,y2,w);}else{line(x1,y1,x1,y2,w);line(x1,y2,x2,y2,w);}};
 const pil=(x,y)=>{if(get(x,y)===0){set(x,y,1);z.pil.add(y*W+x);}};
 return{W,g,set,get,mk,rect,disk,line,cor,pil};}
function layoutFinish(z,L,rooms,startI,exitR){const{W,g}=L;const s=rooms[startI||0];
 /* başlangıçtan ulaşılamayanı duvar yap */const seen=new Uint8Array(W*W);const st=[s.cy*W+s.cx];if(g[st[0]]!==0)g[st[0]]=0;seen[st[0]]=1;while(st.length){const c=st.pop();for(let k=0;k<4;k++){const n=c+(k===0?1:k===1?-1:k===2?W:-W);if(!seen[n]&&g[n]===0){seen[n]=1;st.push(n);}}}
 for(let i=0;i<W*W;i++)if(g[i]===0&&!seen[i])g[i]=1;
 let R2=rooms.filter(r=>seen[r.cy*W+r.cx]||r===s);if(R2[0]!==s)R2=[s].concat(R2.filter(r=>r!==s));
 let far=exitR&&seen[exitR.cy*W+exitR.cx]?exitR:null;if(!far){let fd=-1;R2.forEach(r=>{const d=dist(r.cx,r.cy,s.cx,s.cy);if(d>fd){fd=d;far=r;}});}
 for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)L.set(far.cx+a,far.cy+b,0);
 if(R2.length<2)R2.push(far===s?Object.assign({},s):far);
 z.rooms=R2;z.exitRoom=far;z.start={x:s.cx+.5,z:s.cy+.5};z.seen=new Uint8Array(W*W);}
/* Only the first two standard crypts get a walkable, encounter-free entry gallery.
   Preserve room anchors, existing walkable tiles and the seeded random stream. */
function earlyCryptGallery24(z){
 if(z.kind!=='dungeon'||(z.floor!==1&&z.floor!==2)||z.boss||z.world||z.pvp||z.noVar||z.reg9?.T?.lg!=='crypt')return;
 const {W,H,grid:g}=z,from=z.rooms[0],to=z.exitRoom,x0=from?.x;
 if(!from||!to||(x0!==4&&x0!==5))return;
 const sx=Math.floor(z.start.x),sy=Math.floor(z.start.z),target=to.cy*W+to.cx;
 const q=new Int32Array(g.length),steps=new Int16Array(g.length),st=sy*W+sx;
 const flood=()=>{steps.fill(-1);let head=0,tail=0;q[tail++]=target;steps[target]=0;
 while(head<tail){const c=q[head++],x=c%W,y=(c/W)|0;
  for(let k=0;k<4;k++){const n=k===0?(x>1?c-1:-1):k===1?(x<W-2?c+1:-1):k===2?(y>1?c-W:-1):(y<H-2?c+W:-1);
   if(n>=0&&g[n]===0&&steps[n]<0){steps[n]=steps[c]+1;q[tail++]=n;}}}};
 flood();const base=steps[st];if(base<=0)return;
 const mid=x0-2;let edge=x0;while(edge<sx&&g[sy*W+edge]!==0)edge++;
 // Entrance distance through a corner can shave one grid step; measure the original west edge directly.
 let join=Infinity;for(let y=sy-1;y<=sy+1;y++)for(let x=1;x<=edge;x++){
  const d=steps[y*W+x];if(d>=0)join=Math.min(join,d+Math.abs(x-mid)+sy-y);}
 if(!Number.isFinite(join))return;
 const desired=Math.round(base*1.30);let end=Math.min(H-3,Math.max(sy+3,sy+desired-join));
 for(let y=sy-1;y<=sy+1;y++)for(let x=1;x<edge;x++)g[y*W+x]=0;
 let built=sy+1;for(let attempt=0;attempt<3;attempt++){
  for(let y=built+1;y<=end+1;y++)for(let x=1;x<x0;x++)g[y*W+x]=0;built=end+1;
  flood();const short=desired-steps[end*W+mid];if(short<=0||end>=H-3||attempt===2)break;end=Math.min(H-3,end+short);
 }
 z.start={x:x0===5?3.25:2.5,z:end+.5};
}
const LGEN={
 cave(z){const L=LG(z,RI(60,68)),{W,g}=L;for(let i=0;i<W*W;i++)g[i]=chance(.45)?1:0;
  for(let it=0;it<5;it++){const n=g.slice();for(let y=1;y<W-1;y++){const a=(y-1)*W,b=y*W,c=(y+1)*W;let l=(n[a]?1:0)+(n[b]?1:0)+(n[c]?1:0),m=(n[a+1]?1:0)+(n[b+1]?1:0)+(n[c+1]?1:0);for(let x=1;x<W-1;x++){const k=x+1,r=(n[a+k]?1:0)+(n[b+k]?1:0)+(n[c+k]?1:0);g[b+x]=l+m+r>=5?1:0;l=m;m=r;}}}
  for(let y=0;y<W;y++)for(let x=0;x<W;x++)if(x<2||y<2||x>W-3||y>W-3)g[y*W+x]=1;
  const pts=[];for(let t=0;t<3000&&pts.length<15;t++){const x=RI(5,W-6),y=RI(5,W-6);if(g[y*W+x])continue;let o=0;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)o+=g[(y+b)*W+x+a]?0:1;if(o<19||pts.some(p=>dist(p[0],p[1],x,y)<9))continue;pts.push([x,y]);}
  pts.sort((a,b)=>a[0]+a[1]-b[0]-b[1]);const rooms=pts.map(([x,y])=>L.mk(x-4,y-4,8,8));for(let i=1;i<rooms.length;i++)if(chance(.5))L.line(rooms[i-1].cx,rooms[i-1].cy,rooms[i].cx,rooms[i].cy,2);
  for(let k=0;k<40;k++){const x=RI(3,W-4),y=RI(3,W-4);let o=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)o+=g[(y+b)*W+x+a]?0:1;if(o===9&&chance(.5))L.pil(x,y);}
  layoutFinish(z,L,rooms);},
 hub(z){const L=LG(z,62),{W}=L,c=W/2;const hub=L.mk(c-10,c-10,20,20,1);L.rect(hub);const n=RI(6,8),rooms=[],off=R(0,6);
  for(let i=0;i<n;i++){const a=off+i/n*6.283,rr=R(20,23),w=RI(7,10),h=RI(7,10);const x=Math.floor(c+Math.cos(a)*rr-w/2),y=Math.floor(c+Math.sin(a)*rr-h/2);const r=L.mk(Math.max(2,Math.min(W-w-3,x)),Math.max(2,Math.min(W-h-3,y)),w,h,chance(.3));L.rect(r);L.line(r.cx,r.cy,c,c,chance(.5)?3:2);rooms.push(r);}
  for(let i=0;i<n;i++)if(chance(.35)){const a=rooms[i],b=rooms[(i+1)%n];L.cor(a.cx,a.cy,b.cx,b.cy,2);}
  for(let i=0;i<8;i++){const a=i/8*6.283;L.pil(Math.floor(c+Math.cos(a)*6.5),Math.floor(c+Math.sin(a)*6.5));}
  const all=[rooms[0],hub].concat(rooms.slice(1));layoutFinish(z,L,all,0,rooms[Math.floor(n/2)]);},
 gauntlet(z){const L=LG(z,70),{W}=L,rows=4,rooms=[];const ys=[];for(let i=0;i<rows;i++)ys.push(8+i*Math.floor((W-16)/(rows-1)));
  let px=6,py=ys[0];const first=L.mk(3,py-4,8,8);L.rect(first);rooms.push(first);
  for(let i=0;i<rows;i++){const toRight=i%2===0,x2=toRight?W-8:7;const segs=RI(3,4);for(let s=1;s<=segs;s++){const tx=Math.round(px+(x2-px)*s/segs);const w=s===segs?3:RI(2,4);L.line(px,py,tx,py+RI(-2,2),w);px=tx;
    if(s<segs||i===rows-1){const rw=RI(7,10),rh=RI(7,11);const r=L.mk(Math.max(2,Math.min(W-rw-3,px-rw/2|0)),Math.max(2,Math.min(W-rh-3,py-rh/2|0)),rw,rh,chance(.25));L.rect(r);rooms.push(r);}}
   if(i<rows-1){L.line(px,py,px,ys[i+1],3);py=ys[i+1];}}
  layoutFinish(z,L,rooms,0,rooms[rooms.length-1]);},
 cloister(z){const L=LG(z,60),{W}=L,N=4,S=13,o=4,rooms=[],grid=[];
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const w=RI(8,10),h=RI(8,10);const r=L.mk(o+i*S+RI(0,2),o+j*S+RI(0,2),w,h);r.gi=i;r.gj=j;grid.push(r);}
  const keep=grid.filter((r,k)=>k===0||k===grid.length-1||chance(.82));keep.forEach(r=>{L.rect(r);rooms.push(r);if(r.w>=9&&r.h>=9&&chance(.6))for(const[a,b]of[[2,2],[r.w-3,2],[2,r.h-3],[r.w-3,r.h-3]])L.pil(r.x+a,r.y+b);});
  const at=(i,j)=>keep.find(r=>r.gi===i&&r.gj===j);for(const r of keep){const rt=at(r.gi+1,r.gj),dn=at(r.gi,r.gj+1);if(rt&&(chance(.75)||!dn))L.line(r.cx,r.cy,rt.cx,rt.cy,chance(.4)?3:2);if(dn&&(chance(.75)||!rt))L.line(r.cx,r.cy,dn.cx,dn.cy,chance(.4)?3:2);}
  /* uzun avlu koridoru */const j=RI(0,N-1),y=o+j*S+5;L.line(o+2,y,W-o-3,y,2);
  layoutFinish(z,L,rooms,0,rooms[rooms.length-1]);},
 ring(z){const L=LG(z,62),{W}=L,c=W/2;for(let y=0;y<W;y++)for(let x=0;x<W;x++){const d=Math.hypot(x+.5-c,y+.5-c);if(d>16&&d<21)L.set(x,y,0);}
  const core=L.mk(c-6,c-6,12,12,1);L.rect(core);const rooms=[];const n=RI(5,7),off=R(0,6);
  for(let i=0;i<n;i++){const a=off+i/n*6.283,w=RI(6,9),h=RI(6,9),x=Math.floor(c+Math.cos(a)*25.5-w/2),y=Math.floor(c+Math.sin(a)*25.5-h/2);const r=L.mk(Math.max(2,Math.min(W-w-3,x)),Math.max(2,Math.min(W-h-3,y)),w,h);L.rect(r);L.line(r.cx,r.cy,c+Math.cos(a)*18,c+Math.sin(a)*18,2);rooms.push(r);}
  const ba=off+R(0,6);L.line(c,c,c+Math.cos(ba)*18,c+Math.sin(ba)*18,2);for(let i=0;i<14;i++){const a=i/14*6.283;if(chance(.5))L.pil(Math.floor(c+Math.cos(a)*18.5),Math.floor(c+Math.sin(a)*18.5));}
  for(let i=0;i<6;i++){const a=i/6*6.283;L.pil(Math.floor(c+Math.cos(a)*3.5),Math.floor(c+Math.sin(a)*3.5));}
  layoutFinish(z,L,rooms.concat([core]),0,core);},
 chasm(z){const L=LG(z,62),{W}=L;const big=L.mk(8,8,46,46);L.rect(big,2);const isl=[];
  for(let t=0;t<200&&isl.length<9;t++){const x=RI(14,W-15),y=RI(14,W-15),rad=R(3.2,5.2);if(isl.some(o=>dist(o.x,o.y,x,y)<o.r+rad+4))continue;isl.push({x,y,r:rad});}
  isl.sort((a,b)=>a.x+a.y-b.x-b.y);const st=L.mk(2,2,9,9);L.rect(st);const rooms=[st];
  isl.forEach(o=>{L.disk(o.x,o.y,o.r,0);rooms.push(L.mk(Math.floor(o.x-o.r),Math.floor(o.y-o.r),Math.ceil(o.r*2),Math.ceil(o.r*2),1));});
  L.line(st.cx,st.cy,isl[0].x,isl[0].y,2);for(let i=1;i<isl.length;i++)L.line(isl[i-1].x,isl[i-1].y,isl[i].x,isl[i].y,2);if(isl.length>3)L.line(isl[0].x,isl[0].y,isl[isl.length-2].x,isl[isl.length-2].y,2);
  const pool=L.mk(8,8,46,46);pool.pool={x:31,z:31,w:46,h:46};pool.cx=isl[1]?isl[1].x:31;pool.cy=isl[1]?isl[1].y:31;/* sıvı düzlemi için gizli oda */
  layoutFinish(z,L,rooms,0,rooms[rooms.length-1]);z.rooms.splice(1,0,Object.assign(pool,{x:8,y:8,w:49.6,h:49.6,cx:pool.cx,cy:pool.cy}));z.chasm=1;},
 maze(z){const L=LG(z,61),{W}=L,C=3,N=Math.floor((W-2)/C);const vis=new Uint8Array(N*N);const cell=(i,j)=>{for(let a=0;a<2;a++)for(let b=0;b<2;b++)L.set(1+i*C+a,1+j*C+b,0);};
  const st=[[0,0]];vis[0]=1;cell(0,0);while(st.length){const[i,j]=st[st.length-1];const nb=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>[i+a,j+b]).filter(([a,b])=>a>=0&&b>=0&&a<N&&b<N&&!vis[b*N+a]);
   if(!nb.length){st.pop();continue;}const[a,b]=pick(nb);vis[b*N+a]=1;cell(a,b);for(let s=0;s<C;s++)for(let t=0;t<2;t++){if(a!==i)L.set(1+Math.min(i,a)*C+s,1+j*C+t,0);else L.set(1+i*C+t,1+Math.min(j,b)*C+s,0);}st.push([a,b]);}
  for(let k=0;k<70;k++){const x=RI(2,W-3),y=RI(2,W-3);if(L.get(x,y)===1&&((L.get(x-1,y)===0&&L.get(x+1,y)===0)||(L.get(x,y-1)===0&&L.get(x,y+1)===0)))L.set(x,y,0);}
  const rooms=[];const st0=L.mk(1,1,7,7);L.rect(st0);rooms.push(st0);for(let t=0;t<200&&rooms.length<11;t++){const w=RI(6,9),h=RI(6,9),x=RI(3,W-w-3),y=RI(3,W-h-3);const r=L.mk(x,y,w,h,chance(.3));if(rooms.some(o=>x<o.x+o.w+3&&x+w+3>o.x&&y<o.y+o.h+3&&y+h+3>o.y))continue;L.rect(r);rooms.push(r);}
  rooms.sort((a,b)=>a.cx+a.cy-b.cx-b.cy);layoutFinish(z,L,rooms,0,rooms[rooms.length-1]);},
 crypt(z){const L=LG(z,64),{W}=L,rooms=[];/* uzun galeri + iki yanda mezar hücreleri */const y0=RI(20,26);const hall=L.mk(4,y0,W-8,7);L.rect(hall);rooms.push(L.mk(4,y0,9,7));
  for(let x=8;x<W-8;x+=4)L.pil(x,y0+1),L.pil(x,y0+5);
  for(let x=8;x<W-12;x+=RI(7,10)){if(chance(.8)){const h=RI(5,8),r=L.mk(x,y0-h-2,RI(5,7),h,chance(.2));L.rect(r);L.line(r.cx,r.y+r.h,r.cx,y0,2);rooms.push(r);}if(chance(.8)){const h=RI(5,8),r=L.mk(x+2,y0+9,RI(5,7),h,chance(.2));L.rect(r);L.line(r.cx,r.y,r.cx,y0+6,2);rooms.push(r);}}
  const y1=RI(46,52);const hall2=L.mk(10,y1,W-20,6);L.rect(hall2);L.line(W-12,y0+3,W-12,y1+3,3);const sanct=L.mk(W/2-6,y1-1,12,9,1);L.rect(sanct);for(let x=14;x<W-14;x+=4)L.pil(x,y1+1);
  rooms.push(L.mk(W-16,y1,8,6));rooms.push(sanct);layoutFinish(z,L,rooms,0,sanct);}};
{const _gd=genDungeon;genDungeon=function(z){if(z.boss||(ACTS[z.act]&&ACTS[z.act].outdoor)||z.world||z.noVar)return _gd(z);
 const keys=Object.keys(LAYOUTS);const pickL=chance(.22)?'rooms':pick(keys.slice(1));z.layout=pickL;
 if(pickL==='rooms')return _gd(z);try{LGEN[pickL](z);if(!z.rooms||z.rooms.length<3)throw 0;}catch(e){z.layout='rooms';z.pil=new Set();return _gd(z);}};}
/* kat havası: renk, sis, ışık */
const MOODS=[null,null,{n:'Sisli',fog:0x6a7a7a,fm:.55,h:1},{n:'Kan Işığı',fog:0x5a1010,fm:.35,h:1.05,lt:0xff4a3a},{n:'Buz Nefesi',fog:0x1a3a5a,fm:.45,h:1.1,lt:0x7ab8ff},{n:'Zifiri',fog:0x000000,fm:.6,h:.6},{n:'Altın Toz',fog:0x5a4210,fm:.35,h:1.15,lt:0xffc060},{n:'Zehir Buğusu',fog:0x2a4a12,fm:.45,h:1,lt:0x9aff40}];
{const _ae=applyEnv;applyEnv=function(z){_ae(z);const m=z.mood;if(!m)return;const c=new THREE.Color(scene.fog.color.getHex()).lerp(new THREE.Color(m.fog),m.fm);scene.fog.color.copy(c);scene.background.copy(c);hemi.intensity*=m.h;if(m.lt)hemi.color.lerp(new THREE.Color(m.lt),.35);};}
{const _ef4=enterFloor;enterFloor=function(f,s){const b=Z;_ef4(f,s);if(Z!==b&&Z.kind==='dungeon'&&!Z.boss){const lay=Z.layout&&Z.layout!=='rooms'?LAYOUTS[Z.layout]:null;
  Z.mood=MOODS[(Math.imul(Z.seed||1,2654435761)>>>0)%MOODS.length];if(Z.mood)applyEnv(Z);const t=[lay,Z.mood&&Z.mood.n].filter(Boolean).join(' · ');if(t)after(.8,()=>msg(`<b style="color:#c8b090">${t}</b>`));}};}
window.__lay={LGEN,LAYOUTS};
