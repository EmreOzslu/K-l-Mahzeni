/* 524 · Bake only the stone in the main crypt. No surface overlays, lights,
   frame hooks or new texture reads. The first channel remains the original AO. */
function ocak524(z,tex){
 if(!z||z.act!==0||!realFloor(z)||!Number.isInteger(z.floor)||z.floor<1||z.floor>FLOORS_PER_ACT||
    z.reg9?.T?.out||z.prolog10||!tex?.isDataTexture)return;
 const {W,H,grid}=z,d=tex.image.data;
 if(!W||!H||grid?.length!==W*H||!(d instanceof Uint8Array)||d.length!==W*H*4||d[3]!==255)return;
 // Local horizon: never bake portal, spell, trap, shrine or enemy warning lights.
 // Strongest falloff wins so adjacent candles cannot blow out the floor.
 const glow=new Float32Array(W*H);
 for(const l of z.lights||[]){
  if(!l.fl||!(l.i>0)||!(l.y>=.7&&l.y<=1.6)||!Number.isFinite(l.x)||!Number.isFinite(l.z)||
     !((l.c>>16)>=210&&((l.c>>8)&255)>=100&&(l.c&255)<=128))continue;
  const R=Math.min(4.6,Math.max(2.3,(l.r||6)*.55)),strength=Math.min(1,l.i*.5);
  const x0=Math.max(0,Math.floor(l.x-R)),x1=Math.min(W-1,Math.floor(l.x+R)),
    y0=Math.max(0,Math.floor(l.z-R)),y1=Math.min(H-1,Math.floor(l.z+R));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const k=y*W+x,dx=x+.5-l.x,dy=y+.5-l.z,u=1-(dx*dx+dy*dy)/(R*R);
   if(u<=0||glow[k]>=strength*u*u)continue;
   // Check intermediate cells, but let the first wall catch the light.
   const n=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))*2);
   let blocked=false;
   for(let t=1;t<n;t++){
    const j=Math.floor(l.z+dy*t/n)*W+Math.floor(l.x+dx*t/n);
    if(j!==k&&grid[j]===1){blocked=true;break;}
   }
   if(!blocked)glow[k]=strength*u*u;
  }
 }
 // Soft directional occlusion opposite the existing (-6,12,3) key.
 // The DataTexture's usual linear filtering interpolates gains between tiles.
 for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k++){
  const i=4*k,hot=glow[k];
  if(z.gr9?.[k]||z.tr9?.[k]||grid[k]>1){d[i+1]=d[i+2]=d[i+3]=128;continue;}
  const shade=1-(x>0&&grid[k-1]===1 ? .145 : 0)-(y+1<H&&grid[k+W]===1 ? .072 : 0)
   -(x>0&&y+1<H&&grid[k+W-1]===1 ? .082 : 0)-(x>1&&y+1<H&&grid[k+W-2]===1 ? .057 : 0);
  const lift=128*(shade+(1-shade)*hot);
  d[i+1]=Math.round(lift*(.63+.71*hot));
  d[i+2]=Math.round(lift*(.94+.15*hot));
  d[i+3]=Math.round(lift*(1.55-.89*hot));
 }
 // Existing wall / coping batches only. No mutations of the shared material,
 // terrain layout, rendered character, gameplay lights or warning meshes.
 const M=ACTMAT[z.act];
 if(!M)return;
 for(const o of z.group?.children||[]){
  if(!o.isInstancedMesh||!o.instanceColor||(o.material!==M.wall&&o.material!==M.cap))continue;
  const mat=o.instanceMatrix.array,col=o.instanceColor.array,cap=o.material===M.cap;
  for(let j=0;j<o.count;j++){
   const x=Math.floor(mat[j*16+12]),y=Math.floor(mat[j*16+14]),k=y*W+x;
   if(x<0||x>=W||y<0||y>=H||grid[k]!==1||z.tr9?.[k])continue;
   const h=glow[k];
   col[j*3]*=(cap ? .89 : .79)+h*.69;
   col[j*3+1]*=(cap ? 1.06 : .97)+h*.14;
   col[j*3+2]*=(cap ? 1.36 : 1.20)-h*.41;
  }
  o.instanceColor.needsUpdate=true;
 }
}
{
 const old=gao13;
 gao13=function(z){
  const cached=z?.gao13,t=old.apply(this,arguments);
  if(!cached&&t)ocak524(z,t);
  return t;
 };
}
