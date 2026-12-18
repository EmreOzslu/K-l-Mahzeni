export function ashRouteBypass022(grid,W,H,start,end,avoid){
 const free=i=>{
  if(i<0||i>=W*H||grid[i]!==0)return false;
  const x=i%W+.5,z=((i/W)|0)+.5;
  return !avoid||x<avoid.x||x>=avoid.x+avoid.w||z<avoid.y||z>=avoid.y+avoid.h;
 };
 const a=Math.floor(start.z)*W+Math.floor(start.x),b=Math.floor(end.z)*W+Math.floor(end.x);
 if(!free(a)||!free(b))return false;
 const Q=new Int32Array(W*H),used=new Uint8Array(W*H);let head=0,tail=1;
 Q[0]=a;used[a]=1;
 const push=i=>{if(!used[i]&&free(i)){used[i]=1;Q[tail++]=i;}};
 while(head<tail){
  const i=Q[head++];if(i===b)return true;
  const x=i%W;if(x>0)push(i-1);if(x<W-1)push(i+1);push(i-W);push(i+W);
 }
 return false;
}
export function patchFloor2Routes022(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P022 floor route anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once(`function ashFloor2GustRoom(z){
 const rooms=z.rooms||[];
 return rooms.filter(q=>q!==rooms[0]&&q!==z.exitRoom&&q!==z.safe268?.r&&q.w>=7&&q.h>=7&&Number.isFinite(q.cx)&&Number.isFinite(q.cy))
  .sort((a,b)=>b.w*b.h-a.w*a.h||a.cx-b.cx||a.cy-b.cy)[0];
}`,ashRouteBypass022.toString()+`
const gustRoom022=new WeakMap();
function ashFloor2GustRoom(z){
 if(gustRoom022.has(z))return gustRoom022.get(z);
 const rooms=z.rooms||[],s=z.start,e=z.exitIt?{x:z.exitIt.x,z:z.exitIt.z}:z.exitRoom?{x:z.exitRoom.cx+.5,z:z.exitRoom.cy+.5}:null;
 if(!s||!e||!z.grid)return null;
 const all=rooms.filter(q=>q!==rooms[0]&&q!==z.exitRoom&&q!==z.safe268?.r&&q.w>=7&&q.h>=7&&Number.isFinite(q.cx)&&Number.isFinite(q.cy))
  .sort((a,b)=>b.w*b.h-a.w*a.h||a.cx-b.cx||a.cy-b.cy);
 // Verify the complete route after the game's existing guard opens the
 // exit. Do not write to the live gate grid or open any actual doors.
 let grid=z.grid;
 if(z.gateShut557&&z.gate557?.length){grid=grid.slice();for(const i of z.gate557)if(grid[i]===1)grid[i]=0;}
 const authored=z.hand557===2?all.find(q=>q.k557==='g'):null;
 const can=q=>ashRouteBypass022(grid,z.W,z.H,s,e,q)&&
  ashRouteBypass022(grid,z.W,z.H,s,{x:q.cx+.5,z:q.cy+.5},null);
 const candidate=authored&&can(authored)?authored:(z.hand557===2?null:all.find(can)||null);
 gustRoom022.set(z,candidate);
 if(candidate&&candidate!==authored&&z.labels)z.labels.push({x:candidate.cx+.5,y:1.65,z:candidate.cy+.5,t:T16('Kül Akımı','Ash Draft'),sub:T16('İsteğe bağlı yan oda','Optional side chamber')});
 return candidate;
}`);
 return s;
}
