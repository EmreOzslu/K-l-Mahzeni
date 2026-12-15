// Matrix entries beyond InstancedMesh.count cannot be drawn. Track only the active prefix.
function ashDrawPrefix(mesh){
 const a=mesh.instanceMatrix,n=mesh.count*a.itemSize;
 if(n<=0)return;
 if(a.updateRange){a.updateRange.offset=0;a.updateRange.count=n;}
 a.needsUpdate=true;
}
// Reuse the same raw frame window, including visible gameplay stalls over 500 ms.
const ashFrameWindow=(()=>{
 const a=new Float64Array(240);let next=0,len=0,shown=true,zone=null,playing=false;
 function reset(){next=0;len=0;}
 function sample(d,z,visible,active){
  if(!visible){shown=false;playing=false;return;}
  if(!active||z!==zone||!shown||!playing){if(z!==zone||!shown)reset();zone=z;shown=true;playing=active;return;}
  if(!Number.isFinite(d)||d<=0)return;
  a[next]=d;next=(next+1)%a.length;if(len<a.length)len++;
 }
 function read(limit=len){
  const n=Math.min(len,limit),out=new Array(n);
  for(let i=0;i<n;i++)out[i]=a[(next-n+i+a.length)%a.length];
  return out;
 }
 return {sample,read,reset};
})();
