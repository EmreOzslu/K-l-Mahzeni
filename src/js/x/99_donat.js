/* ================= V6-07 · Aksesuar bağlantı noktaları (soket) ve donatı =================
   Anayasa adım 3: kın, fener, kese, heybe, rulo, sadak bir BAĞLANTI NOKTASINDAN asılır; havada ya da gövdeye saplı durmaz.
   Soketler (r.sock99): kemerSol, kemerSag, kemerArka, kalcaSol, kalcaSag (kemer elipsinin yüzeyinde, dışa bakan), sirt (kürek arası), askı (omuzdan
   karşı kalçaya çapraz kayış). Hepsi göğüs kemiğine bağlı gruplar: fps17 her grubu bir kemik sayar, parçaları malzeme başına tek ağa birleştirir.
   Donatı tohumla (k), işle (kind/job) ve bedenle seçilir; malzeme bedenin kendi malzemeleri (deri D, kumaş M) + tek ortak metal + fener camı.
   Asılı parçalar (kese, fener, heybe, kın) V6-06'da yaylı salınır: soket grubunun dönüşü. userData.acc=1, sock=1 (tools/beden.py denetler). */
const DN99={met:null,glow:null};
/* küçük aksesuar: çevre bölümü bedenden az (uzaktan fark edilmez, üçgen bütçesi korunur) */
function sgA99(){return typeof LOW!=='undefined'&&LOW?5:(typeof HIGH!=='undefined'&&HIGH?8:6);}
function metal99(){return DN99.met||(DN99.met=new THREE.MeshLambertMaterial({color:0x7d776c}));}
function glow99(){return DN99.glow||(DN99.glow=new THREE.MeshBasicMaterial({color:0xffb45a}));}
const ACC99={
 /* kese: büzgülü ağız, karnı şişkin, altı yuvarlak */
 kese(){return geo99('a-kese|'+sgA99(),()=>loft99([[.004,.011,.008,.004],[-.008,.016,.012,.006],[-.03,.032,.024,.012],[-.062,.034,.026,.012],[-.08,.022,.017,.01],[-.086,.002,.002,.008]],sgA99()));},
 /* kesenin bağı (metal halka gibi okunur) */
 bag(){return geo99('a-bag|'+sgA99(),()=>loft99([[.002,.016,.012,.004],[-.008,.016,.012,.006]],sgA99(),{open:1}));},
 /* kın: ağzı geniş, ucuna incelen yassı kılıf + metal ağızlık ve pabuç */
 kin(){return geo99('a-kin|'+sgA99(),()=>loft99([[0,.027,.012],[-.06,.025,.011],[-.3,.021,.009],[-.5,.015,.007],[-.54,.003,.003]],sgA99()));},
 kinM(){return geo99('a-kinm|'+sgA99(),()=>mergeGeos99([loft99([[.012,.03,.015],[-.03,.03,.015]],sgA99()),loft99([[-.47,.017,.009],[-.55,.004,.004]],sgA99())],[null,null]));},
 /* fener: kulp, külah, cam gövde, taban */
 fener(){return geo99('a-fen|'+sgA99(),()=>{const s=sgA99();return mergeGeos99([loft99([[.035,.003,.003],[.02,.03,.03],[.012,.036,.036]],s),loft99([[-.07,.038,.038],[-.078,.034,.034],[-.08,.002,.002]],s),
   new THREE.TorusGeometry(.022,.003,4,10,Math.PI).translate(0,.035,0)],[null,null,null]);});},
 cam(){return geo99('a-cam|'+sgA99(),()=>loft99([[.012,.03,.03],[-.07,.03,.03]],sgA99()));},
 /* heybe: yassı, kapaklı omuz çantası */
 heybe(){return geo99('a-hey|'+sgA99(),()=>mergeGeos99([loft99([[0,.075,.024,0,1,1],[-.03,.082,.03],[-.13,.08,.03],[-.15,.066,.024],[-.155,.002,.002]],sgA99()),
   loft99([[.004,.078,.03,.004],[-.06,.084,.034,.006]],sgA99(),{arc:Math.PI*1.1,a0:-Math.PI*.55,open:1})],[null,null]));},
 /* askı kayışı: göğüsü çapraz saran ince bant (omuz → karşı kalça) */
 aski(w){return geo99('a-ask'+q99(w)+'|'+sgA99(),()=>loft99([[.022,.2*w,.142,.006],[0,.204*w,.146,.008],[-.022,.2*w,.142,.006]],seg99()+4,{open:1}));},
 /* sırt rulosu: yatay battaniye rulosu + iki bağ */
 rulo(){return geo99('a-rul|'+sgA99(),()=>{const g=loft99([[.2,.002,.002],[.19,.05,.05],[-.19,.05,.05],[-.2,.002,.002]],sgA99());g.rotateZ(Math.PI/2);return g;});},
 ruloB(){return geo99('a-rulb|'+sgA99(),()=>{const a=loft99([[.006,.054,.054],[-.006,.054,.054]],sgA99(),{open:1});const b=a.clone();a.rotateZ(Math.PI/2);b.rotateZ(Math.PI/2);return mergeGeos99([a,b],[new THREE.Matrix4().makeTranslation(-.11,0,0),new THREE.Matrix4().makeTranslation(.11,0,0)]);});},
 /* sadak: ağzı açık konik deri kap + ok yeleleri */
 sadak(){return geo99('a-sad|'+sgA99(),()=>loft99([[.03,.046,.04],[.0,.044,.038],[-.4,.034,.03],[-.43,.002,.002]],sgA99(),{open:0}));},
 yele(){return geo99('a-yel',()=>{const L=[],M=[];for(let i=0;i<5;i++){const g=loft99([[.11,.002,.002],[.06,.012,.003],[0,.004,.003]],4);L.push(g);M.push(new THREE.Matrix4().makeRotationY(i*1.2).setPosition(Math.sin(i*2.4)*.018,.02+i*.006,Math.cos(i*2.4)*.014));}return mergeGeos99(L,M);});},
 /* odun demeti: üç kütük + bağ */
 odun(){return geo99('a-odn|'+sgA99(),()=>{const L=[],M=[];const lg=loft99([[.24,.03,.03],[-.24,.034,.034]],sgA99());lg.rotateZ(Math.PI/2);
   [[0,0],[.05,.045],[-.05,.045]].forEach(([y,z],i)=>{L.push(lg.clone());M.push(new THREE.Matrix4().makeRotationY((i-1)*.12).setPosition(0,y,z));});return mergeGeos99(L,M);});},
 /* su tulumu: armut biçimli tulum + tıpa */
 tulum(){return geo99('a-tul|'+sgA99(),()=>loft99([[.02,.008,.008],[0,.012,.012],[-.03,.038,.026],[-.12,.05,.034],[-.16,.03,.02],[-.17,.002,.002]],sgA99()));}
};
/* soket: kemer elipsinin (göğüs-yerel y .115; rx .17w, rz .12, merkez z .008) yüzeyinde, dışa bakan grup */
function sock99(r,name,th,y,rx,rz,cz,par){const g=new THREE.Group();g.name='sock:'+name;g.position.set(Math.sin(th)*rx,y,(cz||0)+Math.cos(th)*rz);g.rotation.y=th;(par||r.chest).add(g);g.userData.sock99=name;return g;}
function acc99p(g,m,par,x,y,z){const o=part99(g,m,par,x,y,z);o.userData.acc=1;o.userData.sock=1;return o;}
function donat99(r,o){const B=r.bd99;if(!B||r.sock99||B.kind==='foe')return;/* düşman donatısını V6-10 kendisi kurar */const{k,fem,w,kind,job,M,D}=B;const W=w*(fem?.92:1);
 const S=r.sock99={};const by=.115,rx=.172*w+.004,rz=.124,cz=.008;
 S.kemerSol=sock99(r,'kemerSol',-1.2,by,rx,rz,cz);S.kemerSag=sock99(r,'kemerSag',1.2,by,rx,rz,cz);S.kemerArka=sock99(r,'kemerArka',Math.PI,by,rx,rz,cz);
 S.kalcaSol=sock99(r,'kalcaSol',-1.75,by-.01,rx,rz,cz);S.kalcaSag=sock99(r,'kalcaSag',1.75,by-.01,rx,rz,cz);
 S.sirt=sock99(r,'sirt',Math.PI,.4,.0,.155*W,-.02);
 const guard=kind==='guard'||o.helm!=null,hood=o.hood!=null,met=metal99();let n=0;
 const kese=(s)=>{acc99p(ACC99.kese(),D,s,0,-.012,.016);acc99p(ACC99.bag(),met,s,0,-.012,.016);n++;};
 /* kemer: muhafızda kın (sol), herkeste tohumla kese; bazılarında fener ya da su tulumu */
 if(guard&&!r.weapon){const kn=new THREE.Group();kn.rotation.x=.38;kn.rotation.z=.08;S.kemerSol.add(kn);S.kin=kn;acc99p(ACC99.kin(),D,kn,0,-.02,.03);acc99p(ACC99.kinM(),met,kn,0,-.02,.03);n++;}
 else if(guard){kese(S.kemerSol);}
 if(!guard){if(k%3!==1)kese(S.kemerSag);else kese(S.kemerSol);}/* muhafız: kın ya da tek kese (üçgen tavanı 6000) */
 if(!guard&&k%7===3){acc99p(ACC99.fener(),met,S.kalcaSol,0,-.05,.03);acc99p(ACC99.cam(),glow99(),S.kalcaSol,0,-.05,.03);n++;}
 else if(!guard&&k%5===2){acc99p(ACC99.tulum(),D,S.kalcaSol,0,-.01,.035);n++;}
 /* omuz askısı + heybe: işçi, kapüşonlu ve yolcularda */
 if(!guard&&(hood||k%3===0)){const a=new THREE.Group();a.position.set(0,.33,.005);a.rotation.z=fem?-.62:.62;r.chest.add(a);a.userData.sock99='aski';S.aski=a;acc99p(ACC99.aski(W),D,a);
  const hs=fem?S.kalcaSol:S.kalcaSag;acc99p(ACC99.heybe(),hood?M:D,hs,0,-.005,.03);n++;}
 /* sırt: işçide odun demeti ya da rulo; avcıda sadak; yolcuda rulo */
 const work=kind==='work'||/odun|isci|işçi|hamal|kazma/.test(String(job||''));
 if(!guard&&work&&k%2===1){acc99p(ACC99.odun(),D,S.sirt,0,-.02,.06);n++;}
 else if(!guard&&/avc|hunt/.test(String(job||''))){const q=new THREE.Group();q.rotation.z=.45;S.sirt.add(q);acc99p(ACC99.sadak(),D,q,0,.05,.045);acc99p(ACC99.yele(),M,q,0,.07,.045);n++;}
 else if(!guard&&!hood&&k%4===1){acc99p(ACC99.rulo(),M,S.sirt,0,.06,.055);acc99p(ACC99.ruloB(),D,S.sirt,0,.06,.055);n++;}
 r.acc99=n;}
{const _b=body99;body99=function(r,o){const res=_b.apply(this,arguments);try{if(SET.donat99!==false)donat99(r,o);}catch(e){if(!DN99.err){DN99.err=1;console.warn('donat99',e);}}return res;};}
