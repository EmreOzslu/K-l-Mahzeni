// Carry the refresh phase forward on 75/90/144 Hz displays. After a missed
// deadline discard whole periods, never schedule an unbounded catch-up burst.
export function ashDeadline(next,now,period){
 const t=next+period;
 return t>=now+period*.24?t:now+period;
}

// Work with accepted frame intervals, not raw screen callbacks. Keep a cheap
// burst response separate from the slower buffer-size governor.
export function ashLoadSample(state,dt,now,active){
 if(!active||!(dt>0)||dt>=400){
  state.debt=state.hold=0;state.busy=false;return;
 }
 // 90 Hz -> 60 alternates 11.1 and 22.2ms. Repay debt on short intervals.
 state.debt=Math.min(95,Math.max(0,state.debt+Math.min(dt,40)-18));
 if(state.debt>=38){state.busy=true;state.hold=now+1150;}
 else if(now>=state.hold&&state.debt<6)state.busy=false;
}

export function ashPixelRatio(pr,w,h,lv,mobile){
 // Limit only the 3D target. Don't rescale the HUD or increase a lower DPR.
 const pixels=mobile?[2600000,2050000,1630000,1300000,1050000,850000]:
                     [4600000,3450000,2800000,2270000,1850000,1450000];
 return Math.min(pr,Math.sqrt(pixels[lv]/Math.max(w*h,1)));
}

// Only spr13 owns these sprites. Textures belong to the existing texture cache.
export function ashSpritePool(three,limit){
 const free=[],owned=new WeakSet();
 function acquire(map,blend,opacity,color,rotation){
  let sprite=free.pop();
  if(!sprite){
   sprite=new three.Sprite(new three.SpriteMaterial({map,transparent:true,depthWrite:false}));
   owned.add(sprite);
  }
  const m=sprite.material;
  m.map=map;m.blending=blend;m.opacity=opacity;m.color.set(color);m.rotation=rotation;
  sprite.visible=true;
  return sprite;
 }
 function release(sprite){
  if(!owned.has(sprite))return false;
  if(free.length<limit)free.push(sprite);
  else{owned.delete(sprite);sprite.material.dispose();}
  return true;
 }
 return {acquire,release};
}

