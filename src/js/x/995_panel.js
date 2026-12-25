/* 995 · Panel akışı: çanta, beceri ve ayar takılmadan açılır.
   Okuma   Kahraman portresi ve beceri gösterisi ekran kartından beklemeden okunur (PBO + çit): eskiden kart bütün kuyruğunu bitirene kadar oyun duruyordu.
   Isınma  Portrenin gölgelendiricileri ve panellerin ilk kuruluşu yükleme kartının altında bir kez yapılır; ilk açılış ikinci açılış kadar hafif olur.
   Durgun  Tek oyunculuda panel açıkken oyun zaten durur; arkadaki donmuş dünya her kare yeniden çizilmez, son görüntü ekranda kalır. Dokunuş, boyut, ayar ya da
           kuşam değişince birkaç kare çizilir. Ortak oyunda dünya akar, dokunulmaz. Kapatma: ?p995=0 */
const PANEL995=(()=>{
 const off=/[?&]p995=0\b/.test(location.search),S={taze:0,ac:0,atla:0,ciz:0,rig:null,panel:0,ms:0,okuma:0};
 /* rt çizilmiş olmalı; cb(ImageData) birkaç kare sonra gelir. Görüntü üstten alta çevrilmiş verilir */
 function resim(px,W,H){const im=new ImageData(W,H),d=im.data;for(let y=0;y<H;y++)d.set(px.subarray(y*W*4,(y+1)*W*4),(H-1-y)*W*4);return im;}
 function oku(rt,W,H,cb){const gl=renderer.getContext(),px=new Uint8Array(W*H*4),p=renderer.properties.get(rt);
  if(off||!gl.fenceSync||!gl.getBufferSubData||!p.__webglFramebuffer){renderer.readRenderTargetPixels(rt,0,0,W,H,px);cb(resim(px,W,H));return;}
  const b=gl.createBuffer(),st=renderer.state;st.bindFramebuffer(gl.FRAMEBUFFER,p.__webglFramebuffer);
  gl.bindBuffer(gl.PIXEL_PACK_BUFFER,b);gl.bufferData(gl.PIXEL_PACK_BUFFER,px.length,gl.STREAM_READ);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,0);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);
  const s=renderer.getRenderTarget();st.bindFramebuffer(gl.FRAMEBUFFER,s?renderer.properties.get(s).__webglFramebuffer:null);
  const f=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();let n=0;S.okuma++;
  const bak=()=>{if(gl.isContextLost())return;const r=gl.clientWaitSync(f,0,0);if(r===gl.TIMEOUT_EXPIRED&&++n<240){requestAnimationFrame(bak);return;}
   gl.deleteSync(f);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,b);gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,px);gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);gl.deleteBuffer(b);cb(resim(px,W,H));};
  requestAnimationFrame(bak);}
 /* kartın altında; kahraman bedeni değişmedikçe bir kez */
 async function isit(canli,kare){if(off||!P||!P.rig||MODE!=='play'||PANEL)return;const t0=performance.now();
  if(S.rig!==P.rig&&P.rig.kg170){S.rig=P.rig;try{if(!MENU698.isit())POZ688.ciz(document.createElement('canvas'),0);}catch(e){}await kare();try{INCE992.isit();}catch(e){}await kare();}
  if(!S.panel&&canli()){S.panel=1;const _s=sfx,od=document.activeElement,b=document.body;b.classList.add('isi995');sfx=function(){};
   try{for(const k of['inv','skills']){if(!canli()||PANEL)break;try{SEL=null;PTAB=null;openPanel(k);await kare();await kare();}finally{if(PANEL===k)closePanel();PTAB=null;}await kare();}}
   catch(e){console.warn('995 panel',e);}finally{sfx=_s;b.classList.remove('isi995');try{if(od&&od!==b&&od.isConnected)od.focus({preventScroll:true});}catch(e){}}}
  S.ms=Math.round(performance.now()-t0);}
 if(!off){
  const st=document.createElement('style');st.textContent='body.isi995 #panel{visibility:hidden!important;animation:none!important}body.isi995 #panel *{visibility:hidden!important}';document.head.append(st);
  const taze=n=>{S.taze=Math.max(S.taze,n);};
  for(const e of['pointerdown','pointerup','keydown','wheel','resize','visibilitychange'])addEventListener(e,()=>taze(4),{capture:true,passive:true});
  document.addEventListener('visibilitychange',()=>taze(8));
  {const r0=renderPanel;renderPanel=function(){taze(24);return r0.apply(this,arguments);};}/* kuşam değişince arkadaki kahraman da değişir */
  {const f0=fgApply;fgApply=function(){taze(8);return f0.apply(this,arguments);};}
  renderer.domElement.addEventListener('webglcontextrestored',()=>taze(60));
  let gen=0,yuk=0;const _r=render;render=function(){
   if(!PANEL||MODE!=='play'||NET.on||!P||P.dead||GFX69.lost||(typeof HAZIR297!=='undefined'&&HAZIR297.is())){S.ac=0;S.taze=0;return _r.apply(this,arguments);}
   const c=renderer.domElement,n=performance.now();if(!S.ac){S.ac=n;}
   if(c.width!==gen||c.height!==yuk){gen=c.width;yuk=c.height;taze(4);}
   if(n-S.ac<420||S.taze>0){if(S.taze>0)S.taze--;S.ciz++;return _r.apply(this,arguments);}
   /* çizilmeyen kareler hızlı geçer: yöneticiler bunu "pay var" sanıp kaliteyi oynatmasın */
   S.atla++;FGOV.good=FGOV.bad=0;NET31.good=0;if(typeof T63!=='undefined')T63.good=T63.bad=0;};
 }
 window.__p995=()=>({...S,rig:!!S.rig});
 return{S,oku,isit,off};
})();
