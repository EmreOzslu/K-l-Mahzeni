let HSL=null,HTH=null;
// Keep live input comparisons, but only rebuild stable HUD strings on a change.
const hud09Memo={load:[],lvl:null,ready:false,resource:null,heroName:null,bossName:null,aff:[],affReady:false};
function hud09SkillsChanged(p){
 const h=hud09Memo,k=p.load;if(!h.ready||h.lvl!==p.lvl||h.load.length!==k.length)return true;
 for(let i=0;i<k.length;i++)if(h.load[i]!==k[i])return true;
 return false;
}
function hud09RememberSkills(p){
 const h=hud09Memo,k=p.load||[];h.lvl=p.lvl;h.ready=true;h.load.length=k.length;
 for(let i=0;i<k.length;i++)h.load[i]=k[i];
}
function hud09Resource(res){
 const h=hud09Memo;if(h.resource!==res){h.resource=res;h.resourceUpper=res.toLocaleUpperCase('tr');}return h.resourceUpper;
}
function hud09Hero(p){
 const h=hud09Memo,n=p.name||'',m=!!p.mythic,g=!!p.ilah,l=g?ILAHN[p.ilah]:'';
 if(h.heroName!==n||h.mythic!==m||h.god!==g||h.godLabel!==l){
  h.heroName=n;h.mythic=m;h.god=g;h.godLabel=l;
  h.heroHTML=esc(n)+(m?' <span class="myt">MİTİK</span>':'')+(g?` <span class="ilah">${l}</span>`:'');
 }
 return h.heroHTML;
}
function hud09BossName(t){
 const h=hud09Memo,n=t.name,b=t.rar===3;
 if(h.bossName!==n||h.boss!==b){h.bossName=n;h.boss=b;h.bossHTML=`<span style="color:${b?'#ff9a4a':'#ffef6a'}">${esc(n)}</span>`;}
 return h.bossHTML;
}
function hud09BossAff(t){
 const h=hud09Memo,a=t.aff,k=h.aff,st=t.ail?.stunned>0;let j=0;
 let dirty=!h.affReady||h.stunned!==st;
 if(a)for(let i=0;i<a.length;i++){const d=ELITE[a[i]];if(!d||typeof d.n!=='string')continue;if(k[j]!==d.c||k[j+1]!==d.n){k[j]=d.c;k[j+1]=d.n;dirty=true;}j+=2;}
 if(k.length!==j)dirty=true;
 if(dirty){
  h.affReady=true;h.stunned=st;k.length=j;
  let v='';for(let i=0;i<k.length;i+=2)v+=(i?' · ':'')+`<span style="color:${k[i]}">${k[i+1]}</span>`;
  h.affHTML=v+(st?' <b style="color:#fff0b0">SERSEMLEDİ</b>':'');
 }
 return h.affHTML;
}
/* ================= HUD v5 — Emre's thorn-iron design ================= */
$$('[data-img]').forEach(im=>{im.src=HUDIMG[im.dataset.img];im.draggable=false;});document.documentElement.style.setProperty('--fsimg',`url(${HUDIMG.FS})`);
const EMBLEM={
 sovalye:'<path d="M24 5c-8 0-13 5-13 13v9c0 5 3 9 7 11l6 5 6-5c4-2 7-6 7-11v-9C37 10 32 5 24 5zm-8 14h16v4H26v13l-2 2-2-2V23h-6z" fill="currentColor"/>',
 cadi:'<path d="M27 3 13 27h9l-3 18 16-26h-9l5-16z" fill="currentColor"/><circle cx="24" cy="24" r="19" stroke="currentColor" stroke-width="1.5" fill="none" opacity=".45"/>',
 avci:'<path d="M12 6c10 4 16 12 16 18s-6 14-16 18M12 6v36" stroke="currentColor" stroke-width="2.6" fill="none"/><path d="M8 24h31m0 0-6-4m6 4-6 4" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
 arbalet:'<path d="M6 14c6-7 30-7 36 0" stroke="currentColor" stroke-width="3" fill="none"/><path d="M24 9v32M18 37h12" stroke="currentColor" stroke-width="4"/><path d="M6 14l18 6 18-6" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M24 4l3 6h-6z" fill="currentColor"/>',
 rahip:'<path d="M24 6c-8 0-13 6-13 13 0 5 2 8 5 10v6h4v-4h2v4h4v-4h2v4h4v-6c3-2 5-5 5-10 0-7-5-13-13-13zm-5 11a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7zm10 0a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z" fill="currentColor"/>'
};
/* slot geometry inside the centre piece (design px) */
const SLOTX=i=>79.5+65.7*i-28,SLOTY=235.5-28;
const SLOTIDS=['s0','s1','s2','s3','s4','sR','sT'];
let HMODE="",HUDS=1;
/* 476 · Android APK: dokunmatik; web: son gerçek oyun girdisi. İlk açılışta
   işaretçi yeteneklerini kullanır; tabletleri pencere genişliğine göre dışlamaz. */
