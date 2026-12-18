/* 429 · Giyilen her zırh ve miğfer görünür.
   223'ün sınıf başına yedi zırh + yedi miğfer kademesi (0–6) yalnız 222'nin adlandırdığı düşüşlerde
   (zırh/miğferin ~%45'i, nadirlik ≤3, set/eşsiz hariç) açılıyordu. Geri kalan her parça aynı varsayılan
   GLB zırhını gösterdiği için oyuncu yeni tasarımların çoğunu hiç görmüyordu.
   Burada tasarımı olmayan zırh/miğfer, kuşanıldığı an seviyesine ve nadirliğine göre sınıfının kademesini alır:
   ad, temel, istatistik ve değerler değişmez (km222.from = kendi temeli; setDefs aynı temeli okur).
   Eşsiz/set/efsanevi (nadirlik ≥4) 24+ seviyede sınıf yadigârı (kademe 6) giyer.
   İlk kıyafet (il 1, 225) ve başka sınıfın parçası dokunulmaz. Kare başına: iki yuvaya bir WeakSet bakışı.
   Kapatma: SET.gor429=false */
const GOR429={seen:new WeakSet(),n:0,lv:[2,4,7,11,17,24],cap:[1,3,4,5]};
function tier429(it){
 const L=GOR429.lv;let t=L.length-1;while(t>=0&&it.il<L[t])t--;if(t<0)return -1;
 const r=it.rar|0;
 if(r>=4||it.uid||it.set||it.setId)return it.il>=24?6:Math.min(t,5);
 t=Math.min(t,GOR429.cap[r]);
 // 222 ile aynı çeşitlilik: aynı eşya her zaman aynı görünür, komşu kademeye %22 iner.
 let h=Math.imul((it.id|0)^0x429e5a,0x7feb352d);h=(h^(h>>>15))>>>0;
 if(t>0&&t<6&&h%100<22)t--;
 return t;
}
function look429(it,slot,cls){
 if(!it||GOR429.seen.has(it))return;GOR429.seen.add(it);
 if(it.km222||it.kmStarter225||it.kind!=='gear'||it.slot!==slot||!(it.il>=2))return;
 if(typeof GEAR222==='undefined'||!GEAR222[cls]||typeof GEAR223==='undefined'||!GEAR223.rows[cls])return;
 const t=tier429(it);if(t<0)return;
 it.km222={cls,slot,tier:t,from:it.base,vis429:1};GOR429.n++;
}
{const _e=eq170;eq170=function(r,K){
 if(SET.gor429!==false&&typeof P!=='undefined'&&P&&P.rig===r&&P.eq&&P.cls===r.kgc){
  look429(P.eq.armor,'armor',P.cls);look429(P.eq.helm,'helm',P.cls);
 }
 return _e.apply(this,arguments);
};}
