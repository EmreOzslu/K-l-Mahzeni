/* ================= 485 · Açık bölüm sınırı: 1. ve 2. Bölüm (1–100. kat) oynanır =================
 V10-B2: 2. bölge (Boğuk Katakomblar, 51–100) açıldı; açık bölüm sayısı BOL485.n. Muhafızlar ve bölüm patronları ödülüyle açık. 3.–5. bölge, Kül Kuyusu (Atlas düğümleri dahil),
 harita cihazı ve Uber Sunağı "Çok yakında" olur. Hiçbir kod silinmez; SET.bolum485=false her şeyi eski hâline döndürür.
 Kayıt bozulmaz: P.maxFloor, P.acts, P.ckpt, P.atlas olduğu gibi kalır; yalnız girişler kapanır. Daha ileri kayıtlı oyuncu 1. bölümde oynar.
 Panel ve giriş sarmalayıcıları ilk karede kurulur (x/ altındaki sonraki modüllerin de dışında kalsın); kat kapısı ON 'preFloor' (261). ================= */
const BOL485={get on(){return !(typeof SET!=='undefined'&&SET&&SET.bolum485===false);},n:2,get max(){return this.n*FLOORS_PER_ACT;},ok:0};
const ek485=()=>`${BOL485.n+1}. `;/* sıradaki, henüz kapalı bölüm */
function t485(tr,en){try{return typeof T16==='function'?T16(tr,en):tr;}catch(e){return tr;}}
function soon485(what){const w=what||t485(ek485()+'bölüm','Chapter '+(BOL485.n+1));try{msg('<b style="color:#6B9494">'+t485('Çok yakında','Coming soon')+'</b> · '+w);}catch(e){}try{sfx('click');}catch(e){}}
function soonCard485(title){return `<div class="card soon485"><b>${title}</b><small>${t485('Çok yakında. Bu sürümde ilk iki bölüm (100 mahzen) oynanır.','Coming soon. This version contains Chapters 1 and 2 (100 crypts).')}</small></div>`;}
/* kat kapısı: açık son katın üstü bir öncekine iner (eski kayıt, hızlı mahzen, ölüm noktası, online istek); patron katından aşağı iniş kasabaya döner */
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
 /* son açık bölümün muhafızı "Yeni bölüm açıldı" demesin */
 {const _b=banner;banner=function(t,s){if(BOL485.on&&Z&&(Z.act||0)+1>=BOL485.n&&(t==='Yeni bölüm açıldı'||t==='New chapter unlocked'))return _b.call(this,t485('Bölüm muhafızı düştü','Chapter warden falls'),t485(ek485()+'bölüm çok yakında','Chapter '+(BOL485.n+1)+' coming soon'));return _b.apply(this,arguments);};}
 {const _g=msg;msg=function(t){if(BOL485.on&&Z&&(Z.act||0)+1>=BOL485.n&&typeof t==='string'&&/^Sıradaki bölge:/.test(t))return _g.call(this,t485('Sıradaki bölge: <b>çok yakında</b>','Next region: <b>coming soon</b>'));return _g.apply(this,arguments);};}
}
/* Kafes Asansör: açılmamış bölge satırları kilitli ve "Çok yakında" */
function wp485(h){const seg=h.split('<div class="wpa');if(seg.length<3)return h;
 for(let ai=BOL485.n;ai<seg.length-1&&ai<ACTS.length;ai++){const A=ACTS[ai];let b='';for(const ff of [1,5,10,15,20,25,30,35,40,45,50])b+=`<button class="wpn${ff===50?' bs':''} lk" disabled title="${ff}. kat"><span>${ff===50?'☠':ff}</span></button>`;
  const so=seg[ai+1].indexOf('</div></div>'),ek=ai===Math.min(seg.length-2,ACTS.length-1)&&so>=0?seg[ai+1].slice(so+12):'';/* son bölgeden sonrası (499: kestirmeler, kat kodu) kesilmesin */
  seg[ai+1]=` lk soon485"><div class="wph"><b>${ai+1}. ${esc(A.n)}</b><small>${t485('Çok yakında','Coming soon')}</small><i style="width:0%"></i></div><div class="wpl">${b}</div></div>`+ek;}
 return seg.join('<div class="wpa');}
/* bölüm patronu: bölüm sonu */
ON.add('kill',e=>{try{if(!BOL485.on||!e||!e.boss||e.mid||e.lord||!Z||Z.ff!==FLOORS_PER_ACT||(Z.act||0)>=BOL485.n||typeof realFloor!=='function'||!realFloor(Z))return;
 const a=(Z.act||0)+1,son=a>=BOL485.n;
 after(5,()=>{try{banner(t485(a+'. Bölüm tamamlandı','Chapter '+a+' complete'),son?t485((a+1)+'. bölüm çok yakında · aşağı inen yol seni kasabaya döndürür','Chapter '+(a+1)+' coming soon · the way down returns you to town'):t485((a+1)+'. bölüm açıldı · aşağıda su sesi var','Chapter '+(a+1)+' is open · you hear water below'));}catch(x){}});}catch(x){}},5,'bolum485');
/* kat kapısı sarmalayıcı değil, 261'in tek enterFloor kancasındaki preFloor olayı (sıcak fonksiyon kuralı) */
ON.add('preFloor',f=>{if(!BOL485.on||!((+f||0)>BOL485.max))return undefined;soon485();return gate485(f);},50,'bolum485');
XTICK.push(()=>{if(!BOL485.ok)inst485();});
