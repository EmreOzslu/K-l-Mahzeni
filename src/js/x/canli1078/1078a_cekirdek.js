/* 1078 · Canlı Kuyu, çekirdek. Kuyu ve kale tek bir küçük dünya olarak yaşar; ekoloji, kül, mevsim, ambar, Konsey, kazı ekipleri, grev, inişçiler, dirilenin müritleri,
   salgın ve düşman töresi aynı deftere yazar, birbirini okur. Zaman "gün"dür: oyuncu gerçek bir kata her inişinde (aynı kata dönüş sayılmaz) bir gün geçer.
   CK1078.gun(kimlik,sıra,fn(r,g,x)) günlük adım ekler · CK1078.yaz(tr,en,tür,ağırlık) deftere yazar · CK1078.rec() kayıt · CK1078.x() günün tohumlu rastgeleliği.
   Kare başı iş yok; bir gün 1 ms'nin altında. Ortak oyunda dünya durur (kimse kimsenin kuyusunu bozmaz). Kayıt: P.k1078. Kapatma: ?c1078=0 */
PERSIST.push('k1078');
const CK1078=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(1078),G=[],N=25,BOY=10,S={err:{},ms:0,son:0};
 const kl=(v,a,b)=>v<a?a:v>b?b:v;
 function rec(){let r=P.k1078;if(!r||typeof r!=='object'||r.v!==1)r=P.k1078={v:1,g:0,s:(Math.random()*2147483647)|0,sk:0,ol:[],ok:0};
  if(!Array.isArray(r.ol))r.ol=[];if(!(r.g>=0))r.g=0;return r;}
 /* dünya işliyor mu; tek oyunculu gerçek oyun */
 const on=()=>AK&&typeof P!=='undefined'&&!!P&&!NET.on;
 /* on(): gün sayacı ve defter; ilişki ağı, Divan, katil, köyler buna dayanır, hep işler.
    dy(): Canlı Kuyu'nun kendi dünyası (ekoloji, kale nabzı, Konsey, ekip, inişçi, mürit, töre, iç ses, silah izi). Ayarlar'dan açılır, kapalı başlar */
 KSF950.ayar(1078,['Canlı kuyu','The living well'],['Yaratıklar tükenir ve göçer, alışkanlığına önlem alır. Konsey, mevsim, grev, rakip inişçiler ve iç sesler işler.','Creatures thin out, migrate and learn your habits. The Council, seasons, strikes, rival delvers and inner voices are at work.']);
 const dy=()=>on()&&KSF950.acik(1078);
 /* yalnız sıradan, gerçek katlar gün sayar ve kuyunun olaylarını taşır */
 const gercek=z=>!!(z&&z.kind==='dungeon'&&realFloor(z)&&!z.train&&!z.pvp&&!z.prolog10&&!z.eski955&&!z.ara940&&!z.trial);
 const sade=z=>gercek(z)&&!z.boss&&!z.hand557&&!(z.el713&&!z.ds767);
 const band=f=>kl(((f|0)-1)/BOY|0,0,N-1);
 const x=(tuz)=>{const r=rec();return KSF950.RNG(Math.imul((r.s|0)^Math.imul(r.g+1,0x9e3779b1),0x85ebca6b)^(tuz|0));};
 /* tur: kuyu, kale, konsey, ekip, inis, murit, salgin, tore, kul · ağırlık 2: dönüşte ayrıca söylenir */
 function yaz(tr,en,tur,ag){const r=rec();r.ol.push([r.g,tr,en,tur||'kuyu',ag||1]);if(r.ol.length>60)r.ol.splice(0,r.ol.length-60);if((ag||1)>1)r.ok=(r.ok||0)+1;}
 const metin=o=>T(o[1],o[2]);
 function gun(id,sira,fn){G.push({id,sira,fn});G.sort((a,b)=>a.sira-b.sira);}
 const dgun=(id,sira,fn)=>gun(id,sira,(r,g,x)=>{if(dy())fn(r,g,x);});
 function tik(){const r=rec(),t=performance.now(),d=dy(),k=['kul','amb','ofk','has'].map(q=>r[q]);r.g++;for(const o of G){try{o.fn(r,r.g,x(o.sira*7919));}catch(e){if(!S.err[o.id]){S.err[o.id]=1;console.warn('1078',o.id,e);}}}/* dünya kapalıyken köyler, Divan ve katil de kalenin nabzını oynatamaz */if(!d)['kul','amb','ofk','has'].forEach((q,i)=>{if(k[i]!==undefined)r[q]=k[i];});S.ms=performance.now()-t;return r;}
 /* sec(liste, x): boş listede undefined */
 const sec=(L,x)=>L[Math.floor(x()*L.length)];
 /* yürürlükteki Konsey kararı mı (bitiş günü saklanır) */
 const yasa=k=>{const r=P&&P.k1078;return !!(r&&r.ys&&r.ys[k]>r.g&&dy());};
 /* boş yer: başka bir etkileşimin, tuzağın ya da kırılırın üstüne kurulmaz (R kadar uzak); bulunamazsa hiç kurulmaz */
 function yer(z,cx,cy,R){R=R||3;const L=[];for(const l of[z.inter,z.brk,z.traps,z.hazards])if(Array.isArray(l))for(const i of l)if(i&&i.x>=0&&Math.abs(i.x-cx)<12&&Math.abs(i.z-cy)<12&&!i.dead&&!i.used)L.push(i,l===z.inter?R:Math.min(R,1.6));
  for(let r=0;r<7;r+=.7)for(let a=0;a<6.28;a+=r?.7:7){const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;if(cellAt(z,x|0,y|0)!==0)continue;let ok=1;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(cellAt(z,(x+dx)|0,(y+dy)|0)!==0)ok=0;for(let i=0;ok&&i<L.length;i+=2)if(Math.hypot(L[i].x-x,L[i].z-y)<L[i+1])ok=0;if(ok)return{x,z:y};}return null;}
 /* fiyat ölçüsü: en derin katın geliri */
 const olcu=()=>PARA728.gelir(kl(P.maxFloor||1,3,250));
 let bekle=0;
 if(AK){
  ON.add('floor',()=>{if(!on()||!gercek(Z))return;const r=rec();if(r.sk===Z.floor)return;r.sk=Z.floor;tik();},300,'ck1078');
  /* kaleye dönüş: tek satır haber, pencere yok */
  ON.add('bolge',y=>{if(on()&&y===TOWN)bekle=3.2;},0,'ck1078');
  XTICK.push(dt=>{if(!(bekle>0)||(bekle-=dt)>0||!on()||Z!==TOWN||MODE!=='play')return;const r=rec();if(!r.ok)return;const L=r.ol.filter(o=>o[4]>1).slice(-1);const n=r.ok;r.ok=0;if(L.length)msg(`<b style="color:#d4ba8a">${T('Kuyu Defteri','The Well Ledger')}</b> · ${metin(L[0])}${n>1?` <i style="color:#9a8a70">+${n-1}</i>`:''}`);});
 }
 return{T,AK,N,BOY,S,G,kl,rec,on,dy,dgun,gercek,sade,band,x,yaz,metin,gun,tik,sec,yer,yasa,olcu};
})();
