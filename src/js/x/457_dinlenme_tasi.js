/* 457 · Dinlenme taşı: güvenli odada ateşin yanında rünlü dikili taş, bağdaş kurup dinlenme.
   Emre: "o dikili taşla etkileşim tuşuna basarsak karakterimiz o odada yere bağdaş kurarak oturur ve biraz dinlenir"
   · "ekran yukardan film gibi biraz daralır kamera %30 yataylaşır %50 karakterimize yaklaşır"
   · "beceri pasifi itemleri ... ipuçları lore ... combolar hakkında bilgiler" · "statları pasifleri becerileri itemleri düzenleyebileceğimiz"
   · "hasar almaz hasar gelmez (kül yağmuru dahil)" · "tatlı taverna müziği ... rahatlatıcı".
   Güvenli odada taş yoktu (268 yalnız ateş koyar); taş ateşin yanına eklenir. Yeni ışık yok: rünler ışık saçmayan pirinç yüzeyler.
   Hareket: Mesh2Motion insan kütüphanesinden (CC0, github.com/Mesh2Motion/mesh2motion-app) "kneel" (oturuş) ve
   "meditate" (bağdaş) klipleri, tools/mocap_dinlen457.py ile Pas Şövalyesi ve Fırtına Cadısı iskeletlerine tüm gövdeyle
   aktarıldı. Lisanslı veya ticari olmayan kayıttan veri yok. Diğer sınıflarda poz yok; kamera, şerit, defter ve müzik çalışır.
   Müzik: assets/muzik/han457.mp3, tools/han_muzik457.py ile özgün prosedürel (dış örnek yok).
   Oda: güvenli odanın içinde hasar yok (düşman, tuzak, yanma, bölge kuralı: kül yağmuru, zehirli sis, kızgın zemin).
   Kalkış: taşa yeniden bas, defterdeki Kalk, Esc, hareket, takla veya beceri. Yakında düşman varken oturulmaz.
   Kapatma: SET.dinlen457=false (taş çıkmaz, oda 268'deki gibi kalır). */
