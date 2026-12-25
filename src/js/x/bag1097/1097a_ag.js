/* 1097a · İlişki ağı (öneri 38): kalenin yetişkinleri arasında dostluk, aşk, borç ve kin. Burada yalnız hesap var; kalede görünen yüzü 1097b, penceresi 1097c.
   Kayıt P.k1097: b {'A|B':[yakınlık −100..100, bağ]} · bağ 0 yok, 1 sevgili, 2 evli, 3 ayrılmış, 4 gizli · bo [[borçlu, alacaklı, tutar, vade günü, kaçıncı]] (alacaklı '@' oyuncudur)
     v {ad:para} · ifl {ad:gün} · yas {ad:[kim, bitiş günü]} · bil {'A|B':1, '$A|B':1} oyuncunun bildikleri · ol [[gün, tür, a, b]] · oz {tür:sayı}
   Gün 1078'in günüdür. Kişinin mayası (iş, köken, neden, görüş, huy) 29'un kadrosundan gelir; kimin kiminle anlaştığı kayıttan kayda değişir.
   Kalenin boşalmaması için kavga ölümü en çok 60 günde 2, toplam ölü 12'yi geçince hiç olmaz. Geçmişi olan altı kişi (MUAF) ölmez, kaçmaz. */
const BAG1097=(()=>{
 const MUAF=['Dagny','Asger','Sig','Bodil','Vali','Odd'],kl=(v,a,b)=>v<a?a:v>b?b:v,key=(a,b)=>a<b?a+'|'+b:b+'|'+a;
 const HUY={konuskan:{konuskan:3,agzisiki:-1,umutlu:2,yorgun:-2,sarhos:1},agzisiki:{agzisiki:2,sarhos:-3,alayci:-2,dindar:1},alayci:{dindar:-4,umutlu:-2,alayci:3,sarhos:2},umutlu:{umutlu:3,yorgun:1,dindar:2},yorgun:{yorgun:2,sarhos:0,dindar:1},dindar:{dindar:3,sarhos:-4},sarhos:{sarhos:3}};
 const GOR={kaz:{kaz:2,kapat:-3,kork:-1,kazanc:1},kapat:{kapat:2,kork:1,kazanc:-2},kork:{kork:1},kazanc:{kazanc:1}};
 const GEL={tuccar:7,deger:7,avci:6,derin:6,konsey:8,katip:6,kacak:7,nobet:5,talim:5,firin:6,asci:5,garson:4,kumar:3,ciraks:3,cirakd:3,hamal:4,balik:4,multeci:2,dilenci:2,yasli:3,vaiz:3,mumin:2,sig:4};
 const iki=(T,a,b)=>(T[a]&&T[a][b])||(T[b]&&T[b][a])||0;
 const hs=(s,a)=>{let h=s|0;for(let i=0;i<a.length;i++)h=Math.imul(h^a.charCodeAt(i),0x5bd1e995);h^=h>>>13;h=Math.imul(h,0x5bd1e995);return((h^h>>>15)>>>0)/4294967296;};
 function kur(D){/* D: {rec, kadro:[29 satırı], olu(), oldur(ad,tür), yaz(tür,a,b,ek), alt(n) altın ölçüsü} */
  const B=new Map(D.kadro.map(h=>[h[0],h]));
  function rec(){const r=D.rec();if(r.s==null){r.s=(Math.random()*2147483647)|0;}for(const k of['b','v','ifl','yas','bil','oz'])if(!r[k]||typeof r[k]!=='object')r[k]={};for(const k of['bo','ol'])if(!Array.isArray(r[k]))r[k]=[];if(!r.ku)ilk(r);return r;}
  const yas=()=>{const O=D.olu();return D.kadro.filter(h=>h[2]!=='kid'&&!O.has(h[0]));};
  const maya=(r,a,b)=>{const x=B.get(a),y=B.get(b);if(!x||!y)return 0;return iki(HUY,x[8],y[8])+iki(GOR,x[7],y[7])*.8+(x[5]===y[5]?1:0)+(hs(r.s,'m'+key(a,b))-.5)*11;};
  const cek=(r,a,b)=>{const x=B.get(a),y=B.get(b);if(!x||!y||x[4]==='yasli'||y[4]==='yasli'||x[4]==='sig'||y[4]==='sig'||x[4]==='mumin'||y[4]==='mumin')return 0;const yn=n=>{const q=hs(r.s,'y'+n);return q<.06?2:q<.14?1:0;}/* 0 karşı cins, 1 iki cins, 2 aynı cins */,ay=x[9]===y[9],ok=n=>{const q=yn(n);return q===1||(ay?q===2:q===0);};return ok(a)&&ok(b)?1:0;};
  const bag=(r,a,b)=>r.b[key(a,b)]||[0,0],koy=(r,a,b,d)=>{const k=key(a,b),c=r.b[k]||(r.b[k]=[0,0]);c[0]=kl(Math.round((c[0]+d)*10)/10,-100,100);return c;};
  const es=(r,n,t)=>{for(const k in r.b){const c=r.b[k];if(c[1]&&t.includes(c[1])){const[a,b]=k.split('|');if(a===n)return b;if(b===n)return a;}}return null;};
  const say=(r,t)=>{r.oz[t]=(r.oz[t]||0)+1;};
  const ola=(r,g,t,a,b,ek)=>{r.ol.push([g,t,a,b||'']);if(r.ol.length>40)r.ol.shift();say(r,t);D.yaz(t,a,b,ek,g);};
  /* başlangıç: aynı çatının ve işin insanları tanışıktır; üç evli çift, bir sevgili çift, beş borç, iki eski kin */
  function ilk(r){r.ku=1;const x=(()=>{let h=r.s|0;return()=>{h=Math.imul(h^h>>>15,1|h);h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296;};})(),L=yas();
   for(const h of L)r.v[h[0]]=Math.round((h[6]==='borc'?6:h[6]==='altin'?34:20)+(GEL[h[4]]||4)*2*x());
   for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],y=(a[3]===b[3]&&a[3]!=='han'?.5:0)+(a[4]===b[4]?.5:0)+(a[3]==='han'&&b[3]==='han'?.35:0);if(x()<y+.03)koy(r,a[0],b[0],maya(r,a[0],b[0])*5+(x()-.5)*30+8);}
   const cif=(t,s,n)=>{let k=0;for(let d=0;d<900&&k<n;d++){const a=L[x()*L.length|0][0],b=L[x()*L.length|0][0];if(a===b||!cek(r,a,b)||es(r,a,[1,2,4])||es(r,b,[1,2,4])||maya(r,a,b)<1)continue;const c=koy(r,a,b,0);c[0]=s+x()*20|0;c[1]=t;if(t===2)r.bil[key(a,b)]=1;k++;}};cif(2,60,3);cif(1,55,1);
   for(let d=0,k=0;d<200&&k<2;d++){const a=L[x()*L.length|0][0],b=L[x()*L.length|0][0];if(a===b||bag(r,a,b)[1]||maya(r,a,b)>-3)continue;const c=koy(r,a,b,0);c[0]=-58-x()*14|0;k++;}
   for(let k=0;k<5;k++)borc(r,0,x,1);}
  function borc(r,g,x,ilk0){const L=yas(),f=L.filter(h=>(r.v[h[0]]||0)<(h[6]==='borc'||h[4]==='kumar'?16:9)&&!r.bo.some(o=>o[0]===h[0])),z=L.filter(h=>(r.v[h[0]]||0)>32);if(!f.length||!z.length)return;const a=f[x()*f.length|0][0];let b=null;for(let i=0;i<8;i++){const c=z[x()*z.length|0][0];if(c!==a&&bag(r,a,c)[0]>=-10){b=c;break;}}if(!b)return;const m=8+Math.round(x()*14);r.v[b]-=m;r.v[a]+=m;koy(r,a,b,4);r.bo.push([a,b,Math.round(m*1.2),g+8+(x()*5|0),0]);if(!ilk0)say(r,'borc');}
  function oldur(r,g,a,b){const O=D.olu();if(O.has(a))return false;const e=es(r,a,[1,2]);D.oldur(a,b);if(e)r.yas[e]=[a,g+12];r.bo=r.bo.filter(o=>o[0]!==a&&o[1]!==a);for(const k in r.b){const[p,q]=k.split('|');if(p===a||q===a)delete r.b[k];}if(b)for(const h of yas())if(h[0]!==b&&(h[0]===e||hs(r.s,a+h[0])<.12))koy(r,h[0],b,-45);return true;}
  /* bir gün */
  function gun(g,x){const r=rec(),L=yas(),A=L.map(h=>h[0]),O=D.olu();if(A.length<20)return r;
   for(const k in r.b){const[a,b]=k.split('|');if(O.has(a)||O.has(b)){const sag=O.has(a)?b:a;if(r.b[k][1]===2||r.b[k][1]===1)if(!r.yas[sag]&&!O.has(sag))r.yas[sag]=[O.has(a)?a:b,g+12];delete r.b[k];}}
   r.bo=r.bo.filter(o=>!O.has(o[0])&&!O.has(o[1]));for(const n in r.yas)if(r.yas[n][1]<=g||O.has(n))delete r.yas[n];
   for(const h of L){const n=h[0];const he=(GEL[h[4]]||4)*6-(h[6]==='borc'?9:h[4]==='kumar'?6:0),v0=r.v[n]??15;r.v[n]=kl(Math.round((v0+(he-v0)*.07+(x()-.5)*7)*10)/10,0,90);if(r.ifl[n]&&g-r.ifl[n]>=8&&r.v[n]>=11){delete r.ifl[n];ola(r,g,'topar',n);}}
   /* karşılaşmalar */
   const T0=Object.keys(r.b);for(let i=0;i<26;i++){let a,b;if(i<15&&T0.length){const k=T0[x()*T0.length|0],c=r.b[k];if(!c||Math.abs(c[0])<x()*70)continue;[a,b]=k.split('|');}else{const p=L[x()*L.length|0],y=L.filter(h=>h!==p&&(h[3]===p[3]||h[4]===p[4]));const q=x()<.65&&y.length?y[x()*y.length|0]:L[x()*L.length|0];if(q===p)continue;a=p[0];b=q[0];}
    const t=bag(r,a,b)[1];koy(r,a,b,maya(r,a,b)*(t===2?.6:1)*(.5+x())+(x()-.5)*6);}
   for(const k of Object.keys(r.b)){const c=r.b[k],[a,b]=k.split('|');if(!c)continue;
    if(c[1]===0){if(Math.abs(c[0])>4)c[0]=Math.round((c[0]*.985)*10)/10;else if(x()<.1){delete r.b[k];continue;}
     if(c[0]>=40&&x()<.3&&cek(r,a,b)&&!r.yas[a]&&!r.yas[b]){const ea=es(r,a,[1,2,4]),eb=es(r,b,[1,2,4]);if(!ea&&!eb){c[1]=1;say(r,'sevgi');}else if((!ea||bag(r,a,ea)[1]===2)&&(!eb||bag(r,b,eb)[1]===2)&&!es(r,a,[4])&&!es(r,b,[4])&&x()<.3){c[1]=4;say(r,'gizli');}}
     if(c[0]<=-58&&!(r.kv&&g-r.kv.g<3)&&x()<.035){c[2]=(c[2]||0)+1;c[0]=kl(c[0]-8,-100,100);r.kv={a,b,g};ola(r,g,'kavga',a,b);
      const son=r.ol.filter(o=>(o[1]==='bicak')&&g-o[0]<60).length,to=r.oz.bicak||0;if(c[2]>=3&&c[0]<=-82&&son<2&&O.size<12&&x()<.35){let m=x()<.5;if(MUAF.includes(m?a:b))m=!m;const ol=m?a:b,ka=m?b:a;if(!MUAF.includes(ol)&&!D.dokunma(ol)){oldur(r,g,ol,ka);ola(r,g,'bicak',ol,ka);if(!MUAF.includes(ka)&&!D.dokunma(ka)&&x()<.6){D.oldur(ka,null,1);r.bo=r.bo.filter(o=>o[0]!==ka&&o[1]!==ka);ola(r,g,'kacti',ka,ol);}else r.ks=Object.assign(r.ks||{},{[ka]:ol});}}}}
    else if(c[1]===1){c[0]=kl(c[0]+maya(r,a,b)*.3+(x()-.35)*3,-100,100);if(c[0]>=70&&x()<.13&&!r.yas[a]&&!r.yas[b]&&!r.dg){c[1]=2;r.bil[k]=1;r.dg={a,b,g};ola(r,g,'dugun',a,b);}else if(c[0]<34){c[1]=3;ola(r,g,'koptu',a,b);}}
    else if(c[1]===2){c[0]=kl(c[0]+maya(r,a,b)*.22+(x()-.5)*4-(x()<.035?34:0),-100,100);if(c[0]<12&&x()<.3){c[1]=3;c[0]-=25;ola(r,g,'ayri',a,b);}}
    else if(c[1]===4){c[0]=kl(c[0]+x()*1.2,-100,100);if(x()<.05)duyul(r,g,a,b,1);else if(c[0]<20)c[1]=3;}}
   /* borçlar */
   if(x()<.2)borc(r,g,x);
   for(const o of r.bo.slice()){if(o[3]>g)continue;const[a,b]=o;if((r.v[a]||0)>=o[2]+2){r.v[a]-=o[2];if(b==='@')D.altin(o[2],a);else r.v[b]=kl((r.v[b]||0)+o[2],0,90);r.bo.splice(r.bo.indexOf(o),1);if(b!=='@')koy(r,a,b,6);if(b==='@')ola(r,g,'odedi',a,'@');continue;}
    /* elindekini verir, kalanı sonraya */const ver=Math.floor(Math.max(0,(r.v[a]||0)-3));o[3]=g+5;if(ver>=3){r.v[a]-=ver;o[2]-=ver;if(b==='@')D.altin(ver,a);else r.v[b]=kl((r.v[b]||0)+ver,0,90);if(ver>=o[2])continue;}
    o[4]++;if(b!=='@')koy(r,a,b,-22);if(o[4]>=3){r.bo.splice(r.bo.indexOf(o),1);if(b!=='@')koy(r,a,b,-20);if(!r.ifl[a]){r.ifl[a]=g;r.v[a]=0;ola(r,g,'iflas',a,b);}}}
   if(r.dg&&g-r.dg.g>2)r.dg=null;return r;}
  /* gizli bağ ortaya çıkar; kim: 1 kendiliğinden, 2 oyuncu söyledi */
  function duyul(r,g,a,b,kim){const c=r.b[key(a,b)];if(!c||c[1]!==4)return false;c[1]=3;r.bil[key(a,b)]=1;for(const[n,m]of[[a,b],[b,a]]){const e=es(r,n,[2]);if(e){koy(r,n,e,-62);koy(r,m,e,-78);}}ola(r,g,'duyul',a,b,kim);return true;}
  /* ---------- oyuncunun eli ---------- */
  const E={
   borcOde(r,g,o){const i=r.bo.indexOf(o);if(i<0||o[1]==='@')return false;r.v[o[1]]=kl((r.v[o[1]]||0)+o[2],0,90);koy(r,o[0],o[1],18);r.bo[i]=[o[0],'@',o[2],g+10,0];return true;},
   borcSil(r,g,o){const i=r.bo.indexOf(o);if(i<0||o[1]!=='@')return false;r.bo.splice(i,1);r.min=Object.assign(r.min||{},{[o[0]]:g});return true;},
   baris(r,g,a,b,x){const c=bag(r,a,b);if(c[0]>-20||(r.bg||{})[key(a,b)]===g)return null;r.bg=Object.assign(r.bg||{},{[key(a,b)]:g});const p=kl(.42+maya(r,a,b)*.035+((r.min||{})[a]||(r.min||{})[b]?.2:0),.12,.85),ok=x()<p;koy(r,a,b,ok?38:-14);if(ok&&r.b[key(a,b)])r.b[key(a,b)][2]=0;return ok;},
   selam(r,g,a,b){const c=bag(r,a,b);if(!cek(r,a,b)||c[1]||es(r,a,[1,2])||es(r,b,[1,2])||(r.bg||{})[key(a,b)]===g)return null;r.bg=Object.assign(r.bg||{},{[key(a,b)]:g});koy(r,a,b,maya(r,a,b)>-2?20:-16);return maya(r,a,b)>-2;},
   soyle(r,g,a,b){return duyul(r,g,a,b,2);}};
  /* bir kişinin bütün bağları: [öteki, yakınlık, bağ, bilinen] */
  const cevre=(r,n)=>{const O=[];for(const k in r.b){const[a,b]=k.split('|');if(a===n||b===n)O.push([a===n?b:a,r.b[k][0],r.b[k][1],!!r.bil[k]]);}return O;};
  return{rec,gun,yas,bag,es,maya,cek,cevre,E,duyul,koy,key,B};}
 return{kur,MUAF,key,kl};
})();
if(typeof module!=='undefined')module.exports=BAG1097;
