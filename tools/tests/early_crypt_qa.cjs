const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict'),path=require('node:path');
const file=process.argv[2]||path.resolve(__dirname,'../../src/js/dunya/24_layouts.js');
const base=process.argv[3];const src=s=>{const t=fs.readFileSync(s,'utf8');return t.slice(t.indexOf('function LG('),t.indexOf('{const _gd=genDungeon;'));};
const scale=process.env.KM_CRYPT_UNSCALED?null:fs.readFileSync(process.env.KM_CRYPT_SCALE||path.resolve(__dirname,'../../src/js/oynanis/67_balance.js'),'utf8').split('const GSC')[1].split('/* güç açılımları')[0];
const wide=fs.readFileSync(process.env.KM_CRYPT_WIDE||path.resolve(__dirname,'../../src/js/x/46_genis.js'),'utf8').split('const GEN46=')[1];
function setup(s){return vm.runInNewContext(`
 let seed=1,calls=0;const rand=()=>{calls++;return((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/2**32};
 const R=(a,b)=>a+(b-a)*rand(),RI=(a,b)=>Math.floor(R(a,b+1)),chance=p=>rand()<p,pick=l=>l[RI(0,l.length-1)],dist=(x,y,a,b)=>Math.hypot(x-a,y-b);
 `+src(s)+`
 const ACTS=[{}];let genDungeon=z=>LGEN.crypt(z);
 `+(scale?'const GSC'+scale:'')+'const GEN46='+wide+`
 ((f,v)=>{seed=v;calls=0;const z={kind:'dungeon',act:0,floor:f,reg9:{T:{lg:'crypt'}},pil:new Set()};genDungeon(z);if(typeof earlyCryptGallery24==='function')earlyCryptGallery24(z);return {calls,z};})`);}
function pathLen(z,from,to){const W=z.W,H=z.H,g=z.grid,idx=(x,y)=>Math.floor(y)*W+Math.floor(x),st=idx(from.x,from.z),dst=idx(to.x,to.z),q=[st],d=new Int16Array(W*H).fill(-1);d[st]=0;
 for(let i=0;i<q.length;i++){const c=q[i];if(c===dst)return d[c];const x=c%W,y=Math.floor(c/W);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,yy=y+dy,k=yy*W+xx;if(xx>0&&yy>0&&xx<W-1&&yy<H-1&&g[k]===0&&d[k]<0){q.push(k);d[k]=d[c]+1;}}}return -1;}
let lo=Infinity,hi=0,sum=0;const n=setup(file),b=base&&setup(base);
for(let seed=1;seed<=500;seed++){const f=1+seed%2,nn=n(f,seed*13791),before=(b?b(f,seed*13791):n(3,seed*13791)),z=nn.z,o=before.z;
 const target={x:o.exitRoom.cx+.5,z:o.exitRoom.cy+.5};const first=pathLen(o,o.start,target),after=pathLen(z,z.start,target);
 a.ok(first>0);a.ok(after>first,JSON.stringify({seed,after,first,start:z.start,room:z.rooms[0],to:z.exitRoom}));const gain=(after-first)/first;lo=Math.min(lo,gain);hi=Math.max(hi,gain);sum+=gain;
 a.equal(nn.calls,before.calls);a.equal(JSON.stringify(z.rooms),JSON.stringify(o.rooms));a.equal(JSON.stringify(z.exitRoom),JSON.stringify(o.exitRoom));a.equal(JSON.stringify([...z.pil]),JSON.stringify([...o.pil]));
 for(let i=0;i<z.grid.length;i++){if(i%z.W>(scale?7:5))a.equal(z.grid[i],o.grid[i]);else if(o.grid[i]===0)a.equal(z.grid[i],0);}
 for(const r of o.rooms)a.ok(pathLen(z,z.start,{x:r.cx+.5,z:r.cy+.5})>=0);
 if(seed<=20){const a3=n(3,seed);const a4=(b||n)(4,seed);a.equal(JSON.stringify(a3.z.grid),JSON.stringify(a4.z.grid));a.equal(JSON.stringify(a3.z.start),JSON.stringify(a4.z.start));}
}
console.log({seeds:500,minPct:lo*100,maxPct:hi*100,avgPct:sum/5});
