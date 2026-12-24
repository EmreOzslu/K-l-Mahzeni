/* ================= ALFA 0.9.9 · DİYARLAR: her 5 katta yeni harita, devasa katlar, çok kısımlı patron mahzenleri =================
   250 kat = 50 diyar. Her diyar 5 kat sürer; 5. katı "devasa"dır ve 2-3 farklı kısımdan oluşur.
   Kutu üreticileri: tapınak, ölü şehir, köy, orman, mağara, salonlar. Hücre maskeleri: tr9 (duvar → ağaç), gr9 (zemin → çimen), hs9 (yüksek ev duvarı). */
const THEMES9=[
 {k:'temple',n:'Yıkık Tapınak',bio:[0,8],big:['village','forest','temple']},
 {k:'forest',n:'Kara Orman',out:1,big:['forest','village','forest']},
 {k:'city',n:'Ölü Şehir',bio:[7],big:['forest','village','city']},
 {k:'cavern',n:'Derin Mağara',bio:[1,2,5],big:['cavern','halls','cavern']},
 {k:'village',n:'Terk Köy',out:1,big:['forest','village','temple']},
 {k:'crypt',n:'Mezar Galerisi',lg:'crypt',bio:[3,9],big:['cavern','halls','temple']},
 {k:'cloister',n:'Sütunlu Manastır',lg:'cloister',bio:[0,8],big:['village','halls','temple']},
 {k:'chasm',n:'Uçurum Adaları',lg:'chasm',bio:[6],big:['cavern','forest','cavern']},
 {k:'forge',n:'Demir Dökümhane',g:'halls',bio:[4],big:['city','halls','cavern']},
 {k:'maze',n:'Kemik Labirenti',lg:'maze',bio:[3],big:['halls','cavern','halls']},
 {k:'ring',n:'Halka Kuyu',lg:'ring',bio:[9],big:['forest','cavern','temple']},
 {k:'hub',n:'Göbek Sarayı',lg:'hub',bio:[8,0],big:['village','city','temple']}];
const GEN9N={temple:'Yıkık Tapınak',city:'Ölü Şehir',village:'Terk Köy',forest:'Kara Orman',cavern:'Derin Mağara',halls:'Taş Salonlar'};
function region9(z){if(!z||z.kind!=='dungeon')return null;const f=z.floor||1,ri=Math.floor((f-1)/5);return{ri,T:THEMES9[(ri*5+5)%THEMES9.length],last:f%5===0};}
/* ---------- yardımcılar ---------- */
function masks9(z,W){z.tr9=new Uint8Array(W*W);z.gr9=new Uint8Array(W*W);z.hs9=new Set();z.roof9=[];z.noScale9=1;}
function boxFill9(L,b,v){for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++)L.set(x,y,v);}
function grass9(z,L,b){for(let y=b.y-1;y<=b.y+b.h;y++)for(let x=b.x-1;x<=b.x+b.w;x++)if(x>=0&&y>=0&&x<L.W&&y<L.W)z.gr9[y*L.W+x]=1;}
function tree9(z,L,x,y){if(x<1||y<1||x>=L.W-1||y>=L.W-1)return;L.set(x,y,1);z.tr9[y*L.W+x]=1;}
function pocket9(L,b,n,sp){const pts=[];for(let t=0;t<n*120&&pts.length<n;t++){const x=RI(b.x+4,b.x+b.w-5),y=RI(b.y+4,b.y+b.h-5);if(L.get(x,y))continue;let need=18,closed=8;scan:for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){if(L.get(x+a,y+c)){if(--closed===0)break scan;}else if(--need===0)break scan;}if(need||pts.some(p=>dist(p[0],p[1],x,y)<sp))continue;pts.push([x,y]);}
 return pts.map(([x,y])=>L.mk(x-4,y-4,8,8));}
