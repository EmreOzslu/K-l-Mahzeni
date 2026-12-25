/* 1094 · Kaledeki katil (öneri 39): her kayıtta başka kurulan bir soruşturma. Yanlış kişiyi astırabilirsin; oyun bunu söylemez.
   Kuruluş   bir sakin öldürülür, altı kişi kalır. Katil ile bir masum daha o gece için yalan söyler. Dördü birbirini doğrular.
   Kanıt     olay yerinde yaranın eli, yaranın boyu ve bir iz. Birini yağmur yıkamış olabilir. Kanıta en az iki kişi uyar, yalan söyleyen iki kişidir; ikisinin kesişimi tek kişidir (coz).
   Karar     altı gün. Adını verdiğin ertesi gün asılır. Kimseyi vermezsen Konsey, katilin gösterdiği adamı asar.
   Sonuç     doğru da olsa yanlış da olsa aynı cümle, aynı ödül. Yanlışsa katil kalede kalır ve günler sonra aynı elle bir daha vurur. Bunu fark etmek oyuncuya kalır.
   Kayıt P.k1094={v,no,d:vaka|null,eski:[{kt,as}],son:gün,kac:serbest kalan katil}. Gün 1078'in günüdür. Sahne 1094b, defter 1094c. Kapatma: ?c1094=0 */