let hudInput476='',hudSource476='',hudPointer476='';
function hudDefault476(){return matchMedia('(pointer:coarse)').matches||(MOBILE&&!matchMedia('(pointer:fine)').matches)?'mob':'pc';}
function hudMode(){
 if(APK10)return 'mob';
 if(hudSource476==='pad'&&!PAD.active&&!PAD.on)return hudPointer476||hudDefault476();
 if(hudInput476)return hudInput476;
 if(PAD.active||PAD.on)return 'pc';
 return hudDefault476();
}
function hudPadGlyph09b(){return !!PAD.glyph&&(APK10||!hudSource476||hudSource476==='pad');}
function hudInputAllowed476(e){
 return !APK10&&e.isTrusted&&MODE==='play'&&P&&!P.dead&&!PANEL&&
  !e.target?.closest?.('input,textarea,select,[contenteditable]:not([contenteditable="false"])');
}
function hudSetInput476(mode,source='pointer'){
 if(hudInput476===mode&&hudSource476===source)return;
 const glyph=hudPadGlyph09b();hudInput476=mode;hudSource476=source;
 if(source!=='pad')hudPointer476=mode;
 if(HMODE!==hudMode()||glyph!==hudPadGlyph09b())hudLayout();
}
// Reuse the controller engine's consumed button/aim state. No new getGamepads
// polling; a stationary held stick/button doesn't defeat a subsequent touch.
{const _up=updatePad;let bits=0,x=0,z=0,aim=false,face=0;
 updatePad=function(){
  const r=_up.apply(this,arguments);if(APK10)return r;
  if(!PAD.active&&!PAD.on){
   bits=0;x=z=0;aim=false;
   if(hudSource476==='pad'){hudSource476='pointer';hudInput476=hudPointer476;if(HMODE!==hudMode())hudLayout();}
   return r;
  }
  if(!PAD.active){bits=0;x=z=0;aim=false;return r;}
  let next=0;for(let i=0;i<PAD.prev.length&&i<31;i++)if(PAD.prev[i])next|=1<<i;
  const nx=INP.pad?.x||0,nz=INP.pad?.y||0,na=!!INP.padAim,nf=na?P?.face||0:0;
  const live=!!(next&~bits)||(nx||nz)&&(Math.abs(nx-x)>.15||Math.abs(nz-z)>.15)||na&&(!aim||Math.abs(nf-face)>.18);
  bits=next;x=nx;z=nz;aim=na;face=nf;
  if(live&&MODE==='play'&&P&&!P.dead)hudSetInput476('pc','pad');return r;
 };}
addEventListener('pointerdown',e=>{
 if(!hudInputAllowed476(e))return;
 if(e.pointerType==='touch'||e.pointerType==='pen')hudSetInput476('mob');
 else if(e.pointerType==='mouse'&&!e.sourceCapabilities?.firesTouchEvents)hudSetInput476('pc');
},true);
/* Remapping listens on window capture later and redispatches synthetic events.
   Detect the original trusted key before that listener, not its replacement. */
const HUDKEY476=/^(?:Key[WASDQEFTRGJZHIKPVM]|Digit[1-4]|Arrow(?:Up|Down|Left|Right)|Space|Shift(?:Left|Right)|Tab)$/;
addEventListener('keydown',e=>{
 if(!hudInputAllowed476(e)||e.repeat||e.isComposing||e.ctrlKey||e.metaKey||e.altKey||KBCAP12)return;
 if(KBM12.dead.has(e.code))return;
 if(HUDKEY476.test(KBM12.fwd[e.code]||e.code))hudSetInput476('pc');
},true);
function hudBodyCls(){const m=hudMode(),b=document.body;HMODE=m;if(!b.classList.contains('hud-'+m)){b.classList.remove('hud-pc','hud-mob');b.classList.add('hud-'+m);}return m;}
/* V7-35 · tek sabit düzen: konum/boyut yalnız src/css/<NN>_hudtek.css'de (body.hud-pc | body.hud-mob). Burada yalnız mod sınıfı ve mobil halka sınıfları. */
const HGRING={s0:'hg-ring hg-main',s1:'hg-ring',s2:'hg-ring',s3:'hg-ring',s4:'hg-ring',sR:'hg-ring hg-dash',sT:'hg-ring hg-portal'};
function hudLayout(){const mode=hudBodyCls(),hud=$('#hud');hud.classList.toggle('touch',mode==='mob');hud.classList.toggle('port',innerWidth<innerHeight);
 if(HGRING.on!==mode){HGRING.on=mode;for(const id in HGRING){if(id==='on')continue;const e=$('#'+id);if(e)HGRING[id].split(' ').forEach(c=>e.classList.toggle(c,mode==='mob'));}}
 HTH=null;HUDS=1;refreshSkillBtns();}