const ord9=rs=>rs.sort((a,b)=>b.cy-a.cy);/* aşağıdan (giriş) yukarıya (çıkış) */
/* ---------- kutu üreticileri: {rooms,a(giriş),e(çıkış)} ---------- */
const GEN9={
 halls(L,z,b){const rooms=[];const n=Math.max(5,Math.round(b.w*b.h/170));
  for(let t=0;t<900&&rooms.length<n;t++){const w=RI(7,14),h=RI(7,13),x=RI(b.x+1,b.x+b.w-w-1),y=RI(b.y+1,b.y+b.h-h-1);if(rooms.some(r=>x<r.x+r.w+2&&x+w+2>r.x&&y<r.y+r.h+2&&y+h+2>r.y))continue;const r=L.mk(x,y,w,h,w>=9&&h>=9&&chance(.3));L.rect(r);rooms.push(r);
   if(w>=11&&h>=11&&chance(.6))for(const[fx,fy]of[[.3,.3],[.7,.3],[.3,.7],[.7,.7]])L.pil(Math.floor(x+w*fx),Math.floor(y+h*fy));}
  ord9(rooms);for(let i=1;i<rooms.length;i++)L.cor(rooms[i-1].cx,rooms[i-1].cy,rooms[i].cx,rooms[i].cy,chance(.4)?4:3);
  for(let k=0;k<Math.ceil(rooms.length/4);k++){const a=pick(rooms),c=pick(rooms);if(a!==c)L.cor(a.cx,a.cy,c.cx,c.cy,2);}
  return{rooms,a:rooms[0],e:rooms[rooms.length-1]};},
 temple(L,z,b){const cx=Math.floor(b.x+b.w/2),rooms=[];const cw=Math.min(18,b.w-6);
  const court=L.mk(cx-(cw>>1),b.y+b.h-14,cw,12);L.rect(court);
  const sr=Math.min(9,Math.floor(b.w/5));const sanct=L.mk(cx-sr,b.y+2,sr*2,sr*2,1);L.rect(sanct);
  const ny=sanct.y+sanct.h-3,nh=court.y-ny+1;const nave=L.mk(cx-6,ny,12,nh);L.rect(nave);
  /* sütun sıraları: bazıları yıkık */for(let y=ny+2;y<ny+nh-2;y+=3){if(chance(.82))L.pil(cx-4,y);if(chance(.82))L.pil(cx+3,y);}
  const ty=Math.floor(ny+nh*.32);const tw=Math.min(b.w-6,Math.max(24,Math.floor(b.w*.8)));const tr=L.mk(cx-(tw>>1),ty,tw,8);L.rect(tr);for(let x=tr.x+3;x<tr.x+tr.w-3;x+=4){L.pil(x,ty+1);L.pil(x,ty+6);}
  const chL=L.mk(tr.x,ty-5,9,18,chance(.4)),chR=L.mk(tr.x+tr.w-9,ty-5,9,18,chance(.4));if(tr.w>=30){L.rect(chL);L.rect(chR);}
  const side=[];if(b.w>=46){for(let y=ty+12;y<court.y-6;y+=11){for(const sx of[b.x+3,b.x+b.w-12]){const r=L.mk(sx,y,9,8);if(r.x<b.x+1||r.x+r.w>b.x+b.w-1)continue;L.rect(r);L.line(r.cx,r.cy,cx,r.cy,2);side.push(r);}}}
  /* avlu: iki yanda havuz */if(court.w>=16){for(const px of[court.x+3,court.x+court.w-4])for(let a=0;a<2;a++)for(let c=0;c<2;c++)L.set(px+a-1,court.y+4+c,2);}
  /* yıkıntı: transeptte göçük kümeleri */for(let k=0;k<4;k++){const x=RI(tr.x+2,tr.x+tr.w-3),y=RI(ty+2,ty+5);if(Math.abs(x-cx)>3)L.pil(x,y);}
  L.line(cx,court.y,cx,court.y+court.h-1,4);
  const lowNave=L.mk(cx-6,ty+9,12,Math.max(6,court.y-ty-9));
  rooms.push(court,lowNave,...side,L.mk(tr.x,ty,Math.min(10,tr.w),8),L.mk(tr.x+tr.w-10,ty,10,8));if(tr.w>=30)rooms.push(chL,chR);rooms.push(L.mk(cx-6,ny,12,Math.max(6,ty-ny)),sanct);
  return{rooms,a:court,e:sanct};},
 city(L,z,b){const rooms=[];boxFill9(L,{x:b.x+1,y:b.y+1,w:b.w-2,h:b.h-2},0);const sw=3,bs=RI(9,12);
  for(let y=b.y+2;y+bs<=b.y+b.h-2;y+=bs+sw)for(let x=b.x+2;x+bs<=b.x+b.w-2;x+=bs+sw){const w=Math.min(bs,b.x+b.w-2-x),h=Math.min(bs,b.y+b.h-2-y);if(w<6||h<6)continue;const r=L.mk(x,y,w,h);const roll=Math.random();
   if(roll<.5){/* bina: dış duvar dolu, içi oda, bir kapı */boxFill9(L,r,1);for(let yy=y;yy<y+h;yy++)for(let xx=x;xx<x+w;xx++)z.hs9.add(yy*L.W+xx);
    if(w>=7&&h>=7&&chance(.75)){const inr=L.mk(x+1,y+1,w-2,h-2);L.rect(inr);const sd=RI(0,3);const dx=sd===0?r.cx:sd===1?r.cx:sd===2?x:x+w-1,dy=sd===0?y:sd===1?y+h-1:r.cy;for(let k=-1;k<=0;k++)L.set(sd<2?dx+k:dx,sd<2?dy:dy+k,0);
     if(chance(.3))for(let k=0;k<RI(2,5);k++){const xx=RI(x,x+w-1),yy=RI(y,y+h-1);if(xx===x||yy===y||xx===x+w-1||yy===y+h-1)L.set(xx,yy,0);}/* yıkık duvar delikleri */
     rooms.push(inr);}else z.roof9.push({x,y,w,h,c:0x3a2a22});}
   else if(roll<.68){/* meydan + çeşme */const px=r.cx,py=r.cy;L.disk(px+.5,py+.5,1.6,2);r.pool={x:px+.5,z:py+.5,w:4,h:4,round:1};rooms.push(r);for(const[a,c]of[[1,1],[w-2,1],[1,h-2],[w-2,h-2]])L.pil(x+a,y+c);}
   else if(roll<.82){/* harabe: yarım duvarlar */for(let k=0;k<RI(4,8);k++){const xx=RI(x,x+w-1),yy=RI(y,y+h-1);L.set(xx,yy,1);}rooms.push(r);}
   else{/* bahçe: çimen + ağaç */grass9(z,L,r);for(let k=0;k<RI(2,5);k++)tree9(z,L,RI(x+1,x+w-2),RI(y+1,y+h-2));rooms.push(r);}}
  if(rooms.length<3){const r=L.mk(b.x+3,b.y+3,8,8);L.rect(r);rooms.push(r);}
  ord9(rooms);const a=L.mk(Math.floor(b.x+b.w/2)-4,b.y+b.h-9,8,7);L.rect(a);const e=L.mk(Math.floor(b.x+b.w/2)-4,b.y+2,8,7);L.rect(e);
  return{rooms:[a].concat(rooms,[e]),a,e};},
 village(L,z,b){const rooms=[],W=L.W,sd=z.seed||1;boxFill9(L,{x:b.x+1,y:b.y+1,w:b.w-2,h:b.h-2},0);grass9(z,L,b);
  /* orman kenarı */for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++){const e=Math.min(x-b.x,y-b.y,b.x+b.w-1-x,b.y+b.h-1-y);if(e<2||(e<5&&vnoise(x*.3,y*.3,sd)>.45+e*.06))tree9(z,L,x,y);}
  const hs=[];for(let t=0;t<500&&hs.length<Math.round(b.w*b.h/150);t++){const w=RI(5,8),h=RI(4,6),x=RI(b.x+6,b.x+b.w-w-6),y=RI(b.y+6,b.y+b.h-h-6);if(hs.some(o=>x<o.x+o.w+3&&x+w+3>o.x&&y<o.y+o.h+3&&y+h+3>o.y))continue;hs.push({x,y,w,h});}
  for(const o of hs){if(chance(.28)&&o.w>=6){/* yıkık ev: duvar halkası, çatı yok */for(let x=o.x;x<o.x+o.w;x++)for(let y=o.y;y<o.y+o.h;y++){const ed=x===o.x||y===o.y||x===o.x+o.w-1||y===o.y+o.h-1;if(ed&&chance(.7)){L.set(x,y,1);z.hs9.add(y*W+x);}}rooms.push(L.mk(o.x,o.y,o.w,o.h));}
   else{for(let x=o.x;x<o.x+o.w;x++)for(let y=o.y;y<o.y+o.h;y++){L.set(x,y,1);z.hs9.add(y*W+x);}z.roof9.push({x:o.x,y:o.y,w:o.w,h:o.h,c:pick([0x5a2a1a,0x4a3a2a,0x3a2a1c,0x6a3a20])});}}
  /* ağaç kümeleri */for(let k=0;k<Math.round(b.w*b.h/260);k++){const x=RI(b.x+6,b.x+b.w-7),y=RI(b.y+6,b.y+b.h-7);if(hs.some(o=>x>o.x-3&&x<o.x+o.w+3&&y>o.y-3&&y<o.y+o.h+3))continue;const rad=R(.8,2);for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++)if(a*a+c*c<=rad*rad)tree9(z,L,x+a,y+c);}
  /* kuyu */{const x=Math.floor(b.x+b.w/2)+RI(-4,4),y=Math.floor(b.y+b.h/2)+RI(-3,3);let ok=true;for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++)if(L.get(x+a,y+c))ok=false;if(ok){L.disk(x+.5,y+.5,1.2,2);const r=L.mk(x-4,y-4,8,8);r.pool={x:x+.5,z:y+.5,w:3,h:3,round:1};rooms.push(r);}}
  /* ana yol */const mx=Math.floor(b.x+b.w/2);L.line(mx,b.y+b.h-3,mx+RI(-6,6),b.y+Math.floor(b.h/2),3);L.line(mx+RI(-6,6),b.y+Math.floor(b.h/2),mx,b.y+2,3);
  rooms.push(...pocket9(L,b,Math.max(4,Math.round(b.w*b.h/300)),9));ord9(rooms);
  const a=L.mk(mx-4,b.y+b.h-9,8,7),e=L.mk(mx-4,b.y+2,8,7);L.rect(a);L.rect(e);return{rooms:[a].concat(rooms,[e]),a,e};},
 forest(L,z,b){const W=L.W,sd=(z.seed||1)+7;grass9(z,L,b);
  for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++){const e=Math.min(x-b.x,y-b.y,b.x+b.w-1-x,b.y+b.h-1-y);if(e<2){tree9(z,L,x,y);continue;}const n=vnoise(x*.11,y*.11,sd)*.7+vnoise(x*.35,y*.35,sd+3)*.3;if(n>.5||hash2(x,y,sd)<.07)tree9(z,L,x,y);else L.set(x,y,0);}
  /* kıvrımlı patika */let px=Math.floor(b.x+b.w/2),py=b.y+b.h-3;const path=[];while(py>b.y+2){const nx=clamp(px+RI(-5,5),b.x+5,b.x+b.w-6),ny=Math.max(b.y+2,py-RI(5,9));L.line(px,py,nx,ny,3);path.push([nx,ny]);px=nx;py=ny;}
  const rooms=[];for(let k=0;k<Math.max(4,Math.round(b.w*b.h/260));k++){const rad=R(3.5,6),x=RI(b.x+7,b.x+b.w-8),y=RI(b.y+7,b.y+b.h-8);if(rooms.some(r=>dist(r.cx,r.cy,x,y)<rad+7))continue;L.disk(x+.5,y+.5,rad,0);
   for(let a=-Math.ceil(rad);a<=rad;a++)for(let c=-Math.ceil(rad);c<=rad;c++)if(a*a+c*c<=rad*rad)z.tr9[(y+c)*W+x+a]=0;
   const r=L.mk(Math.floor(x-rad),Math.floor(y-rad),Math.ceil(rad*2),Math.ceil(rad*2),1);let q=path[0]||[px,py],qd=1e9;for(const p of path){const d=dist(p[0],p[1],x,y);if(d<qd){qd=d;q=p;}}L.line(x,y,q[0],q[1],2);
   if(rad>4.6&&chance(.35)){L.disk(x+.5+1.5,y+.5,1.6,2);r.pool={x:x+2,z:y+.5,w:4,h:4,round:1};}rooms.push(r);}
  ord9(rooms);const mx=Math.floor(b.x+b.w/2);const a=L.mk(mx-4,b.y+b.h-9,8,7),e=L.mk(clamp(px-4,b.x+2,b.x+b.w-10),b.y+2,8,7);L.rect(a);L.rect(e);L.line(e.cx,e.cy,px,py,3);
  for(const r of[a,e])for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)z.tr9[y*W+x]=0;return{rooms:[a].concat(rooms,[e]),a,e};},
 cavern(L,z,b){const W=L.W;for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++)L.set(x,y,chance(.43)?1:0);
  for(let it=0;it<5;it++){const n=L.g.slice();for(let y=b.y+1;y<b.y+b.h-1;y++)for(let x=b.x+1;x<b.x+b.w-1;x++){let c=0;for(let a=-1;a<=1;a++)for(let d=-1;d<=1;d++)c+=n[(y+d)*W+x+a]?1:0;L.set(x,y,c>=5?1:0);}}
  for(let y=b.y;y<b.y+b.h;y++)for(let x=b.x;x<b.x+b.w;x++)if(x<b.x+2||y<b.y+2||x>b.x+b.w-3||y>b.y+b.h-3)L.set(x,y,1);
  /* büyük mağara + yeraltı gölü */const gx=b.x+b.w/2+R(-4,4),gy=b.y+b.h/2,gr=Math.min(b.w,b.h)*.22;L.disk(gx,gy,gr,0);if(gr>7){L.disk(gx+R(-2,2),gy+R(-2,2),gr*.45,2);L.line(gx-gr,gy,gx+gr,gy,2,0);}
  /* ana tünel */let px=Math.floor(b.x+b.w/2),py=b.y+b.h-4;while(py>b.y+3){const nx=clamp(px+RI(-6,6),b.x+4,b.x+b.w-5),ny=Math.max(b.y+3,py-RI(5,8));L.line(px,py,nx,ny,3);px=nx;py=ny;}
  const lake=L.mk(Math.floor(gx-gr),Math.floor(gy-gr),Math.ceil(gr*2),Math.ceil(gr*2),1);
  const rooms=pocket9(L,b,Math.max(5,Math.round(b.w*b.h/220)),9);rooms.push(lake);
  for(let k=0;k<Math.round(b.w*b.h/120);k++){const x=RI(b.x+3,b.x+b.w-4),y=RI(b.y+3,b.y+b.h-4);let o=0;for(let a=-1;a<=1;a++)for(let d=-1;d<=1;d++)o+=L.get(x+a,y+d)?0:1;if(o===9&&chance(.4))L.pil(x,y);}
  ord9(rooms);const mx=Math.floor(b.x+b.w/2);const a=L.mk(mx-4,b.y+b.h-9,8,6),e=L.mk(clamp(px-4,b.x+2,b.x+b.w-10),b.y+2,8,6);L.rect(a);L.rect(e);L.line(a.cx,a.cy,mx,b.y+b.h-4,3);L.line(e.cx,e.cy,px,py,3);
  return{rooms:[a].concat(rooms,[e]),a,e};}};
