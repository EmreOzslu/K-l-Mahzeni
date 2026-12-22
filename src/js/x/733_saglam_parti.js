/* 733 · V9-B23 · Sağlam parti.
   Yer tutma   Bağlantısı kopan oyuncunun numarası 60 sn boş tutulur; aynı cihaz dönünce aynı numarayla, aynı kata geri girer. Bilerek ayrılan yer tutmaz.
   Ganimet     Herkes kendi zarını atar (düşman her ekranda ayrı düşürür). Koptuğun sırada ölen muhafız ve patronların payı dönünce verilir.
   Kaldırma    Yerdeki dostun yanında duran her ek kişi kaldırmayı hızlandırır; birlikte kaldırılan daha çok canla kalkar.
   Aynı harita Diyar zemini (75_biomes) z.id ile çekiliyordu; z.id oturum sayacıdır, bu yüzden aynı tohumda iki oyuncunun duvarı farklıydı.
               Kat kurulurken kimlik tohumdan gelir, sonra eski değerine döner.
   Kimlik: oda koduna bağlı, sekme başına kalıcı kimlik (cid733). 81_online ve 12b_room bu işlevleri çağırır. Kapatma: ?c733=0 */
const KOLTUK733=(()=>{const T=(a,b)=>T16(a,b),AK=acik710(733),SN=60000,K='km_cid733';
 const H=new Map();const pay=new Map();
 const sil=()=>{const n=Date.now();for(const[c,s]of H)if(s.t<n){H.delete(c);pay.delete(s.pid);}};
 const bos=()=>{sil();return[1,2,3].find(i=>!NET.peers.some(q=>q.pid===i)&&![...H.values()].some(s=>s.pid===i))||-1;};
 function al(cid){sil();const s=AK&&H.get(cid);if(s){H.delete(cid);s.don=1;return s.pid;}return AK?bos():([1,2,3].find(i=>!NET.peers.some(q=>q.pid===i))||-1);}
 function tut(p){if(!AK||!NET.host||!p||!p.cid||p.bye733||!p.pid)return;const r=NET.remote[p.pid];H.set(p.cid,{pid:p.pid,n:(r&&r.name)||T('Oyuncu','Player'),t:Date.now()+SN});pay.set(p.pid,0);
  msg(`<b style="color:#e8c890">${esc((r&&r.name)||T('Oyuncu','Player'))}</b> ${T('koptu · yeri 60 sn tutuluyor','dropped · seat held for 60 s')}`);}
 function dondu(p,vardi){const n=pay.get(p.pid)||0;pay.delete(p.pid);if(!vardi)return;msg(`<b style="color:#9fd88a">${T('Geri döndü','Back in the party')}</b>`);if(n)setTimeout(()=>{if(NET.host&&NET.peers.includes(p))sendP(p,{k:'pay733',n});},1500);/* karşı taraf karşılama paketini işlesin */}
 if(AK){{const _gd=genDungeon;genDungeon=function(z){if(!z||!z.seed||z.kind!=='dungeon')return _gd.apply(this,arguments);const o=z.id;z.id=1+z.seed%99991;try{return _gd.apply(this,arguments);}finally{z.id=o;}};}
  /* 43_world2 çukur ve sahanlıkları tohumsuz seçip duvar koyuyordu; düşük kalitede hiç koymuyordu */
  /* three.js her nesnenin kimliği için de Math.random çeker; önbelleğe göre sayısı değişir ve tohumlu katı kaydırırdı.
     Parti ve yarış katı kurulurken kimlikler ayrı akıştan gelir (vendor/three: __uid733). */
  {const r0=Math.random,kos=()=>NET.on||typeof YOL730!=='undefined'&&YOL730.S.want;
   ON.add('preFloor',()=>{if(kos()){globalThis.__uid733=r0;setTimeout(()=>{globalThis.__uid733=null;},0);}return undefined;},1e6,'uid733');
   /* model inmeden kurulan süs ve düşman başka sayıda rastgele çeker: her biri kendi tohumunda kurulur, ana akış kaymaz */
   const ayir=f=>function(){if(!globalThis.__uid733)return f.apply(this,arguments);const a=arguments;return seeded((Math.random()*1e9)|0,()=>f.apply(this,a));};
   propMesh=ayir(propMesh);brazier=ayir(brazier);spawnEnemy=ayir(spawnEnemy);buildTiles=ayir(buildTiles);addVault=ayir(addVault);w3Ledge=ayir(w3Ledge);w3Crack=ayir(w3Crack);w3Secrets=ayir(w3Secrets);w3Seal=ayir(w3Seal);fevRoll=ayir(fevRoll);}
  {const _w=w5Dress;w5Dress=function(z){return z&&z.seed?seeded(z.seed+5,()=>_w(z)):_w(z);};ON.add('floor',()=>{if(NET.on&&Z&&!Z.w5&&Z.kind==='dungeon')try{w5Dress(Z);}catch(e){}},-140,'koltuk733');}
  const _pg=peerGone;peerGone=function(p){if(p&&!p.gone)tut(p);return _pg.apply(this,arguments);};
  const _nl=netLeave;netLeave=function(){H.clear();pay.clear();return _nl.apply(this,arguments);};
  ON.add('kill',e=>{if(!NET.host||!H.size||!e||e.summon||!(e.boss||e.mid||e.rar>=2))return;sil();for(const s of H.values())pay.set(s.pid,Math.min(4,(pay.get(s.pid)||0)+(e.boss?2:1)));},0,'koltuk733');
  const _rr=rcRecv;rcRecv=function(p,m){if(m.k==='pay733'){if(!NET.host&&m.n>0){const n=Math.min(4,m.n|0);for(let i=0;i<n;i++){const it=makeGear(Math.max(1,Z.alvl||P.lvl),i?2:3);if(invCnt()<INV_MAX)P.inv.push(it);else dropItem(it,P.x+R(-1.2,1.2),P.z+R(-1.2,1.2));}msg(T('Yokluğunda düşen payın çantanda.','Your share from while you were away is in your bag.'));}return true;}
   if(m.k==='rev'&&m.y>1&&(m.to===NET.pid||(NET.host&&m.to===0)))after(.05,()=>{if(!P.dead)P.hp=Math.max(P.hp,ST.maxHp*Math.min(.9,.4+.2*(m.y-1)));});return _rr.apply(this,arguments);};
  const kac=t=>{let n=0;const zk=zoneKey();for(const k in NET.remote){const r=NET.remote[k];if(r!==t&&r.alive&&r.zk===zk&&Math.hypot(r.x-t.x,r.z-t.z)<2.4)n++;}return n;};
  /* 13_content'in kaldırma sayacına ek hız; gönderim hâlâ oradan çıkar */
  XTICK.push(dt=>{if(!NET.on||P.dead||!(REV.t>0))return;const zk=zoneKey();for(const k in NET.remote){const r=NET.remote[k];if(r.zk===zk&&!r.alive&&Math.hypot(r.x-P.x,r.z-P.z)<2.2){const n=kac(r);REV.y=1+n;if(n&&(P.moving||0)<.2)REV.t+=dt*n*.8;return;}}});}
 return{H,pay,al,tut,dondu,bos,AK};})();
