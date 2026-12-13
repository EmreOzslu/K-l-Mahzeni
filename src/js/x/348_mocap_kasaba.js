/* 348 · Town upper-body accents from Female1 A02/B03/C03 at ACCAD,
   The Ohio State University. https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
   CC BY 3.0. Source cropped, detrended for loop continuity and retargeted.
   No position, legs, hitboxes, timings or active combat motion are edited. */
const WALKMOCAP348={
 table:/*CAPTURE_START*/{"idle":[-57,-10,105,101,-160,-56,-28,95,84,-158,-62,-34,82,91,-31,-57,-72,73,149,49,-57,-84,39,171,128,-47,-41,7,156,160,-47,-30,-21,156,160,-19,9,-2,90,160,-2,3,67,103,24,34,3,159,15,-160,75,19,170,-14,-160,99,23,170,-71,-160,98,42,170,-45,-160,103,46,170,-60,-160,106,43,170,-65,-160,87,47,162,-46,-160,76,34,96,-85,-160,62,25,30,-96,-160,50,12,-26,-162,-160,37,14,-123,-180,88,14,23,-170,-162,160,20,-2,-170,-157,160,6,-17,-170,-155,160,8,-3,-170,-167,160,5,18,-170,-93,160,-38,-3,-170,-25,160,-62,-7,-170,49,160,-69,22,-170,25,160,-77,5,-75,66,124,-72,14,50,81,-123,-79,-11,123,130,-160,-78,-61,113,122,-160],"walk":[38,-170,-60,-4,160,29,-187,-63,-11,155,14,-199,-54,-1,160,6,-200,-79,6,160,3,-200,-97,10,160,6,-200,-92,8,160,-4,-185,-82,-10,160,-14,-156,-81,-17,160,-23,-126,-91,-7,160,-26,-89,-68,24,145,-18,-39,-43,14,74,-2,20,-16,-24,-16,3,54,20,0,-76,5,72,34,10,-100,4,85,40,8,-113,1,120,63,-9,-160,0,150,71,-28,-160,3,174,76,-46,-160,15,190,89,-56,-160,1,200,91,-23,-160,-12,200,91,5,-160,-12,200,93,6,-160,-24,171,84,-17,-160,-29,135,70,-17,-137,-27,104,50,14,-93,-36,100,40,53,-108,-25,73,27,68,-89,0,28,11,59,-43,23,-24,-5,-3,-2,30,-55,-24,-16,79,31,-81,-42,-2,160,40,-140,-51,5,160],"run":[81,-200,-151,-180,160,84,-200,-169,-180,160,94,-200,-170,-180,160,105,-200,-170,-179,160,59,-200,-138,-46,160,8,-200,-102,96,140,-21,-200,-73,180,98,-26,-200,-54,180,79,-30,-200,-34,180,60,-33,-200,-26,180,17,-37,-200,-19,180,-27,-34,-184,-11,180,-59,-25,5,-4,180,-82,-17,194,7,180,-106,-23,200,52,106,-143,-29,200,98,29,-160,-38,200,124,-44,-160,-48,200,137,-115,-160,-55,200,146,-169,-160,-50,200,136,-132,-160,-44,200,125,-95,-160,-43,200,110,-43,-160,-45,200,93,16,-128,-45,200,78,60,-86,-41,200,67,53,-77,-38,200,57,46,-68,-11,200,52,-10,-42,23,116,50,-82,-12,51,-66,30,-137,37,66,-200,-29,-157,125,80,-200,-87,-177,160,81,-200,-121,-180,160]}/*CAPTURE_END*/,
 gains:{sovalye:[.58,.66],bekci:[.53,.64],avci:[.64,.84],arbalet:[.52,.69],rahibe:[.71,.77],dansci:[.78,.89],cadi:[.70,.69],rahip:[.56,.61]},
 out:[0,0,0,0,0],q:new THREE.Quaternion(),e:new THREE.Euler(),
 gate(r,K,p){
  return MODE==='play'&&Z?.kind==='town'&&p?.rig===r&&!!K?.s&&!p.act&&!p.pend&&!p.dead&&!p.hurt&&
   !p.riding&&!p.jump&&!p.leap&&!p.whirl&&!p.roll&&!p.dashS&&!p.ail?.frozen&&!r.roll10&&!r.vA&&!r.kmPickup349&&
   !SET.nf12&&SET.motion180!==false&&!KOR182.reduce.matches&&enabled173()&&!!this.gains[p.cls];
 },
 sample(k,f,i){
  const a=this.table[k],x=(((f%1)+1)%1)*32,j=Math.floor(x),t=x-j;
  const u=a[j*5+i],v=a[((j+1)&31)*5+i];return (u+(v-u)*t)*.001;
 },
 apply(r,K,p,stamp){
  let S=K.moc348;
  if(!this.gate(r,K,p)){
   if(S){S.weight=0;S.stamp=-1;}
   return;
  }
  if(!S){
   const list=K.bones.filter(x=>['spine_01','spine_02','spine_03','neck_01','head'].includes(x.n)&&x.qa).map(x=>({n:x.n,b:x.b,ref:x.qa,inv:x.qa.clone().invert()}));
   S=K.moc348={list,speed:0,weight:0,stamp:-1,idleStart:stamp};
  }
  if(S.stamp!==stamp){
   const dt=(S.stamp<0?16:Math.min(45,Math.max(1,stamp-S.stamp)))*.001;
   if(S.stamp<0)S.idleStart=stamp;
   S.stamp=stamp;S.speed+=((p.moving||0)-S.speed)*(1-Math.exp(-dt*9));
   S.weight+=(1-S.weight)*(1-Math.exp(-dt*9));
  }
  const classGain=this.gains[p.cls],phase=(r.ph||0)/(2*Math.PI),idle=(stamp-S.idleStart)*.001/6.16;
  const walking=ease180((S.speed-.15)/.75),running=ease180((S.speed-1.8)/1.65);
  for(let i=0;i<5;i++){
   const rest=this.sample('idle',idle,i),walk=this.sample('walk',phase,i),run=this.sample('run',phase,i);
   this.out[i]=(rest*(1-walking)*classGain[0]+(walk+(run-walk)*running)*walking*classGain[1])*S.weight;
  }
  const [bow,twist,lean,headBow,headLean]=this.out;
  for(const o of S.list){
   const n=o.n,h=n==='head'||n==='neck_01',w=n==='spine_01'?.16:n==='spine_02'?.20:n==='spine_03'?.35:n==='neck_01'?.29:.50;
   this.q.setFromEuler(this.e.set((h?headBow:bow)*w,twist*w*(h?-.28:1),(h?headLean:lean)*w,'YXZ')).premultiply(o.inv).multiply(o.ref);
   o.b.quaternion.multiply(this.q);
  }
 }
};
{const old348=applyBody180;applyBody180=function(r,K,p=P,stamp=last){
 const v=old348.apply(this,arguments);
 // The base fallback can still write bones. Apply only when the game's normal body layer is present.
 if(v&&r&&K?.bones&&p)WALKMOCAP348.apply(r,K,p,stamp);
 else if(K?.moc348){K.moc348.weight=0;K.moc348.stamp=-1;}
 return v;
};}
