export function ashPadNeutral045(g){
 if(!g)return true;
 const pushed=b=>b&&(b.pressed||b.value>.5);
 return !g.buttons.some(pushed)&&!g.axes.some(n=>Math.abs(n)>=.16);
}
export function ashInstallPadNeutral045(){
 let activeKey=null,waiting=false;
 const prior=updatePad,key=g=>g?g.index+'|'+g.id:null;
 function clear(wasActive){
  if(wasActive){
   if(INP.padAim){INP.padAim=false;INP.mAim=false;}
   INP.pad=null;
   const preserving=!!(INP.mDown||INP.joy||AIMO.grab||IN9.ptr.size);
   if(!preserving)for(let i=0;i<5;i++)INP.hold[i]=!!INP.keys?.[inputHoldKeys9[i]];
  }
  PAD.active=PAD.cross=PAD.rel10=PAD.rel14=false;PAD.prev=[];
  PST.h=PST.done=0;VC.h={};document.getElementById('vcur')?.classList.remove('arm','dn');
 }
 addEventListener('gamepaddisconnected',e=>{
  if(activeKey!==null&&activeKey===key(e.gamepad)){clear(true);activeKey=null;waiting=true;}
 });
 updatePad=function(){
  const g=padGet(),k=key(g);
  if(activeKey!==k){
   if(activeKey!==null)clear(true);
   activeKey=k;waiting=!!g;
  }
  if(!g)return prior.apply(this,arguments);
  if(waiting){
   if(!ashPadNeutral045(g))return;
   waiting=false;
   PAD.prev=g.buttons.map(()=>false);
  }
  return prior.apply(this,arguments);
 };
}
export function patchGamepadNeutral045(s){
 const i=s.lastIndexOf('})();\n</script>');if(i<0||s.includes('function ashInstallPadNeutral045'))throw Error('P045 game closure missing or duplicated');
 return s.slice(0,i)+ashPadNeutral045.toString()+'\n'+ashInstallPadNeutral045.toString()+'\nashInstallPadNeutral045();\n'+s.slice(i);
}
