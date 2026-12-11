/* ===== x150 · V7-12 karakter yaratma: tek sabit kamera (tam boy, hafif 3/4), serbest alana göre ortalanır; ekran kapanınca önizleme rig'i serbest ===== */
window.CR150=1;/* 81_hud ve fix26 eski kamera ayarlarını bu bayrakla bırakır */
{
 const fr={l:0,r:0,t:0,b:0};let nx=0,vo150=0;
 function measure150(){const W=innerWidth,H=innerHeight,c=document.getElementById('createO');if(!c)return;let l=0,r=W,b=H;
  for(const e of c.children){if(!e.classList.contains('cl')&&!e.classList.contains('cr'))continue;const q=e.getBoundingClientRect();if(!q.width)continue;
   if(q.width<W*.7){if(q.left+q.width/2<W/2)l=Math.max(l,q.right);else r=Math.min(r,q.left);}else if(q.top>H*.25)b=Math.min(b,q.top);}
  fr.l=l;fr.r=r;fr.b=b;fr.t=(W>760&&H>500)||H>W?44:0;}
 function pose150(){const n=performance.now();if(n>nx){nx=n+300;measure150();}
  const W=innerWidth,H=innerHeight,tn=Math.tan(camera.fov*Math.PI/360),rh=Math.max(140,fr.b-fr.t),rw=Math.max(140,fr.r-fr.l);
  let d=3.4/((rh/H)*2*tn);d=Math.max(d,2.1/((rw/W)*2*tn*camera.aspect));d=Math.min(10,Math.max(3.4,d));
  camera.position.set(29.9,1.65,33.4+d);camera.lookAt(29.9,1.35,33.4);
  /* karakteri serbest alanın ortasına kaydır (kamera yüksekliği değişmez, yalnız görüntü ofseti) */
  const ox=Math.round(-((fr.l+fr.r)/2-W/2)),oy=Math.round(H/2-(fr.t+fr.b)/2),v=camera.view;
  if(!v||!v.enabled||v.offsetX!==ox||v.offsetY!==oy||v.fullWidth!==W||v.fullHeight!==H)camera.setViewOffset(W,H,ox,oy,W,H);vo150=1;
  P.rig.yaw.rotation.y=-.5+(typeof CRV34!=='undefined'?CRV34.off:0);}
 /* yaratma ekranından çıkınca görüntü ofsetini kaldır: yoksa sinematik ve oyunda karakter ekranın üstünde, kamera aşağıda kalır */
 {const _r=renderer.render;renderer.render=function(sc,cam){try{if(MODE==='create'&&cam===camera&&P&&P.rig)pose150();else if(vo150&&MODE!=='create'){vo150=0;camera.clearViewOffset();}}catch(e){}return _r.apply(this,arguments);};}
 {const _st=showTitle;showTitle=function(){const was=MODE==='create';const r=_st.apply(this,arguments);try{if(was&&P&&P.rig){scene.remove(P.rig.root);disposeRig(P.rig);P.rig=null;}}catch(e){}return r;};}
}
