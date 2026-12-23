/* PERF45 flow direction cache: original neighbor priority + protected partial-clear parity. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.resolve(__dirname,'../..');
function section(s){return s.slice(s.indexOf('let FLOW='),s.indexOf('/* ---------- enemies'));}
const candidate=section(fs.readFileSync(path.join(root,'src/js/oynanis/07_combat.js'),'utf8'));
// Frozen oracle independent of future edits.
const baseline="let FLOW=null,flowT=0,flowQueue07=null;\nconst flowDX07=[1,-1,0,0,1,1,-1,-1],flowDZ07=[0,0,1,-1,1,-1,1,-1];\nfunction updateFlow(dt){flowT-=dt;if(flowT>0||!Z||Z.kind==='town')return;flowT=.4;const W=Z.W,H=Z.H;if(!FLOW||FLOW.length!==W*H)FLOW=new Int16Array(W*H);FLOW.fill(9999);\n const sx=Math.floor(P.x),sy=Math.floor(P.z);if(cellAt(Z,sx,sy)!==0)return;if(!flowQueue07||flowQueue07.length!==W*H)flowQueue07=new Int32Array(W*H);const q=flowQueue07;let h=0,t=0;q[t++]=sy*W+sx;FLOW[sy*W+sx]=0;\n while(h<t){const c=q[h++],cx=c%W,cy=(c/W)|0,d=FLOW[c];if(d>40)continue;\n  for(let k=0;k<8;k++){const ax=flowDX07[k],ay=flowDZ07[k];const nx=cx+ax,ny=cy+ay;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(Z.grid[n]!==0||FLOW[n]<=d+1)continue;\n   if(ax&&ay&&(Z.grid[cy*W+nx]!==0||Z.grid[ny*W+cx]!==0))continue;FLOW[n]=d+1;q[t++]=n;}}}\nfunction flowDir(e){const W=Z.W,cx=Math.floor(e.x),cy=Math.floor(e.z);let best=FLOW?FLOW[cy*W+cx]:9999,bx=0,by=0;\n for(let k=0;k<8;k++){const ax=flowDX07[k],ay=flowDZ07[k];const n=(cy+ay)*W+cx+ax;if(n<0||n>=FLOW.length)continue;if(FLOW[n]<best){best=FLOW[n];bx=ax;by=ay;}}\n if(!bx&&!by)return null;const tx=cx+bx+.5,ty=cy+by+.5,l=Math.hypot(tx-e.x,ty-e.z)||1;return[(tx-e.x)/l,(ty-e.z)/l];}\n\n";
const old=process.argv[2]?section(fs.readFileSync(process.argv[2],'utf8')):baseline;
function protectedFlow(src) {
 const patch=fs.readFileSync(path.join(root,'ops/cloudflare/account/patch-game.mjs'),'utf8');
 const rules=patch.slice(patch.indexOf('const heavyRules=['),patch.indexOf('for(const [prior,next] of heavyRules)')).split('\n').slice(1,4);
 for(const line of rules){const [before,after]=JSON.parse(line.trim().replace(/,$/,''));assert.equal(src.split(before).length,2,'protected flow anchor');src=src.replace(before,after);}
 return src;
}
function run(src){
 const i=src.indexOf('function flowDir(e)');src=src.slice(0,i)+src.slice(i).replace('for(let k=0;k<8;k++){','for(let k=0;k<8;k++){scans++;');
 return vm.runInNewContext(`let Z,P,scans=0;const cellAt=(z,x,y)=>x<0||y<0||x>=z.W||y>=z.H?1:z.grid[y*z.W+x];`+src+`
 let seed=19;const rd=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0)/2**32;
 const trace=[];let n=0;
 for(let zone=0;zone<12;zone++){
  const W=50+zone%3,H=60-zone%3;Z={W,H,kind:'dungeon',grid:Uint8Array.from({length:W*H},()=>rd()<.17?1:0)};P={x:25,z:30};FLOW=null;flowT=0;
  const actors=Array.from({length:108},(_,i)=>({x:15+(i%12)+.3,z:20+((i/12)|0)+.4}));
  for(let frame=0;frame<160;frame++){
   if(frame===61){P.x=26;P.z=29;FLOW=null;flowT=0;} // door/zone reset
   if(frame===83){P.x=24;P.z=30;Z.grid[30*W+24]=1;flowT=0;} // blocked origin
   if(frame===91){P.x=25;P.z=30;Z.grid[30*W+25]=0;flowT=0;if(typeof flowDirEpoch07!=='undefined')flowDirEpoch07=0xfffffff;} // epoch wrap
   updateFlow(1/60);
   if(frame%28===0)trace.push(Array.from(FLOW)); // field values also exact
   for(let i=0;i<actors.length;i++){
    const e=actors[i];e.x+=(rd()-.5)*.07;e.z+=(rd()-.5)*.07;
    if(i===0){e.x=(frame%3===0)?-1.1:15.4;e.z=Z.H+.5;}
    const v=flowDir(e);n++;if(v)trace.push(v[0],v[1]);else trace.push(null,null);
   }
  }
 }
 ({trace:JSON.stringify(trace),scans,n})`);
}
for(const isProtected of [false,true]){
 const base=run(isProtected?protectedFlow(old):old),next=run(isProtected?protectedFlow(candidate):candidate);
 assert.equal(base.trace,next.trace,'exact vectors and fields including ties, boundary cells, blocked player and reset');
 assert.equal(base.n,next.n);assert(next.scans<base.scans*.1);
 console.log(JSON.stringify({protected:isProtected,vectors:base.n,baseline:base.scans,candidate:next.scans,reduction:1-next.scans/base.scans}));
}
