/* 1098a · Taş Dili (öneri 45): çözülebilir ölü dil. Sözlük yoktur; oyun hiçbir kelimenin anlamını yazmaz, hiçbir tahmini de onaylamaz.
   Dil kayda özgüdür: 30 kelimenin biçimi, sınıf işaretleri ve dil bilgisi (söz dizimi 3, olumsuzun yeri 2, niteleyenin yeri 2) tohumdan çıkar; hazır çözüm listesi işe yaramaz.
   Cümle yapısı: {s:özne, v:fiil, o:nesne, y:yön, n:1 fiil olumsuz} · ad öbeği 'altin' ya da {a:'altin', q:'iki', b:1 büyük, n:1 olumsuz}. Cümleler 'sonra' ile bağlanır.
   Bu dosyadaki iç kimlikler (blok, su …) oyuncuya hiçbir yerde gösterilmez. Saf hesaptır, node'da sınanır. */
const DIL1098=(()=>{
 const SOZ={i:['blok','sutun','levha','kiris','insan','kuyu','ates','su','altin','kul','kapi','canavar','olum','ad'],v:['ver','vur','ac','bekle','git','kaz','unut'],s:['iki','uc'],z:['ben','sen'],e:['degil','sonra','asagi','yukari','buyuk']};
 const HEP=[],SIN={};for(const k in SOZ)for(const w of SOZ[k]){HEP.push(w);SIN[w]=k;}
 const GOV=['M50 34V96M24 52H76','M28 34V96H76','M26 96V36H74V96','M50 34L78 65L50 96L22 65Z','M24 34L76 96M76 34L24 96','M24 38Q50 112 76 38','M24 94Q50 18 76 94','M30 34V96M70 34V96M30 65H70','M50 96V62L24 36M50 62L76 36','M50 34V68L24 96M50 68L76 96','M50 39A26 26 0 1 1 49.9 39','M50 36A15 15 0 1 1 49.9 36M50 66V96','M24 37H76L24 93H76','M28 34V96M28 36L74 56L28 76','M72 34V96M72 36L26 56L72 76','M24 40H76M24 65H76M24 90H76','M28 34V96M50 34V96M72 34V96','M24 34V72Q24 95 50 95Q76 95 76 72V34M50 34V72','M20 56Q35 32 50 56T80 56M20 86Q35 62 50 86T80 86','M50 34L22 94H78Z','M22 36H78L50 96Z','M50 68Q56 58 63 68Q63 82 48 82Q30 80 32 60Q38 40 58 42Q78 46 76 72','M30 35Q80 50 30 65Q80 80 30 95','M28 34V96M28 65L74 35M28 65L74 95','M72 34V96M72 65L26 35M72 65L26 95','M24 52L50 34L76 52M24 76L50 58L76 76M50 58V96','M22 95V62H50V36H78','M22 36V66H50V95H78','M50 34V96M50 44H76M50 65H26M50 86H70','M30 96V54A20 18 0 0 1 70 54V96M30 74H70','M26 42L74 92M50 67L26 92M38 36H70','M24 36V94H76V36M40 52V78M60 52V78'];
 const BAS=['M28 16H72','M34 24L50 8L66 24','M34 8L50 24L66 8','M33 16H41M59 16H67','M38 7V25M62 7V25','M50 7V25'];
 const rast=s=>{let h=s|0;return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296;};};
 const kar=(L,x)=>{const A=L.slice();for(let i=A.length-1;i>0;i--){const j=x()*(i+1)|0,t=A[i];A[i]=A[j];A[j]=t;}return A;};
 function dil(s){const x=rast(s^0x5a17),g=kar(GOV,x),b=kar(BAS,x),K=Object.keys(SOZ),D={s,sira:['SOV','SVO','VSO'][x()*3|0],olz:x()<.5?0:1/* olumsuz önce / sonra */,nit:x()<.5?0:1/* sayı ve büyük önce / sonra */,no:{},ks:[],bi:{}};kar(HEP,x).forEach((w,i)=>{D.no[w]=i;D.ks[i]=w;D.bi[i]=BAS[BAS.indexOf(b[K.indexOf(SIN[w])])]+g[i];});return D;}
 const ob=(D,p)=>{if(typeof p==='string')return[p];let L=[p.a];if(p.b)L=D.nit?L.concat('buyuk'):['buyuk'].concat(L);if(p.q)L=D.nit?L.concat(p.q):[p.q].concat(L);if(p.n)L=D.olz?L.concat('degil'):['degil'].concat(L);return L;};
 function tek(D,c){let V=c.v?[c.v]:[];if(c.y&&c.v)V=D.nit?V.concat(c.y):[c.y].concat(V);if(c.n)V=D.olz?V.concat('degil'):['degil'].concat(V);const P={S:c.s?ob(D,c.s):[],V,O:c.o?ob(D,c.o):[]};let L=[];for(const k of D.sira)L=L.concat(P[k]);if(c.y&&!c.v)L=D.nit?L.concat(c.y):[c.y].concat(L);return L;}
 /* yapı → iç kimlik dizisi; yazılı hâli rakam dizisidir */
 const sozle=(D,C)=>(Array.isArray(C)?C:[C]).reduce((L,c,i)=>L.concat(i?['sonra']:[],tek(D,c)),[]),yaz=(D,C)=>sozle(D,C).map(w=>D.no[w]);
 const ayni=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]),torba=(a,b)=>a.length===b.length&&ayni(a.slice().sort((x,y)=>x-y),b.slice().sort((x,y)=>x-y));
 /* oyuncunun kurduğu söz, buyruklardan hangisi? tam: doğru, dizim: kelimeler doğru sıra yanlış, yoksa null */
 function coz(D,L,B){let d=null;for(const k in B)for(const c of B[k]){const y=yaz(D,c);if(ayni(y,L))return{k,tam:1};if(!d&&y.length>1&&torba(y,L))d={k,tam:0};}return d;}
 /* ---------- yapıcının dili: dört taş, sayı, olumsuz, sıra, bekleyiş ---------- */
 const TAS=['blok','sutun','levha','kiris'];
 /* adım: {t:'taş', al:[izinli taşlar]} ya da {t:'dur'} (taş verme, bekle) */
 function yapici(D,sv,x){const s=()=>TAS[x()*4|0],bas=(a)=>{let b;do b=s();while(b===a);return b;};
  if(sv<=1){const a=s();return{c:[sv?{v:'ver',o:a}:{o:a}],ad:[{t:'tas',al:[a]}]};}
  if(sv===2){const a=s(),q=x()<.5?'iki':'uc';return{c:[{v:'ver',o:{a,q}}],ad:Array.from({length:q==='iki'?2:3},()=>({t:'tas',al:[a]}))};}
  if(sv===3){const a=s(),b=bas(a);return{c:[{v:'ver',o:a},{v:'ver',o:b}],ad:[{t:'tas',al:[a]},{t:'tas',al:[b]}]};}
  if(sv===4){const a=s();return x()<.5?{c:[{v:'ver',o:{a,n:1}}],ad:[{t:'tas',al:TAS.filter(q=>q!==a)}]}:{c:[{v:'bekle'}],ad:[{t:'dur'}]};}
  const a=s(),b=bas(a),k=x();if(k<.34)return{c:[{v:'bekle'},{v:'ver',o:{a,q:'iki'}}],ad:[{t:'dur'},{t:'tas',al:[a]},{t:'tas',al:[a]}]};if(k<.67)return{c:[{v:'ver',o:{a,q:'iki'}},{v:'ver',o:{a:b,n:1}}],ad:[{t:'tas',al:[a]},{t:'tas',al:[a]},{t:'tas',al:TAS.filter(q=>q!==b)}]};return{c:[{v:'ver',o:a,n:1},{v:'ver',o:b}],ad:[{t:'tas',al:[b]}]};}
 /* ---------- üç mühür: hangisinin ardında ne var? tur: odul · suru · zehir · odulsuru (önce dövüş, sonra iyi ödül) · bos ---------- */
 function kapilar(D,sv,x){const H={odul:[[{o:'altin'}],[{v:'ac'},{o:'altin'}],[{s:'kapi',v:'ver',o:'altin'}],[{o:{a:'olum',n:1}},{o:'altin'}]],suru:[[{o:'canavar'}],[{o:{a:'canavar',q:'uc'}}],[{v:'ac'},{o:'canavar'}],[{o:{a:'altin',n:1}},{o:{a:'canavar',q:'iki'}}]],zehir:[[{o:'olum'}],[{v:'ac',n:1}],[{s:'kapi',v:'ver',o:'olum'}],[{v:'ac'},{o:'olum'}]],bos:[[{o:{a:'altin',n:1}}],[{o:{a:'canavar',n:1}},{o:{a:'altin',n:1}}],[{o:'kul'}]],odulsuru:[[{o:'canavar'},{o:{a:'altin',b:1}}],[{o:{a:'canavar',b:1}},{o:{a:'altin',b:1}}]]};
  const T=sv<1?['odul','suru','zehir']:sv<2?['odul','suru',x()<.5?'bos':'zehir']:sv<3?['odulsuru','odul',x()<.5?'zehir':'suru']:['odulsuru','suru',x()<.5?'bos':'zehir'];
  return kar(T,x).map(t=>{const L=H[t],n=sv<1?1:sv<2?2:L.length;const c=L[Math.min(L.length-1,x()*n|0)];return{t,c,q:c.some(z=>z.o&&z.o.q==='uc')?3:c.some(z=>z.o&&z.o.q==='iki')?2:c.some(z=>z.o&&z.o.a==='canavar'&&z.o.b)?1:0,b:c.some(z=>z.o&&z.o.a==='canavar'&&z.o.b)?1:0};});}
 /* ---------- söz taşı: oyuncunun söyleyebildikleri ---------- */
 const SOYLE={vurc:[[{v:'vur',o:'canavar'}],[{s:'sen',v:'vur',o:'canavar'}]],vurb:[[{v:'vur',o:'ben'}],[{s:'sen',v:'vur',o:'ben'}],[{s:'canavar',v:'vur',o:'ben'}]],vurs:[[{v:'vur',o:'sen'}],[{s:'sen',v:'vur',o:'sen'}],[{s:'ben',v:'vur',o:'sen'}]],altin:[[{v:'ver',o:'altin'}],[{s:'sen',v:'ver',o:'altin'}]],su:[[{v:'ver',o:'su'}],[{s:'sen',v:'ver',o:'su'}]],ates:[[{v:'ver',o:'ates'}],[{s:'sen',v:'ver',o:'ates'}]],olum:[[{v:'ver',o:'olum'}],[{s:'sen',v:'ver',o:'olum'}]],yol:[[{v:'git',y:'asagi'}],[{s:'ben',v:'git',y:'asagi'}],[{s:'kuyu',y:'asagi'}],[{v:'ac',o:'kapi'}]],kaz:[[{v:'kaz'}],[{s:'sen',v:'kaz'}],[{v:'kaz',y:'asagi'}]],bekle:[[{v:'bekle'}],[{s:'sen',v:'bekle'}]],ad:[[{v:'ver',o:'ad'}],[{s:'sen',v:'ver',o:'ad'}]],kim:[[{s:'ben',o:'insan'}],[{o:{a:'canavar',n:1},s:'ben'}]]};
 /* ---------- on levha: taşların anlattığı ---------- */
 const LEVHA=[[{s:'insan',v:'kaz',o:'kuyu'},{o:'su'}],[{s:{a:'insan',n:1},v:'kaz',o:'kuyu'}],[{s:'kuyu',v:'bekle'},{s:'insan',v:'git',y:'asagi'}],[{s:'ben',o:{a:'insan',n:1}},{s:'ben',o:'kapi'}],[{s:'kul',v:'ver',o:{a:'olum',n:1}},{s:'insan',v:'unut',o:'ad'}],[{s:'insan',v:'unut',o:'ad'},{s:'insan',o:'canavar'}],[{s:{a:'insan',q:'uc'},v:'ver',o:'ad'},{v:'ac',o:'kapi'}],[{s:'sen',v:'vur',o:'canavar'},{s:'sen',v:'vur',o:'insan'}],[{s:'sen',v:'git',y:'asagi'},{s:'sen',v:'unut',o:'ad'}],[{v:'vur',n:1},{v:'bekle'},{s:'ben',v:'ver',o:'ad'}]];
 return{HEP,SIN,GOV,BAS,TAS,LEVHA,SOYLE,dil,sozle,yaz,coz,yapici,kapilar,ayni,torba,rast,kar};
})();
if(typeof module!=='undefined')module.exports=DIL1098;
