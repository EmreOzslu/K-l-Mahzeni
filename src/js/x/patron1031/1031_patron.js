/* 1031 · V10-B5 · Bölüm sonu patronunun dövüş süresi dar aralıkta kalır.
   Ölçüm (diz çökene kadar, 971): 50. kat patronu aynı seviyede, takıma göre 14–55 sn sürüyordu. Vuruş çarpanı dövüşün saatine bakar.
   Takvim: can 36 sn'de biter. Takvimin %3 önüne kadar hiçbir şey değişmez.
     önde : kül kabuğu sertleşir (en az ×0,06); yanık, zehir ve eşya etkileri de canı takvimin %8 önünden öteye götüremez;
     geride (%15'ten çok): patron yorulur, vuruşlar derine işler (en çok ×3).
     mühür: patronu koruyan sütunlar 7 sn sonra kendiliğinden çatlar, 5 sn'de yıkılır. Sütunu bulamayan oyuncu dokunulmaz patrona vurup duruyordu
            (ölçümde 40 sn'ye kadar). Sütunları kendi kıran yine öne geçer.
   Yalnız bölüm sonu patronları (…50. kat); muhafız, lord, uber ve talim etkilenmez. Bütün hasar kancalarından sonra çalışır. Kapatma: ?c1031=0 */
const PAT1031=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(1031),HIZ=36,PAY=.03,S={e:null,t:0,k:1,s:0,y:0,m:0,c:0};
 const bizim=e=>!!(e&&e.boss&&!e.mid&&!e.lord&&!e.uber12&&e.pvp==null&&!e.practice10&&Z&&Z.boss&&Z.ff===FLOORS_PER_ACT&&realFloor(Z));
 /* p: giden can payı, t: dövüşün saniyesi */
 const carpan=(p,t)=>{const o=p-t/HIZ;return o>PAY?Math.max(.06,1-(o-PAY)*20):o<-.15?Math.min(3,1-(o+.15)*5):1;};
 /* tek dev vuruş, yanık, zehir ve eşya etkisi de canı takvimin %8 önünden aşağı yazamaz. 971'in diz çöktüren alanının dışına sarılır. */
 const tut=e=>{if(e.tut1031)return;e.tut1031=1;const D=Object.getOwnPropertyDescriptor(e,'hp');let h=e.hp;const al=()=>D.get?D.get.call(e):h,yaz=v=>{if(D.set)D.set.call(e,v);else h=v;};
  Object.defineProperty(e,'hp',{configurable:true,enumerable:true,get:al,set(v){if(S.e===e&&!e.dead&&!e.diz971&&!(NET.on&&!NET.host)){const c=al(),alt=e.max*(1-S.t/HIZ-.08);if(v<c&&v<alt)v=Math.min(c,alt);}yaz(v);}});};
 const muhur=(e,dt)=>{const L=e.bm&&e.bm.pil;if(!L||e.bm.pd)return;S.m+=dt;if(S.m<7)return;
  if(!S.c){S.c=1;msg(T('Mühür sütunları çatlıyor.','The seal pillars are cracking.'));}
  for(let i=0;i<L.length;i++){const p=L[i];if(p.dead)continue;p.hp-=p.max*dt/5;if(p.hp<=0){p.hp=0;killEnemy(p,null,{dx:0,dz:1,over:.1,el:'phys'});}}};
 if(AK){
  ON.add('preHit',(e,s,C)=>{if(!C||s&&s.cosm||!bizim(e))return;if(S.e!==e){S.e=e;S.t=0;S.s=S.y=S.m=S.c=0;tut(e);}const k=S.k=carpan(1-e.hp/e.max,S.t);C.m*=k;
   if(k<.5&&!S.s){S.s=1;msg(T('Kül kabuğu sertleşti. Vuruşların sekiyor, ritmini koru.','The ash shell hardens. Your blows glance off, keep your rhythm.'));}
   if(k>1.8&&!S.y){S.y=1;msg(T('Yoruldu. Vuruşların derine işliyor.','It tires. Your blows sink deep.'));}},-1001,'patron1031');
  XTICK.push(dt=>{const e=S.e;if(!e)return;if(e.dead||!Z.enemies||Z.enemies.indexOf(e)<0){S.e=null;return;}if(e.diz971)return;S.t+=dt;if(NET.on&&!NET.host)return;muhur(e,dt);});
 }
 return{AK,S,bizim,carpan,muhur,HIZ};
})();
