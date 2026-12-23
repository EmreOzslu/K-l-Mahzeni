/* ================= 485 · 1. Bölüm sürümü: yalnız ilk 50 mahzen oynanır =================
 1. bölge (Kül Mahzeni) 1–50. kat, 25. kat muhafızı ve 50. kat patronu ödülüyle açık kalır. 2.–5. bölge, Kül Kuyusu (Atlas düğümleri dahil),
 harita cihazı ve Uber Sunağı "Çok yakında" olur. Hiçbir kod silinmez; SET.bolum485=false her şeyi eski hâline döndürür.
 Kayıt bozulmaz: P.maxFloor, P.acts, P.ckpt, P.atlas olduğu gibi kalır; yalnız girişler kapanır. Daha ileri kayıtlı oyuncu 1. bölümde oynar.
 Panel ve giriş sarmalayıcıları ilk karede kurulur (x/ altındaki sonraki modüllerin de dışında kalsın); kat kapısı ON 'preFloor' (261). ================= */
const BOL485={get on(){return !(typeof SET!=='undefined'&&SET&&SET.bolum485===false);},max:FLOORS_PER_ACT,ok:0};
function t485(tr,en){try{return typeof T16==='function'?T16(tr,en):tr;}catch(e){return tr;}}
function soon485(what){const w=what||t485('2. bölüm','Chapter 2');try{msg('<b style="color:#6B9494">'+t485('Çok yakında','Coming soon')+'</b> · '+w);}catch(e){}try{sfx('click');}catch(e){}}
function soonCard485(title){return `<div class="card soon485"><b>${title}</b><small>${t485('Çok yakında. Bu sürümde 1. bölüm (ilk 50 mahzen) oynanır.','Coming soon. This version contains Chapter 1 (the first 50 crypts).')}</small></div>`;}
/* kat kapısı: 50'nin üstü 49'a iner (eski kayıt, hızlı mahzen, ölüm noktası, online istek); patron katından aşağı iniş kasabaya döner */
function gate485(f){f=+f||1;return f>BOL485.max?BOL485.max-1:f;}
function inst485(){if(BOL485.ok)return;BOL485.ok=1;
 {const _d=descend;descend=function(){if(BOL485.on&&Z&&Z.kind==='dungeon'&&!Z.kuyu&&(Z.floor||0)>=BOL485.max){soon485();try{goTown();}catch(e){}return;}return _d.apply(this,arguments);};}
 if(typeof enterKuyu==='function'){const _k=enterKuyu;enterKuyu=function(){if(BOL485.on){soon485(t485('Kül Kuyusu','Ash Well'));return;}return _k.apply(this,arguments);};}
 if(typeof kuyuOpen==='function'){const _o=kuyuOpen;kuyuOpen=function(){return BOL485.on?false:_o.apply(this,arguments);};}
 if(typeof enterUber12==='function'){const _u=enterUber12;enterUber12=function(){if(BOL485.on){soon485(t485('Uber Sunağı','Uber Altar'));return;}return _u.apply(this,arguments);};}
 /* harita: taş panelde harcanmıştı, geri verilir */
 if(typeof openMap==='function'){const _m=openMap;openMap=function(ws){if(BOL485.on){try{if(ws&&P&&P.inv&&P.inv.indexOf(ws)<0)P.inv.push(ws);}catch(e){}soon485(t485('Atlas haritaları','Atlas maps'));return;}return _m.apply(this,arguments);};}
 if(typeof XP!=='undefined'&&XP&&XP.kuyu&&typeof XP.kuyu.html==='function'){const _h=XP.kuyu.html;XP.kuyu.html=function(){return BOL485.on?soonCard485(t485('Kül Kuyusu','Ash Well')):_h.apply(this,arguments);};}
 {const _nh=npcHTML;npcHTML=function(){const h=_nh.apply(this,arguments);if(!BOL485.on)return h;try{
  if(NPCK==='device')return soonCard485(t485('Harita Cihazı','Map Device'));
  if(NPCK==='wp')return wp485(String(h));}catch(e){}return h;};}
 /* 25. kat muhafızı "Yeni bölüm açıldı" demesin */
 {const _b=banner;banner=function(t,s){if(BOL485.on&&(t==='Yeni bölüm açıldı'||t==='New chapter unlocked'))return _b.call(this,t485('Bölüm muhafızı düştü','Chapter warden falls'),t485('2. bölüm çok yakında','Chapter 2 coming soon'));return _b.apply(this,arguments);};}
 {const _g=msg;msg=function(t){if(BOL485.on&&typeof t==='string'&&/^Sıradaki bölge:/.test(t))return _g.call(this,t485('Sıradaki bölge: <b>çok yakında</b>','Next region: <b>coming soon</b>'));return _g.apply(this,arguments);};}
}
/* Kafes Asansör: 2.–5. bölge satırları kilitli ve "Çok yakında" */
function wp485(h){const seg=h.split('<div class="wpa');if(seg.length<3)return h;
 for(let ai=1;ai<seg.length-1&&ai<ACTS.length;ai++){const A=ACTS[ai];let b='';for(const ff of [1,5,10,15,20,25,30,35,40,45,50])b+=`<button class="wpn${ff===50?' bs':''} lk" disabled title="${ff}. kat"><span>${ff===50?'☠':ff}</span></button>`;
  const so=seg[ai+1].indexOf('</div></div>'),ek=ai===Math.min(seg.length-2,ACTS.length-1)&&so>=0?seg[ai+1].slice(so+12):'';/* son bölgeden sonrası (499: kestirmeler, kat kodu) kesilmesin */
  seg[ai+1]=` lk soon485"><div class="wph"><b>${ai+1}. ${esc(A.n)}</b><small>${t485('Çok yakında','Coming soon')}</small><i style="width:0%"></i></div><div class="wpl">${b}</div></div>`+ek;}
 return seg.join('<div class="wpa');}
/* 50. kat patronu: bölüm sonu */
ON.add('kill',e=>{try{if(!BOL485.on||!e||!e.boss||e.mid||e.lord||!Z||Z.act!==0||Z.ff!==BOL485.max||typeof realFloor!=='function'||!realFloor(Z))return;
 after(5,()=>{try{banner(t485('1. Bölüm tamamlandı','Chapter 1 complete'),t485('2. bölüm çok yakında · aşağı inen yol seni kasabaya döndürür','Chapter 2 coming soon · the way down returns you to town'));}catch(x){}});}catch(x){}},5,'bolum485');
/* kat kapısı sarmalayıcı değil, 261'in tek enterFloor kancasındaki preFloor olayı (sıcak fonksiyon kuralı) */
ON.add('preFloor',f=>{if(!BOL485.on||!((+f||0)>BOL485.max))return undefined;soon485();return gate485(f);},50,'bolum485');
XTICK.push(()=>{if(!BOL485.ok)inst485();});
