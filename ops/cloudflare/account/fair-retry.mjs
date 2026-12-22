export function patchFairRetry(s){
 const a="setInterval(()=>{try{const o=$('#deadO');if(!o||o.classList.contains('hide'))return;const row=o.querySelector('.row');if(!row||row.querySelector('#bCp12'))return;";
 const b="row.insertBefore(b,row.firstChild);}catch(e){}},300);";
 if(!s.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');")||
    s.split(a).length!==2||s.split(b).length!==2||s.includes('ashSectionRetry40'))throw Error('Expected protected native same-floor retry');
 const from=s.indexOf(a),to=s.indexOf(b,from)+b.length;
 const code=`// #40 · Same-floor section retry: only the live death and its own reachable marker.
const ashSectionRetry40=(()=>{
 const dialog=$('#deadO'),row=dialog?.querySelector('.row');
 if(!dialog||!row)return;
 let armed=null;
 function position(z,g){
  if(!z?.grid||!Number.isInteger(g?.x)||!Number.isInteger(g?.y)||!Array.isArray(z.gates9)||!z.gates9.includes(g))return null;
  const pos={x:g.x+.5,z:g.y+.5};
  if(!backPoint10(z,pos)||!backPoint10(z,z.start))return null;
  const w=z.W,h=z.H,n=w*h;
  if(!Number.isInteger(w)||!Number.isInteger(h)||n<1||n>25000)return null;
  const start=Math.floor(z.start.z)*w+Math.floor(z.start.x),end=g.y*w+g.x;
  const seen=new Uint8Array(n),queue=new Uint16Array(n);queue[0]=start;seen[start]=1;
  let last=1;
  function push(id){if(!seen[id]&&z.grid[id]===0){seen[id]=1;queue[last++]=id;}}
  for(let i=0;i<last;i++){
   const at=queue[i];if(at===end)return pos;
   const x=at%w;
   if(x>0)push(at-1);if(x+1<w)push(at+1);
   if(at>=w)push(at-w);if(at+w<n)push(at+w);
  }
  return null;
 }
 function exact(owner,z,gate){
  return MODE==='play'&&P===owner&&P?.dead&&Z===z&&DZ===z&&realFloor(z)&&!z.lordArena&&
   P.deathF===z.floor&&gate===z.cp12&&!dialog.classList.contains('hide')&&
   P.rig?.root&&Number.isFinite(P.gold)&&P.gold>=0;
 }
 function clean(){armed?.button.remove();armed=null;}
 function mount(){
  clean();
  const owner=P,z=Z,gate=z?.cp12;
  if(!gate||!exact(owner,z,gate)||!position(z,gate))return;
  const b=document.createElement('button');b.className='btn';b.type='button';b.id='bCp12';
  const cost=owner.gold-Math.floor(owner.gold*.97);
  b.textContent=T16('Bölümden diril · '+cost+' ek altın','Retry section · '+cost+' extra gold');
  b.title=T16('Aynı mahzen, ek %3 altın kaybı','Same floor, additional 3% gold loss');
  const token={button:b,owner,z,gate,gold:owner.gold};armed=token;
  b.onclick=()=>{
   if(armed!==token||!b.isConnected||b.disabled)return;
   if(!exact(owner,z,gate)){clean();return;}
   if(owner.gold!==token.gold){mount();return;}
   const p=position(z,gate);
   if(!p){clean();return;}
   b.disabled=true;
   // Preserve native same-floor recovery and rounding. Resolve the location before charging.
   owner.gold=Math.floor(owner.gold*.97);owner.dead=false;owner.rig.root.visible=true;
   calcStats();owner.hp=ST.maxHp;owner.mp=ST.rage?0:ST.maxMp;owner.es=ST.maxEs;
   owner.ail={chill:0,frozen:0,ign:0,ignD:0,shock:0};
   dialog.classList.add('hide');owner.x=p.x;owner.z=p.z;owner.ifr=2;
   updateCamera(0,true);
   banner(T16('Bölüm başı','Section start'),T16('Kontrol noktasından devam · altının %3\'ü','Resumed from checkpoint · 3% gold'));
   clean();
  };
  row.insertBefore(b,row.firstChild);
 }
 new MutationObserver(()=>{
  if(dialog.classList.contains('hide')){if(armed)clean();}
  else if(!armed||armed.owner!==P||armed.z!==Z){mount();}
 }).observe(dialog,{attributes:true,attributeFilter:['class']});
})();`;
 // Template source retains the internal apostrophe in the Turkish text.
 return s.slice(0,from)+code.replace("altının %3'ü'","altının %3\\'ü'")+s.slice(to);
}
