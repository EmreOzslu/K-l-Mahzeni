/* 963 · Kale Rehberi: sık kullanılan gerçek kale hizmetlerini bul. Menü kartı,
   native yürüyüş, yaklaşınca native etkileşim; ışınlanma, harita/kapı açma yok. */
const KALE963=(()=>{
 const t=(a,b)=>T16(a,b),off=/(?:^|[?&])c963=0(?:&|$)/.test(location.search);
 // Actual interactive object key; no fabricated place or NPC.
 const DEF=[
  ['wp','well','Kül Kuyusu','Ash Well','Mahzen girişi, kontrol noktaları ve kademe','Descent, checkpoints and world tier'],
  ['stash','store','Sandık','Stash','Eşyanı sakla veya çantana al','Store or retrieve gear'],
  ['npc:smith','craft','Demirci','Blacksmith','Söküm, satış, üretim ve tavlama','Salvage, sell, craft and temper'],
  ['npc:alch','craft','Simyacı','Alchemist','Küre takası, iksir ve destek taşı','Currency exchange, flasks and supports'],
  ['xs_forge','craft','Dökümhane','Forge','Eşyayı yükselt ve erit','Upgrade and fuse equipment'],
  ['xs_ench','craft','Efsun Masası','Enchanting Table','Eşya özellikleri','Gear modifiers'],
  ['npc:occ','craft','Okültist','Occultist','Güç Kodeksi ve öz işleme','Power codex and imprints'],
  ['xs_rune','craft','Rün Sunağı','Rune Altar','Rün işle ve birleştir','Craft and fuse runes'],
  ['xs_filt','store','Ganimet Filtresi','Loot Filter','Yerde gösterilen ganimetleri düzenle','Manage ground loot visibility'],
  ['xs_board','adventure','Görev Panosu','Quest Board','Kale görevlerini incele','Review keep quests'],
  ['xs_tav','adventure','Taverna','Tavern','Yoldaşlar','Companions'],
  ['npc:stab','adventure','Ahır','Stable','Binekler','Mounts'],
  ['xs_ward','store','Gardırop','Wardrobe','Kostüm ve görünüş','Costumes and appearance'],
  ['xs_town','adventure','Kale Ustası','Keep Master','Kale gelişimi','Keep development'],
  ['device','well','Harita Cihazı','Map Device','Atlas ve geçit taşları','Atlas and waystones']
 ];
 const groups=[['well','İniş','Descent'],['craft','Üretim ve ticaret','Craft & trade'],['store','Çanta ve görünüş','Storage & appearance'],['adventure','Maceraya hazırlık','Adventure preparation']];
 const valid=(z,it)=>!!it&&!it.hidden&&!it.used&&typeof it.act==='function'&&Number.isFinite(it.x)&&Number.isFinite(it.z)&&it.x>=0&&it.x<z.W&&it.z>=0&&it.z<z.H;
 function live(z,key){
  if(!z?.inter)return null;
  const s=key.split(':');return z.inter.find(it=>valid(z,it)&&(s.length===2?it.kind===s[0]&&it.npc===s[1]:it.kind===key))||null;
 }
 function gate(key,p){
  if(key==='device'&&!p.atlas)return t('Son bölge patronundan sonra','After the final region boss');
  if(key.startsWith('xs_')&&typeof gateLocked27==='function'&&gateLocked27('s:'+key.slice(3)))return t('Sv ','Lv ')+gateLv27('s:'+key.slice(3));
  return '';
 }
 function active(){return !off&&MODE==='play'&&P&&!P.dead&&Z===TOWN&&!IN27.on&&!SHIP176.active&&!(K21.desc&&K21.cage);}
 function near(it,p){
  if(!it)return false;
  if(it.well21)return wellNear21(p.x,p.z);
  const r=Math.max(1.2,(it.r||1.6)*.85);
  return Math.hypot(p.x-it.x,p.z-it.z)<r&&losClear(p.x,p.z,it.x,it.z);
 }
 function options(z,p,it,g){
  if(!g||!it)return [];
  const isWell=!!it.well21,r=isWell?7:Math.max(1.2,(it.r||1.6)*.85),cx=isWell?K21.cx:it.x,cz=isWell?K21.cz:it.z,out=[];
  for(let y=Math.max(0,Math.floor(cz-r-1));y<Math.min(z.H,Math.ceil(cz+r+1));y++)for(let x=Math.max(0,Math.floor(cx-r-1));x<Math.min(z.W,Math.ceil(cx+r+1));x++){
   const k=y*z.W+x;if(g.d[k]<0||!cartCell854(z,x,y)||blocked(x+.5,y+.5,.32))continue;
   const pos={x:x+.5,z:y+.5};if(!near(it,pos))continue;
   // Native mover accepts waypoints within 0.32m. Only choose approaches
   // where the full arrival band stays within native interaction range/LOS.
   let margin=true;for(let q=0;q<8;q++){const a=q*Math.PI/4;
    if(!near(it,{x:pos.x+.36*Math.cos(a),z:pos.z+.36*Math.sin(a)})){margin=false;break;}
   }if(!margin)continue;
   out.push({k,score:g.d[k]+.08*Math.hypot(pos.x-it.x,pos.z-it.z)});
  }
  return out.sort((a,b)=>a.score-b.score||a.k-b.k);
 }
 function route(z,p,it,g=cartGraph854(z,p.x,p.z)){
  if(!it||!g)return null;
  const choices=options(z,p,it,g);
  for(const opt of choices.slice(0,12)){
   const path=cartRoute854(g,opt.k,p.x,p.z);if(!path||path.distance<.2)continue;
   let x=p.x,y=p.z,ok=true;for(const q of path.points){if(!walkLine(x,y,q.x,q.z)){ok=false;break;}x=q.x;y=q.z;}
   if(ok)return path;
  }
  return null;
 }
 function catalog(z,p){
  // One read-only BFS on opening the panel. No repeated DOM/distance work each frame.
  const g=cartGraph854(z,p.x,p.z);
  return DEF.flatMap(([key,group,tr,en,d,e])=>{
   const it=live(z,key);if(!it)return [];
   const lock=gate(key,p),close=near(it,p),path=lock||close?null:route(z,p,it,g);
   return [{key,group,title:t(tr,en),desc:t(d,e),name:String(it.label||t(tr,en)),lock,close,path,it}];
  });
 }
 const dist=r=>r.close?t('Yanındasın','Nearby'):r.path?'~'+Math.round(r.path.distance)+' m':t('Yol bulunamadı','No known route');
 function html(){
  if(!active())return '<div class="kl963empty">'+t('Kale rehberi yalnız Kül Kalesi’nde kullanılabilir.','The keep guide is available only in Ash Keep.')+'</div>';
  const rows=catalog(Z,P);
  return '<div class="kl963"><header><small>'+t('KÜL KALESİ · HİZMETLER','ASH KEEP · SERVICES')+'</small><h3>'+t('Kale Rehberi','Keep Guide')+'</h3><p>'+t('Bir hizmete yürümeyi seç. Yanına vardığında yerel etkileşimi kullan; hiçbir yerde seni ışınlamaz.','Choose a service to walk to. Use the local interaction when you arrive; the guide never teleports you.')+'</p><button type="button" class="btn sm" data-k963-refresh>'+t('Yolları yenile','Refresh routes')+'</button></header>'+
   groups.map(([k,tr,en])=>{const rr=rows.filter(r=>r.group===k);if(!rr.length)return '';return '<section><h4>'+t(tr,en)+'</h4><div class="kl963grid">'+rr.map(r=>'<article class="kl963row"><div class="kl963text"><b>'+esc(r.title)+'</b><small>'+esc(r.name)+'</small><p>'+esc(r.desc)+'</p></div><div class="kl963action"><span>'+esc(r.lock||dist(r))+'</span><button type="button" class="btn '+(r.close?'pri':'')+'" data-k963-key="'+r.key+'" '+(r.lock||!r.close&&!r.path?'disabled':'')+'>'+t(r.close?'Etkileş':'Yürü',r.close?'Interact':'Walk')+'</button></div></article>').join('')+'</div></section>';}).join('')+'</div>';
 }
 function choose(key){
  if(!active()||PANEL!=='x'||XK!=='kale963'||!DEF.some(x=>x[0]===key))return false;
  const zone=Z,p=P,it=live(zone,key);if(!it||gate(key,p))return false;
  if(near(it,p)){
   // Same proximity and actual target object used by native click interaction.
   closePanel();if(Z!==zone||P!==p||!active()||live(zone,key)!==it||!near(it,p))return false;
   it.act();return true;
  }
  const path=route(zone,p,it);if(!path){msg(t('Bu hizmete bilinen yol yok.','No known route to this service.'));renderPanel();return false;}
  closePanel();if(Z!==zone||P!==p||!active()||live(zone,key)!==it)return false;
  // Authoritative native mover/collision, no forced interaction on arrival.
  CLK.kind='move';setGoal(path.end.x,path.end.z);CLK.path=path.points;CLK.pi=0;
  if(typeof MAP114!=='undefined')MAP114.dest={x:path.end.x,z:path.end.z};
  if(typeof CART854!=='undefined')CART854.travel={zone,goal:CLK.goal};
  msg(t('Yol: ','Route: ')+esc(String(it.label||key)));return true;
 }
 if(!off){
  XP.kale963={t:t('Kale Rehberi','Keep Guide'),html,bind(B){
   B.querySelector('[data-k963-refresh]')?.addEventListener('click',()=>renderPanel());
   B.querySelectorAll('[data-k963-key]').forEach(b=>b.onclick=()=>choose(b.dataset.k963Key));
  }};
  const G=HUB26.find(c=>c[0]==='top');if(G&&!G[2].some(x=>x[0]==='s:kale963'))G[2].unshift(['s:kale963','⌖','Kale Rehberi','Demirci, simyacı, sandık ve diğer hizmetlere yürü']);
  // 617's compact menu intentionally hides the catalogue; add a single town-
  // only entry beside its existing "all tools" button, not another HUD control.
  const B=document.getElementById('pBody');if(B){const mount=()=>{
   if(!active()||PANEL!=='x'||XK!=='hub26')return;
   const row=B.querySelector('.home617 .foot617');if(!row||row.querySelector('[data-k963-home]'))return;
   const b=document.createElement('button');b.type='button';b.className='btn sm';b.dataset.k963Home='1';b.textContent='⌖ '+t('Kale Rehberi','Keep Guide');
   b.onclick=()=>{if(active()&&PANEL==='x'&&XK==='hub26')hubOpen26('s:kale963');};row.prepend(b);
  };new MutationObserver(mount).observe(B,{childList:true});}
 }
 return {live,valid,near,options,route,catalog,choose,gate};
})();
