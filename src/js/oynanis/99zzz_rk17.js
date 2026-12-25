/* ================= RK17 · Derinlik rekabeti + Geçit Taşı sekmeleri + çözünürlük bütçesi =================
   Rekabet: her zindan katında Derinlik Puanı (DP) = mahzen derinliği × dünya kademesi çarpanı. Haftalık ve tüm zamanların en iyisi,
   rütbe (Bakır → Kül Lordu), yeni rekorda afiş + ses + ışık halkası; haftalık arkadaş tablosu (Kül Kuyusu tablosuyla aynı MQTT yolu, ayrı konu).
   Minimap üstünde saydam satır: "Kademe II · Bölge · Mahzen 7 · 140 DP".
   Geçit Taşı paneli: Geçit | Dünya Kademesi | Rekabet sekmeleri (Kademe Sunağı da çalışmaya devam eder).
   60 FPS: büyük ekranlarda (iPad, 4K PC) iç çözünürlük piksel bütçesiyle sınırlanır; tüm işler saniyede bir ya da olayla. */
const RK17={mult:t=>1+t*.75,ranks:[[0,'Bakır','#b87a4a'],[100,'Tunç','#c8945a'],[300,'Gümüş','#d8dce8'],[700,'Altın','#ffd070'],[1500,'Elmas','#8fe8ff'],[3000,'Kül Lordu','#ff7040']],
 pix:{high:3.7e6,mid:1.6e6,low:1.0e6},lbMs:60000};
PERSIST.push('dp17');
function dpX17(){if(!P)return null;const w='w'+weekNo();P.dp17=P.dp17||{w,best:0,all:0,f:0,t:0};if(P.dp17.w!==w){P.dp17.w=w;P.dp17.best=0;delete P.dp17.wf;delete P.dp17.wt;}return P.dp17;}
function dpOf17(z){if(!z||z.kind!=='dungeon'||!z.floor)return 0;return Math.round(z.floor*RK17.mult(P.tier||0)*10);}
function rank17(s){let r=RK17.ranks[0];for(const x of RK17.ranks)if(s>=x[0])r=x;return r;}
function mahzen17(z,sh){if(!z)return'';if(z.kind==='town')return'Kül Kalesi';if(z.kind!=='dungeon'||z.an)return z.name||'';/* z.an: 1103'ün anlatılan gecesi */const a=!sh&&ACTS&&ACTS[z.act]?ACTS[z.act].n:'';return `${a?a+' · ':''}Mahzen ${((z.floor-1)%50)+1}`;}
function tierN17(){try{return (TIERS[P.tier||0].n||'').split('·')[0].trim();}catch(e){return'';}}
/* yeni kat → puan, rekor */
const DP17={lb:0};
function dpCheck17(z){try{if(!z||z.kind!=='dungeon'||(NET&&NET.on&&!NET.host)||z.kuyu)return;const D=dpX17(),s=dpOf17(z);if(s<=D.best)return;const first=!D.all&&z.floor===1,r0=rank17(D.all);D.best=s;D.wf=z.floor;D.wt=P.tier||0;
 if(s>D.all){D.all=s;D.f=z.floor;D.t=P.tier||0;const r1=rank17(D.all);
  if(!first){if(r1!==r0){banner('Yeni Rütbe: '+r1[1],`${s} Derinlik Puanı`);try{sfx('drop4');}catch(e){}}
  else{banner('Yeni Derinlik Rekoru',`${s} DP · ${mahzen17(z)} · Kademe ${tierN17()}`);try{sfx('streak');}catch(e){}}
  try{flashFx(P.x,1,P.z,parseInt(r1[2].slice(1),16),3.2,.6);shake(.25);}catch(e){}}}
 else msg(`<b style="color:#ffd070">Haftalık rekor</b> · ${s} DP`);
 const now=Date.now();if(now-DP17.lb>RK17.lbMs){DP17.lb=now;dpPush17(s);}try{save();}catch(e){}}catch(e){}}
{const _sz=switchZone;switchZone=function(z){const r=_sz.apply(this,arguments);try{if(z?.kind==='dungeon'){const owner=P;setTimeout(()=>{if(MODE==='play'&&Z===z&&P===owner)dpCheck17(z);},1200);}}catch(e){}return r;};}
/* haftalık tablo (MQTT, sunucusuz; kul kuyusu tablosuyla aynı yol, ayrı konu) */
const DPLB17={rows:[],busy:false,t:0};
function dpTopic17(){return'kulmahzeni/v1/dp/'+weekNo()+'/';}
async function dpPush17(s){if(NET.room||typeof mqConnect!=='function'||!P.lbid)return;try{await mqConnect();MQ.onmsg=()=>{};const D=dpX17();const t=dpTopic17()+P.lbid,pl=JSON.stringify({n:P.name,c:P.cls,s,f:D.f,t:D.t,sf:D.best===s?D.wf:undefined,st:D.best===s?D.wt:undefined,l:P.lvl,a:D.all,ic:(P.dp18||{}).ic||0,th:(P.dp18||{}).th||0});
 const tb=mqStr(t),pb=_te.encode(pl);const body=new Uint8Array(tb.length+pb.length);body.set(tb,0);body.set(pb,tb.length);mqSend(mqPkt(0x31|1,body));setTimeout(mqClose,800);}catch(e){}}
