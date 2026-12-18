/* colFix10: confirm identical repair flags on fixed seeded maps and count grid/decor reads. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const candidate=process.env.KM_COL_CANDIDATE||path.join(__dirname,'../../src/js/dunya/95_col10.js');
const legacy=String.raw`function colFix10(z){if(!z||!z.col10||!z.col10.length||!z.start||!z.grid)return;const W=z.W,H=z.H,r=.3;
 const hitC=(x,y)=>{const cx=x+.5,cy=y+.5,L=z.colG10.get(y*4096+x);if(L)for(const c of L)if(!c.off&&Math.hypot(c.x-cx,c.z-cy)<c.r+r*.85-.05)return c;return null;};
 const freeG=(x,y)=>{const cx=x+.5,cy=y+.5;return!(solid(cx-r,cy-r)||solid(cx+r,cy-r)||solid(cx-r,cy+r)||solid(cx+r,cy+r));};
 /* bileşen etiketleme: col=false → dekorsuz bağlı bölgeler; col=true → dekorlu parçalar. Başlangıçtan bağımsız (kilitli kısımlar dâhil). */
 const label=col=>{const lab=new Int32Array(W*H).fill(-1),size=[];let id=0;const q=[];
  for(let s=0;s<W*H;s++){if(lab[s]>=0)continue;const sx=s%W,sy=(s/W)|0;if(!freeG(sx,sy)||(col&&hitC(sx,sy)))continue;lab[s]=id;q.push(s);let n=0;
   while(q.length){const i=q.pop(),x=i%W,y=(i/W)|0;n++;for(let k=0;k<4;k++){const nx=x+(k===0?1:k===1?-1:0),ny=y+(k===2?1:k===3?-1:0);if(nx<0||ny<0||nx>=W||ny>=H)continue;const j=ny*W+nx;if(lab[j]>=0||!freeG(nx,ny)||(col&&hitC(nx,ny)))continue;lab[j]=id;q.push(j);}}size.push(n);id++;}return{lab,size};};
 const prevZ=Z;Z=z;try{const A=label(false);for(let it=0;it<6;it++){const B=label(true);
  /* her dekorsuz bölgede en büyük dekorlu parça ana parçadır; diğer parçalar dekorla kesilmiş ceplerdir */
  const best=new Map();for(let i=0;i<W*H;i++){const b=B.lab[i];if(b<0)continue;const a=A.lab[i],cur=best.get(a);if(cur==null||B.size[b]>B.size[cur])best.set(a,b);}
  let n=0;for(let i=0;i<W*H;i++){const b=B.lab[i];if(b<0||b===best.get(A.lab[i]))continue;const x=i%W,y=(i/W)|0;
   for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){const L=z.colG10.get((y+j)*4096+x+k);if(L)for(const c of L)if(!c.off){c.off=1;n++;}}}
  if(!n)break;}}finally{Z=prevZ;}}
`;
function run(fn){
 let calls=0;
 const sent={outside:true};
 let x=vm.createContext({Z:sent,Uint8Array,Int32Array,Math,Map,
  cellAt(z,x,y){calls++;return x<0||y<0||x>=z.W||y>=z.H?1:z.grid[y*z.W+x];}});
 vm.runInContext('const solid=(x,y)=>cellAt(Z,Math.floor(x),Math.floor(y))!==0;'+fn,x);
 return {step(z){x.colFix10(z);assert.equal(x.Z,sent);},total:()=>calls};
}
let n=0x514d;function rnd(){n=(Math.imul(n,1664525)+1013904223)>>>0;return n/2**32;}
function make(kind){
 const W=18+(rnd()*60|0),H=18+(rnd()*55|0),grid=new Uint8Array(W*H);
 const z={W,H,grid,col10:[],colG10:new Map(),start:{x:1.5,z:1.5}};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)grid[y*W+x]=x===0||y===0||x===W-1||y===H-1?1:rnd()<.28?1:rnd()<.08?2:0;
 if(kind%2===0){for(let i=1;i<W-1;i++)grid[2*W+i]=0;}
 for(let i=0;i<100;i++){
  const c={x:1+rnd()*(W-2),z:1+rnd()*(H-2),r:.2+rnd()*.65,off:i%29===0?1:0};
  z.col10.push(c);
  for(let y=Math.floor(c.z-c.r);y<=Math.floor(c.z+c.r);y++)
   for(let x=Math.floor(c.x-c.r);x<=Math.floor(c.x+c.r);x++){
    const k=y*4096+x;if(!z.colG10.has(k))z.colG10.set(k,[]);z.colG10.get(k).push(c);
   }
 }
 if(kind%5===0){for(const c of z.col10)c.off=1;}
 return z;
}
const input=fs.readFileSync(candidate,'utf8');
const old=run(legacy),cur=run(input.slice(input.indexOf('function colFix10('),input.indexOf('{const _ef=enterFloor;')));
let toggled=0,cells=0;
for(let i=0;i<80;i++){
 const z=make(i);const b=structuredClone(z);cells+=z.grid.length;
 old.step(z);cur.step(b);
 assert.deepEqual(b.col10,z.col10,i+' differs');
 toggled+=z.col10.filter(c=>c.off).length;
}
assert.equal(cur.total(),cells);
assert.ok(old.total()>cur.total()*4);
console.log('PASS 80 maps, '+toggled+' disabled flags identical; grid reads '+old.total()+' → '+cur.total());
