/* 997 · Şövalyenin tam vücut vuruşları (Emre, 26 Ara: "daha güçlü, daha epik, çok insansı"; 39 hareketin hepsi videodan onaylandı).
   Kaynak: tools/sovalye_vurus/{motor,klipler}.js → pisir.cjs → assets/hareket/vurus997.bin. Hareketler elde yazıldı, dış kayıt yok.
   Cadı aynı motoru 1148'deki kendi paketiyle kullanır. Yalnız çizim: hasar, menzil, bekleme ve kombo saati değişmez. Klibin temas anı oyunun kendi temas anına biner,
   toparlanma kendi hızında akar; yeni vuruş, yürüyüş ve takla onu keser. Kapatma: SET.vurus997=false */
// <997-dizin>
const VURUS997_BIN={"url":"assets/hareket/vurus997.bin","v":"069a15a06a","bytes":465412};
const VURUS997_IDX=[["great_0",1.2,0.32,59,0,0,1],["great_1",1.15,0.28,51,5841,0,1],["great_2",1.45,0.5,52,10890,0,1],["sword_0",1,0.27,38,16038,0,1],["sword_1",1,0.24,49,19800,0,1],["sword_2",1.35,0.52,76,24651,0,0],["axe_0",1.15,0.32,65,32175,0,1],["axe_1",1.15,0.32,57,38610,0,1],["axe_2",1.55,0.55,69,44253,0,1],["mace_0",1.05,0.3,41,51084,0,0],["mace_1",1.05,0.28,57,55143,0,0],["mace_2",1.4,0.5,55,60786,0,0],["hammer_0",1.5,0.46,57,66231,0,1],["hammer_1",1.85,0.72,81,71874,0,1],["spear_0",0.85,0.22,39,79893,0,1],["spear_1",0.9,0.24,40,83754,0,1],["spear_2",1.05,0.34,46,87714,0,1],["spear_3",1.4,0.42,51,92268,0,1],["blades_0",0.8,0.2,56,97317,1,0],["blades_1",0.8,0.17,42,103253,1,0],["blades_2",0.9,0.24,39,107705,1,0],["blades_5",1.35,0.3,69,111839,1,0],["flail_0",1.25,0.5,74,119153,0,0],["flail_1",1.2,0.24,71,126479,0,0],["flail_3",1.45,0.56,58,133508,0,0],["s_ezici",1.5,0.56,73,139250,0,1],["s_nara",1.6,0.5,40,146477,0,0],["s_hamle",1.8,0.78,81,150437,0,1],["s_kasirga",1.9,0.36,88,158456,0,1],["s_alev",1.45,0.44,71,167168,0,1],["s_kalkan",1.35,0.5,43,174197,0,0],["s_deprem",1.75,0.62,69,178454,0,1],["s_kilic",1.5,0.44,46,185285,0,0,0.45,1],["s_yeryarigi",1.65,0.52,51,189839,0,1],["s_gok",1.8,0.84,75,194888,0,0],["s_zincir",1.65,0.36,84,202313,0,0],["s_kiyamet",2.1,1.02,81,210629,0,1],["s_cap110",2,0.98,79,218648,0,1],["s_cap310",1.8,0.7,63,226469,0,0]];
// </997-dizin>
const VURUS997=(()=>{
 const KEM=['pelvis','spine_01','spine_02','spine_03','neck_01','head','clavicle_l','upperarm_l','lowerarm_l','hand_l','clavicle_r','upperarm_r','lowerarm_r','hand_r','thigh_l','calf_l','foot_l','ball_l','thigh_r','calf_r','foot_r','ball_r'];
 const NB=22,HZ=120,ILERI=2.6,SON=1.08;
 /* Klipsiz kombo adımları aynı silahın yakın hareketini kullanır */
 const ADIM={blades:[0,1,2,0,1,5],flail:[0,1,0,3]};
 const SAAT={s_cap110:.37,s_cap310:.2};/* 26_action: iniş ve patlama anı */
 const Q=THREE.Quaternion,V=THREE.Vector3,M4=THREE.Matrix4;
 /* Sınıf paketleri: 1148 cadıyı ekler */
 const paket=(BIN,IDX,o)=>Object.assign({BIN,by:Object.fromEntries(IDX.map(r=>[r[0],r])),st:0,raw:null,ADIM:{},SAAT:{}},o),SINIF={sovalye:paket(VURUS997_BIN,VURUS997_IDX,{ADIM,SAAT})};let by=SINIF.sovalye.by;
 const bos=()=>({q:Array.from({length:NB},()=>new Q()),p:new V(),aq:new Q(),ap:new V(),bq:new Q(),bp:new V(),cift:0,iki:1});
 const poz=bos(),eski=bos(),q1=new Q(),q2=new Q(),q3=new Q(),v1=new V(),v2=new V(),v3=new V(),m1=new M4(),m2=new M4(),m3=new M4(),BIR=new V(1,1,1),YU=new V(0,1,0);
 const X={get st(){return SINIF[P?.cls]?.st||0;},cur:null,w:0,wl:1,kar:1,kuy:0,son:'',err:0,M:new M4(),mk:0};
 const on=()=>SET.vurus997!==false&&MODE==='play'&&!!P&&!!SINIF[P.cls]&&!(P.cls==='cadi'&&SET.cadi1148===false);
 function yukle(){
  const S=SINIF[P.cls];if(S.st)return;S.st=1;
  fetch(S.BIN.url+'?v='+S.BIN.v).then(r=>{if(!r.ok)throw Error('997 '+r.status);return r.arrayBuffer();})
   .then(b=>{if(b.byteLength!==S.BIN.bytes)throw Error('997 boy');S.raw=new Int16Array(b);S.st=2;})
   .catch(()=>{S.st=3;});/* inmezse eski vuruşlar oynar */
 }
 function sec(idx){
  const G=SINIF[P.cls];by=G.by;const id=P.load?.[idx],sk=SKILLS[id];if(sk?.a==='cap10')return by[id]||null;/* 99b: ustalık vuruşu P.act yazmaz */if(!sk||!P.act||P.actSk!==sk||P.act==='rollstrike')return null;
  if(idx===0&&typeof SILAH498!=='undefined'){
   const S=SILAH498.S,m=SILAH498.wtype();if(m&&S.w===m&&S.k>=0){const k=G.ADIM[m]?G.ADIM[m][S.k]:S.k;if(by[m+'_'+k])return by[m+'_'+k];}
  }
  return by[id]||null;
 }
 function basla(idx){
  if(!on()||X.st!==2)return;
  const r=sec(idx);if(!r){birak(.1);return;}
  // Sıçrayış inişte, hücum gövde çarpınca vurur; gerisi oyunun yazdığı temas anında
  const ct=Math.max(.05,SINIF[P.cls].SAAT[r[0]]||(P.leap?P.leap.dur:P.dashS?Math.min(.2,P.dashS.t):Math.max(P.actContact07||0,idx?.2:.05))),vur=r[2];
  if(X.w>.02&&X.cur){kopya(eski,poz);X.kar=0;}else{X.kar=1;X.w=0;X.wl=P.moving>.6&&!P.leap&&!P.dashS&&!P.whirl?0:1;}
  X.cur={r,g:0,ct,vur,c0:Math.max(0,vur-ILERI*ct),t:0,stamp:P.actStamp,rig:P.rig,zone:Z,p:P,bit:0,raw:SINIF[P.cls].raw};X.cur.t=X.cur.c0;X.son=r[0];
  if(typeof MOCAP455!=='undefined')MOCAP455.clear();
 }
 function birak(sn){if(X.cur&&!(X.cur.bit&&X.cur.bit<=sn))X.cur.bit=sn;}
 function kes(){X.cur=null;X.w=0;}
 function kopya(a,b){for(let i=0;i<NB;i++)a.q[i].copy(b.q[i]);a.p.copy(b.p);a.aq.copy(b.aq);a.ap.copy(b.ap);a.bq.copy(b.bq);a.bp.copy(b.bp);a.cift=b.cift;a.iki=b.iki;}
 function tik(dt){
  if(!on()){if(X.cur)kes();return;}
  if(!X.st)yukle();
  if(X.kuy>0)X.kuy-=dt;const C=X.cur;if(!C)return;
  if(C.p!==P||C.rig!==P.rig||C.zone!==Z||P.dead||P.riding){kes();return;}
  if(P.roll>0||P.jump||P.ail?.frozen>0)birak(.06);
  // Oyunun vuruş saati (vuruş durması dahil) yürürken ona uy, bitince kendi hızında aksın
  if(P.act&&P.actStamp===C.stamp)C.g=Math.max(C.g,TEMAS272.phase(P));else C.g+=dt;
  if(C.r[0]==='s_kasirga'&&P.whirl){C.don=(C.don||0)+dt;C.t=.36+(C.don/.349*.36)%.36;C.dg=C.g;}
  else if(C.don){C.t=Math.max(C.t,.36);C.t+=dt*SON;}
  else{/* 1150: gerilir, bekler, iner; temasta asılı kalır */const s=typeof SAHNE1150!=='undefined'?SAHNE1150:null,b=s?s.borc(dt):0;C.t=C.g<C.ct?C.c0+(C.vur-C.c0)*(s?s.egri(C.g/C.ct):C.g/C.ct):C.vur+Math.max(0,(C.g-C.ct)*SON-b);}
  const yurur=P.moving>.6&&!P.leap&&!P.dashS&&!P.whirl;
  X.wl=Math.max(0,Math.min(1,X.wl+(yurur?-dt/.09:dt/.14)));X.kar=Math.min(1,X.kar+dt/.085);
  if(yurur&&!P.act&&C.t>C.vur+.14)birak(.2);
  if(C.t>=C.r[1]-.2)birak(.22);
  if(C.bit){X.w-=dt/C.bit;if(X.w<=0){kes();X.kuy=P.roll>0||P.jump?0:.3;}}else X.w=Math.min(1,X.w+dt/.055);
 }
 function oku(r,t){
  const R=X.cur.raw,cift=r[5],B=1+NB*4+3+7+(cift?7:0),o=r[4],n=r[3],x=Math.max(0,Math.min(t*HZ,R[o+(n-1)*B]));
  let a=0,b=n-1;while(b-a>1){const c=a+b>>1;if(R[o+c*B]<=x)a=c;else b=c;}
  const i=o+a*B,j=o+b*B,u=(x-R[i])/Math.max(1,R[j]-R[i]),k=1/32767,h=1/8000;
  const q=(d,s)=>{q1.set(R[i+s]*k,R[i+s+1]*k,R[i+s+2]*k,R[i+s+3]*k);q2.set(R[j+s]*k,R[j+s+1]*k,R[j+s+2]*k,R[j+s+3]*k);d.copy(q1.slerp(q2,u)).normalize();};
  const p=(d,s)=>d.set((R[i+s]+(R[j+s]-R[i+s])*u)*h,(R[i+s+1]+(R[j+s+1]-R[i+s+1])*u)*h,(R[i+s+2]+(R[j+s+2]-R[i+s+2])*u)*h);
  for(let e=0;e<NB;e++)q(poz.q[e],1+e*4);let s=1+NB*4;p(poz.p,s);q(poz.aq,s+3);p(poz.ap,s+7);if(cift){q(poz.bq,s+10);p(poz.bp,s+14);}
  poz.cift=cift;poz.iki=r[6];
  if(X.kar<1){const e=X.kar*X.kar*(3-2*X.kar);for(let c=0;c<NB;c++)poz.q[c].copy(q1.copy(eski.q[c]).slerp(poz.q[c],e));poz.p.lerpVectors(eski.p,poz.p,e);
   poz.aq.copy(q1.copy(eski.aq).slerp(poz.aq,e));poz.ap.lerpVectors(eski.ap,poz.ap,e);if(cift&&eski.cift){poz.bq.copy(q1.copy(eski.bq).slerp(poz.bq,e));poz.bp.lerpVectors(eski.bp,poz.bp,e);}}
 }
 function kemik(K){if(K.v997)return K.v997;const by={};K.s.traverse(o=>{if(o.isBone)by[o.name]=o;});const B=KEM.map(n=>by[n]);
  return K.v997={ok:B.every(Boolean),B,p0:by.pelvis?.position.clone(),kay:[]};}
 function geri(K){const D=K?.v997;if(!D||!D.kay.length)return;for(const e of D.kay){if(e[1])e[0].position.copy(e[1]);if(e[2])e[0].quaternion.copy(e[2]);if(e[3]!==undefined)e[0].visible=e[3];}D.kay.length=0;}
 const yum=x=>x*x*(3-2*x);
 /* 1150: gövde burkulması dinlenme pozundan uzaklaştıkça büyür */
 function buyut(q,k){if(!(k>0))return;const R=X.cur.raw,o=X.cur.r[4]+1;for(let e=1;e<4;e++){const s=o+e*4;q1.set(R[s],R[s+1],R[s+2],R[s+3]).normalize();q2.copy(q1).invert().multiply(q[e]);if(q2.w<0)q2.set(-q2.x,-q2.y,-q2.z,-q2.w);const a=2*Math.acos(Math.min(1,q2.w)),n=Math.sqrt(1-Math.min(1,q2.w*q2.w));if(a<.02||n<1e-4)continue;q3.setFromAxisAngle(v1.set(q2.x/n,q2.y/n,q2.z/n),Math.min(a*k,.22));q[e].copy(q1.multiply(q2).multiply(q3));}}
 /* 1. geçiş: ayak çözümünden sonra, pelerin ve silahtan önce tüm gövde */
 function govde(r,K){
  const D=kemik(K);if(!D.ok)return;geri(K);oku(X.cur.r,X.cur.t);if(typeof SAHNE1150!=='undefined')buyut(poz.q,SAHNE1150.abart()*(P.cls==='sovalye'?.5:1)/* şövalyenin klipleri zaten sert yazıldı */);
  const w=yum(X.w),wl=w*yum(X.wl),B=D.B;
  D.kay.push([K.s,null,K.s.quaternion.clone()],[B[0],D.p0,null]);
  // Beden grubunun eğilmesi/dönmesi klipte zaten var: iskelet kökü yerdeki yön düzlemine alınır
  const par=K.s.parent;r.yaw.matrixWorld.decompose(v1,q3,v2);v1.y=.02;/* yaw yaylanır, sıçrayış yüksekliği klipte: zemin sabit */if(P.whirl)q3.setFromAxisAngle(YU,P.face);
  K.s.matrixWorld.decompose(v2,q1,v3);m1.compose(v1,q3,v3);m2.copy(par.matrixWorld).invert().multiply(m1).decompose(v1,q1,v2);
  K.s.position.lerp(v1,wl);K.s.quaternion.slerp(q1,wl);
  B[0].position.lerp(poz.p,wl);B[0].quaternion.slerp(poz.q[0],wl);
  // Bacaklar koşarken: bel, klibin leğen dönüşünün bir kısmını üstlenir
  q2.copy(B[0].quaternion);q1.copy(q2).slerp(poz.q[0],.55).multiply(poz.q[1]);q2.invert().multiply(q1);
  B[1].quaternion.slerp(wl>.999?poz.q[1]:q2,w);
  const kalk=r.shield?.visible&&poz.iki===1&&!sirt(r)?.35:1;
  for(let i=2;i<NB;i++)B[i].quaternion.slerp(poz.q[i],i>13?wl:i>9?w*kalk:w);
  K.s.updateMatrixWorld(true);
  zemin(r,K,B,1);
 }
 /* İki poz karışırken bacak açıları kısalıp uzar: basan ayak zeminin altına inmesin */
 function zemin(r,K,B,pay){
  const alt=Math.min(v1.setFromMatrixPosition(B[17].matrixWorld).y,v2.setFromMatrixPosition(B[21].matrixWorld).y)-.03;
  if(alt<-.004){K.s.position.y-=alt*pay/Math.max(1e-6,K.s.parent.matrixWorld.elements[5]);K.s.updateMatrixWorld(true);}
 }
 const sirt=r=>typeof SIRTKALKAN388!=='undefined'&&!!SIRTKALKAN388.state?.get?.(r.shield)?.active;
 /* 2. geçiş: tutuş çözücüsü kolları oynattı; kollar ve silah klibe döner */
 function kollar(r,K){
  const D=K.v997;if(!D?.ok||!D.kay.length)return;const w=yum(X.w),B=D.B,kalk=r.shield?.visible&&poz.iki===1&&!sirt(r)?.35:1;
  for(let i=6;i<14;i++)B[i].quaternion.slerp(poz.q[i],i>9?w*kalk:w);
  B[6].updateMatrixWorld(true);B[10].updateMatrixWorld(true);
  const C=X.cur,gz=C.r.length>7&&C.t>C.r[7]&&C.t<C.r[8];
  /* küre ve kitap öbür elde durur; asayla yazılmış büyü onları yerinden oynatmaz */const suz=r.wm498==='orb'||r.wm498==='tome'||r.wm10==='orb';
  if(suz===(poz.iki===2))silah(r.weapon,B[suz?13:9],poz.aq,poz.ap,w,K,D,gz);if(poz.cift)silah(r.weaponL498||r.weaponL10,B[13],poz.bq,poz.bp,w,K,D,false);
  /* izler çizilen silahı okur: saat adımında kemikler eski pozdadır */if(r.weapon?.visible){X.M.copy(r.weapon.matrixWorld);X.mk++;}
 }
 function silah(W,el,q,p,w,K,D,gz){
  if(!W?.visible||!W.parent)return;
  D.kay.push([W,W.position.clone(),(K.drawBlade279===W?K.original279:W.quaternion).clone(),true]);
  if(gz){W.visible=false;return;}
  W.parent.updateWorldMatrix(true,false);
  m1.copy(W.parent.matrixWorld).invert().multiply(m2.copy(el.matrixWorld).multiply(m3.compose(p,q,BIR))).decompose(v1,q1,v2);
  W.position.lerp(v1,w);W.quaternion.slerp(q1,w);W.updateWorldMatrix(false,true);
 }
 const canli=r=>X.cur&&X.w>0&&X.st===2&&r&&r===P?.rig&&X.cur.rig===r&&X.cur.p===P&&!P.dead&&!P.riding&&on()&&r.kg170?.s?.parent;
 const dus=e=>{kes();if(!X.err){X.err=1;console.warn('vurus997',e);}};
 {const _s=applyStance180;applyStance180=function(r,K,p=P){const out=_s.apply(this,arguments);if(p===P&&canli(r)&&K===r.kg170)try{govde(r,K);}catch(e){dus(e);}
  else if(X.kuy>0&&p===P&&r===P?.rig&&K?.v997?.ok&&!P.dead&&!P.riding&&!(P.roll>0)&&!P.jump){K.s.updateMatrixWorld(true);zemin(r,K,K.v997.B,Math.min(1,X.kuy/.15));}
  return out;};}
 {const _u=u170;u170=function(r){if(r?.kg170?.v997)geri(r.kg170);const out=_u.apply(this,arguments);if(canli(r))try{kollar(r,r.kg170);}catch(e){dus(e);}return out;};}
 {const _r=renderer.render;renderer.render=function(){try{return _r.apply(this,arguments);}finally{const K=P?.rig?.kg170;if(K?.v997)geri(K);}};}
 /* Hazır kesik resmi tuşla birlikte, kılıç daha gerilirken çıkıyordu; klip oynarken izi kılıcın kendisi bırakır */
 {const _k=slashFx;slashFx=function(x,z){if(X.cur&&P&&x===P.x&&z===P.z)return;return _k.apply(this,arguments);};}
 ON.add('skill',idx=>{try{basla(idx);}catch(e){dus(e);}},-40,'vurus997');
 XTICK.push(dt=>{try{tik(Math.min(dt,.1));}catch(e){dus(e);}});
 /* Savuruş penceresi: silah gerilmeyi bitirip indiği andan yavaşladığı ana. İz yalnız burada doğar */
 const savrulur=()=>{const C=X.cur;if(!C||X.w<.3)return false;if(C.don)return true;const bas=typeof SAHNE1150!=='undefined'&&SAHNE1150.on()?.66:.35;return C.g>=C.ct*bas&&C.t<C.vur+.17;};
 return {X,kes,savrulur,poz,SINIF,paket,get by(){return by;}};
})();
