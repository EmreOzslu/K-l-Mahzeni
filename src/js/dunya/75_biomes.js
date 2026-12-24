/* ================= ALFA 0.9.3 · BİYOMLAR: her katta başka bir dünya =================
   65 öğe: 10 duvar biçimi · 10 arazi şekillendirici · 12 zemin dokusu · 13 ortam efekti · 20 prosedürel obje
   Hepsi instanced (obje türü başına tek çizim çağrısı); oynanış ızgarası yalnızca güvenli biçimde değişir (açmak serbest, kapatmak sadece etrafı tamamen açık hücrelerde). */
const BIOMES=[
 {n:'Çökmüş Katedral',wall:'cathedral',wt:[1.05,.98,.9],ft:[1,.96,.9],dec:['mosaic','crack'],props:['column','banner','candles','sarco','statue'],amb:'dust',fx:['shaft'],ter:['alcove','dais','island'],fog:0x2a2018},
 {n:'Kristal Damarı',wall:'crystal',wt:[.55,.95,1.25],ft:[.7,.8,1],dec:['sparkle','crack'],props:['crystal','rocks','stalag','runestone'],amb:'sparkle',fx:['mist'],ter:['erode','chasm'],fog:0x0e2234},
 {n:'Kök Mağarası',wall:'organic',wt:[.8,.85,.6],ft:[.78,.9,.66],dec:['moss','roots'],props:['roots','mushroom','shrub','rocks','web'],amb:'spore',fx:['mist'],ter:['erode','island'],fog:0x18240e},
 {n:'Kemik Ossuaryumu',wall:'bone',wt:[1.3,1.22,1.02],ft:[1,.95,.85],dec:['bonedust','blood'],props:['skulls','bones','cage','candles','sarco'],amb:'ash',fx:['chains'],ter:['alcove','pit'],fog:0x241c14},
 {n:'Demir Dökümhane',wall:'iron',wt:[.62,.6,.62],ft:[.75,.68,.62],dec:['lava','ash'],props:['anvil','spikes','cage','rocks','brazier5'],amb:'ember',fx:['chains'],ter:['island','pit'],fog:0x2a120a},
 {n:'Buz Mahzeni',wall:'ice',wt:[.8,1,1.3],ft:[.85,.95,1.15],dec:['frost','crack'],props:['stalag','crystal','rocks','shrub'],amb:'snow',fx:['mist'],ter:['erode','chasm'],fog:0x1a2a3a},
 {n:'Obsidyen Uçurum',wall:'obsidian',wt:[.32,.3,.36],ft:[.55,.5,.55],dec:['lava','crack'],props:['obelisk','runestone','spikes','crystal'],amb:'ember',fx:['shaft'],ter:['chasm','pit'],fog:0x1a0a14},
 {n:'Yıkık Kale',wall:'ruin',wt:[.95,.9,.85],ft:[.95,.9,.85],dec:['crack','blood'],props:['column','banner','rocks','grave','spikes'],amb:'dust',fx:['shaft'],ter:['island','alcove'],fog:0x22201c},
 {n:'Taş Teraslar',wall:'terrace',wt:[1.2,1.02,.78],ft:[1.15,1,.8],dec:['sand','mosaic'],props:['obelisk','runestone','column','statue'],amb:'dust',fx:['shaft'],ter:['dais','erode'],fog:0x2e2416},
 {n:'Batık Türbe',wall:'rock',wt:[.7,.82,.74],ft:[.7,.8,.75],dec:['puddle','moss'],props:['grave','sarco','mushroom','candles','web'],amb:'firefly',fx:['mist'],ter:['pit','erode'],fog:0x10201c}];
