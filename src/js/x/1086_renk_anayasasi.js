/* 1086 · Renk anayasası (docs/plan/sunum_1089.md, karar 2)
 Yukarı dünya soğuk kurşun ve ıslak taş; sıcak ışık yalnız insan elinin değdiği yerde. Turkuaz yalnız kuyunun dokunduğu şeyde.
 İlk yarım saatte iki kez görünür, ikisi de bir şey ters giderken: kuyunun ilk nefesi (804) ve ilk patronda lambaların kısılması (815).
 12. kattan sonra derinlikle artar, 45. katta tam: taşın tonu (678), uçurumun dibi (830/832), nefes anı.
 Yeni ışık, çizim ya da kare başına nesne yok; 678'in fener renkleri o an için karıştırılır. Kapatma: ?c1086=0 */
var KAPALI1086=/[?&]c1086=0\b/.test(location.search),TQ1086=new THREE.Color(0x35b8a6),KEMIK1086=new THREE.Color(0xe2d6c0);
function derin1086(z){if(KAPALI1086||!z||z.kind!=='dungeon'||z.world||z.sea||z.pvp)return 0;const k=((z.floor|0)-11)/34;return k<=0?0:k>1?1:k;}
/* uçurumun dibi: yukarı katlarda turkuaz diyar kurşuna döner, derinde her diyar turkuaza yaklaşır */
function pal1086(z,p){if(KAPALI1086||!z)return p;if(z.pal1086)return z.pal1086;const k=derin1086(z),a=new THREE.Color(),b=new THREE.Color();
 if(!k&&p.dip!==0x18b8a4)return z.pal1086=p;
 const H=k?{dip:0x18b8a4,koyu:0x04110f,sis:0x0c2624,kiv:0x7cf2e6}:{dip:0x8a7f70,koyu:0x0c0b0a,sis:0x1e1d1c,kiv:0xd8cdb4},u=k?k*.85:1,O={};
 for(const n in p)O[n]=H[n]==null?p[n]:a.setHex(p[n]).lerp(b.setHex(H[n]),u).getHex();return z.pal1086=O;}
const RENK1086=(()=>{
 const S={k:0,an:0,z:null,son:0};if(KAPALI1086)return S;
 PERSIST.push('tq1086');/* bit 1: ilk nefes, bit 2: ilk patron */
 const C=new THREE.Color(),L=TQ1086.clone().convertSRGBToLinear();
 KG800.kare('1086',dt=>{
  const N=NEFES804.S,D=CEHRE678.D;if(S.z!==Z){if(S.an)bitir();S.z=Z;S.k=0;}
  if(!KG800.mahzen(Z)){if(S.k){S.k=0;dip(0);}return;}
  const gor=P.tq1086|0,nefes=N.ev===1||N.ev===2||N.ev===3&&N.e<2.2,pat=N.d815>.05&&performance.now()-N.d815t<220;
  if(!S.an&&nefes&&!(gor&1))S.an=1;else if(!S.an&&pat&&!(gor&2))S.an=2;
  if(S.an===1&&!nefes&&N.ev!==3||S.an===2&&!pat)bitir();
  const h=Math.max(S.an===1&&nefes||S.an===2&&pat?1:0,(nefes||pat?1:.0)*derin1086(Z));
  S.k+=(h-S.k)*Math.min(1,dt*(h>S.k?1.6:1.1));if(S.k<.004&&!h){if(S.k)dip(S.k=0);return;}
  dip(S.k);
  for(let i=0;i<8;i++){const a=(i<4?16+i:26+i)*4+3,b=(i<4?20+i:30+i)*4;if(D[a]<=0)continue;D[b]+=(L.r-D[b])*S.k;D[b+1]+=(L.g-D[b+1])*S.k;D[b+2]+=(L.b-D[b+2])*S.k;D[a]=Math.max(D[a],.5*S.k);}
 });
 function bitir(){P.tq1086=(P.tq1086|0)|S.an;S.an=0;}
 function dip(k){if(typeof UCR832!=='undefined'&&UCR832.U.tq)UCR832.U.tq.value=k;}
 return S;
})();