export function patchSteadyRender(html){
 function edit(a,b){
  const i=html.indexOf(a);
  if(i<0||html.indexOf(a,i+a.length)>=0)throw Error('steady-render anchor '+a.slice(0,90));
  html=html.slice(0,i)+b+html.slice(i+a.length);
 }
 const base='const fxl=[];';
 edit(base,base+'\n'+[ashDeadline,ashLoadSample,ashPixelRatio,ashSpritePool].join('\n')+`
 const ashSpriteCache=ashSpritePool(THREE,40);
 const ashPressure={busy:false,hold:0,debt:0};
 function ashRecycleSprite(m){
  if(!m.isSprite||!ashSpriteCache.release(m))return false;
  FX13.live=Math.max(0,FX13.live-1);return true;
 }
 `);
 edit('FGOV.next=Math.max(FGOV.next+I,now+I*.75);',`FGOV.next=ashDeadline(FGOV.next,now,I);
 const gameVisible=MODE==='play'&&!document.hidden&&!GFX69.lost&&!wake10.native&&!LOADCARD297.paused();
 const gap=FGOV.last?now-FGOV.last:0;
 ashFrameWindow.sample(gap,Z,!document.hidden,gameVisible);
 ashLoadSample(ashPressure,gap>=400?gap:gap*Math.min(60,FGOV.hz||60)/60,now,gameVisible&&now>FGOV.grace);
 if(PFO.on)try{pfoDraw();}catch(err){PFO.on=false;console.warn('FPS panel',err);}`);
 // Avoid counting skipped frames in the performance window.
 edit("requestAnimationFrame(function ashPfoLoop(now){const d=now-PFO.last;PFO.last=now;ashFrameWindow.sample(d,Z,!document.hidden,MODE==='play'&&!LOADCARD297.paused());if(PFO.on)pfoDraw();requestAnimationFrame(ashPfoLoop);});","");
 edit("const pr=FGOV.base*(balanced&&FGOV.lv===1?.90:balanced&&FGOV.lv===2?.82:factor);",`
 const adaptive=!renderSafe03&&!TV10&&SET.q==='auto'&&SET.netlik!=='ultra'&&SET.netlik!=='pil';
 const wanted=FGOV.base*(balanced&&FGOV.lv===1?.90:balanced&&FGOV.lv===2?.82:factor);
 const pr=adaptive?ashPixelRatio(wanted,innerWidth,innerHeight,FGOV.lv,MOBILE):wanted;`);
 // The current default is Balanced even when SET.netlik is absent.
 edit("if(autoMobile03&&FGOV.lv>=1&&mode132()==='dengeli')return false;",
      "if(FGOV.lv>=1&&(autoMobile03||SET.q==='auto')&&mode132()==='dengeli')return false;");
 edit("function fxLv110(){const v=SET.fxl110",`function fxLv110(){const v=SET.fxl110
 if(ashPressure.busy&&SET.q==='auto'&&v==null)return 0;`);
 edit('const count=qn(n);for(let i=0;i<count;i++){const a=(dir==null?', 'const count=qn(ashPressure.busy&&SET.q==="auto"&&SET.fxl110==null?n*.5:n);for(let i=0;i<count;i++){const a=(dir==null?');
 edit(`const m=new THREE.SpriteMaterial({map:fxt13(k,o.i),transparent:true,depthWrite:false,blending:ADD13[k]?THREE.AdditiveBlending:THREE.NormalBlending,opacity:o.op||1,color:o.col!=null?o.col:0xffffff,rotation:R(0,6.28)});
 const s=new THREE.Sprite(m);s.position.set(x,y,z);s.scale.setScalar(sc);s.renderOrder=6;`,`const s=ashSpriteCache.acquire(fxt13(k,o.i),ADD13[k]?THREE.AdditiveBlending:THREE.NormalBlending,o.op||1,o.col??0xffffff,R(0,6.28));
 s.position.set(x,y,z);s.scale.setScalar(sc);s.renderOrder=6;`);
 edit('scene.remove(f.mesh);f.mesh.traverse(o=>{if(o.material&&o.material.dispose)', 'scene.remove(f.mesh);if(!ashRecycleSprite(f.mesh))f.mesh.traverse(o=>{if(o.material&&o.material.dispose)');
 edit('scene.remove(m);if(m.name.startsWith("spell282-"))m.material.dispose();','scene.remove(m);if(!ashRecycleSprite(m)&&m.name.startsWith("spell282-"))m.material.dispose();');
 edit("FX13.live=fxl.filter(f=>f.mesh&&f.mesh.isSprite).length;", "{let live=0;for(const f of fxl)if(f.mesh?.isSprite)live++;FX13.live=live;}");
 // Expire each hit once. Avoid Array.shift and a rescan every render.
 edit("const DPS={w:[],v:0};",ashHitWindow.toString()+`
 const DPS=ashHitWindow();
 let ashChipsElapsed=0,ashChipsZone=null,ashChipsCharges=-1;
 function ashChips(dt,now){
  ashChipsElapsed+=dt;
  if(Z===ashChipsZone&&RCH2===ashChipsCharges&&now<ashChipsNext)return;
  ashChipsNext=now+95;ashChipsZone=Z;ashChipsCharges=RCH2;
  const elapsed=ashChipsElapsed;ashChipsElapsed=0;xhud(elapsed);
 }
 let ashChipsNext=0;`);
 edit('DPS.w.push([performance.now(),h0-Math.max(0,e.hp)]);','DPS.add(performance.now(),h0-Math.max(0,e.hp));');
 edit('while(DPS.w.length&&now-DPS.w[0][0]>4000)DPS.w.shift();const sum=DPS.w.reduce((a,b)=>a+b[1],0);DPS.v=DPS.w.length?sum/4:0;if(DPS.v>(P.dpsBest||0)&&DPS.w.length>6){P.dpsBest=Math.round(DPS.v);}xhud(dt);',
 'DPS.tick(now);if(DPS.v>(P.dpsBest||0)&&DPS.count>6){P.dpsBest=Math.round(DPS.v);}ashChips(dt,now);');
 edit('a.sk=(a.sk||4)-dt;const s=uS();if(a.sk>0||!s)return;a.sk=7;', 'a.sk=(a.sk||4)-dt;if(a.sk>0)return;const s=uS();if(!s)return;a.sk=7;');
 // Restart cosmetic CSS animations together, without forcing layout per hit.
 edit('let CFT=0;function critFlash()',`const ashFlashes=new Map();
 function ashRestart(el,name){
  if(ashFlashes.get(el)===name)return;
  el.classList.remove(name);
  if(!ashFlashes.size)requestAnimationFrame(()=>requestAnimationFrame(()=>{
   for(const [target,key] of ashFlashes)if(target.isConnected)target.classList.add(key);
   ashFlashes.clear();
  }));
  ashFlashes.set(el,name);
 }
 let CFT=0;function critFlash()`);
 // 674 already restarts these two without forcing layout; route them through the same batch.
 edit("tazele674($('#vig'),'imp');","ashRestart($('#vig'),'imp');");
 for(const [el,token] of [['STY5.el','up'],['b','rdy'],['el','up']]){
  const old=el+".classList.remove('"+token+"');void "+el+".offsetWidth;"+el+".classList.add('"+token+"');";
  if(html.indexOf(old)===html.lastIndexOf(old))edit(old,"ashRestart("+el+",'"+token+"');");
 }
 const crit="const el=$('#critfx');if(!el)return;";
 edit(crit+"tazele674(el,'on');",crit+"ashRestart(el,'on');");

 // During synchronous zone construction the destination scene is warmed
 // once with its own lights. Keep live reinforcements on the normal path.
 const spawn='seeded(seed+2,()=>spawnZone(z));z.netReady=1;';
 if(html.split(spawn).length!==4)throw Error('unexpected zone population sites');
 html=html.replaceAll(spawn,'seeded(seed+2,()=>ashPopulate(z));z.netReady=1;');
 edit('buildTiles(z);spawnZone(z);z.name=', 'buildTiles(z);ashPopulate(z);z.name=');
 edit('function warmRig17(r){',`
 let ashPopulating=0;
 function ashPopulate(zone){
  ashPopulating++;
  try{return spawnZone(zone);}finally{ashPopulating--;}
 }
 function warmRig17(r){if(ashPopulating)return;`);
 edit('{let w=0;const _ef=enterFloor;enterFloor=function(){const r=_ef.apply(this,arguments);if(!w){w=1;setTimeout(warm5,400);}return r;};}', '');
 // Source warm5 owns the persistent five-material group; protected warm17 compiles it together with the scene.
 edit('scene.add(g);try{renderer.compile(scene,camera);}finally{scene.remove(g);}}catch(e){}}','return g;}catch(e){return null;}}');
 // P45-03 warm17 has an outer try/finally that also restores the prior scissor.
 const warmLegacy='const s=new Set();try{renderer.compile(scene,camera);tex17(scene,s);';
 const warmNative='const s=new Set();renderer.compile(scene,camera);tex17(scene,s);';
 const warmCompile=`
   const warm=warm5();if(warm)scene.add(warm);
   try{renderer.compile(scene,camera);}finally{if(warm)scene.remove(warm);}
   tex17(scene,s);`;
 if(html.includes(warmNative)){if(html.includes(warmLegacy))throw Error('steady-render mixed warm17 anchors');edit(warmNative,'const s=new Set();'+warmCompile);}
 else edit(warmLegacy,'const s=new Set();try{'+warmCompile);
 edit("if(typeof warm5==='function')warm5();}catch(e){console.warn('warm17',e);}", "}catch(e){console.warn('warm17',e);}");
 return html;
}

export function ashHitWindow(){
 let times=new Float64Array(128),values=new Float64Array(128),head=0,sum=0;
 return {v:0,count:0,
  add(t,d){
   if(this.count===times.length){
    const n=times.length,a=new Float64Array(n*2),b=new Float64Array(n*2);
    for(let i=0;i<n;i++){const j=(head+i)%n;a[i]=times[j];b[i]=values[j];}
    head=0;times=a;values=b;
   }
   const i=(head+this.count++)%times.length;
   times[i]=t;values[i]=d;sum+=d;
  },
  tick(t){
   while(this.count&&t-times[head]>4000){
    sum-=values[head];head=(head+1)%times.length;this.count--;
   }
   if(!this.count)sum=0;
   this.v=sum/4;
  }
 };
}
