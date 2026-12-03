/* ================= CMB23 · Kombatta yön sabitliği =================
   Sorun: hareket ederken karakter yüzünü hareket yönüne çeviriyordu; kombat sırasında (saldırı arası, busy=0) bu yön
   yakındaki düşman yönüyle sürekli yer değiştirip karakteri döndürüyordu.
   Çözüm: 9 m içinde canlı düşman varsa yüz, KİLİTLİ tek düşmana döner (hedef 11 m'ye kadar tutulur → titreme yok).
   Düşman yoksa eski davranış (hareket yönü). Kare başına tek mesafe taraması; yeni nesne yok. */
const CF23={t:null};
function cmbFace23(mx,mz){try{if(!P)return Math.atan2(mx,mz);
 let t=CF23.t;if(t&&(t.dead||!Z||Z.enemies.indexOf(t)<0||dist(t.x,t.z,P.x,P.z)>11))t=null;
 if(!t){let bd=9;for(const e of (Z&&Z.enemies)||[]){if(e.dead)continue;const d=dist(e.x,e.z,P.x,P.z);if(d<bd){bd=d;t=e;}}}
 CF23.t=t||null;
 if(t)return Math.atan2(t.x-P.x,t.z-P.z);
 return Math.atan2(mx,mz);}catch(e){return Math.atan2(mx,mz);}}
