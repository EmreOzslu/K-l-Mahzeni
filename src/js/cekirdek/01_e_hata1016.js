/* 1016 · Hata defteri: kodda 2000 kadar boş catch var; içinde kalan hata kimseye görünmez, bozukluk "garip" diye anlatılır.
   build.py boş catch bloklarına KH(hata) çağrısı ekler. Aynı ileti tek satırdır: kaç kez olduğu ve ilk örneğin yeri tutulur, en çok 60 satır.
   Kare döngüsünde maliyeti yok (yalnız hata olunca çalışır), dışarı hiçbir şey gönderilmez. Görmek için: __hatalar() */
{const M=new Map();let top=0;
 self.KH=e=>{top++;try{const a=e&&e.name?e.name+': '+String(e.message).slice(0,160):String(e).slice(0,160),k=M.get(a);if(k){k.n++;return;}if(M.size<60)M.set(a,{n:1,t:Math.round(performance.now()),yer:String(e&&e.stack||'').split('\n').slice(1,4).map(s=>s.trim().replace(/https?:\/\/[^/]+/,'')).join(' < ')});}catch(x){/*defter*/}};
 self.__hatalar=()=>[...M].map(([ileti,k])=>({ileti,...k})).sort((a,b)=>b.n-a.n);self.__hatalar.top=()=>top;}