/* tek yeniden düzen yolu: tüm resize/orientation/viewport tetikleyicileri buraya birleşir; en geç istenen gecikme kazanır, rAF'te bir kez çalışır (mobLayout önce) */
let RFT=0,RFD=0,RFS=0,RFA=0;function reflowHud(d){
 d=d==null?60:d;const now=performance.now();if(!RFT)RFS=now;
 // Continuous orientation/address-bar resize must not postpone layout forever.
 const due=Math.min(now+d,RFS+350);if(RFT&&due<=RFD)return;clearTimeout(RFT);RFD=due;
 RFT=setTimeout(()=>{RFT=RFD=RFS=0;if(RFA)return;RFA=requestAnimationFrame(()=>{RFA=0;try{if(typeof mobLayout==='function')mobLayout();}catch(e){}hudLayout();});},Math.max(0,due-now));
}
addEventListener('resize',()=>reflowHud(60));addEventListener('orientationchange',()=>reflowHud(260));
window.visualViewport?.addEventListener('resize',()=>reflowHud(60),{passive:true});

const HUDCODES09b=['Space','Digit1','Digit2','Digit3','Digit4','ShiftLeft','KeyT'];
function hudKey09b(code,fallback){const k=SET.kb12?.[code];if(typeof k!=='string'||!k)return fallback;
 return k==='Space'?'Spc':k==='ShiftLeft'||k==='ShiftRight'?'⇧':k.replace(/^Key|^Digit/,'');}
function padKey(i){return hudPadGlyph09b()?['✕','□','△','R1','R2','○','↓'][i]:(HMODE==='mob'?'':hudKey09b(HUDCODES09b[i],['Spc','1','2','3','4','⇧','T'][i]));}
function nextLocked(i){if(!P||!CLASSES[P.cls])return null;const L=CLASSES[P.cls].sk.filter(k=>SKILLS[k]&&(SKILLS[k].lvl||1)>P.lvl&&!P.load.includes(k)).sort((x,y)=>SKILLS[x].lvl-SKILLS[y].lvl);let n=0;for(let j=0;j<i;j++)if(!P.load[j])n++;return L[n]||null;}
function skillBtnHTML(i){const key=P.load[i];const sk=key&&SKILLS[key];const nl=!sk&&nextLocked(i);const ic=sk?ICON[sk.ic]:nl?ICON[SKILLS[nl].ic]||ICON.empty:ICON.empty;
 return `<div class="ic${nl?' lk':''}"><svg viewBox="0 0 24 24">${ic}</svg></div>${nl?`<span class="lkv">Sv ${SKILLS[nl].lvl}</span>`:''}<div class="cd"></div><span class="ct"></span><span class="k">${padKey(i)}</span>${i?'':'<i class="hg-ico hg-skull"></i><span class="chain277" aria-hidden="true"><i></i><i></i><i></i><i></i></span>'}`;}
