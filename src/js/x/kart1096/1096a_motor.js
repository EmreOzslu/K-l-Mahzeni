/* 1096a · Kuyu Başı: Han'ın kart oyunu (öneri 73). Burada yalnız kural var; ekran 1096c, portreler 1096b.
   Tahta     üç kuyu, dört basamak. Sen aşağıdan çıkarsın (basamak 0), rakip yukarıdan iner (basamak 3). Herkesin 10 düğümlük bir ipi var; ipi biten kaybeder. Ölen kart ve kullanılan alet atığa gider, deste bitince atık karılıp geri döner.
   Tur       bir kart çek, tur kadar kor al (en çok 6), kendi basamağına kart koy, turu bitir: kartların bir basamak yürür. Önünde düşman varsa yürümez, vuruşurlar ve ikisi de yara alır.
             Rakibin yarısında duran kart her tur ipten bir düğüm keser; karşı uca varan orada kalır ve her tur ipten gücü kadar düğüm keser. Girişini tutan düşmanın üstüne kart atarsan önce vuruşurlar; yer boşalmazsa kartın yanar.
   Deste     16 kart, aynı karttan en çok iki. Yaratık kartı, o türden beş tane öldürünce senindir.
   Motor saf: durum düz nesne, rastgelelik durumun tohumundan. Yapay zekâ bir hamle ilerisini oynatıp bakar; rakibin elini ve destenin sırasını görmez. */