// <457-veri> tools/mocap_dinlen457.py üretir, elle düzenleme · Mesh2Motion CC0 · kneel:2457c3624805 meditate:d9102b6851bc
const DIN457_DATA={"bones":["pelvis","spine_01","spine_02","spine_03","neck_01","head","clavicle_r","upperarm_r","lowerarm_r","hand_r","clavicle_l","upperarm_l","lowerarm_l","hand_l","thigh_l","calf_l","foot_l","ball_l","thigh_r","calf_r","foot_r","ball_r"],"sovalye":{"otur":{"dur":1.05,"h":[0.95,0.945,0.926,0.879,0.81,0.73,0.646,0.571,0.513,0.484],"q":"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"},"bagdas":{"dur":2.8,"h":[0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05],"q":"9FgAAAAACFwvAwAAAAD1f5IBAAAAAP1/oesAAAAAXX4jGgAAAABMfVXvAAAAAOh+4vcEz7pGbF64F4UIUFkoWLVFkBCjJsdiXQfwHoUG0Hvi9/wwRrlsXh0n9PVqpgRSejaD7c/hSG4vDZ7hmPLoersW/r6itwVQFHWyCtHiWykwzEcGCQmGdHvfUdwzDrB10xLLOV5HJ1fpbpXxpRvDN8T0Y/FT9kt+e9+vI83xsHX0WAAAAAAIXC8DAAAAAPV/kgEAAAAA/X+h6wAAAABdfqoZAAAAAGV9Ve8AAAAA6H6u90bPEEYHX4AXJwjtWZ9XQEWhEGEmMGO4B/Ue9QbDe673ujDwuQhf7yYs9sGlZ1HdNXLtJuKqbpUNmuEd8s96uxb+vqK3BVAUdbIK0eJbKTDMRwYJCYZ0e99R3DMOsHXTEss5XkcnV+lulfGlG8M3xPRj8VP2S357368jzfGwdfRYAAAAAAhcLwMAAAAA9X+SAQAAAAD9f6HrAAAAAF1+tRgAAAAAl31V7wAAAADofj/30M+nREpgDBdlBzZbelZMRMQQ2iUGZHUIBR/iB6R7P/cwMFm7SmCMJpz2Y6QZUJA0UO3f4nVvaA6N4RrxlXq7Fv6+orcFUBR1sgrR4lspMMxHBgkJhnR731HcMw6wddMSyzleRydX6W6V8aUbwzfE9GPxU/ZLfnvfryPN8bB19FgAAAAACFwvAwAAAAD1f5IBAAAAAP1/oesAAAAAXX7QFwAAAADDfVXvAAAAAOh+2/ZS0FtDamGjFrsGW1xrVWND5hBYJc5kIQkVH78IhXvb9q4vpbxqYTMm/fYqo+ROUjMx7Y/jMXAsD37hKfBbersW/r6itwVQFHWyCtHiWykwzEcGCQmGdHvfUdwzDrB10xLLOV5HJ1fpbpXxpRvDN8T0Y/FT9kt+e9+vI83xsHX0WAAAAAAIXC8DAAAAAPV/kgEAAAAA/X+h6wAAAABdfp8XAAAAAMx9Ve8AAAAA6H7G9m7QE0OnYYwWmAaZXDBVMEPtEDwl+WRGCRkf7gh+e8b2ki/tvKdhHyYP9+eioU4MMyrtteNZcFUPe+H07096uxb+vqK3BVAUdbIK0eJbKTDMRwYJCYZ0e99R3DMOsHXTEss5XkcnV+lulfGlG8M3xPRj8VP2S357368jzfGwdfRYAAAAAAhcLwMAAAAA9X+SAQAAAAD9f6HrAAAAAF1+XRgAAAAAqH1V7wAAAADofhr3AdArRLZg5BYlB6VbFFbzQ9EQqCVTZLcICh83CJl7Gvf/L9W7tmBqJsL27KOlTxk0RO0g47xvsw6I4b7wgHq7Fv6+orcFUBR1sgrR4lspMMxHBgkJhnR731HcMw6wddMSyzleRydX6W6V8aUbwzfE9GPxU/ZLfnvfryPN8bB19FgAAAAACFwvAwAAAAD1f5IBAAAAAP1/oesAAAAAXX5uGQAAAAByfVXvAAAAAOh+kvdoz7ZFWF9hF/QHQFpWVwVFqhBAJmRj6Af5HjAHu3uS95gwSrpYX9YmSfZopRRRiDVq7VXi3m7KDZjh3PHBersW/r6itwVQFHWyCtHiWykwzEcGCQmGdHvfUdwzDrB10xLLOV5HJ1fpbpXxpRvDN8T0Y/FT9kt+e9+vI83xsHX0WAAAAAAIXC8DAAAAAPV/kgEAAAAA/X+h6wAAAABdfh0aAAAAAE59Ve8AAAAA6H7f9wjPsEZ1XrQXgAhYWSFYr0WREJ4mzWJiB/AeiwbPe9/3+DBQuXVeGif39WCm+1FyNoLt1OFNbjQNn+GQ8ud6uxb+vqK3BVAUdbIK0eJbKTDMRwYJCYZ0e99R3DMOsHXTEss5XkcnV+lulfGlG8M3xPRj8VP2S357368jzfGwdQ=="}},"cadi":{"otur":{"dur":1.05,"h":[0.95,0.945,0.926,0.879,0.81,0.73,0.646,0.571,0.513,0.484],"q":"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"},"bagdas":{"dur":2.8,"h":[0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05],"q":"9FgAAAAACFwvAwAAAAD1f5IBAAAAAP1/XP0AAAAA+H+ACAAAAAC3fy7tAAAAAJt+Busc2eJMTVzzF6oIQFkkWKREThN/KEdi8AdyIQEICXsG6+QmHrNNXFcn0fWEpgBSpTVz6lvguW03DSLfsvAKelkXrb/Vt5NQt3R8CWnhpinqy/AOTQe7c0HgtxtZ+rp4bxMMOTRHpVeSbjbz+xwpOHP0Bei09tp8QeBJ5KcFunj0WAAAAAAIXC8DAAAAAPV/kgEAAAAA/X9c/QAAAAD4fwQIAAAAAL9/Lu0AAAAAm3686kXZMUzgXLsXTAjeWZtXMURiEzoor2JDCHcheAj6erzquybPs+BcKicK9tulY1ELNWDqtuAbbpQNH98w8O95WRetv9W3k1C3dHwJaeGmKerL8A5NB7tzQeC3G1n6unhvEww5NEelV5JuNvP7HCk4c/QF6LT22nxB4EnkpwW6ePRYAAAAAAhcLwMAAAAA9X+SAQAAAAD9f1z9AAAAAPh/CgcAAAAAzX8u7QAAAACbfiHqm9m4ShBeSBeKByZbdlZBQ4sTrSeEY+0IhiFxCdh6IeplJki1EF7IJnr2fKQVUMIzOOp44eVuUg4S3x/vsXlZF62/1beTULd0fAlp4aYp6svwDk0Hu3NB4LcbWfq6eG8TDDk0R6VXkm428/scKThz9AXotPbafEHgSeSnBbp49FgAAAAACFwvAwAAAAD1f5IBAAAAAP1/XP0AAAAA+H8hBgAAAADZfy7tAAAAAJt+lenu2V5JIF/fFt8GTFxoVVxCshMlJ0xkiQmWIVsKtXqV6RImorYgX3Am2/ZDo+BOiTIU6jDin28DDwXfIO50eVkXrb/Vt5NQt3R8CWnhpinqy/AOTQe7c0HgtxtZ+rp4bxMMOTRHpVeSbjbz+xwpOHP0Bei09tp8QeBJ5KcFunj0WAAAAAAIXC8DAAAAAPV/kgEAAAAA/X9c/QAAAAD4f/AFAAAAANx/Lu0AAAAAm3536f/ZEklZX8kWvAaKXC1VKkK7Ewgnd2SqCZkhjAqtenfpASbutllfXCbu9gCjnU5FMgzqWOLIbygPAt/o7WZ5WRetv9W3k1C3dHwJaeGmKerL8A5NB7tzQeC3G1n6unhvEww5NEelV5JuNvP7HCk4c/QF6LT22nxB4EnkpwW6ePRYAAAAAAhcLwMAAAAA9X+SAQAAAAD9f1z9AAAAAPh/sQYAAAAA0n8u7QAAAACbfuzputk3SnZeIBdJB5ZbEVbqQpoTeCfRYykJiyHLCct67OlGJsm1dl6nJqD2BaShT00zKuq84Stvlg4O373umnlZF62/1beTULd0fAlp4aYp6svwDk0Hu3NB4LcbWfq6eG8TDDk0R6VXkm428/scKThz9AXotPbafEHgSeSnBbp49FgAAAAACFwvAwAAAAD1f5IBAAAAAP1/XP0AAAAA+H/HBwAAAADCfy7tAAAAAJt+lepa2dNLLF2dFxkIMVpTV/hDbBMYKONibwh6IbYI8nqV6qYmLbQsXREnJ/aCpRBRtzRW6ufgT27EDRzf7O/geVkXrb/Vt5NQt3R8CWnhpinqy/AOTQe7c0HgtxtZ+rp4bxMMOTRHpVeSbjbz+xwpOHP0Bei09tp8QeBJ5KcFunj0WAAAAAAIXC8DAAAAAPV/kgEAAAAA/X9c/QAAAAD4f3kIAAAAALd/Lu0AAAAAm34C6x7Z2ExVXO8XpghIWR1YnkRPE3ooTWL1B3MhBwgIewLr4iYos1VcVSfU9Xqm91GdNXLqYOC+bTwNIt+q8Al6WRetv9W3k1C3dHwJaeGmKerL8A5NB7tzQeC3G1n6unhvEww5NEelV5JuNvP7HCk4c/QF6LT22nxB4EnkpwW6eA=="}}};
// </457-veri>
// Read-only route forecast for the standard first expedition. No map or save mutation.
function restRoute507(z){
 if(!realFloor(z)||z.ff==null||!Number.isInteger(z.floor)||z.floor<1||z.floor>FLOORS_PER_ACT)return null;
 const next={floor:z.floor,warden:0,refuge:0,gate:z.floor<25?25:z.floor<50?50:0};
 if(on268())for(let n=z.floor+1;n<=FLOORS_PER_ACT&&(!next.warden||!next.refuge);n++){
  const f=plan268(n);
  if(f.donum&&!next.warden)next.warden=n;
  if(f.safe&&!next.refuge)next.refuge=n;
 }
 return next;
}
// Read the current exit mechanics, not predicted clears or save data.
function restExitStep(z){
 if(!realFloor(z)||z.boss||z.mid||z.ff==null||!z.exitIt)return '';
 if(!z.exitIt.hidden&&!z.exitIt.used)return 'portal';
 if(!z.exitIt.hidden)return '';
 if(z.inter?.some(it=>it.kind==='gchest'&&!it.used&&!it.hidden))return 'chest';
 return z.enemies?.some(e=>e.guard&&!e.dead&&!e.gone)?'warden':'';
}
function restExitCard(z){
 const step=restExitStep(z);if(!step)return '';
 const copy={
  warden:['Kat Bekçisi’ni yen. Çıkışı açan sandık, Bekçi düşünce ortaya çıkar.','Defeat the Floor Warden. The chest that unlocks the exit appears when the warden falls.'],
  chest:['Bekçi Sandığı’nı aç. Taş geçidin mührü kalkacak.','Open the Warden’s Chest to lift the seal on the stone portal.'],
  portal:['Mühür kalktı. Turkuaz geçitten bir sonraki kata in.','The seal is lifted. Take the turquoise portal to the next floor.']
 }[step];
 return `<div class="cd" data-rest-exit-step="${step}"><span class="ic" aria-hidden="true" style="color:#d9b27a">↧</span><div class="tx"><b>${T16('Bu katın çıkışı','Exit this floor')}</b><p>${T16(copy[0],copy[1])}</p></div></div>`;
}
// 511 · Hazır takıma göre isteğe bağlı saha talimi; otomatik beceri, ödül ve kayıt yok.
const REST_TRAIN511={
 sovalye:[
  ['s_kalkan','s_ezici',['Geçidi tut','Hold the passage'],['Dar geçitte Kalkan Hücumu ile sırayı boz. Durduğun yerde, önündeki hatta Ezici Darbe indir.','Break the line with Shield Charge in a narrow passage. Plant your feet, then aim Crushing Blow down the lane.']],
  ['s_yarma','s_ezici',['İki adımda ağır darbe','A heavy hit in two steps'],['Yakından Yarma ile öfke topla. Düşmanlar önünde dizilince Ezici Darbe kullan.','Build Rage up close with Cleave. Use Crushing Blow when enemies line up in front of you.']]
 ],
 cadi:[
  ['c_buzhalka','c_goktasi',['Dondur, sonra düşür','Freeze, then drop'],['Yaklaşanları Buz Halkası ile yavaşlat veya dondur. Hemen durdukları yere Göktaşı hedefle; düşmesi zaman alır.','Slow or freeze approaching enemies with Ice Ring. Aim Meteor where they stopped; it takes a moment to land.']],
  ['c_kivilcim','c_atestopu',['Mesafeyi koru','Keep your distance'],['Menzilde kalıp Kıvılcım Oku ile mana topla. Düşmanlar sıkıştığında öndekine Ateş Topu gönder.','Stay at range and build mana with Spark Bolt. When enemies bunch up, send a Fireball at the first one.']]
 ]
};
const REST_HINTS06=[
 [1,['Dar bir ağız gördüğünde bir adım geri çekil; kalabalığın aynı anda etrafını sarmasını önle.','When a passage narrows, step back so the whole pack cannot surround you at once.']],
 [2,['Kül yoğunlaşınca açık zeminde bekleme. Siperin ardından sakinleşen aralığı kullan.','When the ash thickens, do not wait in the open. Use the lull after taking cover.']],
 [5,['Yeni odaya girerken önce açık geri dönüş hattını gör; ilk saldırıyı bütün becerilerini harcamadan oku.','Find a clear way back when entering a room. Read the first attack before spending every skill.']]
];
function restTrainingScope511(cls,z){
 return realFloor(z)&&Number.isInteger(z.floor)&&z.floor>=1&&z.floor<=FLOORS_PER_ACT&&z.ff===z.floor&&Object.hasOwn(REST_TRAIN511,cls);
}
function restTrainingChoices511(cls,load,z){
 if(!restTrainingScope511(cls,z)||!Array.isArray(load))return [];
 const keys=new Set(load.map(s=>s?.key));
 return REST_TRAIN511[cls].filter(p=>keys.has(p[0])&&keys.has(p[1])).slice(0,2);
}
function restTraining511(cls,load,z){
 return restTrainingChoices511(cls,load,z)[0]||null;
}
function restTrainingCard511(cls,load,z){
 if(!restTrainingScope511(cls,z))return '';
 const cards=restTrainingChoices511(cls,load,z);
 const visible=cards.map(p=>{
  const names=p.slice(0,2).map(k=>esc(load.find(s=>s?.key===k).n)).join(' → ');
  return `<div class="cd" data-training511><span class="ic" style="color:#d9b27a">✦</span><div class="tx"><b>${T16('Saha talimi','Field drill')} · ${esc(T16(...p[2]))}</b><p>${esc(T16(...p[3]))}</p><em>${names}</em></div></div>`;
 }).join('');
 const hint=REST_HINTS06.find(([last])=>z.floor<=last)?.[1];
 return visible+(hint?`<div class="cd" data-rest-hint06><span class="ic" aria-hidden="true">◈</span><div class="tx"><b>${T16('Bölge notu','Area note')}</b><p>${esc(T16(...hint))}</p></div></div>`:'');
}
const DIN457={
 st:0,        // 0 ayakta · 1 oturuyor · 2 bağdaşta · 3 kalkıyor
 ph:0,lc:0,uB:0,quick:0,cam:0,sx:0,sxs:0,w:0,hr:1,hp:null,ax:0,az:0,
 tab:'sk',ui:null,mus:null,mg:null,ashHid:0,
 qa:new THREE.Quaternion(),qb:new THREE.Quaternion(),qc:new THREE.Quaternion(),qp:new THREE.Quaternion(),v:new THREE.Vector3(),v2:new THREE.Vector3(),dv:new THREE.Vector3(),face:0,
 A:1.05,      // oturuş klibinin oyundaki süresi (veride de var)
 B:.7,        // dizden bağdaşa harman
 on(){return SET.dinlen457!==false;},
 posed(){return !LOW&&!!P&&(P.cls==='sovalye'||P.cls==='cadi')&&!!DIN457_DATA[P.cls];},
 clip(cls,k){const d=DIN457_DATA[cls]?.[k];if(!d)return null;
  if(!d.f){const s=atob(d.q),n=s.length>>1,f=new Float32Array(n);
   for(let i=0;i<n;i++){let v=s.charCodeAt(2*i)|s.charCodeAt(2*i+1)<<8;if(v>32767)v-=65536;f[i]=v/32767;}d.f=f;d.n=d.h.length;}
  return d;},
 bones(K){if(K.din457)return K.din457;let sk=null;K.s.traverse(o=>{if(!sk&&o.isSkinnedMesh)sk=o.skeleton;});
  const out=sk?DIN457_DATA.bones.map(n=>sk.bones.find(b=>b.name===n)||null):[];return K.din457=out.every(Boolean)?out:[];},
 // klip d'nin u anındaki j. kemik dönüşü → q; yükseklik oranı döner
 at(d,u,j,q){const m=DIN457_DATA.bones.length,n=d.n,x=Math.max(0,Math.min(1,u))*(n-1),i=Math.min(n-2,x|0),t=x-i,f=d.f;
  const a=(i*m+j)*4,b=a+m*4;q.set(f[a],f[a+1],f[a+2],f[a+3]);this.qc.set(f[b],f[b+1],f[b+2],f[b+3]);q.slerp(this.qc,t);
  return d.h[i]+(d.h[i+1]-d.h[i])*t;},
 sm(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);},
 // ph ekseni: [0,A] oturuş · [A,A+B] dizden bağdaşa · sonrası bağdaş döngüsü (lc)
 draw(K,r){
  const B=this.bones(K),m=B.length;if(!m||!this.posed())return;
  const A=this.clip(P.cls,'otur'),C=this.clip(P.cls,'bagdas');if(!A||!C)return;
  const w=this.w;if(w<=0)return;
  const pel=B[0],v=this.v,ys=pel.getWorldPosition(v).y,g=r.root.getWorldPosition(this.v2).y;
  const ph=this.ph,loop=this.st===2,uC=loop?.5-.5*Math.cos(this.lc/C.dur*Math.PI):this.uB;
  let hr=1;
  for(let j=0;j<m;j++){
   let h;
   if(loop||ph>=this.A+this.B)h=this.at(C,uC,j,this.qa);
   else if(ph<=this.A)h=this.at(A,ph/this.A,j,this.qa);
   else{const k=this.sm((ph-this.A)/this.B),h1=this.at(A,1,j,this.qa),h2=this.at(C,uC,j,this.qb);this.qa.slerp(this.qb,k);h=h1+(h2-h1)*k;}
   if(j===0)hr=h+.05*(1-h); // kaynak kalça kemiği yere çok yakın: oyun gövdesi yere gömülmesin diye hafif kaldır
   B[j].quaternion.slerp(this.qa,w);
  }
  this.hr=hr;
  K.s.updateMatrixWorld(true);
  const yc=pel.getWorldPosition(v).y,yd=g+(ys-g)*(1+(hr-1)*w),pa=K.s.parent;
  if(Math.abs(yd-yc)>1e-4&&pa){
   // dünya Y farkı ebeveynin yerel uzayına (gövde eğik olabilir)
   pa.matrixWorld.decompose(this.v2,this.qp,this.dv);const sc=Math.max(1e-6,this.dv.y);
   this.dv.set(0,yd-yc,0).applyQuaternion(this.qp.invert()).divideScalar(sc);
   K.s.position.add(this.dv);K.s.updateMatrixWorld(true);}
 },
 camps(z){
  if(!z||z.kind!=='dungeon')return [];
  const main=z.safe268,out=main?[main]:[];
  for(const r of z.rooms||[]){
   const f=r.w1fire;
   if(r===main?.r||r.w1k!=='nefes'||!f)continue;
   out.push(f.rest457||(f.rest457={r,x:f.x,y:f.z,corner:true}));
  }
  return out;
 },
 room(){
  if(!P||typeof inRoom268!=='function')return null;
  return this.camps(Z).find(s=>inRoom268(s.r,P.x,P.z,s.corner?0:.3)&&
   (!s.corner||Math.hypot(P.x-s.x,P.z-s.y)<3.2))||null;
 },
 near(){if(!Z)return 0;for(const e of Z.enemies)if(!e.dead&&!e.ally&&!e.hidden&&Math.abs(e.x-P.x)<7&&Math.abs(e.z-P.z)<7)return 1;return 0;},
 toggle(){if(this.st===1||this.st===2)this.rise(false);else this.sit();},
 sit(){
  if(!this.on()||!P||P.dead||MODE!=='play'||this.st===1||this.st===2)return;
  const s=this.room();if(!s)return;
  if(this.near()){msg(T16('Yakında düşman var: önce odayı temizle','An enemy is near: clear the room first'));return;}
  this.station=s;
  if(this.st===0){this.ph=0;this.lc=0;this.uB=0;}
  this.st=1;this.quick=0;this.ax=P.x;this.az=P.z;
  P.face=this.face=Math.atan2(s.x-P.x,s.y-P.z);P.act=null;P.busy=0;
  document.body.classList.add('rest457');
  try{sfx('ui_open');}catch(e){}
  this.music(true);
 },
 rise(quick){
  if(this.st!==1&&this.st!==2)return;
  if(this.st===2){this.uB=.5-.5*Math.cos(this.lc/(this.clip(P.cls,'bagdas')?.dur||2.8)*Math.PI);this.ph=this.A+this.B;}
  this.st=3;this.quick=quick?1:0;
  this.panel(false);document.body.classList.remove('rest457');
  this.music(false);
 },
 stop(){this.st=0;this.station=null;this.ph=0;this.w=0;this.panel(false);document.body.classList.remove('rest457');this.music(false);this.ash(false);},
 ash(h){try{if(typeof AMB75==='undefined'||!AMB75.pts)return;
  if(h&&!this.ashHid&&AMB75.pts.visible){AMB75.pts.visible=false;this.ashHid=1;}
  else if(!h&&this.ashHid){AMB75.pts.visible=true;this.ashHid=0;}}catch(e){}},
 music(on){
  try{
   const c=AU&&AU.ctx;
   if(on){
    if(!c||!SET.sound)return;
    if(!this.mus){this.mus=mel6('@assets/muzik/han457.mp3');this.mg=c.createGain();this.mg.gain.value=0;this.mus.output.connect(this.mg);this.mg.connect(AU.m);}
    this.mus.play()?.catch?.(()=>{});
    const g=this.mg.gain;g.cancelScheduledValues(c.currentTime);g.setValueAtTime(g.value,c.currentTime);g.linearRampToValueAtTime(.5,c.currentTime+2.2);
   }else if(this.mus&&c){
    const g=this.mg.gain;g.cancelScheduledValues(c.currentTime);g.setValueAtTime(g.value,c.currentTime);g.linearRampToValueAtTime(0,c.currentTime+1.4);
    const me=this.mus;clearTimeout(this.mt);this.mt=setTimeout(()=>{if(!(DIN457.st===1||DIN457.st===2))me.pause();},1500);
   }
   if(typeof dmusSync==='function')dmusSync();
  }catch(e){}
 },
 // taş: ateşin yanında, ateşe dönük; ışık yok
 stone(z,s){
  let x=null,y=null;
  const r=s.r,tile=(x,y)=>cellAt(z,Math.floor(x),Math.floor(y))===0;
  function ok(px,py,clearance){
   return px>=r.x+.34&&py>=r.y+.34&&px<=r.x+r.w-.34&&py<=r.y+r.h-.34&&
    tile(px,py)&&tile(px+clearance,py)&&tile(px-clearance,py)&&tile(px,py+clearance)&&tile(px,py-clearance)&&
    !z.inter.some(i=>!i.used&&!i.hidden&&Math.hypot(i.x-px,i.z-py)<.62);
  }
  for(const radius of [1.89,1.52,2.26,1.12])for(let k=0;k<16&&x==null;k++){
   const a=k*Math.PI/8+.6,px=s.x+Math.cos(a)*radius,py=s.y+Math.sin(a)*radius;
   if(ok(px,py,.27)){x=px;y=py;}
  }
  if(x==null)for(let k=0;k<16&&x==null;k++){
   const a=k*Math.PI/8+.6,px=s.x+Math.cos(a)*.86,py=s.y+Math.sin(a)*.86;
   if(ok(px,py,.10)){x=px;y=py;}
  }
  // Never record an installed marker when placement didn't succeed.
  if(x==null)return false;
  const M=propMats(),g=new THREE.Group();g.name='dinlenme-tasi457';g.position.set(x,0,y);g.rotation.y=Math.atan2(s.x-x,s.y-y);
  if(!DIN457.rm)DIN457.rm=new THREE.MeshBasicMaterial({color:0xd9b27a});
  const st=mesh(RG.box,M.stoneD,g,0,.82,0,.52,1.64,.3);st.rotation.z=.05;st.rotation.x=-.04;
  mesh(RG.box,M.stoneD,g,0,1.68,0,.4,.14,.26).rotation.z=-.12;
  for(let i=0;i<5;i++){const a=i/5*6.28;mesh(RG.sph,M.stoneD,g,Math.cos(a)*.42,.05,Math.sin(a)*.3,.16,.1,.16);}
  // rünler: iki yüzde dikey dizi
  const R=[[0,1.32,.04,.03],[-.09,1.08,.03,.07],[.08,.86,.035,.035],[0,.62,.025,.08],[-.06,.42,.04,.03]];
  for(const side of[1,-1])for(const[rx,ry,w,h]of R){const o=mesh(RG.box,DIN457.rm,g,rx*side,ry,.152*side,w*1.6,h*1.6,.012);o.rotation.z=(rx*7)%0.6;}
  z.group.add(g);
  z.inter.push({kind:'rest457',x,z:y,r:2.65,label:T16('Dinlenme Taşı · dinlen','Rest Stone · rest'),g,act:()=>DIN457.toggle()});
  if(z.labels)z.labels.push({x,y:1.95,z:y,t:T16('Dinlenme Taşı','Rest Stone')});
  s.tas={x,y};s.tas457=1;return true;
 },
 tick(dt){
  if(!this.on()){if(this.st)this.stop();return;}
  if(!P||MODE!=='play'){if(this.st)this.stop();return;}
  const z=Z;
  if(z?.group&&z.inter)for(const camp of this.camps(z))if(!camp.tas457&&T>=(camp.retry457||0)){
   try{if(!this.stone(z,camp))camp.retry457=T+1.5;}
   catch(e){camp.retry457=T+2;console.warn('din457-stone',e);}
  }
  const s=this.room(),inR=!!s;
  // Diyar odasının mevcut koruması aynen sürer. Küçük köşede yalnız güvenle dinlenirken koru.
  const covered=inR&&(!s.corner||this.station===s&&(this.st===1||this.st===2)&&!this.near());
  if(covered&&!P.dead){
   if(this.hpCamp!==s||this.hpOwner!==P){this.hp=null;this.hpCamp=s;this.hpOwner=P;}
   P.ifr=Math.max(P.ifr||0,.25);
   if(P.ail){P.ail.ign=0;P.ail.ignD=0;}
   if(typeof RULE!=='undefined'){RULE.t=Math.max(RULE.t,1.5);RULE.still=0;}
   if(this.hp!=null&&P.hp<this.hp)P.hp=this.hp;this.hp=P.hp;
  }else {this.hp=null;this.hpCamp=null;this.hpOwner=null;}
  // dinlenme makinesi
  if(this.st){
   if(P.dead||!inR||this.station!==s){this.stop();return;}
   if(this.st===1||this.st===2){
    P.x=this.ax;P.z=this.az;P.face=this.face;
    const mv=Math.hypot(INP.mv?.x||0,INP.mv?.z||0)>.25;
    if(P.roll>0||P.act||mv)this.rise(true);
    else if(this.near()){this.rise(true);msg(T16('Bir düşman yaklaşıyor','An enemy approaches'));}
   }
   if(this.st===1){this.ph=Math.min(this.A+this.B,this.ph+dt);if(this.ph>=this.A+this.B){this.st=2;this.lc=0;this.panel(true);}}
   else if(this.st===2)this.lc+=dt;
   else if(this.st===3){if(!this.quick){P.x=this.ax;P.z=this.az;P.face=this.face;}this.ph-=dt*(this.quick?2.6:1.25);if(this.ph<=0){this.st=0;this.ph=0;}}
   this.w=this.posed()?this.sm(this.ph/.3):0;
   this.ash(this.st===1||this.st===2);
  }else{this.w=0;this.ash(false);}
  const want=this.st===1||this.st===2?1:0;
  this.cam+=(want-this.cam)*(1-Math.exp(-dt*(want?2.2:3.4)));if(this.cam<.002&&!want)this.cam=0;
  this.sxs+=(this.sx-this.sxs)*(1-Math.exp(-dt*2.6));if(this.sxs<.002&&!this.sx)this.sxs=0;
 },
 // kamera: oyuncuya %50 yakın, yükseklik açısı %30 düşük
 camFx(){
  const s=this.sm(this.cam);if(s<=0)return;
  const C=camera.position,d0=camera.getWorldDirection(this.dv);
  const T=this.v.set(P.x,.75,P.z);
  let lx=P.x,lz=P.z;if(d0.y<-.05){const t=-C.y/d0.y;lx=C.x+d0.x*t;lz=C.z+d0.z*t;}
  const ox=C.x-T.x,oy=C.y-T.y,oz=C.z-T.z,dist=Math.hypot(ox,oy,oz),hz=Math.hypot(ox,oz);if(dist<1e-3)return;
  const el=Math.atan2(oy,hz),az=Math.atan2(ox,oz),d=dist*(1-.5*s),e=el*(1-.3*s);
  C.set(T.x+Math.sin(az)*Math.cos(e)*d,T.y+Math.sin(e)*d,T.z+Math.cos(az)*Math.cos(e)*d);
  let ax=lx+(T.x-lx)*s,az2=lz+(T.z-lz)*s;
  /* KM-457-MOBIL: telefonda panel sağı kaplar; kamera sağa kayar, karakter ekranın sol çeyreğinde kalır (ek nesne yok) */
  if(this.sxs>0){const fx=ax-C.x,fz=az2-C.z,fh=Math.hypot(fx,fz);if(fh>1e-3){
   const k=.45*d*Math.tan((camera.fov||50)*Math.PI/360)*(camera.aspect||1)*this.sxs*s,rx=-fz/fh*k,rz=fx/fh*k;
   C.x+=rx;C.z+=rz;ax+=rx;az2+=rz;}}
  camera.lookAt(ax,.75*s,az2);
 },
 // ---------------- defter ----------------
 css(){if(document.getElementById('css457'))return;const st=document.createElement('style');st.id='css457';st.textContent=`
.lb457{position:fixed;left:0;right:0;height:0;background:#050608;z-index:30;pointer-events:none;transition:height .9s cubic-bezier(.4,0,.2,1)}
#lb457t{top:0}#lb457b{bottom:0}
body.rest457 .lb457{height:11vh}
body.rest457 #hud{opacity:0;pointer-events:none;transition:opacity .6s}
/* Invisible HUD children can explicitly opt back in to hit testing. */
body.rest457 #hud,body.rest457 #hud *{pointer-events:none!important}
#rest457{position:fixed;z-index:31;right:2.2vw;top:13vh;bottom:13vh;width:min(420px,40vw);display:flex;flex-direction:column;
 background:linear-gradient(180deg,rgba(18,20,24,.93),rgba(12,13,16,.95));border:1px solid rgba(184,155,106,.35);border-radius:10px;
 box-shadow:0 0 0 1px rgba(217,178,122,.08),0 18px 50px rgba(0,0,0,.6);color:#e8e0d0;font-size:13px;opacity:0;transform:translateX(18px);
 transition:opacity .5s,transform .5s;pointer-events:none}
#rest457.on{opacity:1;transform:none;pointer-events:auto}
body.mob #rest457{left:3vw;right:3vw;width:auto;top:12vh;bottom:12vh;transform:translateY(12px)}
body.mob #rest457.on{transform:none}
#rest457 .hd{flex:none;display:flex;align-items:center;gap:10px;padding:12px 14px 8px;border-bottom:1px solid rgba(184,155,106,.18)}
#rest457 .hd .gl{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;color:#d9b27a;border:1px solid rgba(217,178,122,.45);
 box-shadow:0 0 12px rgba(217,178,122,.25) inset;font-size:16px}
#rest457 .hd b{font-family:Cinzel,serif;letter-spacing:.06em;color:var(--ember,#B89B6A);font-size:15px}
#rest457 .hd small{display:block;color:var(--dim,#A7A096);font-size:11px}
#rest457 .restTabs457{flex:none;display:flex;gap:4px;padding:6px 10px;flex-wrap:wrap}
#rest457 .restTabs457 button{flex:1 1 auto;min-width:54px;background:rgba(255,255,255,.03);border:1px solid rgba(184,155,106,.22);border-radius:7px;color:#cfc6b4;
 padding:6px 4px;font-size:11px;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}
#rest457 .restTabs457 button i{font-style:normal;font-size:15px;color:var(--ember,#B89B6A)}
#rest457 .restTabs457 button.on{border-color:#d9b27a;color:#fff3dc;background:rgba(217,178,122,.08)}
#rest457 .restTabs457 button.on i{color:#d9b27a}
#rest457 .restBody457{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;padding:4px 12px 10px}
#rest457 .cd{display:flex;gap:10px;padding:8px 6px;border-bottom:1px solid rgba(255,255,255,.05)}
#rest457 .cd .ic{flex:0 0 34px;height:34px;border-radius:8px;display:grid;place-items:center;border:1px solid currentColor;background:rgba(0,0,0,.25)}
#rest457 .cd .ic svg{width:20px;height:20px}
#rest457 .cd .tx b{color:#f2ece0;font-weight:600}
#rest457 .cd .tx p{margin:2px 0 0;color:var(--dim,#A7A096);line-height:1.35}
#rest457 .cd .tx em{font-style:normal;color:#d9b27a;font-size:11px}
#rest457 .cd.ok .tx b{color:#f0d9ae}
#rest457 .pairs457{margin:4px 0 0;padding-inline-start:16px;font-size:11px;line-height:1.4;overflow-wrap:anywhere}
#rest457 .cd .ic5{transform:scale(.85);transform-origin:top left}
#rest457 .nt{color:var(--dim,#A7A096);font-size:11px;padding:6px 6px 2px}
#rest457 .nt.hot{color:#d9b27a}
#rest457 .lo{font-style:italic;color:#d8cfbd;padding:9px 6px;border-bottom:1px solid rgba(255,255,255,.05);line-height:1.45}
#rest457 .lo:before{content:'❦ ';color:var(--ember,#B89B6A);font-style:normal}
#rest457 .ft{flex:none;display:grid;grid-template-columns:repeat(4,1fr);gap:5px;padding:8px 10px 10px;border-top:1px solid rgba(184,155,106,.18)}
#rest457 .ft button{background:rgba(184,155,106,.1);border:1px solid rgba(184,155,106,.35);border-radius:7px;color:#efe6d4;padding:7px 2px;font-size:11px;cursor:pointer}
#rest457 .ft button.up{grid-column:1/-1;background:rgba(217,178,122,.1);border-color:rgba(217,178,122,.45);color:#dffffb}
#rest457 .cd .tx{flex:1;min-width:0}
/* KM-457-MOBIL · Emre: "Dinlenme taşının paneli mobilde iyi açılmıyor ... İpuçları gözükmüyor inanılmaz dar".
   Telefonda (body.mob) eski kutu 76vh'ye sıkışıp başlık, iki satır sekme ve iki satır alt tuşlarla gövdeye ~110 px bırakıyordu.
   Yatay: sağda neredeyse tam boy panel, sekmeler solda dikey şerit, alt tuşlar tek satır; karakter kamerayla sola kayar.
   Dikey: alttan açılan sayfa, sekmeler yatay kaydırılır. */
body.mob.rest457 .lb457{height:6vh}
@media (orientation:landscape){
body.mob #rest457{left:auto;right:max(8px,env(safe-area-inset-right));top:max(6px,env(safe-area-inset-top));bottom:max(6px,env(safe-area-inset-bottom));
 width:min(540px,54vw);display:grid;grid-template-columns:64px minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;transform:translateX(14px)}
body.mob #rest457.on{transform:none}
body.mob #rest457 .hd{grid-column:1/-1;padding:7px 12px 6px;gap:8px}
body.mob #rest457 .hd .gl{width:24px;height:24px;font-size:13px}
body.mob #rest457 .hd b{font-size:14px}
body.mob #rest457 .restTabs457{grid-column:1;grid-row:2;flex-direction:column;flex-wrap:nowrap;gap:4px;padding:6px 0 6px 6px;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;min-height:0}
body.mob #rest457 .restTabs457 button{flex:0 0 auto;min-width:0;min-height:42px;padding:4px 2px;font-size:10px;line-height:1.1}
body.mob #rest457 .restTabs457 button i{font-size:14px}
body.mob #rest457 .restBody457{grid-column:2;grid-row:2;padding:2px 10px 8px 10px}
body.mob #rest457 .ft{grid-column:1/-1;grid-row:3;grid-template-columns:repeat(4,1fr) 1.25fr;gap:5px;padding:6px 8px 7px}
body.mob #rest457 .ft button{min-height:36px;padding:4px 2px;font-size:11px}
body.mob #rest457 .ft button.up{grid-column:auto}
}
@media (orientation:portrait){
body.mob #rest457{left:max(8px,env(safe-area-inset-left));right:max(8px,env(safe-area-inset-right));top:auto;bottom:max(8px,env(safe-area-inset-bottom));height:min(66vh,620px);width:auto}
body.mob #rest457 .restTabs457{flex-wrap:nowrap;overflow-x:auto;overscroll-behavior:contain;touch-action:pan-x}
body.mob #rest457 .restTabs457 button{flex:0 0 auto;min-width:68px;min-height:42px}
body.mob #rest457 .ft button{min-height:38px}
}
body.mob #rest457 .cd{gap:9px;padding:8px 4px}
body.mob #rest457 .cd .ic{flex-basis:28px;height:28px}
body.mob #rest457 .cd .ic svg{width:17px;height:17px}
body.mob #rest457 .cd .tx b{font-size:13px}
body.mob #rest457 .cd .tx p{font-size:12.5px;line-height:1.42}
body.mob #rest457 .nt{font-size:11.5px}
`;document.head.appendChild(st);},
 dom(){
  if(this.ui)return this.ui;this.css();
  for(const id of['lb457t','lb457b'])if(!document.getElementById(id)){const d=document.createElement('div');d.id=id;d.className='lb457';document.body.appendChild(d);}
  const u=document.createElement('div');u.id='rest457';
  u.innerHTML=`<div class="hd"><span class="gl">ᚱ</span><div><b>${T16('Dinlenme','Rest')}</b><small>${T16('Ateşin başında: burada hasar yok','By the fire: no harm here')}</small></div></div>
<div class="restTabs457"></div><div class="restBody457"></div>
<div class="ft"><button data-e="char">${T16('Statlar','Stats')}</button><button data-e="tree">${T16('Pasifler','Passives')}</button><button data-e="skills">${T16('Beceriler','Skills')}</button><button data-e="inv">${T16('Eşyalar','Items')}</button><button class="up" data-e="up">${T16('Kalk','Stand up')}</button></div>`;
  document.body.appendChild(u);
  u.addEventListener('pointerdown',e=>e.stopPropagation());
  addEventListener('resize',()=>{if(u.classList.contains('on'))DIN457.sx=document.body.classList.contains('mob')&&innerWidth>innerHeight?1:0;});
  u.querySelector('.ft').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.e;
   if(k==='up'){DIN457.rise(false);return;}
   if(k==='char')openPanel('pas','char');else if(k==='tree')openPanel('pas','tree');else{SEL=null;PTAB=null;openPanel(k);}};
  u.querySelector('.restTabs457').onclick=e=>{const b=e.target.closest('button');if(!b||b.dataset.t===DIN457.tab)return;
   DIN457.tab=b.dataset.t;DIN457.render(true);u.querySelector('.restBody457').scrollTop=0;};
  return this.ui=u;
 },
 panel(on){
  if(this.panelFrame!=null){cancelAnimationFrame(this.panelFrame);this.panelFrame=null;}
  this.sx=on&&document.body.classList.contains('mob')&&innerWidth>innerHeight?1:0;
  if(on){const u=this.dom();this.render();this.panelFrame=requestAnimationFrame(()=>{this.panelFrame=null;u.classList.add('on');});}
  else if(this.ui)this.ui.classList.remove('on');
 },
 TABS:[['sk','✦',['Beceriler','Skills']],['pas','❖',['Pasifler','Passives']],['eq','⚔',['Eşyalar','Items']],['cb','⚡',['Kombolar','Combos']],['tip','☉',['İpuçları','Tips']],['lore','❦',['Lore','Lore']]],
 COMBOD:{
  'Buhar Patlaması':['Steam Burst','Ateş ve buz, iki sırada da çalışır. Hedef çevresine alan hasarı verir, düşmanları iter ve kısa süre sersemletir.','Fire and frost work in either order. The burst damages and pushes enemies around the target, briefly stunning them.'],
  'Kırılgan Şimşek':['Brittle Lightning','Önce buz, sonra yıldırım. Hedef yakınındaki donmuş düşmanlar azami canlarının %18’ini kaybeder; yıldırım zincirlenir.','Frost, then lightning. Frozen enemies near the target lose 18% of their maximum health, and lightning chains.'],
  'Hücum Darbesi':['Charge Impact','Atılma ya da sıçramadan sonra bir saldırı. Hedefin çevresinde düşmanları iten bir şok dalgası oluşur.','Attack after a dash or leap. A shockwave around the target knocks enemies back.'],
  'Öfke Patlaması':['Rage Burst','Güçlendirmeden sonra bir saldırı. Hedef çevresinde hasar veren ve düşmanları iten bir ateş patlaması oluşur.','Attack after a buff. A fiery burst around the target deals damage and knocks enemies back.'],
  'Lanet Yayılımı':['Curse Spread','Lanetten sonra bir alan becerisi. Hedef çevresindekiler 6 saniye lanetlenir ve savunmasız kalır.','Use an area skill after a curse. Enemies around the target are cursed and vulnerable for 6 seconds.'],
  'Yaylım Ateşi':['Barrage','İki farklı mermi becerisi. Karakterden hedef yönüne yelpaze şeklinde yedi delici ok çıkar.','Use two different projectile skills. Fire a fan of seven piercing arrows toward the target.'],
  'Kemik Fırtınası':['Bone Storm','Yardımcı çağırdıktan sonra büyü veya ceset becerisi. Karakterin çevresine on delici kemik mızrağı saçılır.','After summoning a minion, cast a spell or corpse skill. Ten piercing bone spears spread out from you.'],
  'Fırtına Çarpması':['Storm Strike','İki farklı yıldırım becerisi. Hedef çevresine art arda beş yıldırım düşer.','Use two different lightning skills. Five lightning strikes land around the target in quick succession.'],
  'Kor Zinciri':['Ember Chain','İki farklı ateş becerisi. Hedef çevresindeki düşmanlar 4 saniye boyunca yanar.','Use two different fire skills. Enemies around the target burn for 4 seconds.'],
  'Demir Yankısı':['Iron Echo','İki farklı fiziksel alan becerisi. Hedefin etrafına kısa gecikmeli, düşmanları iten ikinci bir darbe iner.','Use two different physical area skills. A second blow lands around the target after a short delay, knocking enemies back.']
 },
 TIPS:[
  ['⤳','Takla','Takla atarken kısa bir an hasar almazsın. Kırmızı halkadan çıkmanın en hızlı yolu budur.'],
  ['⚡','Kombo penceresi','İki farklı beceriyi 1,6 saniye içinde art arda kullanınca kombo tetiklenebilir. Kombolar sekmesi yükündekileri işaretler.'],
  ['☗','Güvenli oda','Her diyarda bir güvenli oda var. Yakında düşman yokken can ve mana hızla dolar, taşın başında hasar almazsın.'],
  ['⚔','Dönüm katı','Her diyarda bir dönüm katı var. Diyar Bekçisi düşünce sandık bırakır.'],
  ['⚗','Kısayollar','Q ve E iksir içer. G en iyi eşyayı takar, Z yerdekileri toplar, J değersizleri satar, T kasabaya portal açar.'],
  ['❖','Pasif ağaç','Büyük düğümler oyun tarzını değiştirir. Harcanmamış puanın varsa Pasifler sekmesi seni uyarır.']
 ],
 iconSk(s){const c=ELC[s.el]||'#e8e0d0';return `<span class="ic" style="color:${c}"><svg viewBox="0 0 24 24">${(typeof ICON!=='undefined'&&ICON[s.ic])||''}</svg></span>`;},
 render(keepTabs=false){
  const u=this.ui;if(!u)return;
  const tabs=u.querySelector('.restTabs457');
  if(keepTabs){for(const b of tabs.children){const active=b.dataset.t===this.tab;b.classList.toggle('on',active);b.setAttribute('aria-pressed',String(active));}}
  else tabs.innerHTML=this.TABS.map(([k,g,n])=>`<button data-t="${k}" class="${k===this.tab?'on':''}" aria-pressed="${k===this.tab}"><i>${g}</i>${T16(n[0],n[1])}</button>`).join('');
  let h='';
  try{h=this['h_'+this.tab]();}catch(e){h=`<div class="nt">—</div>`;}
  u.querySelector('.restBody457').innerHTML=h;
 },
 load(){return (P.load||[]).filter(k=>k&&SKILLS[k]).map(k=>Object.assign({key:k},SKILLS[k]));},
 h_sk(){const L=this.load();if(!L.length)return`<div class="nt">${T16('Takılı beceri yok.','No skills equipped.')}</div>`;
  return restTrainingCard511(P.cls,L,Z)+L.map(s=>`<div class="cd">${this.iconSk(s)}<div class="tx"><b>${esc(s.n||s.key)}</b>${s.cost?` <em>${s.cost} ${T16('mana','mana')}</em>`:''}<p>${esc(s.d||'')}</p>${(s.tags||[]).length?`<em>${esc(s.tags.join(' · '))}</em>`:''}</div></div>`).join('');},
 h_pas(){const ids=P.tree||[],N=ids.map(i=>TREE[i]).filter(Boolean),big=N.filter(n=>n.t==='k'||n.t==='n'),small=N.filter(n=>n.t==='s').length;
  let h=P.treePts>0?`<div class="nt hot">✦ ${T16(`${P.treePts} pasif puanın harcanmayı bekliyor`,`${P.treePts} passive points unspent`)}</div>`:'';
  h+=big.map(n=>`<div class="cd"><span class="ic" style="color:${n.t==='k'?'#d9b27a':'#B89B6A'}">${n.t==='k'?'◆':'◇'}</span><div class="tx"><b>${esc(n.name||'')}</b><p>${nodeText(n)}</p></div></div>`).join('');
  h+=`<div class="nt">${T16(`${small} küçük düğüm`,`${small} small nodes`)}${big.length?'':T16(' · henüz büyük düğüm yok',' · no notable yet')}</div>`;return h;},
 h_eq(){const E=P.eq||{},ks=Object.keys(E).filter(k=>E[k]);if(!ks.length)return`<div class="nt">${T16('Kuşanılmış eşya yok.','Nothing equipped.')}</div>`;
  return ks.map(k=>{const it=E[k];return`<div class="cd"><div style="flex:0 0 40px">${cellHTML(it,'',false)}</div><div class="tx"><b style="color:${itemCol(it)}">${esc(labelText(it)||'')}</b><p>${esc((RARN&&RARN[it.rar])||'')}${it.il?' · '+T16('seviye','level')+' '+it.il:''}</p></div></div>`;}).join('');},
 h_cb(){const L=this.load(),list=typeof COMBO!=='undefined'?COMBO:[],by=new Map();
  // Combat resolves the first matching effect; a later match is not actually available for this pair.
  const seen=new Set();
  for(const a of L)for(const b of L){if(a.key===b.key)continue;const pair=a.key+'|'+b.key;if(seen.has(pair))continue;seen.add(pair);
   const c=list.find(c=>{try{return c.t(a,b);}catch(e){return false;}});if(!c)continue;
   if(!by.has(c))by.set(c,[]);by.get(c).push(esc(a.n)+' → '+esc(b.n));
  }
  const ordered=[...list.filter(c=>by.has(c)),...list.filter(c=>!by.has(c))];
  return `<div class="nt">${T16('İki farklı beceriyi 1,6 saniye içinde art arda kullan. Ok, basma sırasını gösterir.','Chain two different skills within 1.6 seconds. Follow the arrow for cast order.')}</div>`+ordered.map(c=>{
   const pairs=by.get(c),d=this.COMBOD[c.n],n=d?T16(c.n,d[0]):c.n;
   return `<div class="cd${pairs?' ok':''}" data-combo-ready="${!!pairs}"><span class="ic" aria-hidden="true" style="color:${'#'+(c.c||0xB89B6A).toString(16).padStart(6,'0')}">⚡</span><div class="tx"><b>${esc(n)}</b><p>${esc(d?T16(d[1],d[2]):'')}</p><em>${pairs?T16('Takılı becerilerle hazır','Ready with equipped skills'):T16('Takılı becerilerle kullanılamaz','Unavailable with equipped skills')}</em>${pairs?`<ul class="pairs457">${pairs.map(p=>`<li>${p}</li>`).join('')}</ul>`:''}</div></div>`;}).join('');},
 h_tip(){const first=T16('İlk temas','First contact');
  const tactic=P.cls==='sovalye'?T16('Kılıç Fırlatma ile uzaktan başla. Düşman yaklaşırsa araya mesafe koyup Kalkan Hücumu’yla tekrar gir.','Open at range with Sword Throw. If enemies close in, make room and re-enter with Shield Charge.'):
   T16('Ejder Nefesi kısa bir koniye vurur. Düşmanları önünde topla; çevrelendiğinde Buz Halkası’yla alan aç.','Dragon Breath hits a short cone. Gather enemies in front; use Ice Ring to make room when surrounded.');
  let h=this.TIPS.concat([['✦',first,tactic]]).map(([g,n,d])=>`<div class="cd"><span class="ic" style="color:#B89B6A">${g}</span><div class="tx"><b>${esc(n)}</b><p>${esc(d)}</p></div></div>`).join('');
  const route=restRoute507(Z);
  if(route){
   const points=[[route.refuge,T16('Sonraki güvenli oda','Next safe room')],[route.warden,T16('Sonraki Diyar Bekçisi','Next Realm Warden')],[route.gate,T16('Sonraki dönüm hedefi','Next milestone')]]
    .filter(p=>p[0]).sort((a,b)=>a[0]-b[0]).map(([n,name])=>`<li>${esc(name)}: <strong>${T16(`${n}. kat`,`Floor ${n}`)}</strong></li>`).join('');
   const safe=!!(this.station&&P&&inRoom268(this.station.r,P.x,P.z,0));
   h=`<div class="cd" data-route507><span class="ic" aria-hidden="true" style="color:#d9b27a">◇</span><div class="tx"><b>${T16('İniş güzergâhı','Descent route')} · ${route.floor}/${FLOORS_PER_ACT}</b>${safe?`<p>${T16('Şu anda güvenli odadasın.','You are in a safe room now.')}</p>`:''}${points?`<ul class="pairs457">${points}</ul>`:`<p>${T16('Bu güzergâhta ileride başka hedef yok.','No further targets remain on this route.')}</p>`}</div></div>`+h;
  }
  h=restExitCard(Z)+h;
  if(typeof ACTRULE!=='undefined')h+=`<div class="nt">${T16('Bölge kuralları','Realm rules')}</div>`+ACTRULE.map(r=>`<div class="cd"><span class="ic" style="color:#ff9a4a">!</span><div class="tx"><b>${esc(r.n)}</b><p>${esc(r.d)}</p></div></div>`).join('');
  if(typeof SYSL!=='undefined')h+=`<div class="nt">${T16('Sistemler','Systems')}</div>`+SYSL.map(r=>`<div class="cd"><span class="ic" style="color:#d9b27a">${esc(r[0]||'')}</span><div class="tx"><b>${esc(r[1]||'')}</b><p>${esc(r[2]||'')}</p></div></div>`).join('');
  return h;},
 h_lore(){const L=typeof LORE!=='undefined'?LORE:[];return L.map(t=>`<div class="lo">${esc(t)}</div>`).join('')||`<div class="nt">—</div>`;}
};
XTICK.push(dt=>{try{DIN457.tick(dt);}catch(e){console.warn('din457',e);DIN457.stop();}});
{const b457=applyStance180;applyStance180=function(r,K,p=P){
 const out=b457.apply(this,arguments);
 try{if(DIN457.w>0&&r&&K?.s&&p===P&&r===P.rig)DIN457.draw(K,r);}catch(e){DIN457.w=0;}
 return out;};}
{const c457=updateCamera;updateCamera=function(dt,snap){const out=c457.apply(this,arguments);try{if(DIN457.cam>0&&P)DIN457.camFx();}catch(e){}return out;};}
{const w457=dmusWant;dmusWant=function(){return w457.apply(this,arguments)&&!(DIN457.st===1||DIN457.st===2);};}
addEventListener('keydown',e=>{if(e.code==='Escape'&&!PANEL&&(DIN457.st===1||DIN457.st===2))DIN457.rise(false);},true);
ON.add('floor',()=>{if(DIN457.st)DIN457.stop();},0,'din457');