PERSIST.push('k1094');
const KATIL1094=(()=>{
 const T2=(a,b)=>T16(a,b),AK=acik710(1094)&&typeof CK1078!=='undefined'&&typeof HALK721!=='undefined',S={err:null,degis:null},SURE=6,EN=5;
 const on=()=>AK&&!!P&&CK1078.on();
 const rec=()=>{let r=P.k1094;if(!r||typeof r!=='object'||!Array.isArray(r.eski))r=P.k1094={v:1,no:0,d:null,eski:[],son:0,kac:null};return r;};
 const kisi=n=>HALK29.find(h=>h[0]===n);
 /* ---------- Türkçe ad ekleri ---------- */
 function ek(n,t){const u=[...n.toLocaleLowerCase('tr')].filter(c=>'aeıioöuü'.includes(c)).pop()||'e',s='aeıioöuü'.includes(n.slice(-1).toLocaleLowerCase('tr')),k='aıou'.includes(u),y='oöuü'.includes(u),i=k?(y?'u':'ı'):(y?'ü':'i'),a=k?'a':'e';return n+'’'+({i:(s?'y':'')+i,in:(s?'n':'')+i+'n',e:(s?'y':'')+a,le:(s?'y':'l').replace('l','')+'l'+a,den:('fstkçşhp'.includes(n.slice(-1))?'t':'d')+a+'n'}[t]);}
 /* ---------- sözlükler ---------- */
 const IZ=[['un','flour'],['balık pulu','fish scales'],['kömür isi','coal soot'],['mürekkep','ink'],['kurutulmuş ot','dried herbs'],['kuyu külü','ash from the well']],
  IS={firin:0,asci:0,garson:0,cirakd:2,odun:2,yazman:3,katip:3,deger:3,otaci:4,ebe:4,ciraks:4,derin:5,avci:5,supur:5,kacak:1},
  BOY=[['kısa','short'],['orta boylu','of middling height'],['uzun','tall']],EL=[['sağ elini kullanır','right-handed'],['solak','left-handed']],
  YER=[['Han’ın ocağı','the inn hearth'],['çeşme başı','the fountain'],['şapelin sundurması','the chapel porch'],['çadırların ateşi','the tent fire'],['Talimhane’nin duvarı','the drill hall wall'],['fırının arkası','the back of the bakery']],
  SAAT=['23.00','00.00','01.00','02.00','03.00'],SAATE=['23.00’te','00.00’da','01.00’de','02.00’de','03.00’te'];
 const HUY={konuskan:['Anlatayım, iyi ki sordun.','I will tell you, I am glad you asked.'],yorgun:['Uykusuzum ama söyleyeyim.','I have not slept, but I will tell you.'],alayci:['Beni mi sorguluyorsun? Peki.','So I am being questioned? Fine.'],agzisiki:['Bir kez söylerim.','I will say it once.'],sarhos:['Dur, kafam dönüyor. Tamam.','Wait, my head is spinning. All right.'],dindar:['Mumun üstüne yemin ederim.','I swear it on the candle.'],umutlu:['Bulacaksın onu, biliyorum.','You will find them, I know it.']};
 /* kurbanla ilişki: hepsinin bir nedeni olabilir. Neden kanıt değildir */
 const ILGI=[[k=>`${ek(k,'e')} borcum vardı. Az değildi.`,k=>`I owed ${k} money. Not a little.`],[k=>`Bir zamanlar ${k} ile evlenecektim. Uzun hikâye.`,k=>`I was once going to marry ${k}. It is a long story.`],[k=>`${k} bana ait bir eseri sattı. Kapatmıştık o konuyu.`,k=>`${k} sold a relic that was mine. We had settled it.`],[k=>`${ek(k,'i')} severdim. Kavga da ederdik. Kim etmez?`,k=>`I was fond of ${k}. We quarrelled too. Who does not?`],[k=>`${k} hakkımda konuşuyordu. Durmasını söylemiştim.`,k=>`${k} had been talking about me. I had asked for it to stop.`],[k=>`Selamlaşırdık. Hepsi bu.`,k=>`We nodded to each other. That is all.`]];
 const SIR=[['Çadırlara ekmek kaçırıyordum. Konsey duyarsa işimden olurum.','I was smuggling bread to the tents. If the Council hears of it I lose my work.'],['Birinin yanındaydım. Adını benden duymayacaksın.','I was with someone. You will not hear the name from me.'],['Kuyunun başında ağlıyordum. Oldu mu?','I was crying at the well. Is that enough?'],['Kafesçilerin gizli toplantısındaydım. Grev konuşuluyordu.','I was at the cage crews’ secret meeting. They were talking of a strike.']];
 const SONSOZ=[['“Yanlış kişiyi asıyorsunuz.”','“You are hanging the wrong one.”'],['“Bir gün anlarsınız.”','“One day you will understand.”'],['Bir şey söylemedi. Kalabalığa baktı, birini arar gibi.','No last words. Only a look at the crowd, as if searching for someone.'],['“Kapıyı kapatın, soğuk giriyor.”','“Close the gate, the cold is getting in.”'],['“Hepinizi affediyorum. Birinizi hariç.”','“I forgive you all. All but one.”'],['“Ellerim temizdi. Bakın.”','“My hands were clean. Look.”']];
 /* ---------- kuruluş ---------- */
 const rnd=s=>{let a=s>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};};
 const kar=(L,x)=>{const a=L.slice();for(let i=a.length-1;i>0;i--){const j=x()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
 const MUAF=['Dagny','Asger','Sig','Bodil'];
 const havuz=()=>{const D=new Set((P.halk721&&P.halk721.olu||[]).map(o=>o.n));return HALK29.filter(h=>h[2]!=='kid'&&h[8]!==undefined&&HUY[h[8]]&&!MUAF.includes(h[0])&&!D.has(h[0]));};
 const oz=(n,x)=>{const h=kisi(n);let i=IS[h[4]];if(h[0]==='Kaja')i=1;if(i===undefined)i=x()*6|0;return{n,el:x()<.38?1:0,boy:x()*3|0,iz:i};};
 /* kanıta uyanlar ve yalancılar: kesişim tek kişi olmalı */
 const uyan=(v)=>v.s.map((q,i)=>i).filter(i=>v.bul.every(b=>v.s[i][b]===v.s[v.k][b]));
 function coz(v){const y=[];v.s.forEach((q,i)=>{const o=v.s[q.tan];if(!(o.yer===q.yer&&o.tan===i))y.push(i);});const u=uyan(v);return{yalan:y,uyan:u,tek:u.filter(i=>y.includes(i))};}
 function kur(tohum,kacan){const x=rnd(tohum),H=havuz();if(H.length<16)return null;
  for(let dene=0;dene<400;dene++){const L=kar(H.map(h=>h[0]),x);let kn=kacan&&L.includes(kacan.n)?kacan.n:L[0];const D=L.filter(n=>n!==kn),kt=D.pop(),w=D.pop();let ad=[kn];const K=kacan&&kacan.n===kn?Object.assign({},kacan):oz(kn,x);
   /* biri katille aynı izi taşısın */const es=D.map(n=>oz(n,x)).filter(q=>q.iz===K.iz);const A=es.length?[es[0]]:[];for(const n of D){if(A.length>=5)break;if(A.some(q=>q.n===n))continue;A.push(oz(n,x));}if(A.length<5)continue;
   /* s: 0 katil, 1 yalan söyleyen masum, 2-3 ve 4-5 birbirini doğrulayan çiftler */const B=kar(A,x),s=[K,...B].map(q=>Object.assign({},q)),ys=kar([0,1,2,3,4,5],x);
   for(const[a,b,y]of[[2,3,ys[0]],[4,5,ys[1]]]){s[a].yer=s[b].yer=y;s[a].tan=b;s[b].tan=a;}
   s[0].yer=ys[0];s[0].tan=2+(x()*2|0);const q1=x()<.5;s[1].yer=q1?ys[0]:ys[1];s[1].tan=q1?2+(x()*2|0):4+(x()*2|0);
   const bul=kar(['el','boy','iz'],x).slice(0,x()<.55?2:3);const v={k:0,bul,s};const c=coz(v);if(c.yalan.length!==2||c.tek.length!==1||c.tek[0]!==0||c.uyan.length<2||c.uyan.length>3)continue;
   /* katil kanıta uyan bir masumu gösterir; ötekiler rastgele birini */const hed=c.uyan.find(i=>i!==0);const il=kar([0,1,2,3,4,5],x);s.forEach((q,i)=>{q.il=il[i];let g;do g=x()*6|0;while(g===i);q.gos=i===0?hed:g;q.sir=x()*SIR.length|0;q.b=0;});
   /* sırayı karıştır: dizin katili ele vermesin */const sr=kar([0,1,2,3,4,5],x),ters=[];sr.forEach((e,y)=>ters[e]=y);const S2=sr.map(e=>{const q=s[e];return Object.assign(q,{tan:ters[q.tan],gos:ters[q.gos]});});
   return{kt,w,s:S2,k:ters[0],e:ters[1],bul,saat:x()*SAAT.length|0,yr:x()*4|0,gor:0,not:{},sor:{},as:null,t:SURE};}
  return null;}
 /* ---------- gün ---------- */
 const haber=(tr,en,a)=>CK1078.yaz(tr,en,'konsey',a||2),degis=()=>{if(S.degis)S.degis();};
 function oldur(n,k){const r=P.halk721||(P.halk721={});r.olu=r.olu||[];if(r.olu.some(o=>o.n===n))return;const a=kisi(n);r.olu.push({n,f:0,k94:k,d:a?HALK29.filter(h=>h[0]!==n&&h[2]!=='kid'&&(h[3]===a[3]||h[4]===a[4])).slice(0,5).map(h=>h[0]):[]});try{HALK721.hide();HALK721.grave();}catch(e){}}
 function basla(g,x){const r=rec(),v=kur((x()*4294967296)>>>0,r.kac);if(!v)return false;v.g=g;r.d=v;r.no++;oldur(v.kt,1);haber(`${v.kt} bu sabah ölü bulundu. Yarası düşmekle açılacak gibi değil. Konsey altı gün verdi.`,`${v.kt} was found dead this morning. No fall makes a wound like that. The Council gave it six days.`,3);
  after(2.5,()=>msg(`<b style="color:#d89a84">${T2(`${v.kt} öldürülmüş.`,`${v.kt} has been murdered.`)}</b> ${T2('Olay yeri kapatıldı. Defterin açıldı.','The scene is roped off. A notebook is open.')}`));degis();return true;}
 function as(i){const r=rec(),v=r.d;if(!v)return;const q=v.s[i],s=SONSOZ[(v.saat*7+i*3+r.no)%SONSOZ.length],hak=i===v.k;oldur(q.n,2);const od=Math.round(CK1078.olcu()*.6);P.gold+=od;const c=P.k1078;if(c&&c.ofk>=0)c.ofk=Math.max(0,c.ofk-5);
  haber(`${q.n} asıldı. ${s[0]}`,`${q.n} was hanged. ${s[1]}`,3);r.eski.push({kt:v.kt,as:q.n,g:v.g,b:['yara','boy','iz'].slice(0,v.gor).map(k=>bulgu(v,k))});if(r.eski.length>8)r.eski.shift();const K=v.s[v.k];r.kac=hak?null:{n:K.n,el:K.el,boy:K.boy,iz:K.iz};r.bek=hak?16:7;r.son=P.k1078&&P.k1078.g||0;r.d=null;
  after(2.5,()=>msg(`<b style="color:#c8b8a0">${T2(`${q.n} asıldı.`,`${q.n} was hanged.`)}</b> ${T2(s[0],s[1])} <i>${T2(`Konsey ${PARA728.yaz(od)} ödedi.`,`The Council paid ${PARA728.yaz(od)}.`)}</i>`));degis();}
 const gunIsi=(r0,g,x)=>{const r=rec(),v=r.d;if(v){if(v.as!=null){as(v.as);return;}v.t--;if(P.k1078&&P.k1078.ofk>=0)P.k1078.ofk=Math.min(100,P.k1078.ofk+1.5);if(v.t<=0){const i=v.s[v.k].gos;haber(`Süre doldu. Konsey, dedikodunun gösterdiği ismi seçti: ${v.s[i].n}.`,`Time ran out. The Council chose the name the gossip gave it: ${v.s[i].n}.`,3);as(i);}else degis();return;}
  if(r.no>=EN||(P.maxFloor||1)<8)return;if(r.no===0?x()<.35:g-r.son>=(r.bek||12)&&x()<.4)basla(g,x);};
 /* ---------- soruşturma ---------- */
 function incele(){const v=rec().d;if(!v)return null;const L=['yara','boy','iz'];if(v.gor>=3)return null;const k=L[v.gor++];save();degis();return bulgu(v,k);}
 function bulgu(v,k){const K=v.s[v.k],var_=b=>v.bul.includes(b);
  if(k==='yara')return var_('el')?(K.el?['Yara soldan sağa. Bıçağı sol el tutmuş.','The cut runs left to right. A left hand held the knife.']:['Yara sağdan sola. Bıçağı sağ el tutmuş.','The cut runs right to left. A right hand held the knife.']):['Yara tek ve derin. Hangi elin tuttuğu anlaşılmıyor.','The wound is single and deep. There is no telling which hand held it.'];
  if(k==='boy')return var_('boy')?[['Yara aşağıdan yukarı girmiş. Vuran kısa biri.','The wound goes upward. Whoever struck was short.'],['Yara dümdüz girmiş. Vuran orta boylu.','The wound goes straight in. Whoever struck was of middling height.'],['Yara yukarıdan aşağı inmiş. Vuran uzun biri.','The wound goes downward. Whoever struck was tall.']][K.boy]:[`${v.kt} vurulduğunda oturuyormuş. Vuranın boyu anlaşılmıyor.`,`${v.kt} was sitting when it happened. There is no telling how tall the striker was.`];
  return var_('iz')?[`Avucunda ${IZ[K.iz][0]} var. Kendi işiyle ilgisi yok.`,`There are traces of ${IZ[K.iz][1]} in the palm. They have nothing to do with the victim’s work.`]:['Yağmur ne kaldıysa yıkamış. Burada iz yok.','The rain washed away whatever was left. There are no traces here.'];}
 const SORU={nerede:['O gece neredeydin?','Where were you that night?'],ilgi:['Aranız nasıldı?','How were things between you?'],kim:['Sence kim yaptı?','Who do you think did it?'],yuz:['Yalan söylüyorsun','You are lying']};
 /* i'nci kişinin k sorusuna yanıtı; ilk soruluşta deftere geçer */
 function sor(i,k){const v=rec().d;if(!v)return null;const q=v.s[i],b=v.sor[i]||(v.sor[i]=[]);if(q.b)return['Seninle konuşacak bir şeyim kalmadı.','I have nothing left to say to you.'];if(!b.includes(k)){b.push(k);if(k==='yuz'&&i!==v.k&&i!==v.e){q.b=1;if(P.k1078&&P.k1078.ofk>=0)P.k1078.ofk=Math.min(100,P.k1078.ofk+2);}save();}return yanit(v,i,k);}
 function yanit(v,i,k){const q=v.s[i],h=kisi(q.n),y=YER[q.yer],o=v.s[q.tan].n,H=HUY[h[8]];
  if(k==='nerede')return[`${H[0]} Saat ${SAATE[v.saat]} ${y[0]} tarafındaydım. ${o} da oradaydı, başka kimseyi görmedim.`,`${H[1]} At ${SAAT[v.saat]} I was by ${y[1]}. ${o} was there too, and I saw no one else.`];
  if(k==='ilgi')return[ILGI[q.il][0](v.kt),ILGI[q.il][1](v.kt)];
  if(k==='kim'){const g=v.s[q.gos],n=(i+v.saat)%3;return[[`${g.n}. Neden mi? O sabah gözüme bakamadı.`,`Bana sorarsan ${g.n}. ${ek(v.kt,'le')} geçen hafta bağrıştıklarını duydum.`,`İsim vermek istemem. Ama ${ek(g.n,'in')} kapısı o gece açıktı.`][n],[`${g.n}. Why? No one else failed to meet my eye that morning.`,`If you ask me, ${g.n}. I heard them shouting with ${v.kt} last week.`,`I do not like giving names. But ${g.n}’s door was open that night.`][n]];}
  if(i===v.k)return[`${SIR[q.sir][0]} Beni gören olmadı. Kanıtlayamam.`,`${SIR[q.sir][1]} No one saw me. I cannot prove it.`];
  if(i===v.e)return[`${SIR[q.sir][0]} ${v.w} beni gördü. Ona sor.`,`${SIR[q.sir][1]} ${v.w} saw me. Ask there.`];
  return['Bunu bana sen mi söylüyorsun? Konuşma bitti.','You say that to me? We are done talking.'];}
 const tanik=()=>{const v=rec().d;return v&&(v.sor[v.e]||[]).includes('yuz')?[`Evet, ${ek(v.s[v.e].n,'i')} gördüm. Saat ${SAAT[v.saat]} suları. Koşuyordu ama elinde bıçak yoktu.`,`Yes, I saw ${v.s[v.e].n}. Around ${SAAT[v.saat]}. Running, but with no knife in hand.`]:null;};
 function tanikSor(){const v=rec().d,t=tanik();if(t){v.ts=1;save();}return t;}
 const ver=i=>{const v=rec().d;if(!v||v.as!=null||!v.s[i])return false;v.as=i;save();haber(`Konsey’e bir isim verdin: ${v.s[i].n}. Sabaha asılacak.`,`You gave the Council a name: ${v.s[i].n}. The hanging is at dawn.`,2);degis();return true;},geri=()=>{const v=rec().d;if(!v||v.as==null)return false;v.as=null;save();degis();return true;};
 if(AK)CK1078.gun('katil1094',72,gunIsi);
 return{AK,S,EN,SURE,IZ,BOY,EL,YER,SAAT,SORU,on,rec,kur,coz,basla,as,gunIsi,incele,bulgu,sor,yanit,tanikSor,tanik,ver,geri,kisi,ek,havuz};
})();