const KM1096=(()=>{
 const S3=3,B4=4,IP=10,KOR=6,DESTE=16;
 /* k: tür (bestiyar) · c: kor · p: güç · h: can · y: yetenek */
 const K={
  zombie:{c:1,p:1,h:3},imp:{c:1,p:2,h:1,y:'kosar'},hound:{c:2,p:2,h:2,y:'kosar'},crawler:{c:1,p:1,h:2,y:'zehir'},archer:{c:2,p:1,h:2,y:'ok'},ghoul:{c:2,p:3,h:2},
  drowned:{c:2,p:1,h:5},bomber:{c:2,p:1,h:2,y:'patlar'},fiend:{c:2,p:2,h:3},leech:{c:2,p:1,h:3,y:'dugum'},wraith:{c:3,p:2,h:2,y:'gecer'},knight:{c:3,p:2,h:3,y:'zirh'},
  caster:{c:3,p:1,h:3,y:'dua'},wolf:{c:3,p:3,h:2,y:'kosar'},necro:{c:4,p:1,h:3,y:'cagirir'},cultist:{c:3,p:2,h:4,y:'ofke'},eel:{c:3,p:3,h:3,y:'zehir'},spore:{c:2,p:1,h:5,y:'zehir'},
  shade:{c:4,p:3,h:3,y:'gecer'},gargoyle:{c:3,p:2,h:7,y:'duvar'},brute:{c:4,p:3,h:5,y:'ofke'},smelter:{c:4,p:3,h:4,y:'zirh'},charger:{c:4,p:4,h:3,y:'kosar'},treant:{c:4,p:2,h:8},
  huntress:{c:4,p:2,h:4,y:'ok'},forgeghost:{c:5,p:4,h:3,y:'gecer'},golem:{c:5,p:5,h:8,y:'agir'},inquis:{c:5,p:3,h:5,y:'dua'},magmaw:{c:5,p:4,h:4,y:'patlar'},angel:{c:6,p:4,h:6,y:'ayaz'},
  /* kâğıt olmayan kartlar: aletler */_halat:{c:2,b:1},_cokuntu:{c:3,b:1,hd:'d'},_fener:{c:2,b:1},_makara:{c:1,b:1,hd:'b'}};
 const TEMEL=['zombie','imp','ghoul','fiend','drowned','archer','_halat','_cokuntu','_fener','_makara'];
 const sayi=(s)=>{let t=s.r=(s.r+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,1|t);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
 const kar=(s,L)=>{for(let i=L.length-1;i>0;i--){const j=sayi(s)*(i+1)|0;[L[i],L[j]]=[L[j],L[i]];}return L;};
 const yeni=(d0,d1,tohum,ilk)=>{const s={r:tohum|0,t:[new Array(S3*B4).fill(null)][0],o:[0,1].map(i=>({ip:IP,kor:0,el:[],de:(i?d1:d0).slice(),at:[]})),n:0,sira:ilk?1:0,ilk:ilk?1:0,bit:null,no:1,ol:[]};for(const o of s.o)kar(s,o.de);for(const i of[0,1])for(let k=0;k<3+(i!==s.sira?1:0);k++)cek(s,i);basla(s);return s;};
 const kopya=s=>({r:s.r,t:s.t.map(c=>c?Object.assign({},c):null),o:s.o.map(o=>({ip:o.ip,kor:o.kor,el:o.el.slice(),de:o.de.slice(),at:o.at.slice()})),n:s.n,sira:s.sira,ilk:s.ilk,bit:s.bit,no:s.no,ol:[]});
 /* iz 0: kayıt yok · iz 2: her olaya o anki masa da yazılır, ekran adım adım gösterebilsin */const yaz=(s,...e)=>{if(s.iz===0)return;if(s.iz===2){e.t=s.t.map((c,j)=>c?Object.assign({},c,{p:guc(s,j)}):null);e.ip=[s.o[0].ip,s.o[1].ip];e.el=s.o[0].el.slice();e.kor=s.o[0].kor;}s.ol.push(e);};
 const hu=(k,b)=>k*B4+b,giris=i=>i?B4-1:0,yon=i=>i?-1:1,uc=i=>i?0:B4-1;
 function cek(s,i){const o=s.o[i];if(!o.de.length&&o.at.length){o.de=kar(s,o.at);o.at=[];yaz(s,'karis',i);}if(o.de.length){const k=o.de.pop();if(o.el.length<7){o.el.push(k);yaz(s,'cek',i,k);}else{o.at.push(k);yaz(s,'yandi',i,k);}}}
 function son(s){if(s.bit!=null)return;const a=s.o[0].ip<=0,b=s.o[1].ip<=0;if(a||b){s.bit=a&&b?2:a?1:0;yaz(s,'bit',s.bit);}else if(s.n>=60){s.bit=s.o[0].ip===s.o[1].ip?2:s.o[0].ip>s.o[1].ip?0:1;yaz(s,'bit',s.bit);}}
 function basla(s){s.n++;const o=s.o[s.sira];o.kor=Math.min(KOR,Math.ceil(s.n/2)+1);cek(s,s.sira);}
 const guc=(s,j)=>{const c=s.t[j];if(!c)return 0;let p=c.p;const k=j/B4|0,b=j%B4;for(const d of[-1,1]){const q=k+d;if(q<0||q>=S3)continue;for(let y=0;y<B4;y++){const x=s.t[hu(q,y)];if(x&&x.s===c.s&&K[x.k]&&K[x.k].y==='dua')p++;}}return p;};
 function vur(s,j,d,kim){const c=s.t[j];if(!c||d<=0)return 0;if(c.z){c.z=0;yaz(s,'zirh',j);return 0;}c.h-=d;yaz(s,'yara',j,d);if(c.y==='ofke'&&c.h>0)c.p++;if(c.h<=0){s.t[j]=null;if(!c.le)s.o[c.s].at.push(c.k);yaz(s,'olu',j,c.k,c.s);if(c.y==='patlar'){yaz(s,'patla',j);const k=j/B4|0,b=j%B4;for(const[x,y]of[[k-1,b],[k+1,b],[k,b-1],[k,b+1]])if(x>=0&&x<S3&&y>=0&&y<B4&&s.t[hu(x,y)]&&s.t[hu(x,y)].s!==c.s)vur(s,hu(x,y),2,j);}}return d;}
 const kart=(s,i,k)=>{const q=K[k];return{k,s:i,p:q.p,h:q.h,m:q.h,y:q.y||null,z:q.y==='zirh'?1:0,ye:1,a:0,ze:0,bu:0,no:s.no++};};
 /* oynanabilir hamleler: [elSırası, hedef] · hedef: kuyu ya da hücre */
 function hamle(s){const i=s.sira,o=s.o[i],L=[],g=new Set();if(s.bit!=null)return L;o.el.forEach((k,e)=>{const q=K[k];if(q.c>o.kor||g.has(k))return;g.add(k);if(!q.b){for(let w=0;w<S3;w++){const c=s.t[hu(w,giris(i))];if(!c||c.s!==i)L.push([e,w]);}}else if(!q.hd){if(k==='_halat'?o.ip<IP:1)L.push([e,-1]);}else s.t.forEach((c,j)=>{if(c&&(q.hd==='d'?c.s!==i:c.s===i&&c.y!=='duvar'))L.push([e,j]);});});return L;}
 function oyna(s,e,h){const i=s.sira,o=s.o[i],k=o.el[e],q=K[k];if(!q||q.c>o.kor||s.bit!=null)return false;if(!q.b){if(!(h>=0&&h<S3)||s.t[hu(h,giris(i))]&&s.t[hu(h,giris(i))].s===i)return false;}else if(q.hd){const c=s.t[h];if(!c||(q.hd==='d')===(c.s===i)||q.hd==='b'&&c.y==='duvar')return false;}
  o.kor-=q.c;o.el.splice(e,1);if(!q.b){const j=hu(h,giris(i)),dus=s.t[j],ben=kart(s,i,k);
   if(dus){/* girişini tutan düşmanın üstüne atılır: vuruşurlar, yer boşalmazsa kart yanar */const g=guc(s,j);yaz(s,'ust',j,k,i);vur(s,j,ben.p,-1);if(ben.z)ben.z=0;else{ben.h-=g;if(ben.y==='ofke')ben.p++;}if(ben.h<=0||s.t[j]){o.at.push(k);yaz(s,'yandi',i,k);return true;}}
   s.t[j]=ben;yaz(s,'koy',j,k,i);if(q.y==='cagirir')for(const d of[-1,1]){const w=h+d;if(w>=0&&w<S3&&!s.t[hu(w,giris(i))]){s.t[hu(w,giris(i))]=Object.assign(kart(s,i,'zombie'),{p:1,h:1,m:1,le:1});yaz(s,'koy',hu(w,giris(i)),'zombie',i);}}}
  else{o.at.push(k);yaz(s,'alet',i,k,h);if(k==='_halat')o.ip=Math.min(IP,o.ip+3);else if(k==='_fener'){cek(s,i);cek(s,i);}else if(k==='_cokuntu')vur(s,h,3,-1);else if(k==='_makara'){adim(s,h,1);son(s);}}
  return true;}
 function adim(s,j,zor){const c=s.t[j];if(!c)return;const i=c.s,k=j/B4|0,b=j%B4;if(!zor){if(c.ye&&c.y!=='kosar'){c.ye=0;return;}c.ye=0;if(c.y==='duvar'&&!on(s,j))return;if(c.bu){c.bu=0;yaz(s,'don',j);return;}if(c.y==='agir'){c.a^=1;if(c.a)return;}}
  if(b===uc(i)){const d=guc(s,j);s.o[1-i].ip=Math.max(0,s.o[1-i].ip-d);yaz(s,'kes',j,1-i,d,c.k);son(s);return;}
  const n=j+yon(i),q=s.t[n];if(!q){if(c.y==='duvar')return;s.t[n]=c;s.t[j]=null;yaz(s,'yuru',j,n);return;}
  if(q.s===i)return;
  if(c.y==='gecer'){const m=n+yon(i);if(b+yon(i)!==uc(i)&&!s.t[m]){s.t[m]=c;s.t[j]=null;yaz(s,'yuru',j,m);return;}}
  const a=guc(s,j),d=guc(s,n);yaz(s,'vur',j,n);const v=vur(s,n,a,j);if(v&&c.y==='zehir'&&s.t[n])s.t[n].ze=1;if(v&&c.y==='ayaz'&&s.t[n])s.t[n].bu=1;if(v&&c.y==='dugum'){s.o[i].ip=Math.min(IP,s.o[i].ip+1);yaz(s,'dugum',i);}
  if(s.t[j]===c){const w=vur(s,j,d,n);if(w&&q.y==='zehir'&&s.t[j])s.t[j].ze=1;}}
 const on=(s,j)=>{const c=s.t[j],b=j%B4+yon(c.s);return b>=0&&b<B4&&s.t[j+yon(c.s)]&&s.t[j+yon(c.s)].s!==c.s;};
 function bitir(s){if(s.bit!=null)return;const i=s.sira;
  /* ok: önündeki ilk düşmana */for(let k=0;k<S3;k++)for(let b=0;b<B4;b++){const j=hu(k,b),c=s.t[j];if(c&&c.s===i&&c.y==='ok'){for(let y=b+yon(i);y>=0&&y<B4;y+=yon(i)){const q=s.t[hu(k,y)];if(q&&q.s!==i){yaz(s,'ok',j,hu(k,y));vur(s,hu(k,y),1,j);break;}}}}
  /* zehir kendi turunun sonunda işler */for(let j=0;j<s.t.length;j++){const c=s.t[j];if(c&&c.s===i&&c.ze)vur(s,j,1,-1);}
  for(let k=0;k<S3&&s.bit==null;k++){const L=[];for(let b=0;b<B4;b++)L.push(i?b:B4-1-b);/* öndeki önce */for(const b of L){const c=s.t[hu(k,b)];if(c&&c.s===i&&s.bit==null&&c.tn!==s.n){c.tn=s.n;adim(s,hu(k,b));}}}
  /* baskı: rakibin yarısında duran her kart bir düğüm keser (uçtaki zaten gücü kadar kesti) */for(let k=0;k<S3&&s.bit==null;k++)for(let b=0;b<B4;b++){const c=s.t[hu(k,b)];if(c&&c.s===i&&b!==uc(i)&&(i?b<B4/2:b>=B4/2)){s.o[1-i].ip=Math.max(0,s.o[1-i].ip-1);yaz(s,'kes',hu(k,b),1-i,1,c.k);son(s);}}
  son(s);if(s.bit!=null)return;s.sira=1-i;basla(s);}
 /* ---------- yapay zekâ ---------- */
 const DEG={kosar:.6,zehir:.8,ok:1.2,patlar:.6,dugum:.7,gecer:1.3,zirh:1.4,dua:1,cagirir:0,ofke:.8,duvar:-1.6,agir:-1.4,ayaz:1.2};
 let AG=[.6,3,.3,.8,.3,.3,.3,.4,.6];/* değer ağırlıkları */
 function deger(s,i){if(s.bit!=null)return s.bit===i?999:s.bit===2?0:-999;const a=s.o[i],b=s.o[1-i];let v=(a.ip-b.ip)*AG[0]+(a.ip<5?(a.ip-5)*AG[1]:0)-(b.ip<5?(b.ip-5)*AG[1]:0)+(a.el.length-b.el.length)*AG[2];
  for(let k=0;k<S3;k++)for(let y=0;y<B4;y++){const j=hu(k,y),c=s.t[j];if(!c)continue;const yol=c.s?B4-1-y:y,g=guc(s,j);let w=g*(AG[3]+AG[4]*yol)+c.h*(AG[5]+AG[6]*yol)+(DEG[c.y]||0)*AG[8]+(c.z?.9:0)-(c.ze?.8:0);let acik=1;for(let q=y+yon(c.s);q>=0&&q<B4;q+=yon(c.s)){const e=s.t[hu(k,q)];if(e&&e.s!==c.s)acik=0;}if(acik&&c.y!=='duvar')w+=g*AG[7]*(1+yol*.3);v+=c.s===i?w:-w;}
  return v;}
 /* turu bitirince ve rakip kart koymadan yürüyünce ne olur */
 function bak(s,i){const q=kopya(s);q.iz=0;q.o[1-i].el=[];const n0=q.o[i].el.length;bitir(q);if(q.bit==null)bitir(q);if(q.bit==null&&q.o[i].el.length>n0)q.o[i].el.length=n0;return deger(q,i);}
 function zeka(s,us){const i=s.sira;us=us==null?1:us;const x={r:s.r^0x51ed27};let en=null,ev=bak(s,i)+.15;for(const h of hamle(s)){const q=kopya(s);q.iz=0;q.r^=0x2f1b;/* destenin sırasını bilmez */kar(q,q.o[i].de);if(!oyna(q,h[0],h[1]))continue;let v=bak(q,i);if(us>1&&q.bit==null){let w=v;for(const h2 of hamle(q)){const q2=kopya(q);q2.iz=0;if(oyna(q2,h2[0],h2[1]))w=Math.max(w,bak(q2,i));}v=w;}v+=(sayi(x)-.5)*(us<1?7:us<2?1.2:.2);if(v>ev){ev=v;en=h;}}return en;}
 /* usta: her hamle için turu sonuna kadar oynar, rakibe destesinden rastgele bir el verip cevabını oynatır, sonra kendi yürüyüşüne bakar */
 function usta(s,ornek){const i=s.sira,A=[null,...hamle(s)];if(A.length<2)return null;const x={r:s.r^0x1b873593};let en=null,ev=-1e9;const dev=q=>{let n=0;while(q.bit==null&&n++<8){const h=zeka(q,1.9);if(!h)break;oyna(q,h[0],h[1]);}if(q.bit==null)bitir(q);};
  const T=[];for(let o=0;o<(ornek||4);o++)T.push(sayi(x)*1e9|0);
  for(const h of A){let v=0;for(const t of T){const q=kopya(s);q.iz=0;q.r=t;const R=q.o[1-i],n=R.el.length,hv=kar(q,R.el.concat(R.de));R.el=hv.slice(0,n);R.de=hv.slice(n);kar(q,q.o[i].de);if(h)oyna(q,h[0],h[1]);if(h)dev(q);else bitir(q);if(q.bit==null)dev(q);if(q.bit==null)bitir(q);v+=deger(q,i);}v/=T.length;if(v>ev+(h?.02:0)){ev=v;en=h;}}return en;}
 /* sınama: iki zekâ baştan sona oynar */
 function mac(d0,d1,t,u0,u1){const s=yeni(d0,d1,t,t&1);s.iz=0;let g=0;while(s.bit==null&&g++<400){const h=zeka(s,s.sira?u1:u0);if(h&&s.o[s.sira].el.length)oyna(s,h[0],h[1]);else bitir(s);}return s;}
 const denet=d=>{if(!Array.isArray(d)||d.length!==DESTE)return false;const n={};for(const k of d){if(!K[k])return false;if((n[k]=(n[k]||0)+1)>2)return false;}return true;};
 return{ag:a=>{if(a)AG=a;return AG;},S3,B4,IP,KOR,DESTE,K,TEMEL,yeni,kopya,hamle,oyna,bitir,guc,zeka,usta,mac,deger,denet,hu,giris,kar,sayi};
})();
if(typeof module!=='undefined')module.exports=KM1096;
