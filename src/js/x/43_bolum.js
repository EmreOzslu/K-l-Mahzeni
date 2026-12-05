/* ================= BOLUM43 · Bölüm kilidi: sonraki bölüm, bu bölümün 25. kat muhafızı yenilince açılır =================
 Hata: kat lordu (her 5. kat, 46_lords) doğduktan sonra e.mid=0 yapılıyor; ayrı lord mahzeni de boss:true + arena olduğundan
 21_fun2 onu "gerçek bölüm patronu" sayıyordu → 5. katı geçince P.acts=1: 2. bölüm açılıyor, bölüm sonu ganimeti/altını, +2 yükseliş,
 kademe ve (son bölümde) Atlas erkenden veriliyordu. Düzeltme:
  • Kat lordu bölüm patronu sayılmaz (kendi lord ödülleri aynen sürer).
  • Bölüm açma kapısı ayrı: N+1. bölüm = N. bölümün 25. kat Bölüm Muhafızı yenildi (herhangi bir kademede) ya da N. bölüm patronu yenildi.
  • P.acts eski anlamında kalır (yenilen 50. kat bölüm patronları: ödül, kademe, Atlas).
  • Yükseliş (sınıf yükselişi) de ilk 25. kat muhafızıyla açılır (lord hatasıyla eskiden 5. katta açılıyordu; 50. kata itilmesin).
  • Eski kayıt göçü: lord hatasıyla şişen P.acts, gerçekten geçilen bölüm patronu sayısına iner; Yükseliş erişimi ve alınmış puanlar korunur,
    zaten inilmiş derin katlar (P.maxFloor) kapanmaz. ================= */
const BOL43={on:!(typeof SET!=='undefined'&&SET.bolum43===false)};
PERSIST.push('asc43');
/* N. bölümün 25. kat muhafızı yenildi mi (her kademe sayılır) */
function mid43(a){const M=P&&P.midDone;if(!M)return false;for(const k in M)if(M[k]&&String(k).split(':')[0]===String(a))return true;return false;}
/* açık bölüm sayısı (en az 1) */
function chN43(){if(!P)return 1;let n=1;for(let a=0;a<ACTS.length-1;a++){if((P.acts||0)>a||mid43(a)||(P.maxFloor||0)>(a+1)*FLOORS_PER_ACT)n=a+2;else break;}return n;}
function ascOk43(){return !!P&&((P.acts||0)>=1||!!P.asc43||mid43(0));}
/* 1) lord ≠ bölüm patronu */
{const _bd=bossDefeated;bossDefeated=function(e){if(BOL43.on&&e&&e.lord&&!e.mid){e.mid=1;try{return _bd.apply(this,arguments);}finally{e.mid=0;}}return _bd.apply(this,arguments);};}
/* 2) 25. kat muhafızı → sonraki bölüm */
ON.add('kill',e=>{try{if(!BOL43.on||!e||!e.mid||e.lord||!Z||Z.ff!==25||typeof realFloor!=='function'||!realFloor(Z)||guestNet())return;
 const a=Z.act;if(a+1>=ACTS.length)return;const was=chN43()>a+1,asc=ascOk43();
 after(2.2,()=>{if(!was&&chN43()>a+1){banner('Yeni bölüm açıldı',(a+2)+'. '+ACTS[a+1].n+' · Kafes Asansör\'den inebilirsin');sfx('myth');}
  if(!asc&&ascOk43()){P.asc43=1;msg('<span style="color:#ff8a3c">Yükseliş açıldı</span> · Yükseliş › Yol & Uyanış');}save();});}catch(x){}},5,'bolum43');
/* 3) Kafes Asansör / kontrol noktaları: bölüm açıklığı yeni kapıdan */
{const _nh=npcHTML;npcHTML=function(){if(!BOL43.on||NPCK!=='wp'||!P)return _nh.apply(this,arguments);const a=P.acts;P.acts=Math.max(a||0,chN43()-1);let h;
 try{h=_nh.apply(this,arguments);}finally{P.acts=a;}
 return String(h).split('Kilitli · önceki bölge patronunu yen').join('Kilitli · önceki bölümün 25. kat muhafızını yen');};}
/* 4) Yükseliş sekmesi kilidi */
{const _ph=pasHTML;pasHTML=function(){if(!BOL43.on||PTAB!=='asc'||!P||(P.acts||0)>=1||!ascOk43()){const h=_ph.apply(this,arguments);
  return BOL43.on&&PTAB==='asc'?String(h).replace(/1\. bölgenin patronunu \(4\. kat\) yen\.?/,'1. bölümün 25. kat Bölüm Muhafızını yen.'):h;}
 const a=P.acts;P.acts=1;try{return _ph.apply(this,arguments);}finally{P.acts=a;}};}
/* 5) eski kayıt göçü (bir kez, karakter yüklenince) */
function mig43(){if(!BOL43.on||!P||P.mig43)return;P.mig43=1;const legit=Math.min(ACTS.length,Math.floor((P.maxFloor||0)/FLOORS_PER_ACT));
 if((P.acts||0)>legit){if(P.acts>=1)P.asc43=1;P.acts=legit;try{calcStats();}catch(e){}}}
PERSIST.push('mig43');
XTICK.push(()=>{if(P&&!P.mig43)mig43();});
