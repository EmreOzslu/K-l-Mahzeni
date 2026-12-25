/* 1099a · Divan (öneri 35): suç, dava ve hüküm. Yargıçlar uzman değildir: kaledeki yetişkinlerden kurayla çekilen üç kişi. Oyları kanıttan, huylarından ve 1097'deki dostluklarından çıkar.
   Dava {no,t:'hirsiz'|'yara'|'cinayet',s:sanık,m:mağdur,d:1 suçlu 0 değil,k:[kanıt sırası],y:[üç yargıç],g:açıldığı gün,ben:1 suçu oyuncu işledi,o:1 sanık oyuncu}
   Ceza 0 beraat · 1 iade · 2 teşhir · 3 zindan · 4 sürgün · 5 ip. İki oy hafifini, üç oy ağırını verir.
   Oyuncunun iki hamlesi vardır. Sözünün ağırlığı 'gv'dir (0-100): gerçek ortaya çıktığında artar ya da düşer. Saf hesaptır, node'da sınanır. */
const DAVA1099=(()=>{
 const kl=(v,a,b)=>v<a?a:v>b?b:v,E9=.62;
 /* kanıt: [Türkçe, İngilizce, ağırlık, suçluysa çıkma payı, değilse çıkma payı] */
 const KANIT={hirsiz:[['Kayıp kese sanığın yatağının altından çıkmış.','The missing purse was under the accused’s bed.',1.05,.62,.16],['O gece sokakta görülmüş.','They were seen in the street that night.',.5,.7,.4],['Üç gündür ekmek almaya parası yokmuş.','They had no money for bread for three days.',.35,.6,.5],['Kilit kırılmamış, içeriden açılmış.','The lock was not broken; it was opened from inside.',-.25,.35,.6],['Kimse bir şey görmemiş.','No one saw anything.',-.4,.3,.6],['Aynı gece başka bir evden de mal eksilmiş.','Goods went missing from another house the same night.',-.3,.25,.45]],
  yara:[['Elinin üstü hâlâ yarık.','The back of their hand is still split.',.85,.75,.2],['Kavgayı o başlatmış, iki kişi söylüyor.','Two people say they started it.',.7,.6,.25],['Önce ötekinin eli kalkmış.','The other raised a hand first.',-.6,.3,.7],['İkisi de içkiliymiş.','Both had been drinking.',-.15,.5,.5],['Yaralı adını söylemekten kaçınıyor.','The wounded one avoids saying the name.',.2,.5,.45]],
  cinayet:[['Bıçak onunmuş.','The knife was theirs.',1,.7,.2],['Avluda kavga ettiklerini herkes görmüş.','Everyone saw them fight in the yard.',.7,.9,.5],['Cesedin yanında beklemiş, kaçmamış.','They waited by the body and did not run.',-.35,.5,.6],['Üstünde kan yokmuş.','There was no blood on them.',-.7,.15,.65],['Daha önce onu tehdit etmiş.','They had threatened them before.',.55,.7,.35]]};
 const HUY={dindar:{hirsiz:.3,yara:.1,cinayet:.3},umutlu:{hirsiz:-.35,yara:-.2,cinayet:-.15},alayci:{hirsiz:-.1,yara:0,cinayet:.1},yorgun:{hirsiz:.1,yara:.15,cinayet:0},sarhos:{hirsiz:-.2,yara:-.35,cinayet:0},agzisiki:{hirsiz:0,yara:0,cinayet:.1},konuskan:{hirsiz:0,yara:0,cinayet:0}},GOR={kork:.15,kazanc:.1,kaz:-.12,kapat:.05};
 const CEZA={hirsiz:[1,3],yara:[2,3],cinayet:[4,5]},GUN={hirsiz:4,yara:3,cinayet:9};
 function kanit(t,suclu,x){const L=KANIT[t].map((k,i)=>[i,(suclu?k[3]:k[4])*(.12+x()*1.5)]).sort((a,b)=>b[1]-a[1]);return L.slice(0,3).map(q=>q[0]).sort((a,b)=>a-b);}
 const kan=d=>d.k.reduce((t,i)=>t+KANIT[d.t][i][2],0);
 function yargic(L,d,x){const H=L.filter(h=>h[0]!==d.s&&h[0]!==d.m&&h[4]!=='sig'&&h[4]!=='kacak'),A=[];while(A.length<3&&H.length)A.push(H.splice(x()*H.length|0,1)[0][0]);return A;}
 /* bir yargıcın eğilimi; bag(a,b) −100..100. ek: oyuncunun bu davadaki etkisi {hep, tek:{ad:v}, red:{}} */
 function egilim(d,n,B,bag,ek){const h=B.get(n),q=kan(d)*.62;let v=q+(h?((HUY[h[8]]||{})[d.t]||0)+(GOR[h[7]]||0):0)-(d.o?0:bag(n,d.s)/30)+(d.m&&d.m!=='#'?bag(n,d.m)/38:0);if(ek){v+=ek.hep||0;v+=(ek.tek||{})[n]||0;}return v;}
 /* oy ve ceza */
 function hukum(d,B,bag,ek){const o=d.y.map(n=>egilim(d,n,B,bag,ek)>E9?1:0),k=o[0]+o[1]+o[2];let c=k<2?0:CEZA[d.t][k-2];if(ek&&ek.kefil&&c)c=c===5?4:c===4?3:c===3?1:0;if(ek&&ek.itiraf&&c===3)c=2;return{o,k,c};}
 return{KANIT,CEZA,GUN,E9,kanit,kan,yargic,egilim,hukum,kl};
})();
if(typeof module!=='undefined')module.exports=DAVA1099;