/* ---------- birleştirici: bir ya da daha çok kısım ---------- */
function sections9(z,S,list,extra){const L=LG(z,S);masks9(z,S);const n=list.length,top=extra?extra.h:0;const ih=Math.floor((S-4-top)/n);const secs=[],all=[];
 for(let i=0;i<n;i++){/* 0. kısım en altta */const b={x:2,y:2+top+(n-1-i)*ih,w:S-4,h:ih};const r=GEN9[list[i]](L,z,b);secs.push({k:list[i],y0:b.y,y1:b.y+b.h,r});}
 z.gates9=[];for(let i=1;i<n;i++){const p=secs[i-1].r.e,q=secs[i].r.a;L.line(p.cx,p.cy,q.cx,q.cy,3);const gy=secs[i-1].y0,gx=Math.round((p.cx+q.cx)/2);for(const dx of[-2,2])L.pil(gx+dx,gy);z.gates9.push({x:gx,y:gy,w:4});}
 for(const s of secs)all.push(...s.r.rooms);z.sec9=secs.map((s,i)=>({n:GEN9N[s.k],y0:s.y0,y1:s.y1,i}));return{L,secs,all};}
function singleGen9(z,info){const S=70+Math.min(36,info.ri);const k=info.T.g||info.T.k;const{L,secs,all}=sections9(z,S,[k]);z.sec9=null;layoutFinish(z,L,all,0,secs[0].r.e);z.layout9=k;}
function bigGen9(z,info){const n=info.ri>=4?3:2;const list=info.T.big.slice(3-n);const S=n===3?Math.min(140,104+info.ri):Math.min(118,92+info.ri);
 const{L,secs,all}=sections9(z,S,list);layoutFinish(z,L,all,0,secs[n-1].r.e);z.big9=n;}