function autoLoad(){if(!P||!P.cls||!CLASSES[P.cls])return false;if(!Array.isArray(P.load))P.load=[];while(P.load.length<5)P.load.push(null);P.load.length=5;const CS=CLASSES[P.cls].sk;for(let i=0;i<5;i++){const k=P.load[i];if(k&&(!SKILLS[k]||!CS.includes(k)||(SKILLS[k].lvl||1)>P.lvl)){P.load[i]=null;}}for(let i=0;i<5;i++)for(let j=0;j<i;j++)if(P.load[i]&&P.load[i]===P.load[j])P.load[i]=null;if(!P.load[0]){const f=CS.find(k=>SKILLS[k]&&(SKILLS[k].lvl||1)<=P.lvl&&!P.load.includes(k));if(f)P.load[0]=f;}if(P.skSeen)P.skSeen=P.skSeen.filter(k=>P.load.includes(k)||CS.includes(k));const L=CLASSES[P.cls].sk.filter(k=>SKILLS[k]&&(SKILLS[k].lvl||1)<=P.lvl).sort((a,b)=>(SKILLS[a].lvl||1)-(SKILLS[b].lvl||1));P.skSeen=P.skSeen||[];let ch=false;for(const k of L){const fresh=!P.skSeen.includes(k);if(fresh)P.skSeen.push(k);if(!fresh&&!P.load.some((x,i)=>i>0&&!x))continue;if(!fresh&&P.skLock)continue;if(P.load.includes(k))continue;const j=P.load.findIndex((x,i)=>i>0&&!x);const j0=P.load[0]?j:0;if(j0>=0){P.load[j0]=k;ch=true;if(MODE==='play')msg('Yeni beceri yerleşti: <b>'+esc(SKILLS[k].n)+'</b>');}}return ch;}
// A layout refresh may repeat with identical slots. Keep the cooldown nodes
// and SVG in place rather than rebuilding the live controls each time.
const HUDVIEW09b=new WeakMap(),HUDCOL09b=['red','vio','grn'];
function hudHTML09b(el,html){
 let state=HUDVIEW09b.get(el);
 if(state&&state.html===html&&state.first===el.firstChild&&state.len===el.childNodes.length)return false;
 if(!state){state={};HUDVIEW09b.set(el,state);}
 el.innerHTML=html;state.html=html;state.first=el.firstChild;state.len=el.childNodes.length;
 return true;
}
function hudText09b(el,v){if(el&&el.textContent!==v)el.textContent=v;}
function hudLabel09b(el,v){if(el&&el._label09b!==v){el._label09b=v;el.setAttribute('aria-label',v);}}
function refreshSkillBtns(){try{autoLoad();}catch(e){}hud09RememberSkills(P);
 for(let i=0;i<5;i++){const b=$('#s'+i);if(!b)continue;
  if(hudHTML09b(b,skillBtnHTML(i))){HC['#s'+i+' .cdbackground']=null;HC['#s'+i+' .ctt']=null;}
  b.classList.toggle('empty',!P.load[i]);
  hudLabel09b(b,SKILLS[P.load[i]]?.n||T16('Boş beceri yuvası ','Empty skill slot ')+(i+1));
  const c=P.load[i]&&SKILLS[P.load[i]]&&SKILLS[P.load[i]].el,ec=c?ELC[c]:'#f0d9b0';
  if(b.style.getPropertyValue('--ec')!==ec)b.style.setProperty('--ec',ec);
  const color=HMODE==='mob'&&i>0?(c==='cold'?'vio':c==='light'?'grn':'red'):'';
  for(const k of HUDCOL09b)b.classList.toggle(k,k===color);
 }
 hudText09b($('#sR .k'),padKey(5));hudText09b($('#sT .k'),padKey(6));
 const glyph=hudPadGlyph09b(),fk=glyph?['L1','L2','oto','oto']:(HMODE==='mob'?['','','','']:[hudKey09b('KeyQ','Q'),hudKey09b('KeyE','E'),'oto','oto']);for(let i=0;i<4;i++)hudText09b($('#f'+i+' .k'),fk[i]);
 hudLabel09b($('#f0'),T16('Can iksiri','Health flask'));hudLabel09b($('#f1'),T16('Kaynak iksiri','Resource flask'));
 hudText09b($('#bInv .k'),glyph||HMODE==='mob'?'':hudKey09b('KeyI','I'));
 hudText09b($('#bSk .k'),glyph||HMODE==='mob'?'':hudKey09b('KeyK','K'));
 hudText09b($('#bPas .k'),glyph||HMODE==='mob'?'':hudKey09b('KeyP','P'));
 const ic=$('#pIco');if(ic&&P){
  hudHTML09b(ic,EMBLEM[P.cls]||'');
  const v=CLASSES[P.cls]?CLASSES[P.cls].rc:'#f3c070',state=HUDVIEW09b.get(ic);
  if(state.color!==v||state.inline!==ic.style.color){ic.style.color=v;state.color=v;state.inline=ic.style.color;}
 }}


const HGBAR={'#oH':['#hgbH','#mbH'],'#oM':['#hgbM','#mbM']};
function orbSet(id,f,prev){const o=$(id);if(!o)return;const v=clamp(f,0,1);const k=id+'f';const old=HC[k];if(old!==undefined&&Math.abs(old-v)<.002)return;HC[k]=v;{const lv=v.toFixed(4);o.style.setProperty('--hg-lv',lv);for(const q of (HGBAR[id]||[])){const e=$(q);if(e)e.style.setProperty('--hg-lv',lv);}}
 if(old!==undefined){
  const fx=v<old-.04?'hit':v>old+.03?'gain':'';
  if(fx){
   if(!o.classList.contains(fx))o.classList.add(fx);
   else{o.classList.remove(fx);requestAnimationFrame(()=>o.classList.add(fx));}
  }
 }}
