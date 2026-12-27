/* 606 · Sağ başparmak yayı; gerçek dokunma alanları ve kişisel düzen korunur. */
const BTN606=(()=>{
 const ids=['s0','s1','s2','s3','s4','sR','sT'],other=['f0','f1','mmw','drwb10','oH','oM'];
 const fan=[[-1.92,.12],[-1.83,-1.11],[-.91,-2.29],[.40,-2.54]];
 // Centers measured from the approved 2048 × 945 landscape HUD.
 const preset={s0:[1907,823],s1:[1668,871],s2:[1719,726],s3:[1838,622],s4:[1986,582],sR:[1507,796],sT:[1986,418]};
 const priority=['s0','s4','s1','s2','s3','sR','sT'];
 const gap=8;
 const overlap=(a,b)=>a.l<b.r+gap&&a.r+gap>b.l&&a.t<b.b+gap&&a.b+gap>b.t;
 const box=(r,x=0,y=0)=>({l:r.left+x,r:r.right+x,t:r.top+y,b:r.bottom+y});
 const bounded=(x,lo,hi)=>Math.max(lo,Math.min(hi,x));
 let req=0,tekrar=0,gizliT=0;
 function solve(all,fixed,bounds){
  const placed=[...fixed],moves=new Map();
  for(const p of all){
   const r=p.rect;
   if(p.manual){placed.push(box(r));moves.set(p.id,[0,0]);continue;}
   const fromX=bounded(p.x??0,bounds.l-r.left,bounds.r-r.right),fromY=bounded(p.y??0,bounds.t-r.top,bounds.b-r.bottom);
   let chosen=null;
   for(let ring=0;ring<=37&&!chosen;ring++){
    for(let i=-ring;i<=ring&&!chosen;i++)for(const dn of ring===Math.abs(i)?[0]:[-1,1]){
     const x=Math.round(bounded(fromX+i*7,bounds.l-r.left,bounds.r-r.right));
     const y=Math.round(bounded(fromY+dn*(ring-Math.abs(i))*7,bounds.t-r.top,bounds.b-r.bottom));
     const v=box(r,x,y);
     if(v.l>=bounds.l-1&&v.r<=bounds.r+1&&v.t>=bounds.t-1&&v.b<=bounds.b+1&&!placed.some(t=>overlap(v,t))){chosen=[x,y];placed.push(v);break;}
    }
   }
   if(!chosen)return null;
   moves.set(p.id,chosen);
  }
  return moves;
 }
 function apply(){
  if(BT77.drag)return;
  const b=document.body, nodes=ids.map(id=>document.getElementById(id)).filter(Boolean);
  /* tuşlar yükleme perdesinde gizliyken yer aranmaz: boş çözüm eski yerleşimi silip tuşları üst üste bırakıyordu. Görününce yeniden dener */
  if(b.classList.contains('hud-mob')&&nodes.length&&!nodes.some(e=>{const c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden';})){clearTimeout(gizliT);gizliT=setTimeout(later,500);return;}
  for(const e of nodes){
   e.classList.remove('btnMove607');
   e.classList.toggle('btnInk607',b.classList.contains('hud-mob')&&e.id!=='sR'&&e.id!=='sT');
   e.style.removeProperty('--sz607');
   e.style.removeProperty('--hg-d');
  }
  if(!b.classList.contains('hud-mob')||!nodes.length){b.style.removeProperty('--lootRight606');return;}
  const W=innerWidth,H=innerHeight,root=getComputedStyle(document.documentElement);
  const safe=k=>parseFloat(root.getPropertyValue('--'+k))||0;
  const bounds={l:Math.max(safe('sl')+3,W*.39),t:safe('st')+3,r:W-safe('sr')-3,b:H-safe('sb')-3};
  const get=e=>{
   if(!e)return null;
   const cs=getComputedStyle(e),r=e.getBoundingClientRect();
   return cs.display==='none'||cs.visibility==='hidden'||r.width<5||r.height<5?null:r;
  };
  const isManual=id=>Array.isArray(SET.btn77m?.[id]);
  // Respect custom saved translations: reserve their original location and hit box together.
  const fixed=other.map(id=>get(document.getElementById(id))).filter(r=>r&&r.width<W*.46&&r.height<H*.62).map(r=>box(r));
  for(const e of nodes)if(isManual(e.id)){const r=get(e);if(r)fixed.push(box(r));}
  const landscape=W>H, reference=landscape&&W>=680&&H>=356;
  const scale=parentScale();
  function arc(all){
   const center=p=>[(p.rect.left+p.rect.right)/2,(p.rect.top+p.rect.bottom)/2];
   const attack=all.find(p=>p.id==='s0'), ar=get(document.getElementById('s0'));
   if(!ar)return;
   const C=attack?[bounds.r-ar.width/2-bounded(W*.028,12,28),bounds.b-ar.height/2-bounded(H*.041,10,20)]:[ar.left+ar.width/2,ar.top+ar.height/2];
   const D=Math.max(44,...all.filter(p=>/^s[1-4]$/.test(p.id)).map(p=>Math.max(p.rect.width,p.rect.height)));
   for(const p of all){
    const n=center(p);let dest;
    if(reference){const [x,y]=preset[p.id];dest=[safe('sl')+x/2048*(W-safe('sl')-safe('sr')),safe('st')+y/945*(H-safe('st')-safe('sb'))];}
    else if(p.id==='s0')dest=C;
    else if(p.id==='sR')dest=[C[0]-D*(H<=355?1.20:3.03),C[1]+D*(H<=355?.45:.08)];
    else if(p.id==='sT')dest=[bounds.r-p.rect.width/2-13,C[1]-D*3.66];
    else {const i=Number(p.id[1])-1,d=H<=355?[[-1.78,-.61],[-2.63,-1.77],[-1.44,-1.85],[.48,-1.54]][i]:fan[i];dest=[C[0]+d[0]*D,C[1]+d[1]*D];}
    p.x=dest[0]-n[0];p.y=dest[1]-n[1];
   }
  }
  let moves=null;
  for(const strength of [1,.9,.75,.5,0]){
   for(const e of nodes)if(!isManual(e.id)){
    const primary=e.id==='s0',utility=e.id==='sR'||e.id==='sT';
    const zoom=utility?1:1+strength*(primary?.30:.20);
    e.style.setProperty('--sz607',String(zoom));
    // Match the screenshot's ring proportions and keep small targets tappable.
    if(reference){
     const ratio=primary?.156:e.id==='sR'?.122:e.id==='sT'?.109:.111;
     const final=bounded(H*ratio,44,primary?86:utility?66:64);
     e.style.setProperty('--hg-d',final/zoom+'px');
    }
   }
   const all=nodes.filter(e=>!isManual(e.id)).map(e=>({id:e.id,rect:get(e)})).filter(o=>o.rect);
   if(reference)all.sort((a,b)=>priority.indexOf(a.id)-priority.indexOf(b.id));
   if(landscape)arc(all);
   moves=solve(all,fixed,bounds);if(moves)break;
  }
  /* açılışta mini harita ya da kart henüz son yerinde değilse çözüm çıkmıyor, düğmeler ham yerinde (iki yuva üst üste) kalıyordu: çıkana dek kısa aralıkla yine dene */
  if(moves)tekrar=0;else if(++tekrar<=20)setTimeout(later,300);
  if(moves){
   const neighbors=fixed.slice(0,fixed.length-nodes.filter(e=>isManual(e.id)&&get(e)).length);
   for(const e of nodes){
    const p=moves.get(e.id),r=get(e);
    if(r&&p)neighbors.push(box(r,p[0],p[1]));
   }
   for(const e of nodes.filter(e=>isManual(e.id))){
    const orig=get(e);if(!orig)continue;
    if(e.id==='sR'||e.id==='sT')continue;
    e.style.setProperty('--sz607',e.id==='s0'?'1.30':'1.20');
    const r=get(e);
    const others=nodes.filter(x=>x!==e&&isManual(x.id)).map(get).filter(Boolean).map(x=>box(x));
    if(!r||r.left<bounds.l||r.right>bounds.r||r.top<bounds.t||r.bottom>bounds.b||[...neighbors,...others].some(a=>overlap(box(r),a)))e.style.removeProperty('--sz607');
   }
  }
  if(moves)for(const e of nodes){
   const p=moves.get(e.id);if(!p)continue;
   e.style.setProperty('--x607',p[0]/scale+'px');e.style.setProperty('--y607',p[1]/scale+'px');e.classList.add('btnMove607');
  }
  if(W>H){
   const left=[...nodes,document.getElementById('sR')].map(get).filter(Boolean).map(r=>r.left);
   if(left.length)b.style.setProperty('--lootRight606',Math.round(Math.min(W*.43,W-Math.min(...left)+10))+'px');
  }else b.style.removeProperty('--lootRight606');
  if(typeof KUY146!=='undefined'&&KUY146.shown)placeCtx146();
 }
 function parentScale(){
  const el=document.getElementById('slots');const t=el&&getComputedStyle(el).transform;
  return t&&t!=='none'?Number(t.match(/^matrix\(([^,]+)/)?.[1])||1:1;
 }
 function later(){if(!req)req=requestAnimationFrame(()=>{req=0;apply();});}
 const before=hudLayout;
 hudLayout=function(){const r=before.apply(this,arguments);later();return r;};
 const beforeLayout=btApply77;
 btApply77=function(){const r=beforeLayout.apply(this,arguments);later();return r;};
 addEventListener('resize',later,{passive:true});
 addEventListener('orientationchange',later,{passive:true});
 ON.add('bolge',()=>{tekrar=0;later();setTimeout(later,1200);},0,'btn606');
 later();
 return {solve,apply,parentScale};
})();
