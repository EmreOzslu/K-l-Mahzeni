/* 1032 · V10-B4 · Komşu katlar arasında zorluk sıçramasın.
   Ölçüm (bot, şövalye ve cadı, 1–49. kat, 430 koşu): düzeltilen üç kaynak (öteki dalgalanma sürüyor: docs/plan/not/V10-B4.md).
     kalabalık : 22. katta 57, 23'te 80; 36'da 39, 37'de 69 düşman doğuyordu. Kalabalık katta düşman başına hasar biraz düşer, tenha katta biraz artar (×0,72 – ×1,18).
     3 ve 4. kat: okçu ve büyücüler ilk kez burada toplanıyor, takımsız şövalye 1. katın üç katı can kaybediyordu.
     kötü şans : tek katta iki candan fazla kaybedene sıradan düşmanlar gittikçe yumuşar (en çok ×0,55). Patron, lord ve muhafız hiç değişmez.
   Kat ortasında gelen dünya patronu 18_km2'de ayarlandı. Yalnız gerçek katlar. Düşman sayısı, ganimet ve tecrübe aynı kalır. Kapatma: ?c1032=0 */
const EGRI1032=(()=>{
 const AK=acik710(1032),S={z:null,al:0,k:1,n:0},ILK={3:.78,4:.78};
 const bek=f=>36+.5*Math.min(f,50),kat=(f,n)=>clamp(Math.pow(bek(f)/Math.max(8,n),.7),.72,1.18)*(ILK[f]||1);
 const yum=al=>al>2?Math.max(.55,1-(al-2)*.15):1;
 const say=e=>!e.dead&&!e.ally&&!e.boss&&!e.lord&&!e.dummy10;
 if(AK){
  ON.add('floor',()=>{const z=Z;S.z=z;S.al=0;S.k=1;if(!z||!realFloor(z)||z.boss||z.prolog10||guestNet()||z.k1032)return;let n=0;for(const e of z.enemies)if(say(e))n++;if(!n)return;z.k1032=S.k=kat(z.floor,n);S.n=n;for(const e of z.enemies)if(say(e))e.dmg*=S.k;},-40,'egri1032');
  ON.add('hurt',(d,src)=>S.z===Z&&S.al>2&&src&&!src.boss&&!src.lord&&src.pvp==null&&realFloor(Z)?d*yum(S.al):undefined,-60,'egri1032h');
  ON.add('hurtSon',(src,k)=>{if(S.z===Z&&k>0&&src&&!src.boss&&ST&&ST.maxHp)S.al+=k/ST.maxHp;},0,'egri1032s');
 }
 return{AK,S,bek,kat,yum};
})();