function fmtN(n){n=Math.max(0,Math.floor(n));return n>=10000?(n/1000).toFixed(n>=100000?0:1)+'k':''+n;}
/* Süre ve doluluk değiştiğinde simgeleri ve görselleri yeniden oluşturma. */
function buffSlot09(row,index,name,col,t,mx){
 let node=row.children[index];
 if(!node){
  node=document.createElement('div');node.className='bf';
  node.innerHTML='<img alt=""><i></i><u></u><b></b><span></span>';
  node.firstChild.src=HUDIMG.FB;row.appendChild(node);
 }
 if(node._name!==name||node._col!==col){
  node._name=name;node._col=col;node.style.setProperty('--c',col);
  node.children[1].textContent=name.slice(0,1);node.lastChild.textContent=name;
 }
 const h=mx?Math.round((1-t/mx)*100):0;
 if(node._h!==h){node._h=h;node.children[2].style.height=h+'%';}
 const sec=t>=60?Math.floor(t):Math.ceil(t),minutes=t>=60;
 if(node._sec!==sec||node._minutes!==minutes){
  node._sec=sec;node._minutes=minutes;
  node.children[3].textContent=minutes?Math.floor(t/60)+':'+String(sec%60).padStart(2,'0'):'0:'+String(sec).padStart(2,'0');
 }
}
function hud(dt){if(P&&P.load&&(hud09SkillsChanged(P)||!($('#s0')||{}).firstChild))refreshSkillBtns();
 const hpFrac=ST.maxHp>0?P.hp/ST.maxHp:0,visibleWarning=hpFrac<.35&&!P.dead;
 const hpLabel=fmtN(Math.ceil(P.hp)),hpPct=Math.max(hpFrac>0?1:0,Math.round(clamp(hpFrac,0,1)*100));
 orbSet('#oH',hpFrac);setT('#hpT',hpLabel);
 setT('#mbH span',visibleWarning?hpPct+'%':hpLabel);
 const mobileWarning=visibleWarning&&typeof HMODE!=='undefined'&&HMODE==='mob',critical=mobileWarning&&hpFrac<=.15;
 setT('#mbH em',critical?T16('KRİTİK','CRITICAL'):visibleWarning?T16('CAN AZ','LOW HP'):T16('CAN','LIFE'));
 if(mobileWarning||HC['#hpAlert582t'])setT('#hpAlert582',mobileWarning?(critical?T16('Can kritik seviyede.','Health is critical.'):T16('Can az.','Health is low.')):'');
 const lifeBar=$('#mbH');
 lifeBar.classList.toggle('uyari395',visibleWarning);lifeBar.classList.toggle('critical582',critical);
 const low=P.hp<ST.maxHp*.3&&!P.dead;$('#oH').classList.toggle('low',low);$('#mbH').classList.toggle('low',low);$('#oH').classList.toggle('heal',P.hot>0);
 setS('#esR','--e',ST.maxEs?(P.es/ST.maxEs).toFixed(3):'0');setS('#esR','display',ST.maxEs?'block':'none');
 const mf=ST.maxMp?P.mp/ST.maxMp:0;orbSet('#oM',mf);const value=ST.bloodMagic?T16('Kan','Blood'):fmtN(P.mp);
 const resource=ST.bloodMagic?T16('BÜYÜ','MAGIC'):hud09Resource(CLASSES[P.cls]?.res||'Mana');
 setT('#mpT',value);setT('#mbM span',value);setT('#mpL',resource);setT('#mbM em',resource);
 $('#oM').classList.toggle('heal',P.mot>0);
 if(CLASSES[P.cls]&&HC.orbCls!==P.cls){HC.orbCls=P.cls;$('#oM').style.setProperty('--rc',CLASSES[P.cls].rc);}
 if(P.streak>=5){setS('#streak','display','block');setT('#streakN','x'+P.streak);setS('#streakT','width',(P.streakT/3.2*100).toFixed(0)+'%');}else setS('#streak','display','none');
 $('#bMnt').classList.toggle('on',!!P.riding);setS('#bMnt','opacity',P.mount?'1':'.35');
 setT('#lvC',CLASSES[P.cls]?CLASSES[P.cls].n:'');setH('#lvN',hud09Hero(P));$('#plate').classList.toggle('god',(P.ilah||0)>0);$('#plate').classList.toggle('mythic',!!P.mythic);const xf=(P.lvl>=100?(P.ilah>=9?100:(P.ixp||0)/ilahNeed()*100):P.xp/xpNeed(P.lvl)*100).toFixed(1)+'%';setS('#xpF','width',xf);setS('#pXp i','width',xf);setT('#lvT',P.lvl);setT('#lvS',Z?Z.name:'');setT('#gold',fmtN(P.gold));setT('#pxy',Math.round(P.x)+','+Math.round(P.z)+'  ');
 setS('#lowhp','opacity',low?(.5+Math.sin(T*6)*.3).toFixed(2):'0');
 if(low){HC.beat=(HC.beat||0)-dt;if(HC.beat<=0){HC.beat=.9;sfx('beat');}}
 for(let i=0;i<5;i++){const key=P.load[i];if(!key)continue;const cd=P.cds[key]||0,mx=P.cdMax[key]||1;const f=cd>0?cd/mx:0;const el=$('#s'+i);
  if(i===0&&el){
   const kind=SKILLS[key]?.a,arc=kind==='arc',ranged=kind==='proj';
   const count=arc&&hasM('combo4')?4:3;
   const step=P.comboT>0&&!P.dead&&(arc||ranged)?1+(arc?P.combo:P.pc)||0:0;
   const state=step>0?step+'-'+count:'';
   if(el.dataset.chain!==state)el.dataset.chain=state;
  }
  const was=HC['rd'+i];HC['rd'+i]=cd>0;if(was&&cd<=0){readyFlash09(el);sfx('ready');}
  setS('#s'+i,'--hg-lv',f.toFixed(2));setS('#s'+i+' .cd','background',f>0?`conic-gradient(from 0deg,rgba(255,200,120,.0) 0,rgba(0,0,0,.72) 0 ${(f*360).toFixed(0)}deg,transparent 0)`:'none');setT('#s'+i+' .ct',cd>0?(cd>=3?Math.ceil(cd):(Math.ceil(cd*10)/10).toFixed(1)):'');
  const c=SKILLS[key].cost*ST.costMul;const ok=ST.bloodMagic?P.hp>c*1.2:P.mp>=c;if(el.classList.contains('no')===ok)el.classList.toggle('no',!ok);}
 setS('#sR','--hg-lv',Math.min(1,P.rollCd/.6).toFixed(2));setS('#sR .cd','background',P.rollCd>0?`conic-gradient(rgba(0,0,0,.66) ${(P.rollCd/.6*360).toFixed(0)}deg,transparent 0)`:'none');
 const tpOff=Z&&Z.kind==='town'&&!DZ;const st=$('#sT');if(st.disabled!==!!tpOff)st.disabled=!!tpOff;{const _t=Z&&Z.kind==='town'?(DZ?T16('Zindana dön','Return to dungeon'):T16('Portal','Portal')):T16('Kasabaya portal','Town portal');if(st.title!==_t)st.title=_t;hudLabel09b(st,_t);}
 for(let i=0;i<2;i++){setS('#f'+i,'--f',(P.fl[i]/P.flMax).toFixed(3));setT('#f'+i+' b',P.fl[i]);const e=$('#f'+i);if(e.classList.contains('out')!==(P.fl[i]<1))e.classList.toggle('out',P.fl[i]<1);}
 for(let i=0;i<2;i++){const c=P.charms[i],ok=i<ST.charm&&c;setS('#f'+(i+2),'--f',ok?P.charmCh[i].toFixed(3):'0');setT('#f'+(i+2)+' b',ok?c.name.slice(0,2):'');const e=$('#f'+(i+2));{const _t=ok?c.name:(i<ST.charm?'Boş tılsım yuvası':'Kilitli');if(e.title!==_t)e.title=_t;}e.classList.toggle('out',!ok);}
 {const n=partyN();$('#bNet').classList.toggle('on',n>1);setT('#netN',n>1?n:'');}
 $('#bPas').classList.toggle('glow',P.treePts>0||(P.ascPts>0&&P.acts>0));
 const buffRow=$('#buffs');let buffN=0;
 if(buffRow){
 for(const k in P.buff){if(P.buff[k]>0){const n=P.buffN[k]||{n:k,c:'#ddd'};HC['bmx'+k]=Math.max(HC['bmx'+k]||0,P.buff[k]);buffSlot09(buffRow,buffN++,n.n,n.c,P.buff[k],HC['bmx'+k]);}else HC['bmx'+k]=0;}
 if(P.ail.chill>0)buffSlot09(buffRow,buffN++,'Soğuk','#8fe0ff',P.ail.chill);if(P.ail.frozen>0)buffSlot09(buffRow,buffN++,'Donmuş','#8fe0ff',P.ail.frozen);if(P.ail.ign>0)buffSlot09(buffRow,buffN++,'Tutuşma','#ff9a4a',P.ail.ign);if(P.ail.shock>0)buffSlot09(buffRow,buffN++,'Şok','#f0e070',P.ail.shock);
 while(buffRow.childElementCount>buffN)buffRow.lastElementChild.remove();
 }
 const lord=!P.dead&&Z?.lordArena?Z.lord?.e:null,columns=lord?lordPillars46(lord):0;
 // Boss HUD'u paint-containment kullanır. Metni dışarı kaydırma; aktif fazda
 // mevcut satırı göstergelerin altına al ve boşalan 14 px'i isim altında tut.
 const dock=columns>0;
 if(dock!==!!HC.lordPillarDock46){
  const aff=$('#bbA'),head=$('#bbN');
  if(aff&&head&&aff.parentNode===head.parentNode){
   HC.lordPillarDock46=dock;
   if(dock)head.parentNode.appendChild(aff);else head.after(aff);
   setS('#bbN','paddingBottom',dock?'14px':'');
   setS('#bbA','marginTop',dock?'4px':'');
  }
 }
 let tg=!P.dead&&columns?lord:!P.dead&&Z?.bossE&&!Z.bossE.dead&&!Z.bossE.gone&&!Z.bossE.ally?Z.bossE:null;if(!tg&&!P.dead&&Z){let bd=9;for(const e of Z.enemies)if(!e.dead&&!e.gone&&!e.ally&&!e.hidden&&(e.rar>=2)&&e.aggro){const d=dist(e.x,e.z,P.x,P.z);if(d<bd){bd=d;tg=e;}}}
 if(tg){setS('#bb','display','block');$('#bb').classList.toggle('boss',tg.rar===3);setH('#bbN',hud09BossName(tg));setH('#bbA',columns?'<span style="display:inline-block;padding:0 5px;border-radius:2px;background:#171412ed;color:#f6e6c7;font:700 11px/14px var(--fb76),sans-serif">'+T16('Mühür sütunlarını yık','Break the seal pillars')+' · '+(lord.bm.pil.length-columns)+'/'+lord.bm.pil.length+'</span>':hud09BossAff(tg));
  const hp=Number.isFinite(tg.hp)&&Number.isFinite(tg.max)&&tg.max>0?clamp(tg.hp/tg.max,0,1):0,hf=(hp*100).toFixed(1)+'%';setS('#bbH','width',hf);HC.bbg=Math.max(parseFloat(hf),(Number.isFinite(HC.bbg)?HC.bbg:100)-dt*18);if(HC.bbt!==tg){HC.bbt=tg;HC.bbg=parseFloat(hf);}setS('#bbG','width',HC.bbg.toFixed(1)+'%');setS('#bbS','width',(clamp(Number.isFinite(tg.ail?.stunB)?tg.ail.stunB:0,0,1)*100).toFixed(1)+'%');}else{HC.bbt=null;setS('#bb','display','none');}
 const it=nearestInter();if(it&&it.label){setT('#ctx',it.label);setS('#ctx','display','block');}else setS('#ctx','display','none');
}
/* Aynı parıltıyı iki eş keyframe adıyla yeniden başlat: normal
   karede layout okuması gerekmez. Aynı oyun karesinde art arda
   yeniden tetiklenirse eski yolu koru (stil henüz işlenmemiş olabilir). */