/* sekme başına kimlik: yeniden yüklemede sürer (sessionStorage); uygulama öldürülürse localStorage'dan, başka sekme onu kullanmıyorsa */
function cid733(code){if(!KOLTUK733.AK)return'';try{const K='km_cid733',n=Date.now();let o=JSON.parse(sessionStorage.getItem(K)||'null');if(!o||o.code!==code){const l=JSON.parse(localStorage.getItem(K)||'null');o=l&&l.code===code&&n-l.t>25000&&n-l.t<3*36e5?l:{code,cid:Math.random().toString(36).slice(2,9)};}
 o.t=n;sessionStorage.setItem(K,JSON.stringify(o));localStorage.setItem(K,JSON.stringify(o));return o.cid;}catch(e){return'';}}
if(KOLTUK733.AK){addEventListener('pagehide',()=>{try{const o=JSON.parse(sessionStorage.getItem('km_cid733')||'null');if(o&&NET.on&&!NET.host){o.t=Date.now()-26000;localStorage.setItem('km_cid733',JSON.stringify(o));}}catch(e){}});setInterval(()=>{try{if(NET.on&&!NET.host&&NET.room){const o=JSON.parse(sessionStorage.getItem('km_cid733')||'null');if(o){o.t=Date.now();localStorage.setItem('km_cid733',JSON.stringify(o));}}}catch(e){}},4000);}