function bossGen9(z,info){const list=info.T.big.slice(1);const S=Math.min(132,100+Math.floor(info.ri*.6)),ar=16;const top=ar*2+6;
 const{L,secs,all}=sections9(z,S,list,{h:top});const cx=Math.floor(S/2),cy=2+3+ar;L.disk(cx+.5,cy+.5,ar+.5,0);
 for(let i=0;i<8;i++){const a=i/8*6.283+.4;L.pil(Math.floor(cx+.5+Math.cos(a)*ar*.66),Math.floor(cy+.5+Math.sin(a)*ar*.66));}
 const e=secs[secs.length-1].r.e;L.line(e.cx,e.cy,cx,cy+ar,4);const arena=L.mk(cx-ar,cy-ar,ar*2,ar*2,1);
 layoutFinish(z,L,all.concat([arena]),0,arena);z.arena={x:cx+.5,z:cy+.5,r:ar-.5};z.big9=list.length+1;z.sec9.push({n:'Patron Arenası',y0:2,y1:2+top,i:list.length});}
/* ---------- üretimi devral ---------- */
const REG9={on:0};
{const _ef=enterFloor;enterFloor=function(){const o=REG9.on;REG9.on=1;try{return _ef.apply(this,arguments);}finally{REG9.on=o;}};}
{const _gd=genDungeon;genDungeon=function(z){if(!z||z.world||z.noVar||z.pvp||!(z.kind==='map'||(z.kind==='dungeon'&&REG9.on)))return _gd(z);
 let info=null;if(z.kind==='map')info={ri:RI(0,40),T:pick(THEMES9),last:chance(.3)};else info=region9(z);if(!info)return _gd(z);
 if(z.boss&&z.kind!=='dungeon')return _gd(z);
 z.reg9=info;try{if(z.boss){bossGen9(z,info);return;}if(info.last){bigGen9(z,info);return;}
  if(info.T.lg){LGEN[info.T.lg](z);z.layout=info.T.lg;if(!z.rooms||z.rooms.length<3)throw new Error('lg');return;}
  singleGen9(z,info);if(!z.rooms||z.rooms.length<3)throw new Error('few');}
 catch(e){console.warn('region9',e);z.pil=new Set();z.tr9=z.gr9=null;z.hs9=null;z.roof9=null;z.noScale9=0;z.sec9=null;z.big9=0;z.arena=null;z.reg9=null;return _gd(z);}};}