function biomeOf(z){if(!z||z.kind==='town'||z.world||z.boss||!z.rooms)return null;if(z.reg9){const T=z.reg9.T;if(T.out||z.big9||(ACTS[z.act]&&ACTS[z.act].outdoor)||!T.bio)return null;return BIOMES[T.bio[(z.floor||0)%T.bio.length]];}if(ACTS[z.act]&&ACTS[z.act].outdoor)return null;const f=(z.floor||1)+(z.act||0)*3+(z.tier||0)*5+((z.mods&&z.mods.length)||0);return BIOMES[(f*7)%BIOMES.length];}
/* ---------- arazi şekillendiriciler (ızgara) ---------- */
{const _gd=genDungeon;genDungeon=function(z){const r=_gd.apply(this,arguments);try{const B=biomeOf(z);if(!B)return r;z.biome5=B;terrain5(z,B);}catch(e){console.warn('terrain5',e);}return r;};}
function terrain5(z,B){const W=z.W,H=z.H,g=z.grid,id=z.id||1;z.void5=new Set();z.bridge5=[];z.dais5=[];
 const at=(x,y)=>(x<1||y<1||x>=W-1||y>=H-1)?1:g[y*W+x];const set=(x,y,v)=>{if(x>1&&y>1&&x<W-2&&y<H-2)g[y*W+x]=v;};
 const allOpen=(x,y,r)=>{for(let a=-r;a<=r;a++)for(let b=-r;b<=r;b++)if(at(x+a,y+b)!==0)return false;return true;};
 const safeRoom=r=>r!==z.rooms[0]&&r!==z.exitRoom;
 for(const t of B.ter){
  if(t==='erode'){const add=[];for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){if(g[y*W+x]!==1||z.pil.has(y*W+x))continue;let need=3;scan:for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(at(x+a,y+b)===0&&--need===0)break scan;if(!need&&vnoise(x*.35,y*.35,id)>.56)add.push(y*W+x);}for(let i=0;i<add.length;i++)g[add[i]]=0;}
  if(t==='alcove'){z.rooms.forEach(r=>{for(let k=0;k<2;k++){const side=RI(0,3);const x=side<2?RI(r.x+1,r.x+r.w-2):(side===2?r.x-1:r.x+r.w),y=side>=2?RI(r.y+1,r.y+r.h-2):(side===0?r.y-1:r.y+r.h);const dx=side===2?-1:side===3?1:0,dy=side===0?-1:side===1?1:0;
    if(at(x,y)===1&&at(x+dx,y+dy)===1&&at(x+dx*2,y+dy*2)===1&&at(x+dy,y+dx)===1&&at(x-dy,y-dx)===1){set(x,y,0);(z.alc5=z.alc5||[]).push([x+.5,y+.5]);}}});}
  if(t==='island'){z.rooms.forEach(r=>{if(!safeRoom(r)||r.w<9||r.h<9)return;for(let k=0;k<RI(2,4);k++){const x=RI(r.x+2,r.x+r.w-3),y=RI(r.y+2,r.y+r.h-3);if(dist(x,y,r.cx,r.cy)<2.5)continue;if(allOpen(x,y,1))set(x,y,1);}});}
  if(t==='pit'){z.rooms.forEach(r=>{if(!safeRoom(r)||r.w<9||r.h<9||chance(.45))return;const x=RI(r.x+2,r.x+r.w-4),y=RI(r.y+2,r.y+r.h-4);if(dist(x,y,r.cx,r.cy)<3)return;for(let a=-1;a<=2;a++)for(let b=-1;b<=2;b++)if(at(x+a,y+b)!==0)return;
    for(let a=0;a<2;a++)for(let b=0;b<2;b++){set(x+a,y+b,2);z.void5.add((y+b)*W+x+a);}});}
  if(t==='chasm'){z.rooms.forEach(r=>{if(!safeRoom(r)||r.w<11||r.h<11||r.pool||chance(.35))return;const cx=r.x+r.w/2,cy=r.y+r.h/2,rx=r.w/2-3,ry=r.h/2-3;const cells=[];
    for(let x=r.x+3;x<r.x+r.w-3;x++)for(let y=r.y+3;y<r.y+r.h-3;y++){const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;if(dx*dx+dy*dy<1+vnoise(x*.6,y*.6,id+5)*.35-.2&&at(x,y)===0)cells.push(x,y);}
    if(cells.length<12)return;for(let i=0;i<cells.length;i+=2){const x=cells[i],y=cells[i+1];set(x,y,2);z.void5.add(y*W+x);}
    /* köprü: odanın ortasından boydan boya 2 hücre */const hz=r.w>=r.h;for(let i=(hz?r.x:r.y);i<(hz?r.x+r.w:r.y+r.h);i++)for(let k=0;k<2;k++){const x=hz?i:Math.floor(cx)-1+k,y=hz?Math.floor(cy)-1+k:i;if(z.void5.has(y*W+x)){set(x,y,0);z.void5.delete(y*W+x);z.bridge5.push([x,y,hz]);}}});}
  if(t==='dais'){z.rooms.forEach(r=>{if(!safeRoom(r)||r.w<9||r.h<9||chance(.5))return;if(allOpen(r.cx,r.cy,2))z.dais5.push([r.cx+.5,r.cy+.5,Math.min(r.w,r.h)/2-2.2]);});}}
}
/* ---------- dokular ---------- */
const BTX={};
function decalTex(k){if(BTX[k])return BTX[k];const S=128,c=document.createElement('canvas');c.width=c.height=S*2;const x=c.getContext('2d');x.scale(2,2);const rnd=mulberry(k.length*977+k.charCodeAt(0));const rr=(a,b)=>a+rnd()*(b-a);
 const blob=(col,n,r0,r1,a)=>{for(let i=0;i<n;i++){const px=rr(16,112),py=rr(16,112),r=rr(r0,r1);const gr=x.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,col.replace('A',a));gr.addColorStop(1,col.replace('A','0'));x.fillStyle=gr;x.beginPath();x.arc(px,py,r,0,7);x.fill();}};
 const line=(col,n,w,seg)=>{x.strokeStyle=col;x.lineCap='round';for(let i=0;i<n;i++){x.lineWidth=rr(w*.5,w);x.beginPath();let px=rr(10,118),py=rr(10,118);x.moveTo(px,py);for(let s=0;s<seg;s++){px+=rr(-18,18);py+=rr(-18,18);x.lineTo(px,py);}x.stroke();}};
 /* birikinti: yuvarlak leke değil, taşın çukuruna yayılmış düzensiz kenar; ic(yol) içini boyar */
 const gol=(cx,cy,r,ic)=>{const n=40,f=rr(0,6),y=new Path2D();for(let i=0;i<=n;i++){const a=i/n*6.283,d=r*(1+.20*Math.sin(a*2+f)+.13*Math.sin(a*3-f*2)+.07*Math.sin(a*7+f*3)+.04*Math.sin(a*13+f));y[i?'lineTo':'moveTo'](cx+Math.cos(a)*d,cy+Math.sin(a)*d*.86);}y.closePath();ic(y,r,cx,cy);};
 switch(k){
  case'crack':line('rgba(10,8,6,.85)',5,2.4,6);line('rgba(10,8,6,.5)',8,1.2,3);break;
  case'moss':blob('rgba(70,110,40,A)',14,8,22,'.55');blob('rgba(120,150,60,A)',8,4,10,'.5');break;
  case'mosaic':for(let i=0;i<8;i++)for(let j=0;j<8;j++){if(rnd()<.25)continue;x.fillStyle=['#7a3020','#c8a060','#2a4a6a','#d8ccb0'][(i+j+((i*j)%3))%4];x.globalAlpha=rr(.35,.7);x.fillRect(i*16+1,j*16+1,14,14);}x.globalAlpha=1;break;
  case'sparkle':for(let i=0;i<40;i++){x.fillStyle=`rgba(${120+rnd()*80|0},${220+rnd()*35|0},255,${rr(.4,1)})`;const px=rr(4,124),py=rr(4,124),s=rr(1,3);x.fillRect(px,py,s,s);}blob('rgba(80,180,255,A)',4,10,26,'.25');break;
  case'roots':line('rgba(60,40,22,.9)',6,6,7);line('rgba(90,64,36,.8)',8,2.5,5);break;
  case'bonedust':blob('rgba(220,210,180,A)',10,6,18,'.45');for(let i=0;i<10;i++){x.fillStyle='rgba(235,225,200,.9)';x.save();x.translate(rr(10,118),rr(10,118));x.rotate(rr(0,3));x.fillRect(-7,-1.5,14,3);x.beginPath();x.arc(-7,0,2.4,0,7);x.arc(7,0,2.4,0,7);x.fill();x.restore();}break;
  case'blood':{const ic=(y,r,cx,cy)=>{const g=x.createRadialGradient(cx,cy,r*.1,cx,cy,r*1.2);g.addColorStop(0,'rgba(66,3,3,.92)');g.addColorStop(.7,'rgba(84,7,5,.9)');g.addColorStop(1,'rgba(40,2,2,.95)');x.fillStyle=g;x.fill(y);x.strokeStyle='rgba(30,1,1,.7)';x.lineWidth=1.4;x.stroke(y);x.save();x.clip(y);x.strokeStyle='rgba(235,170,150,.34)';x.lineWidth=r*.09;x.lineCap='round';x.beginPath();x.arc(cx,cy,r*.68,3.6,4.7);x.stroke();x.restore();};
   gol(62,64,30,ic);gol(96,84,9,ic);gol(30,40,7,ic);for(let i=0;i<14;i++){const a=rr(0,6.28),d=rr(38,58);gol(64+Math.cos(a)*d,64+Math.sin(a)*d,rr(.8,3),ic);}break;}
  case'lava':x.shadowColor='#ff6a10';x.shadowBlur=10;line('rgba(255,120,30,1)',4,4,7);line('rgba(255,210,90,1)',4,1.4,6);break;
  case'ash':blob('rgba(255,255,255,A)',12,8,24,'.6');blob('rgba(255,255,255,A)',8,3,8,'.45');break;
  case'frost':{gol(64,64,38,(y,r,cx,cy)=>{const g=x.createRadialGradient(cx,cy,2,cx,cy,r*1.25);g.addColorStop(0,'rgba(150,190,215,.42)');g.addColorStop(.75,'rgba(175,212,232,.36)');g.addColorStop(1,'rgba(225,242,252,.62)');x.fillStyle=g;x.fill(y);x.strokeStyle='rgba(235,248,255,.75)';x.lineWidth=1;x.stroke(y);});
   const dal=(px,py,a,b,d)=>{if(d<0||b<3)return;const qx=px+Math.cos(a)*b,qy=py+Math.sin(a)*b;x.lineWidth=.5+d*.45;x.beginPath();x.moveTo(px,py);x.lineTo(qx,qy);x.stroke();for(const e of[-.9,.9])dal(px+(qx-px)*.55,py+(qy-py)*.55,a+e,b*.5,d-1);dal(qx,qy,a+rr(-.2,.2),b*.62,d-1);};x.strokeStyle='rgba(236,248,255,.62)';x.lineCap='round';for(let i=0;i<9;i++){const a=i/9*6.283+rr(-.2,.2);dal(64+Math.cos(a)*8,64+Math.sin(a)*8,a,rr(15,22),3);}break;}
  case'sand':blob('rgba(200,160,100,A)',16,10,30,'.45');for(let i=0;i<5;i++){x.strokeStyle='rgba(150,110,60,.35)';x.lineWidth=2;x.beginPath();x.moveTo(0,20+i*22);for(let s=0;s<=8;s++)x.lineTo(s*16,20+i*22+Math.sin(s*1.3+i)*4);x.stroke();}break;
  case'puddle':{const ic=(y,r,cx,cy)=>{const g=x.createLinearGradient(cx-r,cy-r,cx+r,cy+r);g.addColorStop(0,'rgba(58,84,96,.9)');g.addColorStop(.4,'rgba(16,28,36,.94)');g.addColorStop(1,'rgba(10,18,24,.95)');x.fillStyle=g;x.fill(y);x.strokeStyle='rgba(6,10,12,.55)';x.lineWidth=3;x.stroke(y);x.strokeStyle='rgba(170,200,212,.32)';x.lineWidth=.9;x.stroke(y);x.save();x.clip(y);x.fillStyle='rgba(190,218,228,.20)';x.beginPath();x.ellipse(cx-r*.25,cy-r*.3,r*.5,r*.12,-.5,0,7);x.fill();x.restore();};gol(58,62,34,ic);gol(103,92,11,ic);gol(98,34,7,ic);break;}}
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return BTX[k]=t;}
function softTex(){if(BTX.soft)return BTX.soft;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return BTX.soft=new THREE.CanvasTexture(c);}
/* ---------- 20 prosedürel obje ---------- */
const PROP5={};
function prop5(k){if(PROP5[k])return PROP5[k];const H=hg(),L=[];let col=0x8a8078,o={};
 const cyl=(x,y,z,r1,h,rx,rz)=>L.push(PT(H.cyl,x,y,z,rx||0,0,rz||0,r1,h,r1)),cone=(x,y,z,r,h,rx,rz)=>L.push(PT(H.cone,x,y,z,rx||0,0,rz||0,r,h,r)),box=(x,y,z,w,h,d,ry)=>L.push(PT(H.box,x,y,z,0,ry||0,0,w,h,d)),sph=(x,y,z,r,sy)=>L.push(PT(H.sph,x,y,z,0,0,0,r,sy||r,r));
 switch(k){
  case'stalag':cone(0,.5,0,.22,1);cone(.22,.32,.1,.13,.64);cone(-.15,.25,-.12,.1,.5);col=0x7a7068;break;
  case'crystal':[[0,0,.0,.16,1.1],[.15,.1,.4,.1,.7],[-.14,-.06,-.5,.09,.6],[.05,-.15,.25,.08,.5]].forEach(([x,z,t,r,h])=>L.push(PT(new THREE.OctahedronGeometry(1,0),x,h*.45,z,t*.4,0,t,r,h*.5,r)));col=0x6ad8ff;o={e:0x1a8ac8,ei:.9,r:.2};break;
  case'mushroom':[[0,0,1],[.25,.12,.7],[-.18,.2,.55]].forEach(([x,z,s])=>{cyl(x,.2*s,z,.05*s,.4*s);L.push(PT(H.dome,x,.38*s,z,0,0,0,.2*s,.13*s,.2*s));});col=0xb08a6a;o={e:0x4a2a10,ei:.35};break;
  case'bones':for(let i=0;i<6;i++){const a=i*1.1;cyl(Math.cos(a)*.18,.05,Math.sin(a)*.18,.025,.4,Math.PI/2,a);}sph(.05,.1,0,.1,.09);col=0xd8ccb0;break;
  case'skulls':for(let i=0;i<7;i++){const a=i*.9,r=i<5?.2:.07;sph(Math.cos(a)*r,.09+(i>=5?.14*(i-4):0),Math.sin(a)*r,.1,.09);}col=0xe0d4b8;break;
  case'column':cyl(0,.55,0,.3,1.1);cyl(0,.05,0,.38,.1);L.push(PT(H.cyl,.55,.18,.2,Math.PI/2,0,.3,.28,.9,.28));col=0xb0a898;break;
  case'grave':box(0,.35,0,.5,.7,.12);L.push(PT(H.cyl,0,.7,0,Math.PI/2,0,0,.25,.12,.25));box(0,.04,.18,.6,.08,.5);col=0x8a8a84;break;
  case'obelisk':L.push(PT(new THREE.CylinderGeometry(.18,.32,2.4,4),0,1.2,0,0,Math.PI/4,0,1,1,1));L.push(PT(new THREE.ConeGeometry(.2,.35,4),0,2.55,0,0,Math.PI/4,0,1,1,1));box(0,.08,0,.8,.16,.8);col=0x3a3238;o={e:0x5a1a6a,ei:.25};break;
  case'roots':for(let i=0;i<5;i++){const a=i*1.3;L.push(PT(H.torT,Math.cos(a)*.3,.02,Math.sin(a)*.3,Math.PI/2,0,a,.45,.45,1.6));}col=0x4a3420;break;
  case'web':for(let i=0;i<6;i++)L.push(PT(H.box,0,.9,0,0,0,i/6*Math.PI,.012,1.6,.004));for(let r=1;r<=3;r++)L.push(PT(H.torT,0,.9,0,0,0,0,r*.22,r*.22,.08));col=0xd0d0d8;o={t:1,op:.5};break;
  case'cage':for(let i=0;i<10;i++){const a=i/10*Math.PI*2;cyl(Math.cos(a)*.35,.6,Math.sin(a)*.35,.018,1.2);}L.push(PT(H.ring,0,1.2,0,0,0,0,.37,.04,.37));L.push(PT(H.ring,0,.05,0,0,0,0,.37,.06,.37));cone(0,1.4,0,.38,.4);col=0x3a3a3e;o={m:.6,r:.5};break;
  case'banner':cyl(0,1.1,0,.03,2.2);box(0,1.55,.02,.55,1.0,.02);cone(0,2.25,0,.05,.12);col=0x6a1a14;break;
  case'candles':for(let i=0;i<7;i++){const a=i*.9,r=i?.16:0,h=.15+((i*37)%5)*.06;cyl(Math.cos(a)*r,h/2,Math.sin(a)*r,.03,h);sph(Math.cos(a)*r,h+.03,Math.sin(a)*r,.018,.035);}col=0xe8d8b0;o={e:0xff9a40,ei:.55};break;
  case'sarco':box(0,.32,0,1.6,.64,.72);box(0,.7,0,1.7,.12,.8);box(0,.8,0,1.2,.1,.4);col=0x7a7468;break;
  case'spikes':for(let i=0;i<7;i++){const a=i*.9,r=i?.22:0;cone(Math.cos(a)*r,.3,Math.sin(a)*r,.07,.6+(i%3)*.15,(i%2?.2:-.2),(i%3-1)*.2);}col=0x4a4448;o={m:.5,r:.45};break;
  case'rocks':for(let i=0;i<5;i++){const a=i*1.4,r=i?.32:0;L.push(PT(new THREE.DodecahedronGeometry(1,0),Math.cos(a)*r,.12,Math.sin(a)*r,i,i*2,0,.25-i*.03,.18,.22));}col=0x6a625a;break;
  case'shrub':for(let i=0;i<7;i++){const a=i*.9;cyl(Math.cos(a)*.12,.35,Math.sin(a)*.12,.02,.7,Math.sin(a)*.5,Math.cos(a)*.5);}col=0x4a3a28;break;
  case'runestone':box(0,.55,0,.55,1.1,.25,.2);box(0,.06,0,.75,.12,.4);col=0x5a5660;o={e:0x2a8a9a,ei:.45};break;
  case'statue':box(0,.15,0,.7,.3,.7);cyl(0,.7,0,.16,.8);sph(0,1.25,0,.15);cone(0,.6,0,.3,.9);L.push(PT(H.cyl,.22,.95,0,0,0,-.9,.05,.5,.05));col=0x9a948a;break;
  case'anvil':box(0,.25,0,.3,.5,.3);box(0,.55,0,.75,.16,.32);cone(.42,.55,0,.1,.3,0,Math.PI/2);col=0x2a2a2e;o={m:.7,r:.4};break;
  case'brazier5':cyl(0,.45,0,.08,.9);L.push(PT(H.dome,0,1.0,0,Math.PI,0,0,.3,.18,.3));sph(0,1.0,0,.16,.1);col=0x3a2a1a;o={e:0xff5a10,ei:.6};break;}
 const g=mergeParts(L);return PROP5[k]={g,m:mkMat(col,Object.assign({nomap:k==='crystal'||k==='web'},o))};}
