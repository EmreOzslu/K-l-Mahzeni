/* 171 · Sınıfa özel yürüyüş: aynı adım fazı (r.ph) üstüne sınıfın beden diliyle omuz-kalça burulması, kol açıklığı, salınım ölçeği, öne eğilme, baş sallanması, ağır basış.
   Şövalye/Bekçi: geniş omuz, kollar gövdeden açık, ağır ve burgulu adım. Nekromant: kambur, kollar gövdeye yapışık, kısa salınımlı sürünür adım, baş öne sallanır.
   Avcı: alçak ve sinsi; Rahibe: kalçadan süzülen; Dansçı: esnek, geniş salınım. Önceki karenin eki geri alınır (birikmez), yeni nesne yok. Kapatma: SET.yur171=false */
const YUR171={on:typeof SET==='undefined'||SET.yur171!==false,
 /* roll: omuz burulması · hip: kalça karşı burulma · az: kol açıklığı (rahatta da %60) · swing: kol salınımına ek çarpan · lean: koşarken öne eğilme · nod: baş · bob: adım çöküşü (m) */
 G:{sovalye:{roll:.11,hip:.07,az:.11,swing:-.2,lean:.03,nod:0,bob:.022,cad:.8,kc:1,lz:.075,cx:-.06,hx:-.03,ga:0.3},
    bekci:{roll:.09,hip:.06,az:.09,swing:-.15,lean:.05,nod:0,bob:.026,cad:.82,kc:1.05,lz:.06,cx:-.03,hx:0,ga:0.28},
    rahip:{roll:.035,hip:.02,az:-.06,swing:-.65,lean:.07,nod:.05,bob:.008,cad:.9,kc:.55,lz:.02,cx:.14,hx:.12,st:.62,ga:0.15},
    avci:{roll:.05,hip:.04,az:.02,swing:.1,lean:.09,nod:0,bob:.012,cad:.92,kc:1.25,lz:.05,cx:.07,hx:-.02,ga:0.17},
    arbalet:{roll:.06,hip:.04,az:.05,swing:-.1,lean:.04,nod:0,bob:.016,cad:.86,kc:1.1,lz:.055,cx:.02,hx:0,ga:0.22},
    rahibe:{roll:.04,hip:.09,az:-.03,swing:-.3,lean:0,nod:.02,bob:.006,cad:.9,kc:.55,lz:-.01,cx:-.06,hx:.05,st:.68,ga:0.13},
    cadi:{roll:.03,hip:.03,az:-.02,swing:-.4,lean:0,nod:0,bob:0,cad:.92,kc:.55,lz:.015,cx:.08,hx:.07,st:.6,ga:0.13},
    dansci:{roll:.07,hip:.12,az:.06,swing:.22,lean:.02,nod:.02,bob:.01,cad:1,kc:1.35,lz:.03,cx:-.06,hx:-.04,ga:0.11}}};
