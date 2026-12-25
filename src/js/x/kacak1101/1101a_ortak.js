/* 1101a · Kaçakçılık (öneri 30), ortağın hesabı. Kimin satacağı zar değildir: kişinin huyundan, geçmişinden, verdiğin paydan, yükün büyüklüğünden ve aranızda geçenden çıkar.
   Eğilim 0'ın altına inerse ihanet olur; hangi türü olduğu da huydan gelir:
     kacar    yükü alıp kaleden gider          soyler   Divan'a anlatır, sanık sensin          santaj   susmak için pay ister
   Liman her hafta bir biçimi ve bir maddeyi arar; onlara fazla verir. Saf hesaptır, node'da sınanır. */
const ORTAK1101=(()=>{
 const HUY={agzisiki:22,dindar:12,umutlu:4,yorgun:0,alayci:-4,sarhos:-12,konuskan:-14},GOR={kazanc:-12,kaz:8,kapat:2,kork:-4},GEC={borc:-12,altin:-8,aile:8,kacis:-2};
 const kl=(v,a,b)=>v<a?a:v>b?b:v;
 /* h: 29 satırı [ad,unvan,tür,ev,iş,köken,geçmiş,görüş,huy,cins]; o: {n iş sayısı, k kırgınlık}; pay %, yuk 0..3 (1 = olağan bir eser), para kişinin varlığı */
 const taban=h=>20+(HUY[h[8]]||0)+(GOR[h[7]]||0)+(GEC[h[6]]||0);
 const egilim=(h,o,pay,yuk,para)=>taban(h)+Math.min(18,(o&&o.n||0)*5)-(o&&o.k||0)+(pay-22)*1.15-yuk*13-(para<8?8:0);
 function sonuc(h,o,pay,yuk,para,x){const e=egilim(h,o,pay,yuk,para)+(x()+x()-1)*30;if(e>=0)return{t:'tamam',e};const y=x();return{e,t:h[7]==='kazanc'||h[6]==='borc'||h[6]==='altin'?(y<.62?'kacar':'santaj'):h[8]==='dindar'||h[8]==='konuskan'?(y<.7?'soyler':'santaj'):(y<.4?'santaj':y<.75?'soyler':'kacar')};}
 /* yüzünden okunan: gerçeğe yakın ama kesin değil */
 const yuz=(e,g)=>{const v=e+g*22;return v>38?0:v>16?1:v>-4?2:3;};
 const talep=(s,hafta)=>{let h=(Math.imul(s|0,2654435761)^Math.imul(hafta+7,1597334677))>>>0;h^=h>>>13;h=Math.imul(h,1274126177)>>>0;return{b:h%6,m:(h>>>8)%4};};
 const carpan=(e,t)=>1.18*(e.b===t.b?1.6:1)*(e.m===t.m?1.25:1);
 return{HUY,GOR,GEC,taban,egilim,sonuc,yuz,talep,carpan,kl};
})();
if(typeof module!=='undefined')module.exports=ORTAK1101;