/* ---------- görsel kurulum (zemin, duvar, obje, ortam) ---------- */
{const _bt=buildTiles;buildTiles=function(z){_bt.apply(this,arguments);try{const B=z.biome5;if(B&&z.kind!=='town')dress5(z,B);}catch(e){console.warn('dress5',e);}};}
// One shared profile for cut stone. Separate face normals keep the wall
// UV projection on a single axis per triangle, including at the chamfers.
function masonry384(){
 if(dress5.masonry)return dress5.masonry;
 const pos=[],uv=[];
 function point(a,y,r){
  const x=[-.42,.42,.5,.5,.42,-.42,-.5,-.5][a];
  const z=[-.5,-.5,-.42,.42,.5,.5,.42,-.42][a];
  return [x*r,y,z*r];
 }
 function face(a,b,c,u,v,w){
  pos.push(...a,...b,...c);uv.push(...u,...v,...w);
 }
 // Recessed wall, projecting cornice and worn top edge.
 const layers=[[-.54,1],[.32,.987],[.375,1.02],[.448,1.02],[.5,.93]];
 for(let j=1;j<layers.length;j++){
  const [y,r]=layers[j-1],[h,s]=layers[j];
  for(let i=0;i<8;i++){
   const k=(i+1)%8,a=point(i,y,r),b=point(i,h,s),c=point(k,h,s),d=point(k,y,r);
   const u=i%2?.1:1;
   face(a,b,c,[0,y+.54],[0,h+.54],[u,h+.54]);
   face(a,c,d,[0,y+.54],[u,h+.54],[u,y+.54]);
  }
 }
 const top=i=>point(i,.5,.93),tex=p=>[p[0]+.5,p[2]+.5];
 for(let i=1;i<7;i++){
  const a=top(0),b=top(i+1),c=top(i);
  face(a,b,c,tex(a),tex(b),tex(c));
 }
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();
 return dress5.masonry=g;
}
function dress5(z,B){const W=z.W,H=z.H,id=z.id||1;const m=new THREE.Matrix4(),q=new THREE.Quaternion(),p=new THREE.Vector3(),s=new THREE.Vector3(),c=new THREE.Color(),E=new THREE.Euler(),Y=new THREE.Vector3(0,1,0);
 const lite=document.body.classList.contains('mob')||(typeof FGOV!=='undefined'&&FGOV.lv>=2);
 /* 1) duvar biçimi */
 let wim=null,cim=null;z.group.children.forEach(o=>{if(!o.isInstancedMesh||o.geometry!==RG.box||!o.count)return;o.getMatrixAt(0,m);m.decompose(p,q,s);if(s.y<.2)cim=o;else if(!wim||o.count>wim.count)wim=o;});
 if(wim){
  const st=B.wall==='bone'||B.wall==='organic'?'rock':B.wall;const GEO=dress5.G||(dress5.G={rock:rock148().clone(),crystal:new THREE.ConeGeometry(.62,1,6),obsidian:new THREE.OctahedronGeometry(.8,0)});
  // The spherical normals were switching the texture projection in the
  // middle of a triangle. Keep the town's shared rock material untouched.
  if(!GEO.rock.userData.planar384){
   GEO.rock.computeVertexNormals();GEO.rock.userData.planar384=true;
  }
  const vault=B.wall==='bone'&&!z.world&&z.kind==='dungeon';
  if(vault)wim.geometry=masonry384();
  else if(GEO[st])wim.geometry=GEO[st];
  const tint=new THREE.Color(B.wt[0],B.wt[1],B.wt[2]);
  for(let k=0;k<wim.count;k++){wim.getMatrixAt(k,m);m.decompose(p,q,s);const x=p.x,y=p.z,pl=s.x<.9,n=vnoise(x*.22,y*.22,id+11);let h=s.y,sx=s.x,sz=s.z,py,rot=0,tx=0,tz=0;
   switch(st){case'ruin':h=pl?h:(n<.28?.3+n:.6+n*1.9);break;case'terrace':h=pl?h:[.55,1.05,1.55,2.05][Math.min(3,Math.floor(n*4.4))];break;case'cathedral':h=pl?3.4:2.2+n*1.1;break;
    case'iron':h=pl?h:1.3+((Math.floor(x)+Math.floor(y))%3)*.25;break;case'ice':h=pl?h:.9+n*1.5;break;
    case'rock':h=.9+n*1.8;sx=sz=1.25+R(0,.35);rot=R(0,6);tx=R(-.3,.3);tz=R(-.3,.3);break;case'crystal':h=(.8+n*2.4)*R(.6,1.45);sx=sz=R(.7,1.5);rot=R(0,6);tx=R(-.3,.3);tz=R(-.3,.3);break;
    case'organic':h=(.7+n*1.8)*R(.75,1.3);sx=sz=R(.95,1.25);rot=R(0,6);tx=R(-.2,.2);tz=R(-.2,.2);break;case'bone':h=(.6+n*1.6)*R(.7,1.35);sx=sz=R(.8,1.2);rot=R(0,6);tx=R(-.18,.18);tz=R(-.18,.18);break;case'obsidian':h=1+n*2;sx=sz=R(1,1.3);rot=R(0,6);tx=R(-.15,.15);break;}
   // Consume the original rock variations above to keep seeded props intact.
   if(vault){
    h=pl?1.86:1.04+Math.round(n*4)*.135;sx=sz=pl?.88:1;
    p.set(x,h*.5-.035,y);s.set(sx,h,sz);q.identity();
   }else{
    const jagged=st==='rock'||st==='obsidian';
    py=jagged?h*.38:h/2-.05;E.set(tx,rot,tz);q.setFromEuler(E);p.set(x,py,y);s.set(sx,h*(jagged?.62:1),sz);
   }
   m.compose(p,q,s);wim.setMatrixAt(k,m);
   if(wim.instanceColor){wim.getColorAt(k,c);c.multiply(tint);if(vault){c.r*=.68;c.g*=.78;c.b*=.91;}if(st==='crystal'||st==='ice')c.offsetHSL(0,0,n*.15);wim.setColorAt(k,c);}
   if(cim&&k<cim.count){if(GEO[st]){p.set(x,-9,y);s.set(.001,.001,.001);}else{p.set(x,h,y);s.set(sx+.08,.1,sz+.08);}q.identity();m.compose(p,q,s);cim.setMatrixAt(k,m);if(cim.instanceColor){cim.getColorAt(k,c);c.multiply(tint);if(st==='ice')c.setRGB(.95,.98,1.05);cim.setColorAt(k,c);}}}
  wim.instanceMatrix.needsUpdate=true;if(wim.instanceColor)wim.instanceColor.needsUpdate=true;if(cim){cim.instanceMatrix.needsUpdate=true;if(cim.instanceColor)cim.instanceColor.needsUpdate=true;}}
 /* 2) zemin rengi: biyom tonu + gürültü lekeleri */
 const ft=new THREE.Color(B.ft[0],B.ft[1],B.ft[2]);z.group.children.forEach(o=>{if(!o.isInstancedMesh||!o.instanceColor||!o.geometry.parameters||Math.abs((o.geometry.parameters.height||0)-.6)>.001)return;
  for(let k=0;k<o.count;k++){o.getMatrixAt(k,m);m.decompose(p,q,s);const n=vnoise(p.x*.18,p.z*.18,id+3);o.getColorAt(k,c);c.multiply(ft).multiplyScalar(.86+n*.28);o.setColorAt(k,c);}o.instanceColor.needsUpdate=true;});
 const floor=[],nearW=[];for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(z.grid[y*W+x]!==0)continue;floor.push([x,y]);let w=0;if(z.grid[y*W+x-1]===1)w++;if(z.grid[y*W+x+1]===1)w++;if(z.grid[(y-1)*W+x]===1)w++;if(z.grid[(y+1)*W+x]===1)w++;if(w)nearW.push([x,y,w]);}
 const st0=z.start||{x:-99,z:-99};const okSpot=(x,y)=>dist(x,y,st0.x,st0.z)>4;
 /* 3) zemin çıkartmaları */
 B.dec.forEach((dk,di)=>{const L=floor.filter(([x,y])=>hash2(x,y,id+di*31)<(dk==='lava'||dk==='puddle'?.05:.085)&&vnoise(x*.15,y*.15,id+di)>.45);if(!L.length)return;
  const mat=new THREE.MeshBasicMaterial({map:decalTex(dk),transparent:true,depthWrite:false,blending:dk==='lava'||dk==='sparkle'?THREE.AdditiveBlending:THREE.NormalBlending,opacity:dk==='lava'?.9:dk==='ash'?.10:dk==='bonedust'?.85*SURFACE_HAZE276:.85,polygonOffset:true,polygonOffsetFactor:-2});
  const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),mat,L.length);im.frustumCulled=false;if(dk==='moss')im.userData.stageHaze285='moss';L.forEach(([x,y],k)=>{E.set(-Math.PI/2,0,R(0,6));q.setFromEuler(E);p.set(x+.5+R(-.2,.2),.012+di*.002,y+.5+R(-.2,.2));const sc=R(1.1,2.2);s.set(sc,sc,1);m.compose(p,q,s);im.setMatrixAt(k,m);});z.group.add(im);});
 /* 4) objeler: duvar diplerine, köşelere kümelenmiş */
 const props=B.props.slice(0,lite?3:5);props.forEach((pk,pi)=>{const P5=prop5(pk);const want=Math.round((pk==='sarco'||pk==='statue'||pk==='obelisk'?6:pk==='web'||pk==='banner'?10:16)*(W*H/4900)*(lite?.6:1));
  const cand=nearW.filter(([x,y,w])=>okSpot(x,y)&&hash2(x,y,id+pi*97)<.5&&(pk==='web'?w>=2:true));shuffle(cand);const L=cand.slice(0,want);if(!L.length)return;
  const im=new THREE.InstancedMesh(P5.g,P5.m,L.length);im.userData.fine12=1;im.frustumCulled=false;L.forEach(([x,y],k)=>{let ox=0,oz=0;const wx=z.grid[y*W+x-1]===1?-1:z.grid[y*W+x+1]===1?1:0,wz=z.grid[(y-1)*W+x]===1?-1:z.grid[(y+1)*W+x]===1?1:0;ox=wx*.28;oz=wz*.28;
   const face=Math.atan2(-wx,-wz);E.set(0,pk==='web'||pk==='banner'?face:R(0,6),0);q.setFromEuler(E);const sc=pk==='web'?1:R(.8,1.25);p.set(x+.5+ox,0,y+.5+oz);s.set(sc,sc,sc);m.compose(p,q,s);im.setMatrixAt(k,m);
   if(im.instanceColor!==undefined){c.setRGB(R(.85,1.1),R(.85,1.05),R(.85,1.05));im.setColorAt(k,c);}});z.group.add(im);});
 /* 5) uçurum boşluğu + köprüler */
 if(z.void5&&z.void5.size){const am=new THREE.MeshBasicMaterial({color:B.fog,transparent:true,opacity:1});const ab=new THREE.Mesh(new THREE.PlaneGeometry(W,H),am);ab.rotation.x=-Math.PI/2;ab.position.set(W/2,-2.6,H/2);ab.userData.terFixed285=1;z.group.add(ab);
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({map:softTex(),color:B.wall==='obsidian'||B.wall==='iron'?0xff5a20:0x3a8aff,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));gl.rotation.x=-Math.PI/2;gl.position.set(W/2,-2.5,H/2);gl.scale.set(.35,.35,1);
  const vs=[...z.void5];const vx=vs.reduce((a,i)=>a+i%W,0)/vs.length,vy=vs.reduce((a,i)=>a+((i/W)|0),0)/vs.length;gl.position.set(vx+.5,-2.5,vy+.5);gl.userData.terFixed285=1;z.group.add(gl);}
 if(z.bridge5&&z.bridge5.length){const pm=mkMat(0x5a3a22,{r:.9});const pl=new THREE.InstancedMesh(new THREE.BoxGeometry(1,.08,.22),pm,z.bridge5.length*4);pl.frustumCulled=false;let k=0;
  z.bridge5.forEach(([x,y,hz])=>{for(let i=0;i<4;i++){q.setFromAxisAngle(Y,hz?Math.PI/2:0);const o=-.36+i*.24;p.set(x+.5+(hz?o:0),.04,y+.5+(hz?0:o));s.set(1,1,1);m.compose(p,q,s);pl.setMatrixAt(k++,m);}});z.group.add(pl);}
 /* 6) kürsü (dais) */
 if(z.dais5&&z.dais5.length){const dm=mkMat(0x8a8278,{r:.8});z.dais5.forEach(([x,y,r])=>{const d=new THREE.Mesh(new THREE.CylinderGeometry(r,r+.15,.1,32),dm);d.position.set(x,.03,y);z.group.add(d);const d2=new THREE.Mesh(new THREE.CylinderGeometry(r*.6,r*.6+.1,.08,32),dm);d2.position.set(x,.1,y);z.group.add(d2);
  const rg=new THREE.Mesh(new THREE.RingGeometry(r*.62,r*.7,48),new THREE.MeshBasicMaterial({color:0xffb060,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));rg.rotation.x=-Math.PI/2;rg.position.set(x,.145,y);z.group.add(rg);});}
 /* 7) ışık huzmeleri / sis / zincirler */
 if(B.fx.includes('shaft')&&!lite){const rs=z.rooms.filter((r,i)=>i>0&&r.w>=8).slice(0,6);if(rs.length){const sm=new THREE.MeshBasicMaterial({color:0xffe0b0,transparent:true,opacity:.06,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
  const im=new THREE.InstancedMesh(new THREE.CylinderGeometry(.5,1.5,7,16,1,true),sm,rs.length);im.frustumCulled=false;rs.forEach((r,k)=>{E.set(.25,R(0,6),.12);q.setFromEuler(E);p.set(r.cx+.5,3.2,r.cy+.5);s.set(1,1,1);m.compose(p,q,s);im.setMatrixAt(k,m);});z.group.add(im);}}
 if(B.fx.includes('mist')){const L=floor.filter(([x,y])=>hash2(x,y,id+77)<.02);if(L.length){const mm=new THREE.MeshBasicMaterial({map:softTex(),color:B.wall==='crystal'?0x9ad8ff:0xc8d8c8,transparent:true,opacity:.16,depthWrite:false});
  const im=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),mm,L.length);im.frustumCulled=false;im.userData.stageHaze285='mist';L.forEach(([x,y],k)=>{E.set(-Math.PI/2,0,R(0,6));q.setFromEuler(E);p.set(x+.5,.3+R(0,.2),y+.5);const sc=R(4,7);s.set(sc,sc,1);m.compose(p,q,s);im.setMatrixAt(k,m);});z.group.add(im);}}
 if(B.fx.includes('chains')){const L=nearW.filter(([x,y])=>hash2(x,y,id+55)<.05);if(L.length){const cm=mkMat(0x2a2a2e,{m:.6,r:.5});const im=new THREE.InstancedMesh(new THREE.CylinderGeometry(.025,.025,1,6),cm,L.length);im.frustumCulled=false;
  L.forEach(([x,y],k)=>{const len=R(1.2,2.4);q.identity();p.set(x+.5,3.1-len/2,y+.5);s.set(1,len,1);m.compose(p,q,s);im.setMatrixAt(k,m);});z.group.add(im);}}
}
/* ---------- ortam parçacıkları (tek Points, oyuncunun çevresinde) ---------- */
const AMB75={pts:null,mode:'',z:null,v:null,ph:null,base:null,ash:null,settled:null};
const ASH_SETTLE75=.62;
function ashMat75(base){
 const m=base.clone();
 m.customProgramCacheKey=()=>'biome75-ash-contact';
 m.onBeforeCompile=s=>{
  s.vertexShader='attribute float ashSettle; varying float vAshSettle;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvAshSettle=ashSettle;');
  s.fragmentShader='varying float vAshSettle;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float ashFade=abs(vAshSettle);
    if(ashFade>0.0){
      vec2 s=gl_PointCoord-0.5;
      s*=vAshSettle>0.0?vec2(1.0,2.5):vec2(2.5,1.0);
      diffuseColor.rgb=vec3(1.0);
      diffuseColor.a*=0.10*ashFade*(1.0-smoothstep(0.17,0.50,length(s)));
    }`);
 };
 return m;
}
function ashLand75(z,x,y,zz,nx,ny){
 if(!z.grid)return 0;
 const cx=Math.floor(x),cz=Math.floor(zz),next=Math.floor(nx);
 const old=cellAt(z,cx,cz),wall=next!==cx&&old===0&&cellAt(z,next,cz)===1;
 if(wall&&ny>.032&&y<=2.15)return -1;
 if(ny<=.032&&old===0)return 1;
 return 0;
}
const AMBC75={dust:[0xc8b8a0,.07,.55],ember:[0xff7a2a,.09,1],snow:[0xf0f6ff,.09,.9],spore:[0x9ad86a,.08,.85],firefly:[0xfff07a,.11,1],sparkle:[0x8ae0ff,.08,1],ash:[0x8a8680,.07,.7]};
function ambSet75(mode){const N=document.body.classList.contains('mob')?110:180;if(!AMB75.pts){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));
  AMB75.pts=new THREE.Points(g,new THREE.PointsMaterial({size:.09,map:softTex(),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.8}));AMB75.pts.frustumCulled=false;AMB75.v=new Float32Array(N*3);AMB75.ph=new Float32Array(N);AMB75.N=N;}
 const C=AMBC75[mode];AMB75.mode=mode;
 if(!AMB75.base)AMB75.base=AMB75.pts.material;
 if(mode==='ash'){
  if(!AMB75.ash){
   const a=new THREE.BufferAttribute(new Float32Array(AMB75.N),1).setUsage(THREE.DynamicDrawUsage);
   AMB75.pts.geometry.setAttribute('ashSettle',a);AMB75.settled=a;
   AMB75.ash=ashMat75(AMB75.base);
  }
  AMB75.settled.array.fill(0);AMB75.settled.needsUpdate=true;
 }
 const M=AMB75.pts.material=mode==='ash'?AMB75.ash:AMB75.base;
 M.color.setHex(C[0]);M.size=C[1];M.opacity=C[2];M.blending=mode==='ash'||mode==='dust'?THREE.NormalBlending:THREE.AdditiveBlending;M.needsUpdate=true;
 const P3=AMB75.pts.geometry.attributes.position.array;for(let i=0;i<AMB75.N;i++){P3[i*3]=P.x+R(-12,12);P3[i*3+1]=R(0,4);P3[i*3+2]=P.z+R(-12,12);AMB75.ph[i]=R(0,6);}}
XTICK.push(dt=>{try{if(!Z)return;const B=Z.biome5;if(Z!==AMB75.z){AMB75.z=Z;if(B){ambSet75(B.amb);scene.add(AMB75.pts);AMB75.pts.visible=true;try{if(scene.fog){scene.fog.color.lerp(new THREE.Color(B.fog),.55);}}catch(e){}msg&&msg('◈ '+B.n);}else if(AMB75.pts)AMB75.pts.visible=false;}
 if(!B||!AMB75.pts||!dt)return;const P3=AMB75.pts.geometry.attributes.position.array,md=AMB75.mode,t=performance.now()/1000;
 const settled=md==='ash'?AMB75.settled.array:null;let ashDirty=false;
 for(let i=0;i<AMB75.N;i++){const j=i*3;let x=P3[j],y=P3[j+1],zz=P3[j+2];const ph=AMB75.ph[i];
  if(settled){
   const old=settled[i];
   if(old){
    const fade=Math.abs(old)-dt/ASH_SETTLE75;
    ashDirty=true;
    if(fade>0&&Math.abs(x-P.x)<=13&&Math.abs(zz-P.z)<=13){settled[i]=Math.sign(old)*fade;continue;}
    settled[i]=0;y=-1;
   }else{
    const nx=x+Math.sin(t*.7+ph)*dt*.25,ny=y-dt*.25,hit=ashLand75(Z,x,y,zz,nx,ny);
    if(hit){settled[i]=hit;ashDirty=true;
     // Stay just outside the wall so the depth test doesn't eat the flake.
     if(hit<0){const face=nx>x?Math.floor(nx):Math.floor(x);x=face+(nx>x?-.026:.026);y=ny;}
     else y=.034;
    }else{x=nx;y=ny;}
   }
  }else if(md==='ember'){y+=dt*(.5+(i%5)*.12);x+=Math.sin(t+ph)*dt*.3;}else if(md==='snow'){y-=dt*.45;x+=Math.sin(t*.7+ph)*dt*.25;}
  else if(md==='firefly'||md==='spore'){x+=Math.sin(t*.6+ph)*dt*.5;zz+=Math.cos(t*.5+ph*1.3)*dt*.5;y+=Math.sin(t*.9+ph)*dt*.2;}else{x+=Math.sin(t*.3+ph)*dt*.12;y+=Math.sin(t*.4+ph)*dt*.05;}
  if(y>4.2||y<0||Math.abs(x-P.x)>13||Math.abs(zz-P.z)>13){x=P.x+R(-12,12);zz=P.z+R(-12,12);y=md==='ember'?0:md==='snow'||md==='ash'?4:R(.2,3);}
  P3[j]=x;P3[j+1]=y;P3[j+2]=zz;}
 if(ashDirty)AMB75.settled.needsUpdate=true;
 AMB75.pts.geometry.attributes.position.needsUpdate=true;if(md==='firefly'||md==='sparkle')AMB75.pts.material.opacity=.6+.4*Math.sin(t*3);}catch(e){}});