async function dpFetch17(){if(DPLB17.busy)return;if(NET.room){msg('Odadayken tablo yenilenmez');return;}DPLB17.busy=true;renderPanel();const rows={};
 try{await mqConnect();MQ.onmsg=(t,pl)=>{try{rows[t]=JSON.parse(pl);}catch(e){}};mqSub(dpTopic17()+'+');await new Promise(r=>setTimeout(r,2200));mqClose();DPLB17.rows=Object.values(rows).sort((a,b)=>b.s-a.s).slice(0,20);DPLB17.t=Date.now();}catch(e){}
 DPLB17.busy=false;renderPanel();}
/* minimap üstü satır: saniyede bir, yalnız değişince yazılır */
const ML17={t:0,s:'',el:null,pos:''};
XTICK.push(()=>{const now=performance.now();if(now<ML17.t||!P||MODE!=='play')return;ML17.t=now+1000;
 if(!ML17.el){ML17.el=document.createElement('div');ML17.el.id='ml17';document.body.appendChild(ML17.el);}
 const D=dpX17(),rk=rank17(D?D.all:0),s=dpOf17(Z);const t=`${typeof mlIc18==='function'?mlIc18():`<i style="color:${rk[2]}">◆</i>`}<span class="k17"> Kademe ${tierN17()}</span><span class="z17"> · ${mahzen17(Z,VP03.w<1000)}${s?` · <b>${s} DP</b>`:''}</span>${typeof ml18==='function'?ml18():''}`;/* N01: kademe ayrı rozet (tasarım), bölge/DP ince yazı */
 if(t!==ML17.s){ML17.s=t;ML17.el.innerHTML=t;}
 // HUD 141 positions this line in CSS. Only legacy layouts need a measured offset.
 if(document.body.classList.contains('hud-mob')||document.body.classList.contains('hud-pc')){
  if(!ML17.fixed){ML17.fixed=true;ML17.pos='';ML17.el.style.display='block';document.body.classList.add('ml17');}
  return;
 }
 ML17.fixed=false;
 const m=document.getElementById('mmw');if(m){const r=m.getBoundingClientRect();const p=r.width?`${Math.round(innerWidth-r.right)},${Math.round(r.width)},${Math.round(r.top)},${Math.round(r.bottom)}`:'';
  if(p!==ML17.pos){ML17.pos=p;if(!r.width){ML17.el.style.display='none';}else{ML17.el.style.display='block';ML17.el.style.right=Math.max(4,innerWidth-r.right)+'px';ML17.el.style.maxWidth=Math.min(innerWidth-110,Math.max(215,r.width+40))+'px';
   if(r.top>18){ML17.el.style.top='';ML17.el.style.bottom=(innerHeight-r.top+2)+'px';}else{ML17.el.style.bottom='';ML17.el.style.top=Math.max(1,r.top-1)+'px';}document.body.classList.add('ml17');}}}});
