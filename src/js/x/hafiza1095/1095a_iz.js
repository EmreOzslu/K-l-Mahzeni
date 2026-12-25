/* 1095 · Zırhın hafızası (öneri 95): her göçük, kesik, delik, is, pas ve kan eşyanın kendisinde kalır; kimin açtığı ve hangi katta açıldığı yazar.
   İz     sert bir vuruş (en yüksek canın %9'u ve üstü) kuşanılan parçada iz açar: yakın vuruş kesik ya da göçük, uzak vuruş delik, ateş is bırakır. Yeri vuranın yönünden ve gövdenin gerçek yüzeyinden seçilir.
          Göğüslük altı, miğfer, eldiven ve çizme ikişer iz taşır. Yer kalmazsa en hafif iz silinir; yama silinmez.
   Kan    yakında öldürdükçe birikir, kaleye dönünce yıkanır, dikişte kalanı çıkmaz.   Pas  inişlerle yavaş, ayazda ve suda hızlı ilerler.
   Yama   kalede yaptırılır. Açık göçük ve delik zırhı %1 zayıflatır, yama %1 sağlamlaştırır: kırıldığı yerden sağlamlaşır.
   Eşyada durur: it.iz95=[[tür,x,y,z,açı,sertlik,kim,kat,yama]], it.kan95=[ıslak,kuru], it.pas95. Görüntü 1095b, pencere 1095c. Kapatma: ?c1095=0 */
