/* 171 · Sınıfa özel yürüyüş: aynı adım fazı (r.ph) üstüne sınıfın beden diliyle omuz-kalça burulması, kol açıklığı, salınım ölçeği, öne eğilme, baş sallanması, ağır basış.
   Şövalye/Bekçi: geniş omuz, kollar gövdeden açık, ağır ve burgulu adım. Nekromant: kambur, kollar gövdeye yapışık, kısa salınımlı sürünür adım, baş öne sallanır.
   Avcı: alçak ve sinsi; Rahibe: kalçadan süzülen; Dansçı: esnek, geniş salınım. Önceki karenin eki geri alınır (birikmez), yeni nesne yok. Kapatma: SET.yur171=false */
const YUR171={on:typeof SET==='undefined'||SET.yur171!==false,
 /* roll: omuz burulması · hip: kalça karşı burulma · az: kol açıklığı (rahatta da %60) · swing: kol salınımına ek çarpan · lean: koşarken öne eğilme · nod: baş · bob: adım çöküşü (m) */
 G:{sovalye:{roll:.11,hip:.07,az:.11,swing:-.2,lean:.03,nod:0,bob:.022},
    bekci:{roll:.09,hip:.06,az:.09,swing:-.15,lean:.05,nod:0,bob:.026},
    rahip:{roll:.035,hip:.02,az:-.06,swing:-.65,lean:.07,nod:.05,bob:.008},
    avci:{roll:.05,hip:.04,az:.02,swing:.1,lean:.09,nod:0,bob:.012},
    arbalet:{roll:.06,hip:.04,az:.05,swing:-.1,lean:.04,nod:0,bob:.016},
    rahibe:{roll:.04,hip:.09,az:-.03,swing:-.3,lean:0,nod:.02,bob:.006},
    cadi:{roll:.03,hip:.03,az:-.02,swing:-.4,lean:0,nod:0,bob:0},
    dansci:{roll:.07,hip:.12,az:.06,swing:.22,lean:.02,nod:.02,bob:.01}}};
{const _ar=animRig;animRig=function(r,dt,s){
 const o=r&&r.y171;if(o){r.chest.rotation.y-=o.ry;r.chest.rotation.x-=o.lx;if(r.hips){r.hips.rotation.y-=o.hy;r.hips.position.y+=o.by;}r.head.rotation.x-=o.nd;
  r.armL.rotation.z-=o.az;r.armR.rotation.z+=o.az;r.armL.rotation.x-=o.sl;r.armR.rotation.x-=o.sr;o.ry=o.lx=o.hy=o.by=o.nd=o.az=o.sl=o.sr=0;}
 const out=_ar.apply(this,arguments);
 if(!YUR171.on||!r||!dt||!s||!r.chest||!r.armL||!r.armR||!r.head||r.kind==='beast'||r.roll10)return out;
 try{const G=YUR171.G[r.cls10];if(!G)return out;if(LOW&&!(typeof P!=='undefined'&&P&&r===P.rig))return out;
  const st=r.y171||(r.y171={ry:0,lx:0,hy:0,by:0,nd:0,az:0,sl:0,sr:0});
  const a=clamp((s.spd||0)/2.4,0,1),w=a*(s.act?.4:1),ph=r.ph||0,sw=Math.sin(ph),cw=Math.cos(ph);
  st.ry=G.roll*sw*w;st.hy=-G.hip*sw*w;st.lx=G.lean*w;st.nd=G.nod*Math.sin(ph*2)*w;st.by=G.bob*Math.abs(cw)*w;
  st.az=G.az*(.6+.4*a)*(s.act?.5:1);st.sl=G.swing*(-sw*.55*a)*(s.act?0:1);st.sr=G.swing*(sw*.55*a)*(s.act?0:1);
  r.chest.rotation.y+=st.ry;r.chest.rotation.x+=st.lx;if(r.hips){r.hips.rotation.y+=st.hy;r.hips.position.y-=st.by;}r.head.rotation.x+=st.nd;
  r.armL.rotation.z+=st.az;r.armR.rotation.z-=st.az;r.armL.rotation.x+=st.sl;r.armR.rotation.x+=st.sr;
 }catch(e){if(!YUR171.err){YUR171.err=1;console.warn('yur171',e);}}
 return out;};}
