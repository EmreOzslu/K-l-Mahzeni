/* 995 · Tempo: kat olaylarının ortak takvimi (Emre, 23 Ara). Yedi ayrı paket kendi meydan sunağını, on paket kendi bahsini koyuyordu; birbirlerini
   bilmedikleri için aynı kata dört dalga sunağı ve dört bahis düşebiliyor, komşu kat boş kalıyordu. Kat kurulduktan sonra isteğe bağlı olaylar sayılır:
   en çok iki meydan (dalga, arena, yarık) ve iki pazarlık (zar, kurban, heykel…); katta zaten büyük bir olay varsa (av, eski kat, devin sırtı, Diyar Bekçisi) tek meydan.
   Kaldırılan olay borç yazılır; hiç olayı olmayan bir kata gelince borçtaki oraya konur (21_fun2 ve 910'un kendi kurucusuyla, katın tohumundan).
   Hiçbir olay oyundan çıkmaz: en uzun süredir görmediğin kalır, yani her tür sırayla gelir. Görev, hikâye, sandık, dinlenme, anahtar, esir ve elle kurulu katlara dokunmaz.
   Kat kurulumu ve tohum bozulmaz, yalnız fazlası kaldırılır. Aynı kata dönersen önce kalanlar tutulur. Ortak oyunda kapalı. Kayıt: P.tempo995. Kapatma: ?c995tempo=0 (yalnız tempo), ?c995=0 (eski ortak anahtar) */
const TEMPO995=(()=>{
 const AK=acik710(995)&&acik710('995tempo'),MEY=['w1altar','altar25','rit910','arena499','breach','skull'],PAZ=['bet5','dice','sac','statue25','relic25','totem','bard','w3seal','camp25'],
  /* borcu geri koyabilen kurucular */KUR={rit910:'rituel910',skull:'lanetliKafatasi',dice:'zar',sac:'kurban',totem:'totem',bard:'ozan'};
 if(!PERSIST.includes('tempo995'))PERSIST.push('tempo995');
 const buyuk=z=>!!(z.kapi955||z.donum268||(z.inter||[]).some(i=>i.kind==='iz954'||i.kind==='sirt972'));
 const hash=(a,k)=>{let h=a|0;for(let i=0;i<k.length;i++)h=Math.imul(h^k.charCodeAt(i),0x01000193);h^=h>>>15;return(Math.imul(h,0x85ebca6b)>>>0)/4294967296;};
 function kaldir(z,it){const i=z.inter.indexOf(it);if(i<0)return;z.inter.splice(i,1);it.used=true;it.hidden=true;if(it.g&&it.g.parent)it.g.parent.remove(it.g);
  const y=o=>o&&Math.abs(o.x-it.x)<.05&&Math.abs((o.z==null?o.y:o.z)-it.z)<.05;
  if(z.labels)z.labels=z.labels.filter(l=>!y(l));
  if(it.kind==='breach'){z.lights=z.lights.filter(l=>!(l.c===0xb050ff&&Math.abs(l.x-it.x)<.05&&Math.abs(l.y===1&&l.z!=null?l.z-it.z:0)<.05));z.emit=z.emit.filter(o=>!(o.k==='breach'&&Math.abs(o.x-it.x)<.05&&Math.abs(o.z-it.z)<.05));}}
 function kur(z){
  if(!AK||!P||!z||z.kind!=='dungeon'||!realFloor(z)||z.boss||z.hand557||z.prolog10||z.train||z.pvp||z.trial||z.eski955||z.ara940||z.kuyu||NET.on||!z.inter)return null;
  const R=P.tempo995&&P.tempo995.s?P.tempo995:(P.tempo995={n:0,s:{},g:{}}),ff=z.ff||z.floor,ki=ff+':'+(z.seed|0),yeni=!R.g[ki];
  const tut=(L,n)=>{const V=[...new Set(z.inter.filter(i=>!i.used&&L.includes(i.kind)).map(i=>i.kind))].filter(k=>!(k==='breach'&&z.mods&&z.mods.breach));if(!V.length)return[];
   const sira=yeni?V.sort((a,b)=>(R.s[a]||0)-(R.s[b]||0)||hash(z.seed|0,a)-hash(z.seed|0,b)):V.sort((a,b)=>(R.g[ki].includes(b)?1:0)-(R.g[ki].includes(a)?1:0));
   const kal=sira.slice(0,n);for(const it of z.inter.slice())if(!it.used&&V.includes(it.kind)&&!kal.includes(it.kind))kaldir(z,it);
   if(yeni)for(const k of sira.slice(n)){const q=KUR[k]?k:MEY.includes(k)?'rit910':'sac';R.b=R.b||{};R.b[q]=Math.min(3,(R.b[q]||0)+1);}return kal;};
  const b=buyuk(z)?1:0,A=tut(MEY,2-b),B=tut(PAZ,2);
  /* uzun boş kat: borçtaki olaylardan biri buraya */
  if(yeni&&!b&&!A.length&&!B.length&&ff>3&&!guestNet()){const D=Object.keys(R.b||{}).filter(k=>R.b[k]>0&&KUR[k]&&FEV[KUR[k]]).sort((x,y)=>(R.s[x]||0)-(R.s[y]||0)||hash(z.seed|0,x)-hash(z.seed|0,y));
   for(const k of D){const g=Math.random;Math.random=KSF950.RNG(z.seed^0x995);try{FEV[KUR[k]](z);}finally{Math.random=g;}if(z.inter.some(i=>i.kind===k&&!i.used)){R.b[k]--;(MEY.includes(k)?A:B).push(k);break;}}}
  if(yeni){R.n++;for(const k of A.concat(B))R.s[k]=R.n;R.g[ki]=A.concat(B);const T=Object.keys(R.g);if(T.length>12)delete R.g[T[0]];}
  return z.tempo995={mey:A,paz:B,buyuk:b};}
 if(AK)ON.add('floor',()=>{try{kur(Z);}catch(e){console.warn('995',e);}},-990,'tempo995');
 return{MEY,PAZ,kur,buyuk};})();