/* Geçit Taşı: Geçit | Dünya Kademesi | Rekabet */
function rkHTML17(){const D=dpX17(),rk=rank17(D.all),nx=RK17.ranks[RK17.ranks.indexOf(rk)+1];
 let h=`<div class="rk17"><div class="rkh"><span class="rkb" style="--c:${rk[2]}">◆</span><div><b style="color:${rk[2]}">${rk[1]}</b><small>Tüm zamanlar <b>${D.all} DP</b>${nx?` · ${nx[1]} için ${nx[0]}`:''}</small><small>Bu hafta <b>${D.best} DP</b> · en derin kat ${D.f||'-'} (Kademe ${D.t!=null?(TIERS[D.t]||{n:''}).n.split('·')[0].trim():'-'})</small></div></div>
 <p>Puan = mahzen derinliği × dünya kademesi çarpanı (I ×1 · II ×1,75 · III ×2,5 · IV ×3,25). Daha derin ve daha zor = daha çok puan. Tablo her hafta sıfırlanır.</p>
 <div class="row"><button class="btn pri" data-rk17="f">${DPLB17.busy?'Yükleniyor…':'Haftalık tabloyu yenile'}</button></div><div class="rkl">`;
 h+=DPLB17.rows.length?DPLB17.rows.map((r,i)=>{const k=rank17(r.s);return `<div class="${r.n===P.name?'me':''}"><span>${i+1}.</span><i style="color:${k[2]}">◆</i><b>${esc(r.n||'?')}</b><small>${CLASSES[r.c]?CLASSES[r.c].n:''} · Sv ${r.l||'?'} · kat ${r.f||'?'} · K${(r.t||0)+1}</small><em>${r.s}</em></div>`;}).join(''):'<small>Tabloyu yenile; arkadaşların bu hafta indikçe burada görünür.</small>';
 return h+'</div></div>';}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rk17]');if(!b)return;e.stopPropagation();if(b.dataset.rk17==='f')dpFetch17();},true);
{const _rp=renderPanel;renderPanel=function(){if(!(PANEL==='npc'&&NPCK==='wp'))return _rp.apply(this,arguments);
 const tab=PTAB==='wt'||PTAB==='rk'?PTAB:'g';let r;
 if(tab==='wt'){NPCK='tier';try{r=_rp.apply(this,arguments);}finally{NPCK='wp';}}else r=_rp.apply(this,arguments);
 try{$('#pTitle').textContent=T16('Kül Kuyusu','Ash Well');const T=[['g',T16('İniş','Descend')],['wt',T16('Dünya Kademesi','World Tier')],['rk',T16('Rekabet','Competition')]];const pt=$('#pTabs');
  pt.innerHTML=T.map(([k,n])=>`<button class="tab${tab===k?' on':''}" data-tab="${k}">${n}</button>`).join('');
  pt.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{PTAB=b.dataset.tab==='g'?null:b.dataset.tab;SEL=null;sfx('ui_tab');renderPanel();});
  if(tab==='rk'){const B=$('#pBody');if(B)B.innerHTML=rkHTML17();}
  if(tab==='g'&&P.maxFloor===1&&P.lvl===1&&!P.kills&&!P.dp17?.all){
   const B=$('#pBody'),start=B?.querySelector('[data-wp="1"]');
   if(start){
    const section=document.createElement('section'),hint=document.createElement('p');
    section.className='firstWell234';hint.textContent=T16('Giriş katı. İlerledikçe kontrol noktaları burada açılır.','The entrance floor. Checkpoints will appear here as you progress.');
    start.className='btn pri firstWellGo234';start.textContent=T16('İlk mahzene in','Enter the first crypt');start.title='';
    section.append(start,hint);B.replaceChildren(section);
   }
  }
 }catch(e){}return r;};}
/* 60 FPS: piksel bütçesi (büyük ekranlarda iç çözünürlük) */
{const _db=dprBase10;dprBase10=function(){const v=_db.apply(this,arguments);try{const px=Math.max(1,innerWidth*innerHeight),B=HIGH?RK17.pix.high:MID?RK17.pix.mid:RK17.pix.low;return Math.max(.75,Math.min(v,Math.sqrt(B/px)));}catch(e){return v;}};}
try{setTimeout(()=>{try{fgApply();}catch(e){}},500);}catch(e){}
/* iPad/iPhone Safari: tam ekrandaki "X" katmanı Safari'nin kendi arayüzü (sayfa kapatamaz); kumandalı oyunda kalıcı çözüm Ana Ekrana Ekle → çerçevesiz uygulama.
   iPad'de de bir kez hatırlat (fix16 yalnız iPhone'da hatırlatıyordu). */
setTimeout(()=>{try{const ipad=/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1||/iPad/.test(navigator.userAgent);
 const sa=navigator.standalone||matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches;
 if(ipad&&!sa&&!localStorage.getItem('km_a2hs17')){localStorage.setItem('km_a2hs17','1');msg('Safari tam ekranındaki <b>✕</b> düğmesini oyun kapatamaz. Kumandayla kesintisiz oynamak için: Paylaş → <b>Ana Ekrana Ekle</b>, oyunu oradan aç.');}}catch(e){}},9000);
