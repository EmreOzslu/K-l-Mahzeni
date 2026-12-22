/* 349 · Yalnız güvenliyken yerdeki eşyayı elle alma: Avcı'nın görsel çömelmesi.
   ACCAD / The Ohio State University, Female1_A07_Crouch.bvh, kaynak kareleri 58–86.
   https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data · CC BY 3.0
   Oyun konumu, eşya edinimi, bekleme, isabet, kayıt veya giriş bu katmana bağlı değil. */
const PICK349={
 frames:29,span:.82,rows:[["pelvis",4,"30gAAAAAOmkTSjQBVwFeaH1LmgJYAk5nnEzQAzkDa2bRTe0EKgN1ZQ5PagWWAnxkI1AzBbkBp2MpUfIEGgHYYrhSTAVSAIhh2FN/Bb7/j2AYVQQG/v5rX1FWYAam/kleHleEBu79h13uVxwHJf2yXOFYeQeU/L5bn1mqBw78+lrUWQsIP/u0Wp9ZGgjD+uBaWFkGCPX5G1vhWPUHaPmGW3ZYrAdp+fRbrVcGB9P5yFyoVkcG3fnKXYRVjwXK+d9eWVT2BOL5818AUxUEH/otYZZRWgNr+mhi/k/sAtP6v2NRToUCNvsZZQ=="],["spine_01",4,"viAAAAAAvXtOIpD/MgBQe5cjf//o//N6+SSP/yv/iXpgJvf/pf4aeusnoAC1/Zd5IyptAVf8zHjUK6UBdPspeLYs5AEu+9J3+i3tAfT6VXdhL0YCNvq+dlYwZAKe+VJ2jzFhApD50HUZMn8C9vmbdS4ywQLM+Y51/TKCAqb5NHUWNIgCl/m3dDw1qQKb+TJ0bza5Asf4lnNrNwIDXfgVc204GAOA94hybjlbA1n27nE8O60DUPXmcIk8ygMQ9S5wrT3zA670g2/VPjwELPTNbhBAcQSf8wduOEHcBPbyQW2eQiAFlfJZbA=="],["spine_02",4,"Wu8AAAAA6X5M7rP/v//Efr3tDf/nAK5+9e0r/mMCr35A7sP9yAOvfkfuvv3WBKd+EO3//bwFcX417Sz+egV6fv3sdv5PBXV+cu18/toEi35s7Uz+cgWDfqDtN/51BYp++O2d/qIEoX4m7+/+HwTQfuTvP/9ABOh+4+6F/6ADy35s7rD/lwO7ftHuz/9uA8p+uO7U/wIDyn6H7xwA5gLmfvjvHQCHAvd+GPHy/3MCGn9y8AwAPQIHf5HwcQBSAQ5/zvCZAOQAFn8K8dEAfgAdfyjxAAEAACF/ffEUATUAKn/I8SQBPQAzfw=="],["spine_03",4,"zPwAAAAA9X/M/AAAAAD1f8z8AAAAAPV/zPwAAAAA9X/M/AAAAAD1f8z8AAAAAPV/zPwAAAAA9X/M/AAAAAD1f8z8AAAAAPV/zPwAAAAA9X/M/AAAAAD1f8z8AAAAAPV/zPwAAAAA9X/M/AAAAAD1f8z8AAAAAPV/zPwAAAAA9X/M/AAAAAD1f8z8AAAAAPV/zPwAAAAA9X/M/AAAAAD1f8z8AAAAAPV/zPwAAAAA9X/M/AAAAAD1f8z8AAAAAPV/zPwAAAAA9X/M/AAAAAD1f8z8AAAAAPV/zPwAAAAA9X/M/AAAAAD1fw=="],["neck_01",4,"+hoAAAAAH33hGcv/nQBafakYo//gAJh9PBfK/+AA3n3tFeb/jAEYfpwV9v+lAiJ+CBgzAH0Csn3cGIUA+QKGfbYbSwCRA+l8Hx1CADEDmXxpHjsAcQNJfOMfTADeAu17vyBNAHcCtnsRIT0A7gGje5chOwBHAYF7LyNFAC4BD3sPJZ0AqgCDepkl7QB4/1h6VSYAAQ4BHXoqJhIB1gAreqQmygCRAQN6FyYJAdMAMXrqJisBrADueQEn5wDQAOd58ybdAMYA7Hk+J8UAtQDUeW8nsgC/AMR57SdqABEBm3kAKHsAMQCWeQ=="],["head",4,"X+4AAAAAx37+7ez/sf+5fo/tzv8F/6h+eO3D/4z/pn7S7fb/I/+yfvvtXQCu/rd+9+zTALH+kH7M7XABlP2qfjruzQH1+65+nO/RASf71n7y8A8CwfnwftTxGwJA+QN/nfIUAs34E3/y8uIBvfgcf9TyvQGq+Bh/UfLwAZn4CH/S8FgCvvjdfqPwOwIH+ul+UPDzAjz50X4X8OYCufnRfpXv7AK5+cB+6e/LAnz61X7Q7/gCbvrQfubvxQJa+tN+GvCxAoT63H4C8JsCpPrafhfwiQIG++F+oe9zAtr60X4/7zECufvOfg=="],["thigh_l",4,"zHr8Cx3iqu8De+sMV+Kx8VN7PA634lf1e3sKEDLj//hue4sS1OOz/D572hRw5Pf/63pCFwrlggKPek4Zl+XuBO55Ghxj5l8IJXkDHzXnagsPeG8iMui0Dup2YSUg6fIRknXzKB3qHRT6c9EsMuspFi5yozBV7GAYRXCMNHft9hkvbq44ou79GnJsADyO73AbimpKP4jwERy6aOZBb/FUHUFnYkMp8ncfRWZKRKPy5iA7ZY1FH/OlIShk+Uae8xQiIGNSSBb0bSJRYnNJcvR6InZhP0rV9FIjmGC2Sjj1ziTcXxlLi/UEJg=="],["thigh_r",4,"XHrT+L4epOvPeqT66x417kh77PwaH5TxrnvT/jAfYfXte5sAOx/z+BV8/AEuH8f8KXyaAvkeDwEifI8Cpx5DBet7JANYHtMJlXv5AuYdbg4QeyADdB0AE2V6ZQLWHMYXq3laATQc+RvheJ0AoRu/H8d3r//lGj0ki3a6/iQakyhxdeX9gBn/K3x0ifzgGLsufnOg+08YWDF4cjH70BfdM1dxUvo4F3U2WHCJ+JMWijhqb1P3ChZkOnhuU/aJFTA8fm2g9RAV/z19bEv1ohTSP4hrsPVTFJRBxmoG9zcUCUM1asf4PRQgRA=="],["calf_l",4,"Cwh3IDQCiHt7B2ggsAOLe2sJMyCaBWV7BwzcH7kIE3t1DngfQQydem4QEx+1DxJ6xxGeHu4TYHn/EiYeARiSeHsUhR30HGR3Qxa9HH4ix3X3F9YbWyjIc6AZ4RoBLoZxRRrPGVc02W5DGrgYgzr6a0cabRcaQW5ogxkRFq1HiWTkGKgUxk1gYFwYXBPfUnRcoBgJEmJXaFiLGr4Q4lp9VO8djw89XfFQ/yBxDkRfh01oI1QNTWEOSkUlNwxbY4ZGuCYmC0plFkMgKCEK+WbGP9oqOAm6Z9k89i5mCIJnQDq3MroH/GYWOA=="],["calf_r",4,"iv++3lQIUnubAs7etQk1e50G7d4tC/d62Asq3zoMiXonEG/f2AsneosUwt8NC6d5zBk44IAJ53jKHr7gPAcGeGkjS+HqBAF38SgJ4gACf3U3Ltji/v6+c6Ez0OMS+5JxxDji5K72FG8ePfDlTfKKbEFCOOdE7jFpXkeX6JzqaWXoS/XpIeeOYdBPRevg48RdhFOP7ETh61lPV8LtKeAaVrFa6u4r32NSul0X8OHdn06/YDLxf93tSqxjRvKP3TtHlmZL82jemEOsaUL0jeDyP4lsFPWO4548T2++9Q7okzmecUL2BO3yNg=="],["pelvis",3,"AACp/+QvkP/c/9gvHv8eALwvsf5oAI0vOv60AFcvz/3/ABcvcv1VAcMuL/20AWMu9PwIAuktz/xhAkUtq/yrAoMsj/z4AqErgvxEA58qePyCA5IpePy4A0AodfzpA8smg/waBEklmPxQBNYjrPyCBFoiwPy7BOQgzvwDBX8f5/xHBR4eBP2EBcAcJ/2/BVwbR/3yBf8ZY/0hBqYYaf1YBmUXY/2MBj8WU/27Bj8V"]],tracks:null,
 eligible(p,r,z){
  if(!r?.kg170||p?.cls!=='avci'||!z||!['town','dungeon','map'].includes(z.kind)||!gate180(p,r)||
     PANEL||p.act||p.busy>0||p.hurt>0||p.lastHit<3||p.tpCast>0||p.tpBack>0||
     (p.moving||0)>.14||(r.st12?.lsp||0)>.14||KOR182.reduce.matches||
     r.g15?.near||(r.g15?.cb||0)>.2||Math.abs(angDiff(p.face,r.yaw.rotation.y))>.16||
     INP.hold.some(Boolean)||INP.forceAtk||Math.hypot(INP.mv.x,INP.mv.z)>.10)return false;
  const x=p.x,y=p.z;
  for(const e of z.enemies||[]){const a=e.x-x,b=e.z-y;if(!e.dead&&a*a+b*b<64)return false;}
  for(const q of PROJ){const a=q.x-x,b=q.z-y;if(q.own!=='p'&&a*a+b*b<25)return false;}
  return true;
 },
 can(o,manual,p,r,z){
  if(manual!==true||o?.kind!=='item'||o.vy!=null||(o.y||0)>.09||r?.kmPickup349||!z?.ground.includes(o)||!this.eligible(p,r,z))return false;
  const a=o.x-p.x,b=o.z-p.z,d=Math.hypot(a,b),yaw=r.yaw.rotation.y;
  return d<=.91&&(d<.17||(a*Math.sin(yaw)+b*Math.cos(yaw))>=d*.77);
 },
 begin(r,p,z,t){
  r.kmPickup349={t,x:p.x,z:p.z,yaw:r.yaw.rotation.y,zone:z,feet:null,work:null};
 },
 weights(ms){
  const a=unit180(ms/this.span),k=a<.45?ease180(a/.45):a<.54?1:1-ease180((a-.54)/.46);
  return [k,ease180(k/.40)*.91];
 },
 bind(K){
  const legs=['l','r'].map(n=>leg180(K,n));
  if(legs.some(x=>!x))return null;
  const soles=legs.map(l=>K.sole.find(o=>o.f===l.f));
  if(soles.some(o=>!o))return null;
  if(!this.tracks)this.tracks=this.rows.map(([n,w,encoded])=>{
   const s=atob(encoded),a=new Int16Array(s.length/2);
   for(let i=0;i<a.length;i++)a[i]=s.charCodeAt(i*2)|(s.charCodeAt(i*2+1)<<8);
   return {n,w,a};
  });
  const binds=this.tracks.map(t=>({t,b:K.bones.find(o=>o.n===t.n)?.b}));
  if(binds.some(x=>!x.b))return null;
  const reset=new Set(binds.filter(o=>o.t.w===4).map(x=>x.b)); legs.forEach(l=>reset.add(l.f));
  return {legs,soles,binds,restore:[...reset].map(b=>({b,q:new THREE.Quaternion()})),base:new THREE.Vector3(),
   a:new THREE.Quaternion(),b:new THREE.Quaternion(),v:new THREE.Vector3(),u:new THREE.Vector3(),pole:new THREE.Vector3()};
 },
 sample(t,i,j,f,out){
  const a=t.a,n=i*4,m=j*4;
  out.a.set(a[n]/32767,a[n+1]/32767,a[n+2]/32767,a[n+3]/32767).normalize();
  out.b.set(a[m]/32767,a[m+1]/32767,a[m+2]/32767,a[m+3]/32767).normalize();
  return out.a.slerp(out.b,f);
 },
 pose(r,K,p,stamp){
  const s=r.kmPickup349;if(!s)return;s.applied=false;
  const ms=Math.max(0,(stamp-s.t)*.001);
  if(ms>=this.span||s.zone!==Z||Math.hypot(p.x-s.x,p.z-s.z)>.045||
     Math.abs(angDiff(r.yaw.rotation.y,s.yaw))>.20||!this.eligible(p,r,Z)){r.kmPickup349=null;return;}
  const [phase,w]=this.weights(ms);if(w<.002&&!s.feet)return;
  let W=s.work|| (s.work=this.bind(K));if(!W){r.kmPickup349=null;return;}
  if(!s.feet){
   s.feet=W.legs.map((l,i)=>({
    anchor:l.f.getWorldPosition(new THREE.Vector3()),shoe:l.f.getWorldQuaternion(new THREE.Quaternion()),
    y:new THREE.Vector3().copy(W.soles[i].fl).applyMatrix4(l.f.matrixWorld).y,pole:new THREE.Vector3()
   }));
   if(s.feet.some(x=>Math.abs(x.y-r.root.position.y)>.22)||Math.abs(s.feet[0].y-s.feet[1].y)>.1){r.kmPickup349=null;return;}
  }
  W.base.copy(K.s.position);for(const o of W.restore)o.q.copy(o.b.quaternion);
  const f=phase*(this.frames-1),i=Math.floor(f),j=Math.min(this.frames-1,i+1),u=f-i;
  for(const {t,b} of W.binds){
   if(t.w===4){b.quaternion.slerp(this.sample(t,i,j,u,W),w);continue;}
   const a=t.a,m=i*3,n=j*3,k=K.s.scale.x*w/12000;
   const dx=(a[m]+(a[n]-a[m])*u-a[0])*k,dy=(a[m+1]+(a[n+1]-a[m+1])*u-a[1])*k,dz=(a[m+2]+(a[n+2]-a[m+2])*u-a[2])*k;
   // Root's bind axis is -90° around local X. Move only this frame's visual shell.
   K.s.position.x+=dx;K.s.position.y+=dz;K.s.position.z-=dy;
  }
  K.s.updateMatrixWorld(true);
  for(let l=0;l<2;l++){
   const L=W.legs[l],F=s.feet[l];
   W.pole.copy(readPos180(L.l,W.v,L.direct)).sub(readPos180(L.u,W.u,L.direct));
   solveLeg180(L,F.anchor,1,.69,W.pole,F.shoe);
   if(readPos180(L.f,W.v,L.direct).distanceTo(F.anchor)>.019||
      readQuat180(L.f,W.a,L.direct).angleTo(F.shoe)>.09){
    // Never show a crossed or drifting limb if a different boots/stance calibration fails.
    K.s.position.copy(W.base);for(const o of W.restore)o.b.quaternion.copy(o.q);
    K.s.updateMatrixWorld(true);r.kmPickup349=null;return;
   }
   // Enforce measured contact in the same frame as the visual pose.
   if(Math.abs(W.v.copy(W.soles[l].fl).applyMatrix4(L.f.matrixWorld).y-F.y)>.02){
    K.s.position.copy(W.base);for(const o of W.restore)o.b.quaternion.copy(o.q);
    K.s.updateMatrixWorld(true);r.kmPickup349=null;return;
   }
  }
  s.applied=true;
 }
};
{const before=pickup;pickup=function(o,manual){
 const p=P,r=p?.rig,z=Z,preview=PICK349.can(o,manual,p,r,z);
 const result=before.apply(this,arguments);
 if(preview&&P===p&&Z===z&&!z.ground.includes(o))PICK349.begin(r,p,z,performance.now());
 return result;
};}
{const before=applyStance180;applyStance180=function(r,K,p=P,stamp=last){
 const ret=before.apply(this,arguments);
 if(r?.kmPickup349&&K?.s)PICK349.pose(r,K,p,stamp);
 return ret;
};}