function readyFlash09(el){
 if(el._readyT09===T){el.classList.remove('ready');void el.offsetWidth;el.classList.add('ready');}
 else if(el.classList.contains('ready'))el.classList.toggle('ready-alt09',!el.classList.contains('ready-alt09'));
 else{el.classList.remove('ready-alt09');el.classList.add('ready');}
 el._readyT09=T;
}
/* flask / orb feedback */
function flaskFx(i){const e=$('#f'+i);if(!e)return;e.classList.remove('drink');void e.offsetWidth;e.classList.add('drink');const o=$(i?'#oM':'#oH');o.classList.remove('gain');void o.offsetWidth;o.classList.add('gain');
 const r1=e.getBoundingClientRect(),r2=o.getBoundingClientRect();for(let k=0;k<7;k++){const d=document.createElement('i');d.className='fsp '+(i?'m':'h');d.style.left=(r1.left+r1.width/2)+'px';d.style.top=(r1.top+r1.height*.35)+'px';
  d.style.setProperty('--dx',(r2.left+r2.width*(.3+Math.random()*.4)-r1.left-r1.width/2)+'px');d.style.setProperty('--dy',(r2.top+r2.height*(.35+Math.random()*.4)-r1.top-r1.height*.35)+'px');d.style.animationDelay=(k*.045)+'s';document.body.appendChild(d);setTimeout(()=>d.remove(),900);}}
