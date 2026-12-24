/* 787 · Savaş Atlası: sınıfa özgü beceri keşfi ve hazırlık. Mevcut native yuvaya bağlanır.
   Yalnız panelin zaten aldığı skillInst sonuçlarını okur (ek çağrı = ek olası oyun yan etkisi yok).
   Aday beceriler taban verilerini gösterir; gerçek hasar veya eylem danışmanlığı diye sunulmaz. */
const ATLAS787=(()=>{
 const names={phys:['Fiziksel','Physical'],fire:['Ateş','Fire'],cold:['Soğuk','Cold'],light:['Yıldırım','Lightning']};
 const roleNames={move:['Hareket','Mobility'],guard:['Savunma / destek','Guard / support'],summon:['Çağırma','Summon'],area:['Alan','Area'],ranged:['Uzak','Ranged'],strike:['Yakın','Melee'],other:['Diğer','Other']};
 const one=(dict,k)=>dict[k]?T16(...dict[k]):k;
 const num=v=>String(Number(v.toFixed(1)));
 const finite=v=>typeof v==='number'&&Number.isFinite(v);
 function role(s){
  if(['dash','leap','teleport','shadowstep'].includes(s.a))return 'move';
  if(['buff','heal','guard','shield','aura'].includes(s.a)||s.tags?.includes('warcry'))return 'guard';
  if(['totem','summon','minion'].includes(s.a)||s.tags?.some(t=>t==='minion'||t==='totem'))return 'summon';
  if(s.tags?.includes('area')||s.tags?.includes('dot'))return 'area';
  if(s.tags?.includes('projectile')||s.tags?.includes('chain'))return 'ranged';
  if(s.tags?.includes('melee')||s.a==='arc')return 'strike';return 'other';
 }
 function snapshot(s){
  const v={};for(const e of Object.keys(names))if(finite(s?.pk?.[e]))v[e]=s.pk[e];
  const priest=P.cls==='rahip'&&typeof RAHIP711!=='undefined'&&typeof RAHIP711.pct==='function';
  const free=!!(priest&&RAHIP711.S.ruh>=100);
  const cost=finite(s?.cost)?(priest?(free?0:RAHIP711.pct(s.cost)):ST.bloodMagic&&s.cost>0?s.cost*1.2:s.cost):null;
  return {damage:v,cost,resource:priest||ST.bloodMagic?T16('Can','Life'):CLASSES[P.cls].res,free};

 }
 // Count inventory memberships once per synchronous snapshot. Support requirements
 // are still matched per skill (a multi-tag gem counts once, not once per tag).
 function supportGroups(){
  const count=new Map();if(!Array.isArray(P?.inv))return count;
  for(const it of P.inv){if(it?.kind!=='support'||!Object.prototype.hasOwnProperty.call(SUPP,it.sk))continue;
   const sp=SUPP[it.sk];if(!sp||!Array.isArray(sp.req))continue;
   count.set(sp,(count.get(sp)||0)+1);}
  return count;
 }
 function supportCount(sk,groups=supportGroups()){
  const tags=Array.isArray(sk?.tags)?sk.tags:[];let n=0;
  for(const [sp,count] of groups)if(!sp.req.length||sp.req.some(t=>tags.includes(t)))n+=count;
  return n;
 }
 function entries(frames){
  const list=Object.prototype.hasOwnProperty.call(CLASSES,P?.cls)?CLASSES[P.cls]?.sk:[];
  if(!Array.isArray(list)||!list.length)return [];
  let groups=null;const slots=new Map(),out=[],seen=new Set();
  if(Array.isArray(P.load))for(let i=0;i<P.load.length;i++){const k=P.load[i];if(!slots.has(k))slots.set(k,i);}
  for(const k of list){if(seen.has(k)||!Object.prototype.hasOwnProperty.call(SKILLS,k)||!SKILLS[k])continue;seen.add(k);
   const s=SKILLS[k],slot=slots.get(k)??-1,ok=P.lvl>=(s.lvl||1),f=ok&&slot>=0?frames.get(k):null;
   out.push({k,s,slot,ok,f,role:role(s),supports:ok?supportCount(s,groups||(groups=supportGroups())):null});
  }
  return out;
 }
 let lastOwner=null,opened=null,filters={element:'all',role:'all',state:'all'},frames=new Map();
 const selected=()=>Array.isArray(P?.load)&&Number.isInteger(SKSEL)&&SKSEL>=0&&SKSEL<P.load.length;
 const slotName=i=>i===0?T16('Temel','Basic'):T16('Yuva ','Slot ')+i;
 const read=list=>list.filter(x=>(filters.element==='all'||x.s.el===filters.element)&&(filters.role==='all'||x.role===filters.role)&&(filters.state==='all'||(filters.state==='available'?x.ok:filters.state==='equipped'?x.slot>=0:!x.ok)));
 const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
 function select(type,title,opts){
  const label=el('label','filter787'),s=el('select');
  label.append(el('span','',title),s);s.dataset.filter787=type;s.setAttribute('aria-label',title);
  for(const [k,n] of opts){const o=el('option','',n);o.value=k;s.append(o);}s.value=filters[type];return label;
 }
 function cards(host,summary,allEntries=entries(frames)){
  host.replaceChildren();const owner=P,list=read(allEntries);
  summary.textContent=list.length+' / '+allEntries.length+' '+T16('beceri','skills');
  if(!list.length){host.append(el('p','empty787',T16('Bu filtrelere uyan beceri yok.','No skills match these filters.')));return;}
  for(const x of list){
   const {s,k,ok,slot,f}=x,card=el('article','card787'+(!ok?' locked787':'')+(slot>=0?' equipped787':''));
   card.dataset.atlasSkill787=k;card.style.setProperty('--atlasEl787',ELC[s.el]||'#b89b6a');
   const head=el('header','head787'),sig=el('span','sig787'),name=el('div','name787');
   sig.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICON[s.ic]||ICON.empty)+'</svg>';
   name.append(el('b','',s.n),el('small','',one(names,s.el)+' · '+one(roleNames,x.role)));
   head.append(sig,name,el('span','badge787',ok?(slot>=0?slotName(slot):T16('AÇIK','OPEN')):((slot>=0?slotName(slot)+' · ':'')+T16('KİLİTLİ · SV ','LOCKED · LV ')+(s.lvl||1))));
   card.append(head,el('p','desc787',s.d));
   const chips=el('div','chips787'),add=(t,v)=>{const q=el('span');q.append(el('small','',t),el('strong','',v));chips.append(q)};
   const resource=CLASSES[P.cls].res;
   if(f&&f.cost!=null)add(T16('Panel bedeli','Panel cost'),f.free?T16('Sıradaki bedelsiz','Next skill free'):num(f.cost)+' '+f.resource);
   else add(T16('Taban bedel','Base cost'),num(finite(s.cost)?s.cost:0)+' '+(ST.bloodMagic?T16('birim','units'):resource));
   if(s.gen)add(T16('Taban üretim','Base generation'),'+'+num(s.gen)+' '+resource);
   add(T16('Taban bekleme','Base cooldown'),s.cd?num(s.cd)+' '+T16('sn','s'):T16('Yok','None'));
   if(x.supports!=null)add(T16('Uyumlu çanta taşları','Compatible bag gems'),String(x.supports));
   card.append(chips);
   // No new skillInst call: exact packet read from existing native panel render, not target DPS.
   if(f){
    const total=Object.values(f.damage).reduce((n,v)=>n+v,0);
    if(total>0){
     const pack=el('div','pack787'),cap=el('div','packCap787');
     cap.append(el('span','',T16('Ham hasar paketi','Raw damage packet')),el('strong','',num(total)));
     const bar=el('div','packBar787'),parts=el('div','packParts787');
     for(const [key,v] of Object.entries(f.damage))if(v>0){
      const block=el('i');block.style.background=ELC[key];block.style.flexGrow=String(v);bar.append(block);
      const p=el('span','',one(names,key)+' '+num(v));p.style.color=ELC[key];parts.append(p);
     }
     pack.append(cap,bar,parts);card.append(pack);
    }
   }
   if(ok&&selected()){
    const pick=el('button','btn sm pick787',T16('Seçili yuvaya al','Use in selected slot'));pick.type='button';
    pick.addEventListener('click',()=>{
     if(!card.isConnected||P!==owner||PANEL!=='skills'||!selected()||P.lvl<(s.lvl||1)||!CLASSES[P.cls]?.sk.includes(k))return;
     const target=[...document.querySelectorAll('#pBody .skg button[data-pick]')].find(b=>b.dataset.pick===k);
     if(target&&!target.disabled)target.click();
    });card.append(pick);
   }
   host.append(card);
  }
 }
 function mount(remember){
  const body=document.getElementById('pBody'),load=body?.querySelector('.sk5>.ld5');
  if(!load||body.querySelector('.atlas787')||!P||!Object.prototype.hasOwnProperty.call(CLASSES,P.cls)||!CLASSES[P.cls])return;
  if(lastOwner!==P){lastOwner=P;opened=null;filters={element:'all',role:'all',state:'all'};}
  const owner=P,list=entries(frames);let known=0,filled=0;for(const x of list){if(x.ok)known++;if(x.slot>=0)filled++;}
  const root=el('details','atlas787'),head=el('summary','atlasHead787');
  root.open=opened==null?SET.atlas787===true:opened;/* 1076: önce masaüstünde hep açıktı, beceri seçimini ekran dışına itiyordu; açarsan açık kaldığı hatırlanır */
  const label=el('div','atlasLabel787');
  label.append(el('b','',T16('SAVAŞ ATLASI','COMBAT ATLAS')),el('small','',T16('Beceri keşfi ve hazırlık','Skill discovery & preparation')));
  const counts=el('div','atlasCounts787');counts.append(el('span','',known+'/'+list.length+' '+T16('açık','open')),el('span','',filled+'/5 '+T16('yuva','slots')));head.append(label,counts);root.append(head);
  root.addEventListener('toggle',()=>{if(root.isConnected&&lastOwner===owner&&P===owner){opened=root.open;if((SET.atlas787===true)!==opened){SET.atlas787=opened;saveSet();}}});
  const intro=el('p','intro787',selected()?slotName(SKSEL)+T16(' seçili. Uygun bir beceriyi doğrudan bu yuvaya al.',' selected. Use an available skill in this slot.'):T16('Önce yukarıdan yuva seç; aşağıdan sınıfının tüm becerilerini karşılaştır.','Choose a slot above; compare all your class skills below.'));
  const controls=el('div','atlasFilters787'),all=T16('Tümü','All');
  controls.append(select('element',T16('Element','Element'),[['all',all],...Object.keys(names).map(k=>[k,one(names,k)])]),
   select('role',T16('Rol','Role'),[['all',all],...Object.keys(roleNames).map(k=>[k,one(roleNames,k)])]),
   select('state',T16('Durum','Status'),[['all',all],['available',T16('Açık','Available')],['equipped',T16('Takılı','Equipped')],['locked',T16('Kilitli','Locked')]]));
  const stat=el('div','atlasStat787'),host=el('div','atlasGrid787');stat.setAttribute('aria-live','polite');
  host.tabIndex=0;host.setAttribute('role','region');host.setAttribute('aria-label',T16('Savaş Atlası beceri listesi','Combat Atlas skill list'));
  controls.addEventListener('change',e=>{if(!root.isConnected||lastOwner!==owner||P!==owner)return;const k=e.target.dataset.filter787;if(Object.prototype.hasOwnProperty.call(filters,k)){filters[k]=e.target.value;cards(host,stat);host.scrollTop=0;}});
  root.append(intro,controls,stat,host,el('p','atlasFoot787',T16('Taban verileri destek, donanım, mühür ve geçici etkilerden önceki değerdir. Ham paket ve bedel panel anlık değeridir; yemin, ücretsiz hamle ve hedef koşulları ödeme/hasarı değiştirebilir.','Base values precede supports, equipment, seals and temporary effects. Raw packet and cost are panel snapshots; vows, free casts and target conditions can change payment/damage.')));
  load.after(root);cards(host,stat,list);
  if(remember&&remember.owner===P){
   host.scrollTop=remember.scroll;
   if(remember.focus&&document.activeElement===document.body){
    const target=remember.focus==='summary'?head:remember.focus==='grid'?host:controls.querySelector('[data-filter787="'+remember.focus+'"]');
    target?.focus({preventScroll:true});
   }
  }
 }
 const style=document.createElement('style');style.textContent=`
 #panel .atlas787{margin:9px 0 13px;padding:0 10px 8px;min-width:0;border:1px solid #907047;border-radius:3px;background:linear-gradient(150deg,#2e241c,#171514 65%);color:#dccbb2}
 #panel .atlasHead787{min-height:48px;cursor:pointer;display:flex;gap:10px;justify-content:space-between;align-items:center;list-style:none}
 #panel .atlasHead787::-webkit-details-marker{display:none}#panel .atlasHead787:after{content:"";width:7px;height:7px;border-right:1px solid #c8ac79;border-bottom:1px solid #c8ac79;transform:rotate(45deg);flex:none;margin-right:2px}
 #panel .atlas787[open]>.atlasHead787:after{transform:rotate(225deg)}#panel .atlasHead787:focus-visible{outline:2px solid #e2c695}
 #panel .atlasLabel787{min-width:0;display:grid;gap:3px}#panel .atlasLabel787>b{font:600 14px/1.1 Cinzel,serif;letter-spacing:.09em;color:#e8c78e}#panel .atlasLabel787>small{font-size:11px;color:#b7a389}
 #panel .atlasCounts787{display:flex;gap:5px;flex-wrap:wrap;margin-left:auto;justify-content:flex-end;font-size:11px}#panel .atlasCounts787>span{border:1px solid #765e3f;background:#251f1a;padding:4px 6px;white-space:nowrap}
 #panel .intro787{margin:0 0 7px;font-size:12px;line-height:1.35;color:#dad0bf}
 #panel .atlasFilters787{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
 #panel .filter787{display:grid;gap:3px;min-width:0}#panel .filter787>span{color:#ccb58e;font-size:11px}#panel .filter787 select{width:100%;max-width:100%;min-height:38px;background:#1b1815;border:1px solid #806748;border-radius:3px;color:#eadbc1;padding:3px;font-size:12px}
 #panel .atlasStat787{padding:7px 0 4px;font-size:11px;color:#bfae97}
 #panel .atlasGrid787{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,236px),1fr));align-items:start;gap:7px;max-height:410px;overflow-y:auto;overscroll-behavior:contain;padding:0 3px 4px 0}
 #panel .card787{min-width:0;overflow:hidden;border:1px solid #66523a;border-left:3px solid var(--atlasEl787);padding:8px;background:linear-gradient(150deg,#2c251e,#191715);border-radius:2px}
 #panel .card787.equipped787{border-color:#bca16e;border-left-color:var(--atlasEl787)}#panel .card787.locked787{border-left-color:#6f665a;background:#1f1c19}
 #panel .head787{display:flex;align-items:center;gap:7px;flex-wrap:wrap;min-width:0}#panel .sig787{display:grid;place-items:center;width:34px;height:34px;flex:none;border:1px solid #7c684b;color:var(--atlasEl787);background:#161412;border-radius:2px}#panel .sig787 svg{width:25px;height:25px}
 #panel .name787{flex:1 1 94px;display:grid;gap:3px;min-width:0}#panel .name787>b{color:#f1dab2;font:600 12px/1.25 Cinzel,serif;overflow-wrap:anywhere}#panel .name787>small{font-size:10px;color:#b9aa92}
 #panel .badge787{font-size:10px;padding:4px;border:1px solid #7b6547;color:#dfc08c;background:#272117;white-space:nowrap}#panel .locked787 .badge787{color:#c6b6a1;border-color:#524c42}
 #panel .desc787{margin:6px 0;color:#cfc2ad;font-size:11px;line-height:1.4;overflow-wrap:anywhere}
 #panel .chips787{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px}#panel .chips787>span{padding:4px;border:1px solid #41372c;background:#171513;display:grid;gap:3px;min-width:0}
 #panel .chips787 small{font-size:10px;color:#ab9c88;overflow-wrap:anywhere}#panel .chips787 strong{font-size:11px;color:#e8d2b1;overflow-wrap:anywhere}
 #panel .pack787{padding-top:7px}#panel .packCap787{display:flex;justify-content:space-between;gap:6px;font-size:10px;color:#bcad94}#panel .packCap787 strong{color:#efdab3}
 #panel .packBar787{display:flex;height:6px;gap:1px;margin:5px 0}#panel .packBar787 i{display:block;min-width:0;flex-basis:0}
 #panel .packParts787{display:flex;gap:5px;flex-wrap:wrap;font-size:10px}
 #panel .pick787{display:block;min-height:44px;margin:7px 0 0;width:100%;white-space:normal}
 #panel .atlasFoot787,#panel .empty787{font-size:10px;margin:7px 0 0;line-height:1.45;color:#b1a498}
 @media(pointer:coarse){
 #panel .atlasHead787{min-height:calc(48px / var(--pz,1))}
 #panel .atlasFilters787{grid-template-columns:repeat(auto-fit,minmax(min(100%,calc(116px / var(--pz,1))),1fr))}
 #panel .filter787 select,#panel .pick787{min-height:calc(44px / var(--pz,1));font-size:calc(13px / var(--pz,1))}
 #panel .atlasGrid787{max-height:min(calc(410px / var(--pz,1)),calc(58vh / var(--pz,1)))}
 #panel .atlas787 :is(.atlasLabel787>small,.atlasCounts787,.intro787,.filter787>span,.atlasStat787,.name787>small,.badge787,.desc787,.chips787 small,.packCap787,.packParts787,.atlasFoot787,.empty787){font-size:calc(12px / var(--pz,1))}
 #panel .atlas787 :is(.name787>b,.chips787 strong){font-size:calc(13px / var(--pz,1))}
 }
 `;document.head.append(style);
 queueMicrotask(()=>{
  const old=renderPanel;
  renderPanel=function(){
   if(PANEL!=='skills')return old.apply(this,arguments);
   const prior=document.querySelector?.('#pBody .atlas787'),active=document.activeElement,remember=prior&&lastOwner===P?{
    owner:P,scroll:prior.querySelector('.atlasGrid787')?.scrollTop||0,
    focus:active===prior.querySelector('.atlasHead787')?'summary':active===prior.querySelector('.atlasGrid787')?'grid':prior.contains(active)?active?.dataset.filter787:''
   }:null;
   if(remember)opened=prior.open; // native toggle is asynchronous; an immediate redraw must read the actual state
   frames=new Map();const original=skillInst;
   const tap=function(){const s=original.apply(this,arguments);if(s&&typeof arguments[0]==='string')frames.set(arguments[0],snapshot(s));return s;};
   skillInst=tap;
   let ans;
   try{ans=old.apply(this,arguments);}finally{if(skillInst===tap)skillInst=original;}
   if(PANEL==='skills')mount(remember);return ans;
  };
 });
 return {role,snapshot,entries,supportCount};
})();