const IZ1095=(()=>{
 const AK=acik710(1095),S={el:'',kind:'',src:null,t:0,d:1,err:null,degis:null},YUV=['armor','helm','gloves','boots'],EN={armor:6,helm:2,gloves:2,boots:2};
 const TUR=[['kesik','a cut'],['göçük','a dent'],['is','scorching'],['delik','a hole']];
 const on=()=>AK&&!!P&&!!P.eq&&typeof NET!=='undefined'&&!NET.on;
 const parca=()=>YUV.map(k=>[k,P.eq[k]]).filter(q=>q[1]&&q[1].kind==='gear');
 const izler=()=>{const L=[];for(const[k,it]of parca())if(Array.isArray(it.iz95))for(const z of it.iz95)L.push([k,z,it]);return L;};
 const yuva=(x,y)=>y>1.58?'helm':Math.abs(x)>.40&&y>.95?'gloves':y<.52?'boots':'armor';
 /* bedenin gerçek yüzeyinden nokta: yönü vurana dönük, kuşanılan bir parçaya düşen köşe. Dinlenme duruşunda, yalnız iz açılırken bir kez aranır */
 function nokta(aci,rn){const K=P.rig&&P.rig.kg170;if(!K||!K.s)return null;const M=[];K.s.traverse(m=>{if(m.isSkinnedMesh&&m.visible&&m.layers.mask&&/^(kg|yg)_/.test(m.name)&&!/base|sac|topuz|etek/.test(m.name)&&m.geometry.attributes.normal)M.push(m);});if(!M.length)return null;
  const sx=Math.sin(aci),cx=Math.cos(aci);for(let t=0;t<160;t++){const g=M[rn()*M.length|0].geometry.attributes,i=rn()*g.position.count|0,x=g.position.getX(i),y=g.position.getY(i),z=g.position.getZ(i),n=g.normal.getX(i)*sx+g.normal.getZ(i)*cx;if(n<.45||y>1.52&&y<1.60||y<.1||y>.55&&Math.abs(x)<.25&&x*sx+(z-.02)*cx<.06)continue;/* kumaşın iç yüzü de vurana dönük olabilir: gövdede dış yüz */const k=yuva(x,y),it=P.eq[k];if(!it||it.kind!=='gear')continue;return[+x.toFixed(3),+y.toFixed(3),+z.toFixed(3),k];}return null;}
 const adi=e=>e&&e.name?String(e.name).slice(0,40):null;
 /* tür: 0 kesik 1 göçük 2 is 3 delik · güç 0..1 */
 function ac(tur,guc,src,p,rn){rn=rn||Math.random;const it=P.eq[p[3]];if(!it)return null;if(tur===1&&it.def&&it.def.es&&!it.def.armor)tur=0;/* kumaş göçmez, yırtılır */const L=it.iz95||(it.iz95=[]),z=[tur,p[0],p[1],p[2],+(rn()*3.14).toFixed(2),+guc.toFixed(2),adi(src),Z&&Z.kind==='dungeon'?(Z.floor||P.floor||1):0,0];
  if(L.length>=EN[p[3]]){let j=-1;L.forEach((q,i)=>{if(!q[8]&&(j<0||q[5]<L[j][5]))j=i;});if(j<0||L[j][5]>guc)return null;L.splice(j,1);}L.push(z);degis();return z;}
 const degis=()=>{S.k=null;if(S.degis)S.degis();};
 const kan=it=>it.kan95||(it.kan95=[0,0]);
 /* zırh yüzdesi: açık göçük ve delik -1, yama +1 */
 const zirh=()=>{let s=0;for(const[,z]of izler())s+=z[8]?1:z[0]===1||z[0]===3?-1:0;return s;};
 const bedel=()=>Math.max(20,Math.round(PARA728.gelir(Math.max(3,P.maxFloor||1))*.12));
 function yamala(it,i){const z=it&&it.iz95&&it.iz95[i];if(!z||z[8]||z[0]===2||P.gold<bedel())return false;P.gold-=bedel();z[8]=1;calcStats();save();degis();return true;}
 function parlat(){const f=bedel();if(P.gold<f)return false;let v=0;for(const[,it]of parca()){if(it.pas95>.02||it.kan95&&(it.kan95[0]>.02||it.kan95[1]>.02)||it.iz95&&it.iz95.some(z=>z[0]===2))v=1;}if(!v)return false;P.gold-=f;for(const[,it]of parca()){it.pas95=0;it.kan95=[0,0];if(it.iz95)it.iz95=it.iz95.filter(z=>z[0]!==2);}save();degis();return true;}
 if(AK){
  ON.add('hurt',(d,src,el,kind)=>{S.src=src;S.el=el;S.kind=kind;return d;},-90,'iz1095');
  ON.add('hurtSon',(src,k)=>{try{if(!on()||P.dead||!ST||!(k>ST.maxHp*.09)||T-S.t<7)return;if(Math.random()>.55+k/ST.maxHp*2)return;const e=src&&src.x!=null?src:null,ate=S.el==='fire',uz=e?Math.hypot(e.x-P.x,e.z-P.z):0,a=e?Math.atan2(e.x-P.x,e.z-P.z)-(P.face||0):Math.random()*6.28,p=nokta(a,Math.random);if(!p)return;
    const g=Math.min(1,k/ST.maxHp*2.2),z=ac(ate?2:e&&uz>3.4?3:Math.random()<.5?0:1,g,e,p);if(z){S.t=T;calcStats();}}catch(e){if(!S.err)console.warn('1095',S.err=e);}},-95,'iz1095');
  ON.add('kill',e=>{if(!on()||!e||Math.hypot(e.x-P.x,e.z-P.z)>2.6)return;for(const[,it]of parca()){const q=kan(it);q[0]=Math.min(1,q[0]+(e.boss?.5:e.rar>=2?.12:.045));q[1]=Math.min(.42,q[1]+(e.boss?.03:.0022));}S.k=null;},-95,'iz1095');
  /* kat değişimi: pas ilerler; kale: ıslak kan yıkanır */let zs=null;XTICK.push(()=>{if(!P||Z===zs)return;const ilk=!zs;zs=Z;if(ilk||!on()||!Z)return;for(const[,it]of parca()){if(Z.kind==='dungeon'){const f=Z.floor||P.floor||1,su=/buz|frost|ice|su|drown|deniz/i.test(String(Z.theme||Z.th||Z.biome||''))||f>50&&f<=100;it.pas95=+Math.min(1,(it.pas95||0)+(su?.03:.008)).toFixed(3);}else if(Z===TOWN&&it.kan95)it.kan95[0]=+(it.kan95[0]*.25).toFixed(3);}degis();});
  XSTAT.push(add=>{if(on()){const v=zirh();if(v)add('armP',v);}});
 }
 return{AK,S,TUR,YUV,EN,on,parca,izler,yuva,nokta,ac,zirh,bedel,yamala,parlat,kan,degis};
})();