/* minimap (circular, inside the thorn ring) */
const mmc=$('#mm').getContext('2d');let mmT=0,mmBg275=null,mmShade275=null;
function drawMap(){if(!Z)return;const W=Z.W,H=Z.H,cw=200,s=Math.min(cw/30,4.2)*(cam.zoom>1.1?.8:1),ox=cw/2-P.x*s,oy=cw/2-P.z*s;
 /* 700: zemin ve kenar karartması bir kez boyanıp görüntü olarak basılır */
 if(!mmBg275){const dg=(r,a,b)=>{const c=document.createElement('canvas');c.width=c.height=cw;const x=c.getContext('2d'),g=x.createRadialGradient(100,100,r,100,100,100);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,cw,cw);return c;};mmBg275=dg(10,'#1a130d','#050302');mmShade275=dg(70,'rgba(0,0,0,0)','rgba(0,0,0,.75)');}
 mmc.drawImage(mmBg275,0,0);
 const x0=Math.max(0,Math.floor(P.x-cw/2/s)),x1=Math.min(W,Math.ceil(P.x+cw/2/s)),y0=Math.max(0,Math.floor(P.z-cw/2/s)),y1=Math.min(H,Math.ceil(P.z+cw/2/s));
 /* 700: zemin karoları ayrı tuvalde birikir (karo başına 4 px); yalnız yeni görülen ya da değişen karo çizilir, her çağrıda tek görüntü basılır */
 let L=Z.mm700;if(!L||L.g!==Z.grid||L.a!==Z.act){const c=document.createElement('canvas');c.width=W*4;c.height=H*4;L=Z.mm700={c,x:c.getContext('2d'),d:new Uint8Array(W*H),g:Z.grid,a:Z.act};}
 const accent=Z.act===2?'rgba(255,90,20,.7)':'rgba(40,160,150,.7)',D=L.d,sn=Z.seen,gr=Z.grid;
 let tileStyle=0;for(let y=y0;y<y1;y++)for(let x=x0,k=y*W+x0;x<x1;x++,k++){const c=gr[k],v=!sn[k]?0:c===0?1:c===2?2:0;if(D[k]===v)continue;D[k]=v;L.x.clearRect(x*4,y*4,4,4);if(v){if(v!==tileStyle){L.x.fillStyle=v===1?'rgba(190,172,142,.82)':accent;tileStyle=v;}L.x.fillRect(x*4,y*4,4,4);}}
 if(x1>x0&&y1>y0)mmc.drawImage(L.c,x0*4,y0*4,(x1-x0)*4,(y1-y0)*4,ox+x0*s,oy+y0*s,(x1-x0)*s,(y1-y0)*s);
 mmc.strokeStyle='rgba(20,12,6,.9)';mmc.lineWidth=1;
 // A transformed/composited/shadowed canvas can paint outside the ordinary marker bound.
 const clipCanvas=mmc.globalCompositeOperation==='source-over'&&!mmc.shadowBlur&&!mmc.shadowOffsetX&&!mmc.shadowOffsetY&&(mmc.filter==='none'||mmc.filter===undefined)&&typeof mmc.getTransform==='function'&&mmc.getTransform().isIdentity;
 const clipMarks=clipCanvas&&Z.inter.length>=12;
 for(const it of Z.inter){if(it.used||it.hidden||it.well21)continue;if(!Number.isFinite(it.x)||!Number.isFinite(it.z)||it.x<0||it.z<0||it.x>=W||it.z>=H)continue;const k=Math.floor(it.z)*W+Math.floor(it.x);if(!Z.seen[k])continue;const X=ox+it.x*s,Y=oy+it.z*s;mmc.fillStyle=Z.lord&&lordExitBlocked46(Z,it)?'#8d7166':it.kind==='portal'||it.kind==='bossexit'?'#e6d8bd':it.kind==='shrine'?'#ffe080':it.kind==='breach'?'#c060ff':it.kind==='cchest'?'#ff3030':'#f1c15a';
  if(clipMarks&&(X< -8||Y< -8||X>mmc.canvas.width+8||Y>mmc.canvas.height+8)&&Number.isFinite(X)&&Number.isFinite(Y))continue;
  mmc.save();mmc.translate(X,Y);mmc.rotate(Math.PI/4);mmc.fillRect(-3.5,-3.5,7,7);mmc.strokeRect(-3.5,-3.5,7,7);mmc.restore();}
 // Reject the distant square first, retain the exact circular cutoff for nearby dots.
 for(const e of Z.enemies)if(!e.dead&&Math.abs(e.x-P.x)<18&&Math.abs(e.z-P.z)<18&&dist(e.x,e.z,P.x,P.z)<18){mmc.fillStyle=e.rar===3?'#ff8a24':e.rar===2?'#ffef6a':e.rar===1?'#8f8fff':'#d04030';const r=e.rar>=2?3.2:2;mmc.beginPath();mmc.arc(ox+e.x*s,oy+e.z*s,r,0,7);mmc.fill();}
 if(Z.allies)for(const a of Z.allies)if(!a.dead){const X=ox+a.x*s,Y=oy+a.z*s;if(clipCanvas&&(X< -2||X>mmc.canvas.width+2||Y< -2||Y>mmc.canvas.height+2))continue;mmc.fillStyle='#7fe0a0';mmc.fillRect(X-1.5,Y-1.5,3,3);}
 try{mmParty(ox,oy,s);}catch(e){}try{mmX(ox,oy,s);}catch(e){}
 mmc.save();mmc.translate(100,100);mmc.rotate(-P.face+Math.PI);mmc.fillStyle='#fff4d8';mmc.strokeStyle='#000';mmc.beginPath();mmc.moveTo(0,-7);mmc.lineTo(5,6);mmc.lineTo(0,3);mmc.lineTo(-5,6);mmc.closePath();mmc.fill();mmc.stroke();mmc.restore();
 mmc.drawImage(mmShade275,0,0);}
