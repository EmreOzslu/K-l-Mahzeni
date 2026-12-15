// Floor exploration only grows during play. Zone, buffer and size changes invalidate the one-cell cache.
const ashExplore={zone:null,seen:null,w:0,h:0,cx:null,cz:null};
const ashRevealWidths=Array.from({length:15},(_,i)=>Math.ceil(Math.sqrt(64-(i-7)**2))-1);
function ashRevealMap(z,x,y){
 const seen=z.seen;if(!seen)return;
 const w=z.W,h=z.H,cx=Math.floor(x),cz=Math.floor(y),c=ashExplore;
 if(c.zone===z&&c.seen===seen&&c.w===w&&c.h===h&&c.cx===cx&&c.cz===cz)return;
 c.zone=z;c.seen=seen;c.w=w;c.h=h;c.cx=cx;c.cz=cz;
 for(let dy=Math.max(-7,-cz),end=Math.min(7,h-1-cz);dy<=end;dy++){
  const r=ashRevealWidths[dy+7],left=Math.max(0,cx-r),right=Math.min(w-1,cx+r);
  if(left<=right){const row=(cz+dy)*w;seen.fill(1,row+left,row+right+1);}
 }
}

// The inscribed square is safely inside both circles; edges keep the old hypot test.
function ashLabelBeyond(dx,dz,r,inclusive){
 const x=Math.abs(dx),z=Math.abs(dz);
 if(inclusive?(x>=r||z>=r):(x>r||z>r))return true;
 const inner=r*.68;
 if(x<=inner&&z<=inner)return false;
 const d=Math.hypot(dx,dz);return inclusive?d>=r:d>r;
}

/* Only the ordinary 7x7 marker path with a 1px outline; its rotated extent
   is under 6px. Keep 8px to preserve clipped edges and antialiasing. */
function ashMiniClipMarkers(ctx,inter){
 return inter.length>=12&&ctx.globalCompositeOperation==='source-over'&&
  !ctx.shadowBlur&&!ctx.shadowOffsetX&&!ctx.shadowOffsetY&&
  (ctx.filter==='none'||ctx.filter===undefined)&&typeof ctx.getTransform==='function'&&ctx.getTransform().isIdentity;
}
