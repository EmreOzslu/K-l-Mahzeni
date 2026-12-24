/* 998 · Ferah: görüntüyü değiştirmeyen küçük tasarruflar ve yer düzeltmeleri (yeni mekanik yok).
   · Sayfa sorgusu: her karede sorulan '.modal' ve '#kimlik' bütün sayfayı taramasın; tek sınıflı sorgu canlı listeden, kimlik doğrudan okunur. Sonuç aynıdır.
   · Mangal: çukurun ya da suyun ortasına denk gelen mangal en yakın taşa alınır, boşlukta durmaz (tohum sırası değişmez).
   · Can çubuğu havuzu (fps17): seçkinlerin kendi renkli çubukları her katta yeni havuz açıyor, eskileri sahnede kalıp her karede boşuna işleniyordu.
     Boş havuz çizim listesine girmez; kat değişince sahibi kalmayan havuzlar bırakılır.
   Kapatma: ?c998=0 */
const FERAH998=(()=>{
 const off=/[?&]c998=0\b/.test(location.search),S={off,mangal:0,havuz:0};if(off)return S;
 if(typeof Document!=='undefined'&&Document.prototype){const D=Document.prototype,q=D.querySelector,L=new Map();
  /* '#a,#b,.c' listesi: canlı kimlik ve sınıf tablosu. Çoğu kare sonuç yoktur ve tarayıcı bütün belgeyi tarıyordu. İki parça birden bulunursa sıra belgeye sorulur */
  const parca=s=>{const P=s.split(',').map(p=>p.trim());return P.length>1&&P.every(p=>/^[.#][A-Za-z_][\w-]*$/.test(p))?P.map(p=>p[0]==='.'?document.getElementsByClassName(p.slice(1)):p.slice(1)):null;};
  D.querySelector=function(s){if(this!==document||typeof s!=='string')return q.apply(this,arguments);let f=L.get(s);
   if(f===undefined){f=/^\.[A-Za-z_][\w-]*$/.test(s)?document.getElementsByClassName(s.slice(1)):/^#[A-Za-z_][\w-]*$/.test(s)?s.slice(1):parca(s);if(L.size<400)L.set(s,f);}
   if(Array.isArray(f)){let b=null;for(let i=0;i<f.length;i++){const e=typeof f[i]==='string'?this.getElementById(f[i]):f[i][0];if(e&&e!==b){if(b)return q.apply(this,arguments);b=e;}}return b;}
   return f===null?q.apply(this,arguments):typeof f==='string'?this.getElementById(f):f[0]||null;};}
 {const _b=brazier;brazier=function(z,x,y,c){if(z&&z.kind==='dungeon'&&z.grid&&cellAt(z,Math.floor(x),Math.floor(y))===2){let b=1e9,X=x,Y=y;const i=Math.floor(x),j=Math.floor(y);
   for(let a=-9;a<10;a++)for(let e=-9;e<10;e++){if(cellAt(z,i+a,j+e)!==0||cellAt(z,i+a+1,j+e)===2||cellAt(z,i+a-1,j+e)===2||cellAt(z,i+a,j+e+1)===2||cellAt(z,i+a,j+e-1)===2)continue;const d=a*a+e*e;if(d<b){b=d;X=i+a+.5;Y=j+e+.5;}}
   if(b<1e9){S.mangal++;x=X;y=Y;}}
  return _b.call(this,z,x,y,c);};}
 if(typeof BAR17!=='undefined'){let z=null,t=0,f=0;const _b=bars17;bars17=function(){const r=_b.apply(this,arguments),A=BAR17.A;for(let i=0;i<A.length;i++)A[i].visible=A[i].count>0;
   if(z!==Z){z=Z;t=2;f=T;}else if(t&&T-f>t){t=0;for(const [k,im] of BAR17.P)if(!im.count&&im.renderOrder>=900){BAR17.P.delete(k);const i=A.indexOf(im);if(i>=0)A.splice(i,1);if(im.parent)im.parent.remove(im);im.dispose();S.havuz++;}}
   return r;};}
 return S;
})();
