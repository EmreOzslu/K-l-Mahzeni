/* 612 · Dokunmatik oyun alanında ganimet ve dünya isimleri. Savaş ve toplama kuralları değişmez. */
const MOB612=(()=>{
 const doc=document,b=doc.body,proj=[0,0,false],drops=[],names=[],slots=[];
 const symbols=['·','◆','▲','✦','⬟','❖','✧'];
 const s=doc.createElement('style');s.textContent=`
body.hud-mob #labels .pick612{box-sizing:border-box;width:max-content;max-width:136px;line-height:16px!important;min-height:22px;padding:2px 5px!important}
body.hud-mob #labels .pick612[data-shape612]::before{content:attr(data-shape612) " "!important}
body.hud-mob #labels .pick612.dense612{max-width:62px;opacity:.82}
body.hud-mob #labels .npc.name612{box-sizing:border-box;max-width:132px}
body.hud-mob #labels .npc.far612:not(.hl126){opacity:.47!important}
body.hud-mob #labels .npc.overlap612{visibility:hidden!important}
#reach612{display:none;position:absolute;top:0;left:0;width:30px;height:10px;pointer-events:none;z-index:1;box-sizing:border-box}
body.hud-mob #reach612.on612{display:block}
#reach612::before,#reach612::after{content:"";position:absolute;top:0;width:6px;height:8px;border:1px solid #edcf95aa;border-radius:3px}
#reach612::before{left:0;border-right:0}#reach612::after{right:0;border-left:0}
`;doc.head.appendChild(s);
 const mark=doc.createElement('div');mark.id='reach612';mark.setAttribute('aria-hidden','true');LBL.appendChild(mark);
 const active=()=>b.classList.contains('hud-mob')&&!b.classList.contains('hud-pc')&&MODE==='play'&&!!Z&&!!P;
 const priority=o=>o.kind==='item'?Math.max(0,Math.min(6,+o.it.rar||0)):o.kind==='cur'&&/^(vaal|exalt|divine)$/.test(o.ck)?3:0;
 const square=(x,z)=>{const dx=x-P.x,dz=z-P.z;return dx*dx+dz*dz;};
 const byPriority=(a,b)=>b.p-a.p||a.d-b.d;
 function ground(used){
  if(!active())return false;
  drops.length=slots.length=0;
  for(const o of Z.ground){
   if(!o.el)continue;
   const d=square(o.x,o.z);
   const g=o.kind==='item'&&o.it.kind==='gear';
   if(d>529||(g&&((SET.hideNormal&&o.it.rar===0)||(SET.pick===3&&!o.it.unid&&o.it.rar<3&&isUpgrade(o.it)<=0)))){labelShow08(o.el,false);continue;}
   toScreen(o.x,.45+(o.g.position.y||0),o.z,proj);
   if(!proj[2]){labelShow08(o.el,false);continue;}
   drops.push({o,p:priority(o),d,x:proj[0],y:proj[1]});
  }
  drops.sort(byPriority);
  // Highest-rarity label keeps its anchor. Close siblings get short, independent tap targets.
  const w=innerWidth,h=innerHeight;
  for(const r of drops){
   const {o,p}=r,el=o.el,g=slots.some(q=>Math.abs(q.ox-r.x)<88&&Math.abs(q.oy-r.y)<34);
   if(!el.classList.contains('pick612')){
    el.classList.add('pick612');el.setAttribute('aria-label',el.textContent);
    if(o.kind==='item'||p)el.dataset.shape612=symbols[p];
   }
   el.classList.toggle('dense612',g);
   const tw=g?66:140,half=tw*.5;
   let sx=Math.max(half+2,Math.min(w-half-2,r.x)),sy=Math.max(24,Math.min(h-2,r.y));
   const ok=(x,y)=>!(y>h*.65&&(x-half<w*.19||x+half>w*.84))&&!(y<46&&(x-half<w*.28||x+half>w*.75))&&!slots.some(q=>Math.abs(q.x-x)<q.half+half&&Math.abs(q.y-y)<24);
   if(!ok(sx,sy)){
    let fit=false;
    for(let k=0;k<=Math.ceil(h/12);k++){
     const y=sy+(k?(k%2?-1:1)*24*Math.ceil(k/2):0);if(y<24||y>h-2)continue;
     for(let j=0;j<=Math.ceil(w/tw)*2;j++){
      const x=sx+(j?(j%2?-1:1)*tw*Math.ceil(j/2):0);
      if(x<half+2||x>w-half-2||!ok(x,y))continue;sx=x;sy=y;fit=true;break;
     }
     if(fit)break;
    }
   }
   slots.push({x:sx,y:sy,half,ox:r.x,oy:r.y});
   used.push(sx,sy);labelShow08(el,true);labelPlace08(el,sx,sy);
  }
  return true;
 }
 // Shared by both source and protected clients. Reuse rows and only touch
 // classes that changed; no permanent references to previous-zone DOM nodes.
 const namePool612=[],visible612=[],visiblePool612=[];
 function nameClass612(el,c,on){if(el.classList.contains(c)!==on)el.classList.toggle(c,on);}
 function nameHit612(x,y,height){
  for(let i=0;i<visible612.length;i++){const o=visible612[i];if(Math.abs(o.x-x)<132&&y-height<o.y&&y>o.y-o.height)return true;}
  return false;
 }
 function lootNameHit612(x,y,height){
  for(let i=0;i<slots.length;i++){const o=slots[i];if(Math.abs(o.x-x)<66+o.half&&y-height<o.y&&y>o.y-22)return true;}
  return false;
 }
 function namesOnly(){
  if(!active()){nameClass612(mark,'on612',false);return;}
  const it=P.dead||PANEL||b.classList.contains('km-odak')?null:nearestInter();
  let show=false;
  if(it&&!it.hidden&&!it.used&&it.label&&(!it.g||it.g.visible)){
   toScreen(it.x,.06,it.z,proj);
   if(proj[2]){labelPlace08(mark,proj[0],proj[1]);show=true;}
  }
  nameClass612(mark,'on612',show);
  names.length=visible612.length=0;
  for(const l of Z.labels){
   const el=l.el;
   if(!el||el.style.display==='none')continue;
   const d=square(l.x,l.z),near=it&&((it.x-l.x)**2+(it.z-l.z)**2)<.49;
   const i=names.length,r=namePool612[i]||(namePool612[i]={});r.el=el;r.p=+!!near;r.d=d;r.x=el._lx08;r.y=el._ly08;r.sub=!!l.sub;names.push(r);
  }
  names.sort(byPriority);
  for(const r of names){
   const {el,x,y,sub}=r;
   nameClass612(el,'name612',true);
   nameClass612(el,'far612',r.d>64&&!r.p);
   const height=sub?30:20;
   const hit=nameHit612(x,y,height)||(!r.p&&lootNameHit612(x,y,height));
   nameClass612(el,'overlap612',hit);
   if(!hit){const i=visible612.length,o=visiblePool612[i]||(visiblePool612[i]={});o.x=x;o.y=y;o.height=height;visible612.push(o);}
   r.el=null;
  }
 }
 return {ground,namesOnly};
})();