/* 2026-12-11 (Emre: "daha tok yürüyüş", "her sınıf kendine özgü duruş"): cad = adım temposu çarpanı (iri gövde, %17 büyük kahraman: daha seyrek ve ağır adım),
   kc = sallanan bacakta diz bükümü tavanı (rad; arka bacağın topuğu kalçaya tekme atıyordu, ~1.55), lz = duruşta bacak açıklığı, cx = duruşta göğüs (− dik/gururlu, + kambur),
   hx = duruşta baş eğimi, st = adım genliği çarpanı (cüppeli sınıf: bacak eteği delmesin). Hepsi geri alınan ek (birikmez). */
{const _ar=animRig;animRig=function(r,dt,s){
 const o=r&&r.y171;if(o){r.chest.rotation.y-=o.ry;r.chest.rotation.x-=o.lx;if(r.hips){r.hips.rotation.y-=o.hy;r.hips.position.y+=o.by;}r.head.rotation.x-=o.nd;
  r.armL.rotation.z+=o.az+o.ga;r.armR.rotation.z-=o.az+o.ga;r.armL.rotation.x-=o.sl;r.armR.rotation.x-=o.sr;o.ry=o.lx=o.hy=o.by=o.nd=o.az=o.sl=o.sr=0;
  if(r.kneeL){r.kneeL.rotation.x-=o.kl;r.kneeR.rotation.x-=o.kr;}if(r.legL){r.legL.rotation.z-=o.lz;r.legR.rotation.z+=o.lz;}if(r.legL){r.legL.rotation.x-=o.gl;r.legR.rotation.x-=o.gr;}o.kl=o.kr=o.lz=o.gl=o.gr=o.ga=0;}
 if(YUR171.on&&r&&dt&&s&&r.cls10&&r.kind!=='beast'&&!r.roll10){const G=YUR171.G[r.cls10];if(G&&G.cad<1)r.ph=(r.ph||0)-dt*Math.max(s.spd||0,0)*2.5*(1-G.cad);}
 const out=_ar.apply(this,arguments);
 if(!YUR171.on||!r||!dt||!s||!r.chest||!r.armL||!r.armR||!r.head||r.kind==='beast'||r.roll10)return out;
 try{const G=YUR171.G[r.cls10];if(!G)return out;if(LOW&&!(typeof P!=='undefined'&&P&&r===P.rig))return out;
  const st=r.y171||(r.y171={ry:0,lx:0,hy:0,by:0,nd:0,az:0,sl:0,sr:0,kl:0,kr:0,lz:0,gl:0,gr:0,ga:0,pace:0,turn:0,yaw:null,attack:0,reach:0});
  /* Ayak fazı gerçek mesafeyi izler. Göğüs kalkışta öne yüklenir,
     duruşta geriye yerleşir, dönüşte baş kalçadan önce yönelir. */
  const speed=clamp((s.spd||0)/2.4,0,1),yaw=r.yaw?r.yaw.rotation.y:0;
  const grounded=P&&r===P.rig&&!P.riding&&!P.jump&&!P.leap&&!P.dead&&!P.whirl;
  const turn=grounded&&st.yaw!=null?clamp(angDiff(yaw,st.yaw)/(dt*7),-1,1):0;
  st.yaw=grounded?yaw:null;
  const ease=1-Math.exp(-dt*14);
  st.pace+=(speed-st.pace)*(1-Math.exp(-dt*(speed>st.pace?16:11)));
  st.turn+=(turn*speed-st.turn)*ease;
  st.attack+=((s.act?1:0)-st.attack)*(1-Math.exp(-dt*(s.act?36:15)));
  st.reach+=((r.kg170?1:0)-st.reach)*(1-Math.exp(-dt*30));
  const a=st.pace,free=1-st.attack,w=a*(1-.6*st.attack),ph=r.ph||0,sw=Math.sin(ph),cw=Math.cos(ph);
  const idl=free*(1-a),twist=st.turn*.095*free;
  st.ry=G.roll*sw*w+twist;st.hy=-G.hip*sw*w-twist*.45;
  st.lx=G.lean*w+(G.cx||0)*idl+(speed-a)*.085*free;
  st.nd=G.nod*Math.sin(ph*2)*w+(G.hx||0)*idl-(speed-a)*.035*free;
  st.lz=(G.lz||0)*(.65+.35*(1-a))*free;
  st.by=G.bob*cw*cw*w;
  /* Saldırı sonrası kolları birden açma. Kalın Blender kıyafetlerinde
     hareketli dirseğe biraz daha açıklık bırak. */
  st.az=G.az*(.6+.4*a)*(1-.5*st.attack);
  st.ga=(G.ga||0)*st.reach*(1-.7*st.attack)*(1+.09*a*free);
  st.sl=-G.swing*sw*.55*a*free;st.sr=-st.sl;
  r.chest.rotation.y+=st.ry;r.chest.rotation.x+=st.lx;if(r.hips){r.hips.rotation.y+=st.hy;r.hips.position.y-=st.by;}r.head.rotation.x+=st.nd;
  r.armL.rotation.z-=st.az+st.ga;r.armR.rotation.z+=st.az+st.ga;r.armL.rotation.x+=st.sl;r.armR.rotation.x+=st.sr;
  if(r.legL&&r.legR){r.legL.rotation.z+=st.lz;r.legR.rotation.z-=st.lz;}
  if(G.st&&r.legL&&r.legR&&speed>.05&&!s.act){const k=(G.st-1)*speed;st.gl=r.legL.rotation.x*k;st.gr=r.legR.rotation.x*k;r.legL.rotation.x+=st.gl;r.legR.rotation.x+=st.gr;}
  if(r.kneeL&&r.kneeR&&G.kc&&speed>.05&&!s.act){const kc=G.kc,f=x=>x>kc?(kc-x)*.65*speed:0;st.kl=f(r.kneeL.rotation.x);st.kr=f(r.kneeR.rotation.x);r.kneeL.rotation.x+=st.kl;r.kneeR.rotation.x+=st.kr;}
 }catch(e){if(!YUR171.err){YUR171.err=1;console.warn('yur171',e);}}
 return out;};}
