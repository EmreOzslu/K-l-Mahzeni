/* #46 · Protected client. Ground label display only, not loot economics. */
export function patchGroundLabels46(s){
 const edit=(a,b)=>{if(s.split(a).length!==2)throw Error('Ground labels 46 anchor mismatch');s=s.replace(a,()=>b);};
 const hook='const labelXY08=[],labelProjection08=[0,0,false];';
 edit(hook,`const ASHLOOT46=(()=>{
 const modes=['all','class','rare','manual'];
 const tr=(a,b)=>T16(a,b);
 const mode=()=>modes.includes(SET.ashGroundLabels46)?SET.ashGroundLabels46:'manual';
 const isProtected=o=>{const it=o?.it;
  return !!(o?.quest||it?.quest||it?.kind==='quest'||it?.kind==='gear'&&(it.rar>=4||it.uid||it.myth||it.ilahi||it.divine));};
 function classic(o,sticky){
  if(sticky&&o.lfh)return true;
  const g=o.kind==='item'&&o.it?.kind==='gear';
  return !!(g&&(SET.hideNormal&&o.it.rar===0||SET.pick===3&&!o.it.unid&&o.it.rar<3&&isUpgrade(o.it)<=0));
 }
 function hide(o,sticky=false){
  if(isProtected(o))return false;
  const k=mode(),it=o.it;
  if(k==='manual')return classic(o,sticky);
  if(k==='all'||o.kind!=='item'||it?.kind!=='gear')return false;
  if(k==='class')return !!(it.cls&&it.cls!==P.cls);
  return !(it.rar>=2||!it.unid&&isUpgrade(it)>0);
 }
 const names=()=>[tr('Tümü','All'),tr('Sınıfıma uygun','Fits my class'),tr('Değerli','Valuable'),tr('Mevcut kurallar','Existing rules')];
 function controls(){
  return '<div class="ashLabels46-set"><strong>'+tr('Yerdeki etiketler','Ground labels')+'</strong><div class="row" role="group" aria-label="'+tr('Yerdeki etiketler','Ground labels')+'">'+
   modes.map((k,i)=>'<button type="button" class="btn sm'+(mode()===k?' pri':'')+'" aria-pressed="'+(mode()===k)+'" data-ash-label46="'+k+'">'+names()[i]+'</button>').join('')+
   '</div><small>'+tr('Yalnız yerdeki mevcut etiketleri gösterir. Düşüş ve toplama kuralları değişmez.','Only changes labels on items already on the ground. Drops and pickup rules are unchanged.')+'</small></div>';
 }
 let all=null,near=false,t=0;
 const ch=[0,0,false];
 function eligible(o){
  if((mode()!=='class'&&mode()!=='rare')||!hide(o)||ashLabelBeyond(o.x-P.x,o.z-P.z,23,false))return false;
  toScreen(o.x,.45+(o.g?.position.y||0),o.z,ch);
  return !!ch[2];
 }
 function reveal(v){
  near=v;
  const shown=near&&MODE==='play'&&P&&!P.dead&&!PANEL&&!BOON_OPEN&&!MAP114.on&&!DIN457.st&&
    !IN27.on&&!SHIP176.active&&!LOADCARD297.paused()&&!(DLG.on&&!dlgPassive146());
  if(shown&&!all){
   const host=document.getElementById('mmw');if(!host)return;
   all=document.createElement('button');all.type='button';all.id='ashLootAll46';all.dataset.ashLabel46='all';
   all.textContent=tr('Tümü','All');all.setAttribute('aria-label',tr('Yerdeki tüm etiketleri göster','Show all ground labels'));
   host.appendChild(all);
  }
  if(all)all.hidden=!shown;
 }
 function tick(dt){t+=dt;if(t<.12)return;t=0;reveal(near);}
 function choose(k){
  if(!modes.includes(k))return;
  SET.ashGroundLabels46=k;
  saveSet();
  if(Z?.ground&&P){lbPick117();updateLabels();}
  if(k==='all'||k==='manual')reveal(false);
 }
 function activate(b){
  if(!b.isConnected||b.hidden||!b.getClientRects().length)return;
  const inSet=PANEL==='set',k=b.dataset.ashLabel46;
  choose(k);
  if(inSet){renderPanel();document.querySelector('#pBody [data-ash-label46="'+k+'"]')?.focus({preventScroll:true});}
 }
 addEventListener('keydown',e=>{
  const b=e.target?.closest?.('[data-ash-label46]');
  if(!b||b.hidden||(e.key!=='Enter'&&e.key!==' '))return;
  e.preventDefault();e.stopImmediatePropagation();
  if(!e.repeat)activate(b);
 },true);
 addEventListener('click',e=>{
  const b=e.target?.closest?.('[data-ash-label46]');if(!b)return;
  e.preventDefault();e.stopImmediatePropagation();
  activate(b);
 },true);
 return {hide,mode,isProtected,classic,controls,eligible,reveal,tick};
})();
`+hook);
 const hideDesktop="||(SET.hideNormal&&o.kind==='item'&&o.it.kind==='gear'&&o.it.rar===0)||(SET.pick===3&&o.kind==='item'&&o.it.kind==='gear'&&!o.it.unid&&o.it.rar<3&&isUpgrade(o.it)<=0);";
 edit(hideDesktop,'||ASHLOOT46.hide(o);');
 const mobile="   if(d>529||(g&&((SET.hideNormal&&o.it.rar===0)||(SET.pick===3&&!o.it.unid&&o.it.rar<3&&isUpgrade(o.it)<=0)))){labelShow08(o.el,false);continue;}";
 edit(mobile,'   if(d>529||ASHLOOT46.hide(o)){labelShow08(o.el,false);continue;}');
 const priority=' const byPriority=(a,b)=>b.p-a.p||a.d-b.d;';
 edit(priority,' const byPriority=(a,b)=>Number(ASHLOOT46.isProtected(b.o))-Number(ASHLOOT46.isProtected(a.o))||b.p-a.p||a.d-b.d;');
 const sticky="for(const o of Z.ground)if(o.lfh&&o.el&&o.el.style.display!=='none')o.el.style.display='none';";
 edit(sticky,"for(const o of Z.ground)if(ASHLOOT46.mode()==='manual'&&o.lfh&&!ASHLOOT46.isProtected(o)&&o.el&&o.el.style.display!=='none')o.el.style.display='none';");
 // Historical mobile watchdogs must not re-hide already revealed labels.
 const farLegacy="if((o.it.rar||0)===1&&dist(o.x,o.z,P.x,P.z)>7)o.el.style.display='none';";
 edit(farLegacy,"if(ASHLOOT46.mode()==='manual'&&!ASHLOOT46.isProtected(o)&&(o.it.rar||0)===1&&dist(o.x,o.z,P.x,P.z)>7)o.el.style.display='none';");
 const nearLegacy="if((o.it.rar||0)<3&&!(o.it.rar===2&&dist(o.x,o.z,P.x,P.z)<5))o.el.style.display='none';";
 edit(nearLegacy,"if(ASHLOOT46.mode()==='manual'&&!ASHLOOT46.isProtected(o)&&(o.it.rar||0)<3&&!(o.it.rar===2&&dist(o.x,o.z,P.x,P.z)<5))o.el.style.display='none';");
 const reg='const LF117={acc:0,cap:0,on:new Set(),park:new Set(),';
 edit(reg,'XTICK.push(dt=>ASHLOOT46.tick(dt));\n'+reg);
 const lb="function lbPri117(o,d){let p=0";
 edit(lb,"function lbPri117(o,d){let p=ASHLOOT46.isProtected(o)?5000:0");
 const scan=" const L=[]\nfor(const o of Z.ground){if(!o.f117)lbFirst117(o)\nif(!o.el||o.lfh)continue";
 edit(scan," const L=[];let concealed46=false;\nfor(const o of Z.ground){if(!o.f117)lbFirst117(o)\nif(!o.el)continue\nif(!concealed46&&ASHLOOT46.eligible(o))concealed46=true;\nif(ASHLOOT46.mode()==='manual'?o.lfh&&!ASHLOOT46.isProtected(o):ASHLOOT46.hide(o))continue");
 const sort="L.sort((a,b)=>b[0]-a[0])\n const on=new Set()";
 edit(sort,"ASHLOOT46.reveal(concealed46);\n"+sort);
 const profile='<div class="li"><span>Ganimet filtresi</span><div class="row">';
 edit(profile,'<div class="li ashLabels46-row">'+ '${ASHLOOT46.controls()}' +'<span>Ganimet filtresi</span><div class="row">');
 const css='#pka svg{width:24px;height:24px}';
 edit(css,`
#ashLootAll46[hidden]{display:none!important}
#ashLootAll46{position:absolute;right:0;top:calc(100% + 5px);min-height:36px;min-width:48px;padding:3px 9px;border:1px solid #ac885d;border-radius:7px;background:#17130eee;color:#f6dfb9;font:700 12px var(--fb76),system-ui;z-index:3;pointer-events:auto;touch-action:manipulation}
#ashLootAll46:focus-visible,.ashLabels46-set button:focus-visible{outline:2px solid #f0c879;outline-offset:2px}
.ashLabels46-set{width:100%;display:grid;gap:5px;padding:0 0 7px}.ashLabels46-set .row{justify-content:flex-start;flex-wrap:wrap}.ashLabels46-set small{color:#d4bf9a}
`+css);
 return s;
}
