/* 843 · Çizim sırası: önce gövdeler, sonra duvar, en son zemin. Zeminin ve duvarın pahalı taş gölgelendiricisi, önünde bir şey duran pikselde hiç çalışmaz.
   Görüntü aynı, yalnız iş azalır; uçurum paketinin ağırlığını geri kazanır. Kapatma: ?d843=0 */
const SIRA843=(()=>{
 const AK=SB830.acik(843),ZEM=24,DUV=12,S={z:null,n:-1,t:0,say:0};
 function diz(z){const F=new Set(),D=new Set(),ek=a=>{const M=actMats(a);for(const k in M){const v=M[k];if(!v)continue;if(k==='floor')(Array.isArray(v)?v:[v]).forEach(m=>F.add(m));else if(k==='wall'||k==='cap')(Array.isArray(v)?v:[v]).forEach(m=>D.add(m));}};
  ek(z.act);if(z.gr9||z.tr9)ek(2);S.say=0;
  for(const o of z.group.children){if(!o.isInstancedMesh||o.renderOrder!==0||o.material.transparent)continue;const r=F.has(o.material)?ZEM:D.has(o.material)?(/834$/.test(o.name)?DUV-2:DUV):0;/* cephe, arkasındaki duvardan önce */if(r){o.renderOrder=/^(kopan838)$/.test(o.name)?0:r;o.userData.s843=r;S.say++;}}}
 if(AK)XTICK.push(dt=>{if(!Z||!Z.group||Z.kind!=='dungeon'||(S.t-=dt)>0)return;S.t=.4;const n=Z.group.children.length;if(S.z===Z&&S.n===n)return;S.z=Z;S.n=n;try{diz(Z);}catch(e){}});
 return{S,diz,ac:v=>{for(const o of Z.group.children)if(o.userData.s843)o.renderOrder=v?o.userData.s843:0;}};
})();
