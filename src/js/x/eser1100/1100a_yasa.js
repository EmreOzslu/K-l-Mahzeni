/* 1100a · Eser bilimi (öneri 31), yasalar. Kuyunun eserleri rastgele değildir ama kuralı yazılı da değildir; her kayıtta kural başkadır ve hepsi aynı kurala uyar.
   Çark    sekiz uyaran gizli bir halkaya dizilidir. Eserin uyandıranı halkada bir yerdir; denenen uyaran ona ne kadar yakınsa tepki o kadar büyüktür, tam karşısı yatıştırır.
   Madde   dört maddenin her biri iki uyarandan birine bağlıdır. Biçim: altı biçimin her biri iki etkiden birine. İz: dört iz bu iki seçimi verir.
   Yani çarkı ve bağları çözen oyuncu, eseri yerde görünce ne olduğunu bilir. Oyun kuralı söylemez, bulduğunu da onaylamaz.
   Gerilim denedikçe birikir: 6'ya varan eser kendi kendine uyanır. Saf hesaptır, node'da sınanır. */
const YASA1100=(()=>{
 const kar=(L,x)=>{const a=L.slice();for(let i=a.length-1;i>0;i--){const j=x()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;},say=n=>[...Array(n).keys()];
 const rast=s=>{let h=(s|0)||1;return()=>{h=Math.imul(h^(h>>>15),0x2c1b3c6d);h=Math.imul(h^(h>>>12),0x297a2d39);h^=h>>>15;h=(h+0x6d2b79f5)|0;return(h>>>0)/4294967296;};};
 const SON=6;
 function yasa(s){const x=rast(s),cark=kar(say(8),x),u=kar(say(8),x),e=kar(say(12),x),iz=kar(say(4),x);return{cark,mal:say(4).map(i=>[u[i*2],u[i*2+1]]),bic:say(6).map(i=>[e[i*2],e[i*2+1]]),iz:iz.map(v=>[v&1,v>>1])};}
 function eser(Y,x){const m=x()*4|0,b=x()*6|0,i=x()*4|0;return{m,b,i,g:1+(x()*3|0),d:[],bt:0,be:0};}
 const uy=(Y,e)=>Y.mal[e.m][Y.iz[e.i][0]],etki=(Y,e)=>Y.bic[e.b][Y.iz[e.i][1]];
 const uzak=(Y,a,b)=>{const d=Math.abs(Y.cark.indexOf(a)-Y.cark.indexOf(b));return Math.min(d,8-d);};
 /* tepki: 4 uyanır · 3 şiddetle titrer · 2 kıpırdar · 1 hiçbir şey · 0 yatışır */
 const TEP=[4,3,2,1,0],GER=[0,2,1,0,-2];
 function dene(Y,e,s){const k=uzak(Y,uy(Y,e),s),t=TEP[k],g0=e.g;e.g=Math.max(0,e.g+GER[k]);e.d.push([s,t]);let kaza=0;if(t===4){kaza=g0<3?0:g0<5?1:2;e.bt=e.be=1;e.g=0;}else if(e.g>=SON){kaza=2;e.be=1;e.kir=1;}return{t,kaza,g:e.g};}
 return{yasa,eser,uy,etki,uzak,dene,rast,kar,SON};
})();
if(typeof module!=='undefined')module.exports=YASA1100;
