/* 1147c · Mob hareketleri: her türün kendi saldırı takımı, özel hareketi, bekleme tiki ve ölümü var (Emre, 26 Ara: "bütün mobların kendine özgü animasyonları olsun").
   Yalnız duruş: hasar, menzil, hız, yapay zekâ ve vuruş anı değişmez; klibin 55'i oyunun hasar anına oturur. 760'ın son katmanından sonra çalışır,
   dokunduğu eklemi bir sonraki kareden önce geri verir. Kural: tabloda iki tür aynı saldırı + özel + ölüm takımını taşımaz (tools/tests/mob1147.cjs).
   Satır: 'saldırılar|özel|tik|ölüm|cins'. cins: et, kemik, tas, sis, cam, patlak. Patron ve lordlar ile 1135 ailesinin 18 türü (kendi iskelet hareketi ve 1135c kopması var) kendi yollarında. Kapatma: ?c1147=0 ya da SET.mob1147=false */
const MOB1147=(()=>{
 const TAB={
 zombie:'capullan savur suruklenis isir|govde_vur|seyir|diz_yuz|et',fiend:'capraz_pence kes_kac~|makas|kahkaha|savrul|et',caster:'asa_vur kemik_dua|cember|dua_et|dua_ol|kemik',
 brute:'balyoz yandan_balyoz~ ez|yer_tokat|gogus_yumruk|agac|et',archer:'yay kabza_vur|yay_diz|ip_ger|geri_yigil|kemik',drowned:'suruklenis~ kucakla|em|sallan|yana|et',
 wraith:'pence_ruh ruh_gecis|isinla_bick|suzul|yuksel|sis',golem:'tas_cekic tas_yumruk|yer_tokat|tas_ovala|agac|tas',hound:'kap bogaz|pence_at|d_silkin|yan_yat|et',
 imp:'kucuk_firlat firlat|atl_top|hop|savrul~|et',shade:'fisilti lanet|damla|omuz_silk|eri|et',ghoul:'omuz_tirman makas~|atl_pence|kokla|bas_dus|et',
 bomber:'karin_at govde_vur|pat_sis|karin_oksa|siskin|patlak',charger:'boynuz savur_kafa|huc_dis|d_esel|burun_ustu|et',wolf:'bogaz iki_pence|kap~|d_uluma|son_uluma|et',
 treant:'kok_vur kok_sapla|sarmasik|goge_bak|agac~|tas',necro:'lanet kitap_oku|cag_mezar|dua_et|otur|et',cultist:'mum_ufle firlat~|cember|titre|kol_ac|et',
 gravedog:'savur_kafa~ kap|pence_at~|d_kokla|cok|kemik',knight:'ustkesis kilic_sapla kabza_vur|huc_kilic|silah_bak|dua_ol|et',crawler:'bocek_deril kuyruk_kirbac isirtma|atl_orumcek|d_kiskac|sirt_ustu|kemik',
 siren:'agit koro|damla~|agla|yuksel~|sis',leech:'em karin_at~|atl_sark|sallan|eri|patlak',eel:'yilan_vur yilan_sar|bogaz~|d_kivran|kivril|kemik',
 dryad:'sarmasik pence_ruh~|isinla_bick~|goge_bak|don_yigil|et',stag:'boynuz~ cifte|huc_boynuz|d_esel|burun_ustu~|et',spore:'karin_at suruklenis|pat_titre|karin_oksa~|otur~|patlak',
 huntress:'yay_ziplama yay|yay_diz|ip_ger~|don_yigil~|et',smelter:'yandan_balyoz ez~|balyoz|yumruk_bak|diz_yuz~|et',slag:'bocek_kiskac bocek_deril~|kap~|d_kiskac|sirt_ustu~|tas',
 forgeghost:'pence_ruh~ zincir_cek~|ruh_gecis~|yumruk_bak|burgu|sis',magmaw:'lav_kus tas_cekic~|cag_tukur|kahkaha|eri|tas',inquis:'kitap_oku lanet|can_cal|silah_bak~|bogaz_tut|et',
 gargoyle:'cift_yumruk makas|atl_kanat|omuz_silk|bas_dus|tas',flagell:'kendi_kirbac kirbac|donerek|kasin|titreyerek|et',choir:'koro~ agit|cag_koro|dua_et|yuksel|et',
 angel:'tirpan ustkesis|huc_kanat|goge_bak|kol_ac~|et',kulsutun:'sutun_yasla sutun_don|sutun_dus|sutun_titre|agac|tas',goblin:'kucuk_firlat~ kemik_at|yer_tokat|kahkaha|savrul|et',mimic:'kapak isir|kapak~|kapak_oyna|siskin~|et',
 ghoul12:'kes_kac asagidan_yirt dilim|atl_dal|kokla~|bogaz_tut~|et',bloat12:'em~ karin_at|pat_kos|kasin|siskin|patlak',serpent12:'yilan_sar~ yilan_vur|savur_kafa|d_dikil|yilan_cok|et',glass12:'cam_diken pence_ruh|isinla_bick|suzul|burgu~|cam',
 helmskel12:'yay_diz yay|yay_ziplama|kemik_tik|bas_dus|kemik',lavahound12:'isirtma kap~|bogaz|d_hirla|takla_at|tas',horned12:'cember firlat|mum_ufle~|gogus_yumruk|geri_yigil~|et',bonebeast12:'iki_pence bocek_kiskac|atl_kopek|d_silkin~|cok~|kemik',
 shadowolf12:'bogaz~ pence_at|savur_kafa|d_hirla~|takla_at~|sis',rustknight12:'cift_kesis tekme kabza_vur|huc_omuz|silah_bak|diz_yuz|kemik',plague12:'isirtma~ savur_kafa|bogaz|d_gerin|yan_yat~|et',whiteroot12:'kok_sapla~ sarmasik|kok_vur~|sallan~|titreyerek|tas',
 vortex12:'donerek~ dokuma|ruh_gecis|titre~|burgu|sis',chained12:'yandan_balyoz~ zincir_cek|balyoz|zincir_salla|agac|et',wingarg12:'makas~ kes_kac|atl_kanat~|goge_bak~|savrul|tas',frostlich12:'ayaz_nefes lanet|cam_diken|omuz_silk~|dua_ol|cam',
 reaper12:'tirpan dilim|isinla_bick|silah_bak|don_yigil|et',arbalist12:'kundak kabza_vur|kundak_diz|seyir~|geri_yigil|et',bellpriest12:'can_cal kemik_dua|cag_can|sallan|titreyerek~|et',bloodweave12:'dokuma sarmasik~|damla|suzul~|bogaz_tut|et',
 kemik_kamburu:'yer_tokat tas_cekic|omuz_tirman|kemik_tik|bas_dus~|kemik',ayna_yavrusu:'kap pence_at~|atl_kopek~|d_dikil|takla_at|cam',ters_omur:'yilan_vur~ bocek_deril|atl_orumcek~|d_kivran|kivril|kemik',
 kul_muhafizi:'yandan_balyoz kilic_sapla|cift_kesis|gogus_yumruk|kol_ac|et',mezar_kandili:'mum_ufle ruh_gecis~|fisilti|suzul|eri~|sis',muhurcam:'cam_diken~ tas_yumruk|kok_sapla|goge_bak|agac~|cam',
 kulucka716:'isir em~|kucakla|karin_oksa|siskin|et',yavru716:'bocek_kiskac~ kap|atl_orumcek|d_kiskac~|sirt_ustu|et',ayna716:'kilic_sapla ustkesis|donerek|silah_bak~|geri_yigil|cam',cilaci716:'dokuma~ damla|kitap_oku~|tas_ovala|otur|et',
 kirik716:'cam_diken firlat|fisilti~|kemik_tik~|titreyerek|cam',dikici716:'dilim dokuma|lanet|kasin~|don_yigil|et',yamali716:'capullan~ kafa_at ez|govde_vur~|kasin|bogaz_tut|et',kol716:'kap pence_at|atl_parmak|d_dikil~|sirt_ustu~|et'};
 const K=KLIP1147,AK=KOP1147.AK,S={err:null,n:0,ol:0,cins:{},say:{}},on=()=>AK&&SET.mob1147!==false,V3=THREE.Vector3,Q4=THREE.Quaternion;
 const cl=(x,a,b)=>x<a?a:x>b?b:x,sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 /* ---- klip çözümü: eklem → [t,x,y,z,…] ---- */
 const IS={g:'chest',b:'head',k:'hips',aL:'armL',aR:'armR',eL:'elbL',eR:'elbR',lL:'legL',lR:'legR',nL:'kneL',nR:'kneR',K:'K',D:'D',S:'S'},DS={o:'on',r:'arka',b:'head',c:'cene',t:'kuy0',fL:'oL0',fR:'oR0',FL:'oL1',FR:'oR1',hL:'aL0',hR:'aR0',HL:'aL1',HR:'aR1',K:'K',D:'D'};
 const AYNA=k=>k.length===2?k[0]+(k[1]==='L'?'R':'L'):k,HAZ=new Map();
 function klip(ad,grup){const an=grup+ad;let c=HAZ.get(an);if(c!==undefined)return c;const ters=ad.endsWith('~'),ham=ters?ad.slice(0,-1):ad;let v=K[grup][ham],sure=0;if(!v){HAZ.set(an,null);return null;}if(Array.isArray(v)){sure=v[0];v=v[1];}
  const es=grup==='D'||grup==='TD'||grup==='OD'?DS:IS,yol={};let ilk=1;for(const par of v.split('|')){const L=par.trim().split(/\s+/),t=+L[0]/100;ilk=Math.min(ilk,t);for(const s of L.slice(1)){const m=/^([a-zA-Z]+)(-?\d.*)$/.exec(s),n=m[2].split(',').map(x=>+x/100);let k=m[1],x=n[0],y=n[1]||0,z=n[2]||0;if(ters){k=AYNA(k);if(k!=='K'){y=-y;z=-z;}}const e=es[k];if(!e)throw Error('eklem '+k+' '+ad);(yol[e]||(yol[e]=[])).push(t,x,y,z);}}
  c={ad,yol:Object.entries(yol),sure,ilk,bacak:!!(yol.legL||yol.legR)};HAZ.set(an,c);return c;}
 const o3=[0,0,0],UCM=new WeakMap(),U1=new V3(),U2=new V3();
 /* iz üzerinde değer; vuruşa (55) giden parça hızlanarak gelir */function iz(y,t){const n=y.length;if(t<=y[0]){o3[0]=y[1];o3[1]=y[2];o3[2]=y[3];return o3;}for(let i=4;i<n;i+=4)if(t<=y[i]){let u=(t-y[i-4])/(y[i]-y[i-4]);u=Math.abs(y[i]-.55)<.001?u*u*(1.35-.35*u):sm(u);for(let k=0;k<3;k++)o3[k]=y[i-3+k]+(y[i+1+k]-y[i-3+k])*u;return o3;}o3[0]=y[n-3];o3[1]=y[n-2];o3[2]=y[n-1];return o3;}
 const TK=new Map();function takim(t){t=String(t||'').replace(/^v_/,'');let x=TK.get(t);if(x!==undefined)return x;const s=TAB[t];if(!s){TK.set(t,null);return null;}const[a,b,c,d,e]=s.split('|');x={sal:a.split(' '),oz:b,tik:c,ol:d,cins:e,sabit:/^(serpent12|kulsutun)$/.test(t)};/* geniş tabanlılar savrulurken devrilmez */TK.set(t,x);return x;}
 /* ---- eklem yazma / geri verme ---- */
 const E=new THREE.Euler(),Q=new Q4(),Q2=new Q4();
 function kay(r,o,k){const H=r.h1147;let s=H.m.get(o);if(!s)H.m.set(o,s={o,q:new Q4(),y:new Q4(),p:new V3(),yp:new V3(),d:0,dp:0});if(k==='q'){if(!s.d){s.q.copy(o.quaternion);s.d=1;H.L.push(s);}}else if(!s.dp){s.p.copy(o.position);s.dp=1;H.L.push(s);}return s;}
 function geri(r){const H=r.h1147;if(!H||!H.L.length)return;for(const s of H.L){/* arada başkası yazdıysa ona karışma */if(s.d){if(s.d===2&&Math.abs(s.o.quaternion.dot(s.y))>.999999)s.o.quaternion.copy(s.q);s.d=0;}if(s.dp){if(s.dp===2){if(Math.abs(s.o.position.y-s.yp.y)<1e-6)s.o.position.y=s.p.y;if(Math.abs(s.o.position.z-s.yp.z)<1e-6)s.o.position.z=s.p.z;}s.dp=0;}}H.L.length=0;}
 function uygula(r,c,t,w,o){const N=r.B760.N,T=r.T760,dort=T.isk==='dort',sc=r.root===r.body?1:(r.body.scale.y||1);let lL=0,lR=0,nL=0,nR=0,k0=0,kz=0,kv=0;
  for(const[ad,yol]of c.yol){const bacak=ad.startsWith('leg')||ad.startsWith('kne');if(o&&o.yuru&&(bacak||ad==='K'&&!o.kay||ad==='D'&&!o.kay))continue;const v=iz(yol,t);if(o&&o.ab>1&&/^(chest|head|arm|elb|on|arka|cene)/.test(ad)){v[0]*=o.ab;v[1]*=o.ab;v[2]*=o.ab;}
   if(ad==='S'){ucIleri(r,v[0]*w);continue;}
   if(ad==='K'){k0=v[0]*w;kz=v[1]*w;kv=1;continue;}
   if(ad==='D'){if(o&&o.dsiz)continue;const s=kay(r,r.body,'q');E.set(v[0],v[1],v[2]);Q.setFromEuler(E);Q2.identity().slerp(Q,1);/* tam turlar için açı doğrudan ölçeklenir */E.set(v[0]*w,v[1]*w,v[2]*w);r.body.quaternion.copy(o&&o.mutlak?Q2.identity():s.q).multiply(Q.setFromEuler(E));s.y.copy(r.body.quaternion);s.d=2;continue;}
   const g=N[ad];if(!g)continue;const s=kay(r,g,'q');
   if(dort){E.set(v[0]*w,v[1]*w,v[2]*w);g.quaternion.copy(s.q).multiply(Q.setFromEuler(E));}
   else{const D=(ad==='chest'||ad==='head')&&T.durus&&T.durus[ad];E.set(v[0]+(D?D[0]*.7:0),v[1]+(D?(D[1]||0)*.5:0),v[2]);g.quaternion.copy(s.q).slerp(Q.setFromEuler(E),w);if(ad==='legL')lL=v[0]*w;else if(ad==='legR')lR=v[0]*w;else if(ad==='kneL')nL=v[0]*w;else if(ad==='kneR')nR=v[0]*w;}
   s.y.copy(g.quaternion);s.d=2;}
  /* diz kırılınca kalça iner: ayak yerde kalsın */if(c.bacak&&!dort&&!(o&&o.yuru)&&!r.float){const J=r.B760.s||{},th=J.th||.43,sh=Math.max(.1,(J.hy||.9)-th),dus=th+sh-Math.max(th*Math.cos(lL)+sh*Math.cos(lL+nL),th*Math.cos(lR)+sh*Math.cos(lR+nR));if(dus>0){const s=kay(r,r.hips,'p');r.hips.position.y=s.p.y-dus*.94;s.yp.copy(r.hips.position);s.dp=2;}}
  if(kv){const s=kay(r,r.body,'p');r.body.position.y=s.p.y+k0*sc;r.body.position.z=s.p.z+kz*sc;s.yp.copy(r.body.position);s.dp=2;}}
 /* ---- vuruş anı: oyunun hasar saati nerede ---- */
 function vurus(e,s){const d=s.actDur||.6;if(e){const h=e.hitAt;if(h>0&&h<1)return h;if(h>=1){const ai=e.d.ai;return cl((ai==='leaper'?.62:ai==='charger'?.6:ai==='exploder'?.85:d*.55)/d,.15,.95);}if(s.act==='slam')return cl(.62/d,.2,.9);}return .55;}
 function sec(r,e,s){const T=takim(e.t)||takim(r.p760);if(!T)return null;const H=r.h1147,no=e.actStamp||0;if(H.no===no&&H.act===s.act)return H.c;H.no=no;H.act=s.act;const ai=e.d.ai,oz=(e.hitAt>=1)||(ai==='summoner'&&e.sumNow)||s.act==='e40_heavy'||(++H.sira%4===0);
  let ad=oz?T.oz:T.sal[(H.sira+(H.kay||0))%T.sal.length];const gr=r.T760.isk==='dort'?'D':'I';H.c=klip(ad,gr)||klip(T.sal[0],gr);S.n++;return H.c;}
 function sonra(r,s){const e=r.e1147,H=r.h1147;if(!e||e.dead||!s)return;const mx=Z&&Z.enemies.length>26;
  if(s.act&&s.actDur>0&&!(e.boss||e.lord)){const c=sec(r,e,s);H.tk=null;if(!c)return;const h=vurus(e,s),u=cl(s.actT/s.actDur,0,1),t=u<h?.55*u/h:.55+.45*(u-h)/Math.max(.02,1-h),w=sm(t/Math.max(.14,c.ilk*.85))*(1-sm((t-.84)/.16));uygula(r,c,t,w,{ab:typeof SAHNE1150!=='undefined'?SAHNE1150.abartE():1,yuru:(e.moving||0)>.5||(s.spd||0)>.6,kay:/^sutun/.test(c.ad)});return;}
  H.act=null;if(mx||LOW||e.boss||e.lord)return;
  /* tik: boştayken arada bir; oyuncuyu ilk gördüğünde bir kez */const T=takim(e.t)||takim(r.p760);if(!T)return;const du=(s.spd||0)<.35;
  if(e.aggro&&!H.uy){H.uy=1;if(T.tik)H.tk={c:klip(T.tik,r.T760.isk==='dort'?'TD':'T'),t:0};}
  if(!H.tk){if(!du||(s.hurt||0)>.05)return;H.bek-=H.dt;if(H.bek<=0){H.bek=5+((H.kay*37+H.say++*13)%9);H.tk={c:klip(T.tik,r.T760.isk==='dort'?'TD':'T'),t:0};}return;}
  const c=H.tk.c;if(!c||(s.hurt||0)>.4){H.tk=null;return;}H.tk.t+=H.dt/c.sure;const t=H.tk.t;if(t>=1){H.tk=null;return;}uygula(r,c,t,sm(t/Math.max(.12,c.ilk))*(1-sm((t-.8)/.2))*(du?1:.75),{yuru:!du});}
 /* ---- ölüm ---- */
 const LV=()=>typeof GORE437!=='undefined'?GORE437.lv():2;
 const T0=O=>O.T.cins==='sis',DD=r=>({v:'mob1147',s:1,y0:r.yaw.rotation.y,yt:r.yaw.rotation.y,sc:r.body.scale.x,em:0});/* 35'in üç hazır devrilmesi araya girmesin */
 function olum(e,dt){const r=e.rig,H=r.h1147;let O=H.ol;
  if(!O){geri(r);const T=takim(e.t)||takim(r.p760);if(!T||e.boss||e.lord||r.T760.D||e.gone){H.ol={bos:1};return;}const c=klip(T.ol,r.T760.isk==='dort'?'OD':'O');if(!c){H.ol={bos:1};return;}
   O=H.ol={c,T,t:0,sc:r.body.scale.x,i:e.olum1147||{},ag:!!(e.olum1147&&e.olum1147.agir)&&!T.sabit};/* savrulan insansı geriye devrilir (07+62); dört ayaklı savrulurken de kendi ölümünü oynar */O.uc=O.ag&&r.T760.isk!=='dort';S.ol++;e.dd35=DD(r);if(!O.ag){e.fspin=0;e.dvx=(e.dvx||0)*.35;e.dvz=(e.dvz||0)*.35;if(r.root.position.y>0&&!e.fy)O.y=1;}
   O.kir=O.i.kop?0:LV()<1||e.ash?null:T.cins==='kemik'||T.cins==='tas'?.5:T.cins==='sis'?.45:T.cins==='cam'?.14:T.cins==='patlak'?.3:O.i.tek?.42:null;}
  if(O.bos||e.gone)return;O.t+=dt;const t=Math.min(1,O.t/O.c.sure);
  if(!O.son){geri2(r,H);if(!O.uc)r.body.quaternion.identity();uygula(r,O.c,t,sm(t/Math.max(.12,O.c.ilk*.9)),{mutlak:!O.uc,dsiz:O.uc});silahYat(r,sm((t-.35)/.5));if(!O.ag)r.root.position.y=Math.max(-3,e.dead>2.2?-(e.dead-2.2)*.3:Math.max(0,r.root.position.y-dt*6));if(t>=1&&!O.uc)O.son=1;}
  else if(!O.uc){/* 07 her karede devirir: son duruşu koru */r.body.quaternion.copy(O.bq||r.body.quaternion);}
  if(!O.son&&t>=1)O.son=O.uc?0:1;O.bq=(O.bq||new Q4()).copy(r.body.quaternion);
  /* parçalanmayan sis kaybolur, havada asılı kalmaz */if(T0(O)&&!r.kop1147&&O.t>.45)r.body.scale.setScalar(Math.max(.001,O.sc*(1-Math.min(1,(O.t-.45)/.9))));
  if(O.kir!=null&&t>=O.kir){O.kir=null;boz(e,O);}}
 /* ölüde temel poz sabit: eski değerden yeniden karıştır */function geri2(r,H){for(const s of H.L){if(s.d===2)s.o.quaternion.copy(s.q);if(s.dp===2)s.o.position.copy(s.p);s.d=s.d?1:0;s.dp=s.dp?1:0;}}
 /* ölünün elindeki silah yere yatar: elde en uzağa giden köşe silahın ucudur (ağ başına bir kez) */
 function uclar(r){const sm=r.y760,G=sm.geometry;let o=UCM.get(G);if(o)return o;UCM.set(G,o=[]);const N=r.B760.N,A=G.attributes,B=sm.skeleton.bones,I=sm.skeleton.boneInverses,P0=A.position.array,X=A.skinIndex.array,W=A.skinWeight.array;for(const n of['handL','handR']){const b=B.indexOf(N[n]);if(b<0)continue;let en=.32,u=null;for(let i=0;i<P0.length/3;i++){if(X[i*4]!==b||W[i*4]<.8)continue;U1.fromArray(P0,i*3).applyMatrix4(I[b]);const l=U1.length();if(l>en){en=l;u=U1.clone();}}if(u)o.push([n,u.normalize()]);}return o;}
 function cevir(r,n,g,w){Q.setFromUnitVectors(U1,U2.normalize());Q2.identity().slerp(Q,w);const s=kay(r,g,'q');g.parent.getWorldQuaternion(Q);g.quaternion.premultiply(Q).premultiply(Q2).premultiply(Q.invert());s.y.copy(g.quaternion);s.d=2;}
 /* saplama: silahın ucu gövdenin önüne bakar */
 function ucIleri(r,w){if(w<.02)return;for(const[n,u]of uclar(r)){const g=r.B760.N[n];g.updateWorldMatrix(true,false);U1.copy(u).transformDirection(g.matrixWorld);U2.set(0,-.06,1).transformDirection(r.yaw.matrixWorld);cevir(r,n,g,w);}}
 function silahYat(r,w){if(w<=0||r.kop1147||r.T760.isk==='dort')return;for(const[n,u]of uclar(r)){const g=r.B760.N[n];g.updateWorldMatrix(true,false);U1.copy(u).transformDirection(g.matrixWorld);if(Math.abs(U1.y)<.08)continue;U2.set(U1.x,U1.y>0?.03:-.03,U1.z);if(U2.x*U2.x+U2.z*U2.z<.01)U2.set(1,0,0);cevir(r,n,g,w);}}
 function boz(e,O){const r=e.rig,i=O.i,cins=O.T.cins,ag=!!i.agir,g=i.guc||.6,dort=r.T760.isk==='dort';let ok=false;const x=i.x||0,z=i.z||0;
  if(cins==='sis')ok=KOP1147.dagit(e,{mod:'tam',cins,x,z,guc:.35*g,yukari:.8,sis:1});
  else if(cins==='patlak')ok=KOP1147.dagit(e,{mod:'tam',cins:'et',x,z,guc:.6*g,yukari:4.2,patla:3.6});
  else if(cins==='cam')ok=KOP1147.dagit(e,{mod:'tam',cins,x,z,guc:.8*g,yukari:2.6,patla:2.2});
  else if(cins==='kemik'||cins==='tas')ok=KOP1147.dagit(e,{mod:'tam',cins,x,z,guc:ag?g:.25,yukari:ag?3:1,patla:ag?1.4:.55});
  else if(i.tam)ok=KOP1147.dagit(e,{mod:'tam',cins:'et',x,z,guc:g,yukari:3.6,patla:1.8});
  else{const var1=new Set(KOP1147.parca(r,'uzuv')),A=dort?['bas','onL','onR','arL','arR','kuy']:['kolL','kolR','bas','bacL','bacR'];/* darbenin geldiği yandaki kol önce */const yan=Math.sin(e.face||0)*z-Math.cos(e.face||0)*x>0;const B=dort?A.filter(x=>var1.has(x)).sort(()=>Math.random()-.5):[yan?'kolL':'kolR',...(Math.random()<.5?['bas',yan?'kolR':'kolL']:[yan?'kolR':'kolL','bas']),Math.random()<.5?'bacL':'bacR'].filter(x=>var1.has(x));
   ok=KOP1147.dagit(e,{mod:'uzuv',kop:B.slice(0,i.tek?1:g>1?3:2),cins:'et',x,z,guc:g,yukari:i.tek?1.4:3.4});}
  if(!ok)return;S.cins[cins]=(S.cins[cins]||0)+1;const sc=e.d.sc||1;
  try{if(cins==='et'||cins==='patlak'){blood(e.x,sc,e.z,cins==='patlak'?30:i.tek?8:18,Math.atan2(x,z));if(!i.tek)sfx('gib');if(cins==='patlak'||i.tam)decal(pick(TEX.blood),e.x,e.z,1.6+sc,0xffffff,.9,26);}
   else if(cins==='tas'){sfx('slam');smoke(e.x,.3,e.z,LOW?3:7,[.24,.21,.18],.8*sc,.9);}
   else if(cins==='cam'){sfx('shatter');sparks(e.x,sc,e.z,[[.8,.95,1]],LOW?5:12,5,.4,.08,5);}
   else if(cins==='kemik')sparks(e.x,sc,e.z,[[.85,.8,.65]],6,3,.35,.06,5);
   else smoke(e.x,.8*sc,e.z,LOW?3:7,[.4,.48,.55],.8*sc,1);}catch(x){}}
 /* ölüm efekti: 437 kopya kol ve küp atmasın, parçalar bu gövdeden çıkar; donma, ateş ve şimşek kendi yolunda */
 if(AK){const _k=killFX;killFX=function(e,info){const r=e&&e.rig,T=r&&r.y760&&r.T760&&!r.T760.D&&!r.gm&&!r.kop1147&&!(e.boss||e.lord)&&on()&&(takim(e.t)||takim(r.p760));if(!T||!r.h1147)return _k.apply(this,arguments);
   e.dd35=DD(r);const i=info||{},l=LV(),el=i.el||'phys';if(e.ail&&e.ail.frozen>0||el==='cold')return _k.apply(this,arguments);
   const h=Math.hypot(i.dx||0,i.dz||0)||1,over=+i.over||0,agir=over>.35||!!i.crit||!!i.big||(i.combo437||0)>=2,pat=T.cins==='patlak'&&over>=1,O=e.olum1147={x:(i.dx||0)/h,z:(i.dz||0)/h,guc:Math.min(1.9,.6+over*.7+(i.crit?.35:0)+(i.big?.3:0)),agir,kop:0,tam:0};
   if(!l||(el==='fire'||el==='light')&&!pat)return _k.apply(this,arguments);
   /* 806 kesik yaşasın: ağır ölümlerin dörtte biri ona kalır */if(agir&&!pat&&T.cins==='et'&&Math.random()<.25){const y=_k.apply(this,arguments);return y;}
   if(agir||pat)O.kop=1;if(over>1.1||i.big&&over>.7)O.tam=1;if(!agir&&T.cins==='et'&&Math.random()<(l>1?.4:.15))O.tek=1;
   const g=SET.gore437,a=e.at836;SET.gore437=false;e.at836=1;try{return _k.call(this,e,Object.assign({},i,{over:Math.min(.3,over),crit:false,big:false,part393:null,el:pat?'phys':i.el}));}finally{SET.gore437=g;e.at836=a;}};}
 function kur(){if(S.kur)return;S.kur=1;try{YONTU760.kur();}catch(x){}
  /* Donukken animRig çağrılmaz, duruş sıfırlanmaz; eğim ekleyen sarmalar birikip gövdeyi döndürüyordu: donduğu andaki duruş tutulur. */
  const DONUK=new Map();function donuk(){if(!on()){DONUK.clear();return;}
   for(const e of Z.enemies){if(e.dead||!e.ail||!(e.ail.frozen>0)||DONUK.has(e)||!e.rig)continue;const r=e.rig,K=new Set([r.chest,r.head,r.body,r.hips,r.armL,r.armR,r.elbL,r.elbR,r.legL,r.legR]);if(r.B760)for(const n in r.B760.N)K.add(r.B760.N[n]);K.delete(r.root);K.delete(r.yaw);
    DONUK.set(e,[...K].filter(o=>o&&o.isObject3D).map(o=>[o,o.quaternion.clone()]));}
   for(const [e,L] of DONUK){if(e.dead||!(e.ail.frozen>0)||!Z.enemies.includes(e)){DONUK.delete(e);continue;}for(const q of L)q[0].quaternion.copy(q[1]);}}
  const _a=animRig;animRig=function(r,dt,s){const H=r&&r.h1147;if(!H)return _a.apply(this,arguments);geri(r);const y=_a.apply(this,arguments);if(on()&&r.B760&&r.T760)try{H.dt=dt||0;sonra(r,s);if(r.s1149)savrul1149(r,H.dt,kay);}catch(x){if(!S.err){S.err=String(x&&x.stack||x);console.warn('mob1147',x);}}return y;};
  /* 07 ve 35 ölüyü updateEnemies içinde devirir: bizim duruş ondan sonra yazılır */const _u=updateEnemies;updateEnemies=function(dt){const y=_u.apply(this,arguments);oluler(dt);donuk();return y;};}
 const oluler=dt=>{if(!(dt>0)||!Z||!Z.enemies||!on())return;for(const e of Z.enemies){if(!e.dead)continue;const r=e.rig;if(!r||!r.h1147||r.e1147!==e||!r.y760)continue;try{olum(e,dt);}catch(x){r.h1147.ol={bos:1};if(!S.err){S.err=String(x&&x.stack||x);console.warn('mob1147 ölüm',x);}}}};
 if(AK)XTICK.push(dt=>{kur();if(!Z||!Z.enemies||!on())return;
  for(const e of Z.enemies){const r=e.rig;if(!r||!r.y760||!r.B760||r.T760.D)continue;if(r.e1147!==e||!r.h1147){if(e.ally||e.dummy||e.pvp!=null)continue;r.e1147=e;const k=(S.no=(S.no||0)+1);r.h1147={m:new Map(),L:[],sira:k%3,kay:k%5,bek:2+k%7,say:0,tk:null,dt:0,no:-1,act:null,c:null,uy:e.aggro?1:0,ol:null};const T=takim(e.t)||takim(r.p760);if(T)KOP1147.hazir(r,T.cins==='patlak'?'et':T.cins);}}});
 return{TAB,S,takim,klip,uygula,kur,on,uclar};
})();
