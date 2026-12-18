/* 577 · Kül Şövalyesi: açık sandığa eğil, kutsamayı karşıla, iki portalın
   farklı yükünü göster. Yalnız GLB üst gövde; ilk dokunuşa gecikme eklemez.
   ACCAD / The Ohio State University Open Motion Project, CC BY 3.0.
   https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data
   https://creativecommons.org/licenses/by/3.0/
   Adapted (7-bone mask, compressed time, reduced plate excursions) from
   Male2_A5_PickUpBox 60–540, Male2_A6_BoxLift 146–386, Male2_A3_SwingArms
   664–960 at 120 Hz; Male1_A7_Crouch 10–84 at 30 Hz. tools/mocap_gecit577.py */
const GECIT577=(()=>{
 const clips=/*GECIT577*/{"chest":{"n":61,"raw":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIwAKALv/0gQqAL3/+v/f/7H/5v8bAOL/pgCv/9b/RwxRALn/+v/d/6r/9/8BANT/XAEn/zv/rBJ3AGj/GAD8/3L/EAD5/zQAVwLY/qn+mRcyAaf+KQAIAEL/HQDu/1EAoAPA/gL+HRyGACT+MgArAIb/KgDH//7/7wTZ/jb9Mh9tANX9OAAnAFn/LADO/ygAIAb1/nD8DiGuANz9OwAxAGv/KQDX/zYAVAfc/vv7liEvATH+QQAzAE//MADT/0wAtAhR/kf7xSAuAqr+PQAuAFb/OADM/14AXwpX/Uj6vx5cAw//LQAYAGH/LADX/0gAMAy7+zj50BscBRz/IQAJAG3/HgDm/zgAxg0a+lX4gRj5BgH/CgDs/4X/CQD8/x8APw9o+ar3DRW3Bzz/2/+p/6D/1f88AAYA9RBs+WP36hGAB2v/s/91/8T/pf9wANL/NROq+eP2Cg/7BgMAhP85//X/c/+iAI3/rxUd+kL2egwvBsEAT/8B/1QANf/ZAB//Wxg5+232uwmMBUIBE/+1/pIA7v4oAdv+2xpK/J32SwdqBPUB3/55/toAsv5gAXz+Eh1y/aH2HQUZA6YCrv46/gkBjP6HAUf++R6T/rv25QLwAVcDkv4i/k0BUf7BAfT9eiB+/y73oADrALwDe/4P/ooBMf7VAZn94yGGAJD3bP7q/1kEOv7t/XEC5v0EAs/85CJOAej3Yfzu/v4ED/7f/SYDwv39Afz73SP/AQj4P/o7/pwF6v3A/YIDkP0bAnP7pCT2AnD4M/hS/fgFv/2b/ekDgP0YAhT7UiUhBEj44fZD/WIGo/2b/X4EVP0dAkr6ySUPBRn4M/aL/MQGjf2W/eMELv0oAq/53CWOBRP4Gfbd+/4Gav1v/R0FHv0tAnH51yUoBuP3IPbJ+zMHVv1i/VkFAP1GAjn5hyXABsT3Q/ZJ+1AHRP1R/X4F5PxjAhT5+SQjB3n3l/bd+nUHR/1P/WoF3/xsAhr5mCQ8B2X33fYS+6AHTf1V/V0F6fxfAhr5JSQ3ByT3T/cv+4gHUf1R/TwF7PxrAlv5sCNgB8f2xfcx+34HRf05/SsF0fyXAm/5KSNLB/32O/g3+44HW/1d/TEF+/xdAnX54SL3BhX3pfge+3AHVf1i/WIF7/xfAjz5QSKmBkX3P/mC+3YHW/1g/TkF8Px3Apn59SF4BrL31vmI+0YHeP2G/RsFCP1bAq759iFHBir4Ofqo+zEHgP2O/Q4FJP0sAov5xyELBmv4xfq3+xYHf/2I/f8EJv0yAqr5fSH5BZP4r/vH+/oGrf3D/dQENv0zAgL6myAOBrL4E/3I+/MG6P0I/oEENf0+Aif6ux+jBev47v6D+9QGEf4k/gUEcv0NAqX6eB4fBdL4dAE++4YGEf4A/owDjv0PAjr70xzfBPH4JATd+ioGLf7z/c0Cz/34AS78RBuqBO74fQYP+7sFX/4H/gYCGv7MAQf9jRl1BCH5EAks+0MFiP4p/p8BN/7DAXz9nRfoA6D5wQty+xEFhv45/t4BPv6xAVn9jBWlA+z5Zg6b++MEjv49/sQBNP65AUP9YBMgAz76EBGQ++8Ek/5C/rgBSf6lAWL9WhGzArn66xKE+78EqP5t/tkBYv5yASX9hQ9bApv7zhSy+6UEvv6N/swBbP54AXD9tw3OAf/7qxb3+9QE3f6n/oABjv5vAf395gtoATP8Lxjq+x0F8f67/lwBr/5FAQT+KgokAXP80hgx/G8FDv/r/mEB0f4DAcD9XgjvAMD8yRlZ/J8FJ/8S/2EB8f7dANT9yQawAD/9sBqP/I4FQv9A/2kBFP/EAC3+cgXCAKP9Ixui/I0FXv9Y/ycBK/+rAD/+NwRaAN79ZRuy/HMFhv+i/00Bc/80APb9dgMxAPb9EhsL/S4Frf/o/2kBo////yP+"},"shrine":{"n":31,"raw":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY//l/9D/d/8dALv/FgAoAPn/IAC8/+H/1v7s/woAk/6WAOn/DgApACkAHwCw/7v/C/4nAAgA8v2SAM//CwBCAH8AHACf/3r/PP3XAKL/Pv2f/xsA/v9EANMAEACQ/xH/MPxuATD/IvxF/40A+P9YAC8BBgB9/6b+tfq9Ad/+TftA/3UA7v9nAJMB8/94/zj+KPk1Ahv+G/j3/nsA6/+PABwC7/9S/7j9+feFAjX9qfIB/gEB5/+1AKAC6f8s/yr9Ive8An38P+xz/QIC6P/fABQD5f8B/5/8O/ZuAiP8OebN/BkD5/8CAXoD3P/e/gj8JfW0AUf7S+B+/NgD2v8VAf0D1P+5/nX76/NHAZv64NtP/BME3/9HAXUE2f+Q/hf7BPMGATv51thj+4IE6P94Ac4E5v9N/p/6VvJrAJP45tbR+rUE5/+hAUoF3f8k/v352vHv/w/44NXc+nIE5v/KAcsF9f/O/YD5JPEs/5f3CdXi+nUE+/8TAiYG9f+v/Sb5hPAg/z/3qtRR+hUFFQBfAm8GCABx/dr4FfA//zH3EtRs+voEKgC9AgkHIQAO/T74tu+j/yD39NLt+sIEQgAiA6IHOQCo/JH34+8eAAT3TtOn+hkFZwCKA/wHYAA//DD3KfDE/6T3p9Od+lwFpwAnBFQIswCU+/P2E/Dw/zf5bdNQ+mEFxwCQBNEI4AAe+4f2ofD9/9j6fNNR+kAF/QAeBTcJFgGS+gv2+vAkAHj8NdQa+qcFJQGQBZsJUQEP+sb1RvHf/yb9wdMr+tEFWgEhBhUKnQFv+YP1T/Gu/7L8kdMg+usEfAGDBmwKuQEL+fP0sPHo/uf7O9PB+rsEpwH8BtQK3gGR+Ff0TPIu/tL6V9M5+2cFtQFCB1ML9QEu+LXzJPNw/bT5MNQ0++QFzQGbB84LFwLB9yfzyPPQ/Ef5eNQr+6wF0gHBByAMGgKh99vy"},"back":{"n":38,"raw":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+vzXAGwAVAR8AqkADAAhAC8AAQDy/9n/1PmtAQYB8QgsBmUB+v8vAJUA6f/q/2v/bff3AT4BZQ3ACmoB7v82ANcA5v+5/87+//UFAmEBWxAyD8EBrf8SAGYB7/+J/1v+LvXAAiwBHhIMEn0CiP8BAL8Bzv+k/zX+5vTwAhUBJBNbFLYCkP8CAKQByf+2/1z+5fQfAtMAbxMeFnECwP82AIQBs//g/4n+HPWAAfUAzxI7F1QC3P85ACEBu//l/7b+x/WlADwBTRFfGGUC+v84AKwA8v/S/0X/rfbI/0ABkQ+IGXQCFgApAB8AGwC8/5b/1fdQ//YAwA2UGmQCGQAXAOP/JQDN/+3/Lvma/lIBNAs6GwACOwAmAIz/VADX/7UAL/sN/lQBhgjtG3gBdQBYADn/nACX//oADv4r/isBNAUPHf4AiwCBAFr/qgBx/7YAxwFn/ugAnwBVHs4ArwDZAML/wQAf/xYA4gWS/hUBO/wLH+wA0wAVAd//6gDg/ur/7wm8/lYAdPikH9QBvwAvAXAAzgDd/nr/qw3u/m3/G/X6H5oCuQBOAdsAxQDC/gz/CBEk/93+q/HRHxwDsQCAAX8BwQDH/gr/xBMk/yn+t+5tH0YDqgB9AZMBvADI/vz+ohUs/xz+POysHkkDowBfAVsBqgDE/q3+uhZc/+j9zOomHgkDmgBSAVkBnwDM/qD+uBaN/939veqmHcMCogBbAVUBkwDF/mH+JhZf/9/9/+tmHaACmQBSAVsBqADI/rX+xRT7/uT9bO2qHXMCjgBFAWIBlwDh/sH+CBO6/lT+3u7hHcABxABkAfAAwgDJ/hL/rRBe/oP/P/GeHPcA6QAwAdb/8gDR/tn/hg1x/VQA/fSyGV8AzQDfAGH/0gAb/0cA6AmL/QYA3/hoFSUAswCRAO7+swBe/6IA9QUC/iUABv08D7AAlwBjANv+oAB//74ADgKX/pYAcwHeCB4BdAA7APH+iwCr//YAOv5d/6IACgabA1sBWwBXAJr/ZgCq/28AqPoCAOgAiApx/0ACSABsABkAOwCp/8//9/eKAAcBkA3z+z8DNgCNALYAMACB/zH/I/a0APIAWg9c+YQDOgCqAPYAOABU/8j+vvRuANsAfRAi94oEMQCwACoBIABV/3D+R/RiAPcA6RAw9gkFXgD9AFABEABj/2L+"},"home":{"n":38,"raw":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAegALADMAzP8DAPT/DAAnAEsAKgDP/zMAVwEoAG4ARf/w/6r/5f/+/6cAUACY/ycA3wJzADkAL/60/y7/vv+l/0QAEgDN/23/3QR8AFgAYfxh/5n+tP+X/08A2P8XAEH/4gcRAWcA3fnh/iT+wv+5/3oA3v/7/8/+9QvfAXMABPdy/t390f/a/5wA///I/7T+iRBDArQASvSI/gP+v/+w/2sABADC/7z+ShVfAqMACvKe/1n+V/8E/2cA1v/W/7/91xmTAtUA8e/QAJn+Df+m/toApf///yj9JB7UAicBLe0YAtH+6P6i/rkBhf8JAF38ryHyAnUBLOrcAhX/qf5Z/i4COP9jAAT8+CMGA3QBp+hQAiD/V/7k/XgC5f6vABz7aiXKAtcAF+inAR//4/03/cACpP7tAIH62SW7ArEAyOjbAOb+y/09/XUDYv4lAbD5biXEAswAtek5AKD+iv0R/WoEkv6rAHj4XCQKAx0BiuoIANv+Uv3z/GIFmv6EANf3zSKbA6MB2uqF/yz/f/2C/XEGZf6HAEH2qSAMBP4BeuqT/jX/Sf1X/ScHVv6FAL/1Wx4wBC8CZ+on/rT/Kv1e/RIIGf7QAID1GhxCBLABneqz/tQAIv1k/VsIEP7BAOj0xRl4BKkBk+vR/lcBEf1Q/XwIMP6MALr0oBe7BGYCEe1N/qEA2fwm/UUJ8f3eAJr0kBUjBc0CT+60/ej/2/yY/fgK9P2pAH3zBRQVBbICYe91/VL/wvyl/c0LXv07ASLy2RJyBIgC2O9V/U7+AP37/ZELc/1FAf7yORLSA3MCl+8b/Sv9VP0l/hEKuP0FAbDzAhLwAlsCZO/0/Cf8Tf3K/dgI4f3yAI305BFiAqACD+8v/ar7qf0T/qIHjv5kAL321xGMAkYCsO6O/dr7sf3u/dsGjP5dAIL2vhFZAlQCje4T/kn8T/1d/R8Htv4xANn22hElAgcDdO5p/mb8Rf15/c4HoP5LAMD2DxIOAiMDP+5Y/lj8T/2R/ekHhv5rAKP2eRIfAgwDAO4W/lP8NP1m/e4HeP5vAE725RIlAgsD4+28/Vn8M/19/VEIfP5bAPv17xKEAlED8O1y/WD8DP03/TcI/P0jAXz2vRKTAn4DAu51/T78E/1U/X0I7v08AZn2oRKHAlMD8e2D/Tn8D/02/SUI7f1CAbX2"}}/*END577*/;
 const names=['spine_01','spine_02','spine_03','neck_01','head','clavicle_l','clavicle_r'];
 const part=[0,0,0,3,3,6,9],gain=[.32,.35,.33,.39,.61,1,1];
 const d=new THREE.Quaternion(),q=new THREE.Quaternion();
 function bind(K){
  const bones=names.map(n=>K.bones.find(o=>o.n===n));
  if(bones.some(o=>!o?.qa||!o.b))return;
  return K.gecit577={bones,inv:bones.map(o=>o.qa.clone().invert()),
   base:new THREE.Matrix4(),shown:new THREE.Quaternion(),rot:new THREE.Quaternion(),pos:new THREE.Vector3(),
   v:new Float32Array(12),tail:new Float32Array(6),kind:'',w:0};
 }
 function data(c){
  if(!c.a){
   const raw=atob(c.raw);
   if(raw.length!==c.n*24)return;
   c.a=Float32Array.from({length:c.n*12},(_,i)=>((raw.charCodeAt(i*2)|raw.charCodeAt(i*2+1)<<8)<<16>>16)/32767);
  }
  return c.a;
 }
 function clear(p){
  if(Z===TOWN)return true;
  if(p.lastHit<2||p.ail?.ign>0||p.hot>0||FLW.near)return false;
  for(const e of Z.enemies){
   if(e.dead)continue;
   const x=p.x-e.x,z=p.z-e.z;if(x*x+z*z<(e.aggro||e.boss?225:64))return false;
  }
  for(const e of PROJ){
   if(e.own==='p')continue;
   const x=p.x-e.x,z=p.z-e.z;if(x*x+z*z<144)return false;
  }
  for(const e of Z.tele)if(e.own==='e'&&teleHits(e,p.x,p.z,.85))return false;
  for(const e of Z.hazards){
   if(e.own!=='e')continue;
   const x=p.x-e.x,z=p.z-e.z,h=e.r+.85;if(x*x+z*z<h*h)return false;
  }
  return true;
 }
 function eligible(r,K,p){
  return p===P&&p.cls==='sovalye'&&p.rig===r&&r.kg170===K&&K.s?.visible&&K.pin>.88&&gate180(p,r)&&
   !IN27.on&&!SHIP176.active&&!SET.nf12&&!SET.bat&&!KOR182.reduce.matches&&SET.gecit577!==false&&!PANEL&&!VK72.cur&&!VK72.preview&&
   !p.act&&!p.pend&&!(p.busy>0)&&!(p.hurt>0)&&!(p.mountCast>0)&&!r.gm&&!r.vA&&!r.kmPickup380&&
   !r.ev215?.left&&!CHG10.on&&!DIN457.st&&!(DIN457.w>0)&&!(K.bakin382?.w>0)&&
   !INP.lockE&&!INP.auto0&&!INP.forceAtk&&!INP.hold.some(Boolean)&&!INP.rDown&&!INP.mDown&&
   !(p.moving>.09)&&!(r.st12?.lsp>.15)&&Math.hypot(INP.mv.x,INP.mv.z)<.10&&
   !r.g15?.near&&!(r.g15?.cb>.2)&&clear(p);
 }
 function start(s,K,kind){
  s.kind=kind;s.zone=Z;s.at=T;s.w=0;
  // Keep the incoming look for a very short handoff only. Do not stack
  // two independent spine deltas or resurrect a suspended idle afterwards.
  const a=K.nobet572;
  for(let i=0;i<6;i++)s.tail[i]=a?.w?a.v[i]*a.w:0;
  if(a){a.w=0;a.kind='';a.from=a.tail=a.release=-1;}
 }
 function event(it,used,kind){
  if(used||!it?.used||it.kind!==kind||Z?.kind!=='dungeon'||P?.cls!=='sovalye'||P.tpCast>0||P.tpBack>0)return;
  const r=P.rig,K=r?.kg170;
  if(!K?.bones||!eligible(r,K,P)||!Z.inter.includes(it)||Math.hypot(P.x-it.x,P.z-it.z)>it.r+.02)return;
  const s=K.gecit577||bind(K);
  if(s)start(s,K,kind);
 }
 function pose(s){
  for(let i=0;i<7;i++){
   const j=part[i],v=s.v,a=v[j],b=v[j+1],c=v[j+2],rad=Math.sqrt(a*a+b*b+c*c);
   if(rad<1e-7)continue;
   const half=rad*gain[i]*.5,k=Math.sin(half)/rad;
   d.set(a*k,b*k,c*k,Math.cos(half));
   const e=s.bones[i];
   e.b.quaternion.multiply(q.copy(s.inv[i]).multiply(d).multiply(e.qa)).normalize();
  }
  s.bones[0].b.updateWorldMatrix(false,true);
 }
 function stop(s){
  if(s){s.kind='';s.w=0;s.zone=null;}
  return false;
 }
 function play(r,K,p){
  let s=K.gecit577;
  const channel=p.tpCast>0&&Z?.kind==='dungeon'?'home':p.tpBack>0&&Z===TOWN?'back':'';
  if(!channel&&!s?.kind)return false;
  if(!eligible(r,K,p)||!Number.isFinite(T))return stop(s);
  if(!s){s=bind(K);if(!s)return false;}
  if(s.zone!==Z||s.at>T)stop(s);
  let age,dur;
  if(channel){
   // Read native remaining time; do not hook townPortal, zone switches,
   // loader or cooldown. Do not jump into a channel after an interruption.
   age=2.5-(channel==='home'?p.tpCast:p.tpBack);dur=2.5;
   if(s.kind!==channel){
    if(age>.16)return stop(s);
    start(s,K,channel);
   }
  }else{
   if(s.kind!=='shrine'&&s.kind!=='chest')return stop(s);
   age=T-s.at;dur=s.kind==='chest'?1.16:1.43;
  }
  if(age<0||age>=dur)return stop(s);
  const c=clips[s.kind],a=data(c);
  if(!a)return stop(s);
  const f=(c.n-1)*age/dur,ix=Math.min(c.n-2,Math.floor(f)),u=f-ix;
  const carry=1-ease180(age/.15);
  s.w=ease180(age/.115)*ease180((dur-age)/(channel?.45:.30));
  for(let j=0;j<12;j++){
   const k=ix*12+j;
   s.v[j]=s.w*(a[k]+(a[k+12]-a[k])*u)+(j<6?carry*s.tail[j]:0);
  }
  s.base.copy(s.bones[2].b.matrixWorld);s.applied=true;
  pose(s);
  return true;
 }
 // As in 417, 388's back mount is a render attachment below elbowL.
 // Save the local transform without this motion for the next native 77
 // pose limiter. The draw itself keeps the actual captured spine mount.
 const offset=new THREE.Matrix4(),inv=new THREE.Matrix4(),local=new THREE.Matrix4(),scale=new THREE.Vector3();
 function retain(r){
  const s=r?.kg170?.gecit577;
  if(!s?.applied)return;
  s.applied=false;
  const g=r.shield,m=g&&SIRTKALKAN388.state.get(g);
  if(!m?.active||m.bone!==s.bones[2].b)return;
  offset.copy(s.base).multiply(inv.copy(m.bone.matrixWorld).invert());
  local.copy(g.parent.matrixWorld).invert().multiply(offset).multiply(SIRTKALKAN388.world);
  local.decompose(s.pos,s.rot,scale);s.shown.copy(g.quaternion);s.shield=g;
 }
 function restore(r){
  const s=r?.kg170?.gecit577,g=s?.shield;
  if(!g)return;
  s.shield=null;
  if(g!==r.shield||!SIRTKALKAN388.state.get(g)?.active||!g.quaternion.equals(s.shown))return;
  g.quaternion.copy(s.rot);g.position.copy(s.pos);g.updateMatrix();
 }
 return {play,event,retain,restore};
})();
{
 const chest577=openChest,shrine577=useShrine;
 openChest=function(it){
  const used=it?.used,out=chest577.apply(this,arguments);
  GECIT577.event(it,used,'chest');return out;
 };
 useShrine=function(it){
  const used=it?.used,out=shrine577.apply(this,arguments);
  GECIT577.event(it,used,'shrine');return out;
 };
 // 572 already routes only the local Knight after the foot solver and
 // before native equipment. Give actual interactions priority over idles.
 if(typeof NOBET572!=='undefined'){
  const idle=NOBET572.play,draw=u170,step=updatePlayerVisual;
  u170=function(r){
   const value=draw.apply(this,arguments);
   if(r===P?.rig&&P?.cls==='sovalye')GECIT577.retain(r);
   return value;
  };
  updatePlayerVisual=function(){
   if(P?.cls==='sovalye')GECIT577.restore(P.rig);
   return step.apply(this,arguments);
  };
  NOBET572.play=function(r,K,p){
   if(!GECIT577.play(r,K,p))return idle.apply(this,arguments);
  };
 }
}
