/* ================= V1-02 · Rig eşleme köprüsü: tools/retarget.py ile türetilmiş klip (assets/anim/*.json) oyuncunun rig'inde =================
   Varsayılan KAPALI: yalnız URL'de ?klip=q_walk ya da konsoldan klip125.oynat('q_walk'). Kapalıyken sarmalayıcı bile kurulmaz (kare başına sıfır iş).
   Açıkken animRig'in SON katmanı: prosedürel animasyon çalışır, ardından eklem yerel dönüşleri klibin kuaterniyonlarıyla ezilir (kare başına new yok). */
const klip125={on:false,ad:null,d:null,t:0,hook:false,A:null,B:null,cache:{},
 oynat(ad){const K=klip125;K.ad=ad;const go=d=>{K.d=d;K.t=0;K.on=true;K.kur();};if(K.cache[ad])return go(K.cache[ad]);
  fetch('assets/anim/'+ad+'.json').then(r=>r.json()).then(j=>{const n=j.parca.length,V={};for(const k of j.parca)V[k]=Float32Array.from(j.veri[k],c=>c/j.olcek);j.V=V;K.cache[ad]=j;go(j);}).catch(e=>console.warn('klip125',e));},
 durdur(){klip125.on=false;},
 kur(){const K=klip125;if(K.hook)return;K.hook=true;K.A=new THREE.Quaternion();K.B=new THREE.Quaternion();
  const _ar=animRig;animRig=function(r,dt,s){const res=_ar.apply(this,arguments);if(!K.on||!K.d||!dt||typeof P==='undefined'||!P||r!==P.rig)return res;K.uygula(r,dt);return res;};},
 uygula(r,dt){const K=klip125,d=K.d,n=d.kare,V=d.V;K.t=(K.t+dt)%d.sure;const f=K.t*d.fps,i=Math.floor(f)%n,u=f-Math.floor(f),j=(i+1)%n,A=K.A,B=K.B,ps=d.parca;
  for(let p=0;p<ps.length;p++){const g=r[ps[p]];if(!g)continue;const a=V[ps[p]],o=i*4,e=j*4;A.set(a[o],a[o+1],a[o+2],a[o+3]);B.set(a[e],a[e+1],a[e+2],a[e+3]);g.quaternion.copy(A).slerp(B,u);}}};
{try{const q=new URLSearchParams(location.search).get('klip');if(q)setTimeout(()=>klip125.oynat(q),0);}catch(e){}}
