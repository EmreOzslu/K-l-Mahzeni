/* ================= V6-13 · Anatomi sekmesi ve beden kontrol listesi (Beden Anayasası adım 6) =================
   Varlık Atölyesi (73_atolye), karakter türünde sağ panele "Anatomi" sekmesi ekler:
    · Kontrol listesi: Anayasa'nın altı maddesi, atölyede ölçülebilir karşılıklarıyla. Biri kırmızıysa Kaydet ve Oyunda dene ÇALIŞMAZ
      (dosya Claude'a gitmeden önce beden standardı tutar). Ölçüm eklemlere göre yapılır (kalça, omuz, baş eklemi), boydan bağımsız.
    · Oran: boy, baş oranı (kaç baş), göğüs/bel/kalça genişliği; göğüs, bel, kalça ve baş için ±%4 adımla biçimlendirme. Biçim heykel
      farkı olarak yazılır (parçanın dönüşümü değişmez, eklem hizası bozulmaz), geri alınır.
    · Duruş: niyet (tetikte, yorgun, temkinli, sert, çökmüş) dosyaya yazılır; "Önizle" parçaları eklemleri etrafında kontrapost, nefes ve
      bakışla canlandırır (yalnız görünüm; düzenleme önizleme kapanınca sürer). Oyunda kontrapost/nefes/bakış her insana uygulanır (V6-04).
    · Katman (beden, iç, orta, dış, aksesuar) ve bağlantı noktası (V6-07 soketleri: kemer sol/sağ/arka, kalça sol/sağ, sırt, el):
      aksesuar soketine oturtulur (en yakın noktası sokete değer, eklemi soketin eklemi olur); askıda ya da gövdeye saplı aksesuar kırmızıdır.
   Geliştirici Stüdyosu (95_studyo) müstakil karakterinde aynı liste canlı bedenden ölçülür (kutu parça, baş oranı, ayak teması, soket,
   çizim çağrısı/üçgen bütçesi); kırmızıyken "Kayıt olarak indir" çalışmaz.
   FPS: oyunda kare başına iş yok; yalnız atölye/stüdyo açıkken ve panel çizilirken ölçer. Önizleme kendi rAF'ı, kapanınca durur. */
const AN104={pose:null,raf:0,mk:null,mkOn:false,err:0};
const KAT104=[['beden','Beden (ten, kas)'],['ic','İç katman (gömlek, astar)'],['orta','Orta katman (kemer, göğüslük, omuzluk)'],['dis','Dış katman (pelerin, etek, şal)'],['aks','Aksesuar (kese, kın, fener…)']];
/* soketler: 99_donat sock99 ile aynı ölçü (göğüs eklemine göre; kemer elipsi y .115, rx .176, rz .124, merkez z .008) */
const SOK104=[['kemerSol','Kemer sol','chest',-1.2],['kemerSag','Kemer sağ','chest',1.2],['kemerArka','Kemer arka','chest',Math.PI],['kalcaSol','Kalça sol','chest',-1.75],
 ['kalcaSag','Kalça sağ','chest',1.75],['sirt','Sırt','chest',null],['elSol','Sol el','handL',null],['elSag','Sağ el','handR',null]];
const NIY104={tetikte:['Tetikte',{ht:.05,cp:-.03,hp:-.02,hy:.35,ax:-.05,az:.06}],yorgun:['Yorgun',{ht:.09,cp:.2,hp:.22,hy:.15,ax:.05,az:.02}],
 temkinli:['Temkinli',{ht:.04,cp:.1,hp:.06,hy:.5,ax:-.35,az:.1}],sert:['Sert',{ht:.03,cp:-.08,hp:-.1,hy:.2,ax:0,az:.16}],cokmus:['Çökmüş',{ht:.07,cp:.36,hp:.32,hy:.1,ax:.12,az:0}]};
/* arketip → çizim çağrısı tavanı (BEDEN_ANAYASA bütçe tablosu) */
const ARK104={insan:['İnsan / NPC',14],agir:['Ağır düşman (kambur, iri)',8],cevik:['Çevik düşman (eğik, sinsi)',8],dengeli:['Menzilli / ritüel (dengeli)',8],patron:['Patron',24],hayvan:['Hayvan',6]};
/* baş oranı (boy / baş yüksekliği): oyunun stilize bedeni ~5,6–7 baş; kahramansı 7,5'e kadar. Dışı: dev kafa ya da iğne baş */
const BAS104=[5.2,8.2];
const PAR104={chest:'hips',waist:'hips',pelvis:'hips',skirt99:'hips',head:'chest',eyes99:'head',armL:'chest',armR:'chest',upperArmL:'armL',upperArmR:'armR',elbowL:'upperArmL',elbowR:'upperArmR',
 forearmL:'elbowL',forearmR:'elbowR',handL:'forearmL',handR:'forearmR',legL:'hips',legR:'hips',thighL:'legL',thighR:'legR',kneeL:'thighL',kneeR:'thighR',shinL:'kneeL',shinR:'kneeR'};
/* uzuv = eklem zinciri (V6-02 bedeninde omuz → üst kol → dirsek → ön kol → el; kalça → uyluk → diz → baldır) */
const UZ104={armL:/^(arm|upperArm|elbow|forearm|hand)L$/,armR:/^(arm|upperArm|elbow|forearm|hand)R$/,legL:/^(leg|thigh|knee|shin|foot)L$/,legR:/^(leg|thigh|knee|shin|foot)R$/,head:/^(head|eyes99|jaw\w*)$/};
const kar104=()=>typeof AT73!=='undefined'&&AT73.doc&&AT73.doc.tur==='karakter';
const kat104=p=>p.kat||'beden';
function sockPos104(n){const S=SOK104.find(s=>s[0]===n);if(!S)return null;const E=ekList73(),j=E[S[2]]||E.chest;if(!j)return null;const v=new THREE.Vector3().fromArray(j);
 if(n==='sirt')v.add(new THREE.Vector3(0,.4,-.175));else if(S[2]!=='chest')v.y-=.06;
 else{const th=S[3],k=/^kalca/.test(n);v.add(new THREE.Vector3(Math.sin(th)*.176,k?.105:.115,.008+Math.cos(th)*.124));}return{p:v,e:S[2]};}
/* parça köşeleri (dünya), örnekli */
function verts104(p,cb,max){const m=p.mesh;m.updateMatrixWorld(true);const A=m.geometry.attributes.position.array,n=A.length/3,st=Math.max(1,Math.floor(n/(max||500))),v=new THREE.Vector3();
 for(let i=0;i<n;i+=st){v.fromArray(A,i*3).applyMatrix4(m.matrixWorld);cb(v);}}
/* ölçüm: boy, baş, bant genişlikleri (eklem göreli: kalça eklemi → omuz) */
function meas104(){const d=AT73.doc,E=ekList73(),ps=d.parts.filter(p=>!p.gizli&&p.mesh);let y0=1e9,y1=-1e9,h0=1e9,h1=-1e9;
 const hy=E.hips?E.hips[1]:null,sy=E.armL?E.armL[1]:(E.chest?E.chest[1]+.45:null),B={kalca:null,bel:null,gogus:null};
 const band=k=>hy==null||sy==null?null:k==='kalca'?hy+.05:k==='bel'?hy+.42*(sy-hy):hy+.8*(sy-hy);const bw={kalca:[1e9,-1e9],bel:[1e9,-1e9],gogus:[1e9,-1e9]};
 for(const p of ps){const e=ekOf73(p),k=kat104(p),hd=UZ104.head.test(e),tor=k!=='aks'&&!UZ104.armL.test(e)&&!UZ104.armR.test(e)&&!hd;
  verts104(p,v=>{if(v.y<y0)y0=v.y;if(v.y>y1)y1=v.y;if(hd&&k!=='aks'){if(v.y<h0)h0=v.y;if(v.y>h1)h1=v.y;}
   if(tor)for(const b in bw){const c=band(b);if(c!=null&&Math.abs(v.y-c)<.035){if(v.x<bw[b][0])bw[b][0]=v.x;if(v.x>bw[b][1])bw[b][1]=v.x;}}});}
 for(const b in bw)if(bw[b][1]>bw[b][0])B[b]=bw[b][1]-bw[b][0];
 const H=y1>y0?y1-y0:0,hh=h1>h0?h1-h0:0;return{H,y0,hh,bas:hh>.02?H/hh:null,B,band};}
/* kontrol listesi: [{n,ad,ok,not}] */
function check104(){const d=AT73.doc,m=d.meta||{},E=ekList73(),ps=d.parts.filter(p=>!p.gizli&&p.mesh),M=meas104(),L=[];
 const has=j=>{const re=UZ104[j];return ps.some(p=>{const e=ekOf73(p);return e===j||!!(re&&re.test(e));});};
 /* 1 gövde */{const kutu=ps.filter(p=>(p.t==='kutu'||p.t==='kama')&&kat104(p)!=='aks'&&!sculpt104(p));const W=M.B;let nt=[];
  if(kutu.length)nt.push(kutu.length+' heykelsiz kutu/kama parça (kapsül/silindir kullan ya da heykelle yuvarla)');
  const hum=E.armL&&E.legL&&m.arketip==='insan';/* düşman/patron arketip bedeni bilerek abartılı (Anayasa 5): insan oranı yalnız insana */if(hum&&W.bel&&W.gogus&&W.kalca){if(!(W.gogus>W.bel*1.04))nt.push('göğüs beldan geniş değil ('+cm104(W.gogus)+' / '+cm104(W.bel)+')');if(!(W.kalca>W.bel*1.02))nt.push('kalça beldan geniş değil ('+cm104(W.kalca)+' / '+cm104(W.bel)+')');}
  if(hum&&M.bas!=null&&(M.bas<BAS104[0]||M.bas>BAS104[1]))nt.push('baş oranı '+M.bas.toFixed(1)+' baş (aralık '+BAS104[0]+'–'+BAS104[1]+')');
  if(!has('head'))nt.push('başa bağlı parça yok');
  L.push({n:1,ad:'Gövde ve kütle akışı',ok:!nt.length,not:nt.join(' · ')||(hum?'kutu yok, göğüs > bel < kalça, baş oranı '+(M.bas?M.bas.toFixed(1):'—'):'kutu yok · arketip bedeni (oran serbest)')});}
 /* 2 duruş */{const need=E['legs4.0']?['head','legs4.0','legs4.1','legs4.2','legs4.3']:['head','armL','armR','legL','legR'],miss=need.filter(j=>E[j]&&!has(j));const nt=[];
  if(miss.length)nt.push('eklemsiz uzuv: '+miss.map(ekAd73).join(', '));if(!m.durus)nt.push('niyet seçilmedi');
  L.push({n:2,ad:'Duruş, denge, niyet',ok:!nt.length,not:nt.join(' · ')||'her uzuv ekleminde (kontrapost, nefes, bakış oyunda çalışır) · niyet: '+(NIY104[m.durus]?NIY104[m.durus][0]:m.durus)});}
 /* 3 katman ve bağlantı */{const nt=[];let na=0;for(const p of ps){const k=kat104(p);if(k==='aks'){na++;const s=p.sok&&sockPos104(p.sok);if(!s){nt.push(pname73(p)+': bağlantı noktası yok');continue;}
   let dm=1e9;verts104(p,v=>{const q=v.distanceTo(s.p);if(q<dm)dm=q;},800);if(dm>.03)nt.push(pname73(p)+': sokete '+cm104(dm)+' uzak (askıda)');else if(ekOf73(p)!==s.e)nt.push(pname73(p)+': eklemi soketle aynı değil');}
   else if(k==='dis'&&!/^(chest|hips|body)$/.test(ekOf73(p)))nt.push(pname73(p)+': dış katman gövdeye (göğüs/kalça) bağlı olmalı');}
  L.push({n:3,ad:'Katmanlar ve bağlantı noktaları',ok:!nt.length,not:nt.slice(0,3).join(' · ')+(nt.length>3?' · +'+(nt.length-3):'')||(na?na+' aksesuar soketinde':'aksesuar yok')+' · '+[...new Set(ps.map(kat104))].length+' katman'});}
 /* 4 malzeme ve zemin */{const nt=[],mats=new Set(ps.map(p=>p.mat)),ton=tones104(ps);
  if(ton<3)nt.push('tek renk yüzey ('+ton+' ton · boya modunda gölge/aşınma ver ya da parçaları renklendir)');
  const fy=M.y0;if(ps.length&&(fy<-.02||fy>.025))nt.push('ayak zeminde değil ('+(fy>0?'süzülüyor ':'gömülü ')+cm104(Math.abs(fy))+')');
  L.push({n:4,ad:'Malzeme, renk, zemin teması',ok:!nt.length,not:nt.join(' · ')||mats.size+' malzeme · '+ton+' ton · ayak zeminde ('+cm104(Math.abs(fy))+')'});}
 /* 5 tür */{const a=ARK104[m.arketip];L.push({n:5,ad:'Tür ve arketip',ok:!!a,not:a?a[0]:'arketip seç (insan, ağır, çevik, dengeli, patron, hayvan)'});}
 /* 6 bütçe */{const a=ARK104[m.arketip],lim=a?a[1]:14,dc=new Set(ps.map(p=>p.mat+'|'+(p.flat?1:0))).size,raw=triRaw73(),bud=bud73(),nt=[];
  if(dc>lim)nt.push('çizim çağrısı ~'+dc+' > '+lim+' (malzeme çeşidini azalt)');if(raw>bud*6)nt.push(raw+' üçgen: oyunda '+bud+"'e inerken ayrıntı kaybolur");
  L.push({n:6,ad:'Bütçe (60 FPS)',ok:!nt.length,not:nt.join(' · ')||'~'+dc+' çizim çağrısı (tavan '+lim+') · oyunda ≤ '+bud+' üçgen'});}
 return{L,M,ok:L.every(x=>x.ok)};}
/* yüzey tonu: köşe renkleri 16 kademeye nicelenir; düz tek renk yüzey 1–2 ton verir */
function tones104(ps){const T=new Set();for(const p of ps){const C=p.mesh.geometry.attributes.color;if(!C)continue;const A=C.array,st=Math.max(3,Math.floor(A.length/3/300)*3);
 for(let i=0;i+2<A.length;i+=st){T.add((A[i]*15|0)*256+(A[i+1]*15|0)*16+(A[i+2]*15|0));if(T.size>=8)return T.size;}}return T.size;}
function cm104(v){return Math.round(v*100)+' cm';}
function sculpt104(p){const A=p.mesh.geometry.attributes.position.array,B=p.base;if(!B)return false;for(let i=0;i<A.length;i++)if(Math.abs(A[i]-B[i])>.002)return true;return false;}
/* ---------- biçimlendirme: bant (göğüs/bel/kalça) ya da baş ölçeği; heykel farkı olarak ---------- */
function shape104(k,f){if(!kar104())return;stop104();const d=AT73.doc,E=ekList73(),M=meas104(),ps=d.parts.filter(p=>!p.gizli&&p.mesh);
 const yc=k==='bas'?null:M.band(k);if(k!=='bas'&&yc==null){toast73('Kalça ve omuz eklemi yok: bant ölçülemiyor');return;}
 const J=k==='bas'&&E.head?new THREE.Vector3().fromArray(E.head):null;if(k==='bas'&&!J)return;
 const L=ps.filter(p=>{const e=ekOf73(p),kt=kat104(p);if(kt==='aks')return false;const hd=UZ104.head.test(e);return k==='bas'?hd:!UZ104.armL.test(e)&&!UZ104.armR.test(e)&&!hd;});if(!L.length)return;
 const S=L.map(p=>snapGeo73(p));pushU73({k:'multi104',L:S});
 const v=new THREE.Vector3(),inv=new THREE.Matrix4();let zc=0;if(k!=='bas'){let n=0;for(const p of L)verts104(p,w=>{if(Math.abs(w.y-yc)<.06){zc+=w.z;n++;}},300);zc=n?zc/n:0;}
 for(const p of L){const m=p.mesh,g=m.geometry,A=g.attributes.position.array;m.updateMatrixWorld(true);inv.copy(m.matrixWorld).invert();let ch=0;
  for(let i=0;i<A.length;i+=3){v.fromArray(A,i).applyMatrix4(m.matrixWorld);
   if(J){v.sub(J).multiplyScalar(f).add(J);}else{const t=Math.exp(-Math.pow((v.y-yc)/.055,2));if(t<.01)continue;const s=1+(f-1)*t;v.x*=s;v.z=zc+(v.z-zc)*s;}
   v.applyMatrix4(inv);A[i]=v.x;A[i+1]=v.y;A[i+2]=v.z;ch=1;}
  if(ch){g.attributes.position.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();p.adj=null;}}
 uiRight73();uiBud73();dirty73();}
/* aksesuarı sokete oturt: en yakın köşesi soket noktasına, eklem soketin eklemi */
function seat104(p,n){const s=sockPos104(n);if(!p||!s)return;stop104();pushU73(snapDoc73());
 let best=null,dm=1e9;verts104(p,v=>{const q=v.distanceTo(s.p);if(q<dm){dm=q;best=v.clone();}},2000);
 /* en yakın köşe yerine üst-orta: asılan şey (kese, kın, fener) tepesinden asılır */
 const bb=new THREE.Box3();verts104(p,v=>bb.expandByPoint(v),2000);const top=new THREE.Vector3((bb.min.x+bb.max.x)/2,bb.max.y,(bb.min.z+bb.max.z)/2);
 const off=s.p.clone().sub(n==='elSol'||n==='elSag'?best:top);p.p=[p.p[0]+off.x,p.p[1]+off.y,p.p[2]+off.z].map(x=>Math.round(x*10000)/10000);
 p.kat='aks';p.sok=n;p.eklem=s.e;xf73(p);uiRight73();dirty73();toast73(pname73(p)+' → '+SOK104.find(x=>x[0]===n)[1]);}
/* ---------- soket işaretleri ---------- */
function marks104(on){if(!AT73.scn)return;if(AN104.mk){AT73.scn.remove(AN104.mk);AN104.mk=null;}if(!on||!kar104())return;
 const g=new THREE.Group(),geo=new THREE.SphereGeometry(.016,10,8),mt=new THREE.MeshBasicMaterial({color:0xffa020,depthTest:false,transparent:true,opacity:.95,toneMapped:false});
 for(const s of SOK104){const q=sockPos104(s[0]);if(!q)continue;const o=new THREE.Mesh(geo,mt);o.position.copy(q.p);o.renderOrder=9;g.add(o);}AN104.mk=g;AT73.scn.add(g);dirty73();}
/* ---------- duruş önizlemesi ---------- */
function start104(){if(!kar104()||AN104.pose)return;oyunOff73();const ps=AT73.doc.parts.filter(p=>p.mesh);AN104.pose={t0:performance.now(),ps,rest:new Map()};
 for(const p of ps){p.mesh.updateMatrix();AN104.pose.rest.set(p,p.mesh.matrix.clone());p.mesh.matrixAutoUpdate=false;}tick104();}
function stop104(){if(!AN104.pose)return;cancelAnimationFrame(AN104.raf);AN104.raf=0;for(const p of AN104.pose.ps){p.mesh.matrixAutoUpdate=true;if(AT73.doc&&AT73.doc.parts.includes(p))xf73(p);}AN104.pose=null;
 const b=AT73.ui&&AT73.ui.querySelector('[data-an="onizle"]');if(b)b.classList.remove('on');dirty73();}
function tick104(){const P=AN104.pose;if(!P||!AT73.open)return stop104();AN104.raf=requestAnimationFrame(tick104);const t=(performance.now()-P.t0)/1000,E=ekList73();
 const N=(NIY104[AT73.doc.meta.durus]||NIY104.tetikte)[1],sw=1+.2*Math.sin(t*.45),br=Math.sin(t*1.7),lk=Math.sin(t*.31)+.3*Math.sin(t*.83),ht=N.ht*sw;
 const R={hips:[0,0,ht],chest:[N.cp+.014*br,-ht*.4,-ht*1.6],head:[N.hp-.01*br,N.hy*lk,ht*.5],armL:[N.ax,0,-N.az+ht*.6],armR:[N.ax*.5,0,N.az+ht*.6],handL:[-.06,0,0],handR:[-.12,0,0],forearmL:[-.1,0,0],forearmR:[-.18,0,0],kneeL:[.2,0,0],
  legL:[-.1,0,-ht*.3],legR:[0,0,-ht]};
 const D={},T=new THREE.Matrix4(),Q=new THREE.Matrix4(),eu=new THREE.Euler(),mk=j=>{if(D[j])return D[j];const pj=E[j];if(!pj){return D[j]=j==='hips'?new THREE.Matrix4():mk(PAR104[j]||'hips');}
  const par=j==='hips'?new THREE.Matrix4().makeTranslation(.025*sw*Math.sign(N.ht),0,0):mk(PAR104[j]||(j==='chest'?'hips':'chest'));const r=R[j]||[0,0,0];eu.set(r[0],r[1],r[2]);
  const M=new THREE.Matrix4().makeTranslation(pj[0],pj[1],pj[2]).multiply(Q.makeRotationFromEuler(eu)).multiply(T.makeTranslation(-pj[0],-pj[1],-pj[2]));return D[j]=par.clone().multiply(M);};
 for(const p of P.ps){const e=ekOf73(p),M=E[e]?mk(e):mk(PAR104[e]?e:'chest');p.mesh.matrix.multiplyMatrices(M,P.rest.get(p));p.mesh.matrixWorldNeedsUpdate=true;}dirty73();}
/* ---------- panel ---------- */
function html104(){const d=AT73.doc,m=d.meta||{},C=check104(),M=C.M,p=AT73.sel,B=M.B;
 const row=x=>`<div class="an-row ${x.ok?'ok':'no'}"><i>${x.ok?'✔':'✘'}</i><div><b>${x.n} · ${esc73(x.ad)}</b><small>${esc73(x.not)}</small></div></div>`;
 let h=`<div class="an-bas ${C.ok?'ok':'no'}">${C.ok?'Kontrol listesi yeşil · kaydedilebilir':'Kontrol listesi yeşil değil · kaydedilmez'}</div>${C.L.map(row).join('')}`;
 const stp=(k,lab,val)=>`<div class="an-stp"><span>${lab}</span><em>${val}</em><button data-an="sh:${k}:.96">−</button><button data-an="sh:${k}:1.04">+</button></div>`;
 h+=`<h4>Oran</h4><p class="at-note">Boy ${M.H?M.H.toFixed(2)+' m':'—'} · baş oranı ${M.bas?M.bas.toFixed(1):'—'} (oyun ${BAS104[0]}–${BAS104[1]})</p>
  ${stp('bas','Baş',M.hh?cm104(M.hh):'—')}${stp('gogus','Göğüs',B.gogus?cm104(B.gogus):'—')}${stp('bel','Bel',B.bel?cm104(B.bel):'—')}${stp('kalca','Kalça',B.kalca?cm104(B.kalca):'—')}
  <p class="at-note">Genişlik eklem bandında ölçülür (kollar hariç). Değişiklik heykel farkı olarak yazılır; geri alınır.</p>`;
 h+=`<h4>Duruş</h4><div class="at-f"><label>Niyet (oyunda baş, göğüs ve ağırlık bununla okunur)</label><select data-an-m="durus">${m.durus?'':'<option value="" selected>— niyet seç —</option>'}${Object.keys(NIY104).map(k=>`<option value="${k}" ${m.durus===k?'selected':''}>${NIY104[k][0]}</option>`).join('')}</select></div>
  <button data-an="onizle" class="at-wide${AN104.pose?' on':''}">${AN104.pose?'■ Önizlemeyi durdur':'▶ Duruşu önizle (kontrapost, nefes, bakış)'}</button>`;
 h+=`<h4>Tür</h4><div class="at-f"><select data-an-m="arketip"><option value="">— arketip seç —</option>${Object.keys(ARK104).map(k=>`<option value="${k}" ${m.arketip===k?'selected':''}>${ARK104[k][0]} · ≤ ${ARK104[k][1]} çç</option>`).join('')}</select></div>`;
 h+=`<h4>Katman ve bağlantı noktası</h4>`;
 if(!p)h+='<p class="at-note">Bir parça seç: katmanını ve (aksesuarsa) bağlantı noktasını buradan ver.</p>';
 else{const k=kat104(p);h+=`<p class="at-note"><b>${esc73(pname73(p))}</b> · ${esc73(ekAd73(ekOf73(p)))}</p><div class="at-f"><label>Katman</label><select data-an-p="kat">${KAT104.map(x=>`<option value="${x[0]}" ${k===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></div>`;
  if(k==='aks')h+=`<div class="at-f"><label>Bağlantı noktası</label><select data-an-p="sok"><option value="">— seç —</option>${SOK104.map(s=>`<option value="${s[0]}" ${p.sok===s[0]?'selected':''}>${s[1]}</option>`).join('')}</select></div>
   ${p.sok?`<button data-an="otur" class="at-wide">⚓ Sokete oturt (${esc73(SOK104.find(s=>s[0]===p.sok)[1])})</button>`:''}`;}
 h+=`<button data-an="isaret" class="at-wide${AN104.mkOn?' on':''}">◎ Bağlantı noktalarını göster</button>`;return h;}
/* sağ panel: karakterde dördüncü sekme */
{const _u=uiRight73;uiRight73=function(){const k=kar104(),an=AT73.tab==='anatomi'&&k;if(AT73.tab==='anatomi'&&!k)AT73.tab='kimlik';
  if(!an){stop104();if(AN104.mk)marks104(false);}
  if(an)AT73.tab='kimlik';let r;try{r=_u.apply(this,arguments);}finally{if(an)AT73.tab='anatomi';}
  try{if(kar104()&&AT73.ui){const R=AT73.ui.querySelector('#atR73'),tb=R&&R.querySelector('.at-tabs');if(tb){const ok=check104().ok;
    tb.classList.add('an4');tb.insertAdjacentHTML('beforeend',`<button data-tab="anatomi" class="${AT73.tab==='anatomi'?'on':''}">Anatomi <i class="an-dot ${ok?'ok':'no'}"></i></button>`);
    if(AT73.tab==='anatomi'){tb.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.tab==='anatomi'));const rb=R.querySelector('.at-rb');if(rb)rb.innerHTML=html104();if(AN104.mkOn&&!AN104.mk)marks104(true);}}}}
  catch(e){if(!AN104.err++)console.warn('anatomi104',e);}return r;};}
/* kalıcılık: katman/soket parça dosyasında ve geri alma anlık görüntüsünde */
{const _s=partSer73;partSer73=function(pt){const o=_s.apply(this,arguments);if(pt.kat&&pt.kat!=='beden')o.kat=pt.kat;if(pt.sok)o.sok=pt.sok;return o;};}
{const _l=loadDoc73;loadDoc73=function(f){stop104();const r=_l.apply(this,arguments);try{const S=(f&&f.parts)||[];AT73.doc.parts.forEach((p,i)=>{const s=S[i];if(s){if(s.kat)p.kat=s.kat;if(s.sok)p.sok=s.sok;}});
  if(AT73.doc.tur==='karakter'){const m=AT73.doc.meta;if(!m.durus)m.durus='tetikte';if(!m.arketip&&m.kaynak&&m.kaynak.anahtar){const a=String(m.kaynak.anahtar);const t=a.split(':')[1],A=/^dusman:/.test(a)&&typeof arkOf10==='function'?arkOf10(t):null,beast=typeof ENEMY!=='undefined'&&ENEMY[t]&&ENEMY[t].rig==='beast';
   m.arketip=/^boss:/.test(a)?'patron':/^rig:/.test(a)?'insan':beast?'hayvan':A&&A.arch?{agir:'agir',cevik:'cevik',denge:'dengeli'}[A.arch]||'':'';}}
  if(AT73.ui)uiRight73();}catch(e){}return r;};}
{const _n=snapDoc73;snapDoc73=function(){const s=_n.apply(this,arguments);s.xf.forEach((x,i)=>{const p=s.parts[i];x.kat=p.kat;x.sok=p.sok;});return s;};}
{const _a=apply73;apply73=function(s){stop104();if(s&&s.k==='multi104'){const inv=s.L.map(x=>_a.call(this,x));return{k:'multi104',L:inv};}const r=_a.apply(this,arguments);
  if(s&&s.k==='doc')s.parts.forEach((p,i)=>{const x=s.xf[i];p.kat=x.kat;p.sok=x.sok;});return r;};}
/* önizleme açıkken düzenleme yok: her düzenleme/kayıt/kapanış önizlemeyi kapatır (bake dünya matrisini okur) */
{const _p=pushU73;pushU73=function(){stop104();return _p.apply(this,arguments);};}
{const _o=oyun73;oyun73=function(){stop104();return _o.apply(this,arguments);};}
{const _c=close73;close73=function(){stop104();return _c.apply(this,arguments);};}
{const _b=bake73;bake73=function(){stop104();return _b.apply(this,arguments);};}
{const _t=thumb73;thumb73=function(){stop104();const mk=AN104.mk;if(mk)mk.visible=false;try{return _t.apply(this,arguments);}finally{if(mk)mk.visible=true;}};}
{const _k=pick73;pick73=function(){if(AN104.pose)return null;return _k.apply(this,arguments);};}
/* kapı: karakter kontrol listesi yeşil değilse kaydetmez / denemez */
function gate104(){if(!kar104())return true;let C;try{C=check104();}catch(e){return true;}if(C.ok)return true;const x=C.L.find(y=>!y.ok);
 AT73.tab='anatomi';uiRight73();toast73('Kaydedilmedi · kontrol listesi yeşil değil: <b>'+esc73(x.n+' '+x.ad)+'</b> — '+esc73(x.not));return false;}
{const _s=save73;save73=function(){if(AT73.doc&&AT73.doc.ad.trim()&&AT73.doc.parts.length&&!gate104())return;return _s.apply(this,arguments);};}
{const _d=dene73;dene73=function(){if(AT73.doc&&AT73.doc.ad.trim()&&AT73.doc.parts.length&&!gate104())return;return _d.apply(this,arguments);};}
/* yeni anatomik insan: oyunun beden kütüphanesinden (V6-02) parçalara çevrilir; eklemler oyundakiyle aynı */
function yeniKar104(){if(typeof buildRig!=='function'||typeof VK72==='undefined')return;const key='yeni104:insan';
 VK72.rigSeen[key]={ad:'Yeni karakter',o:{rig:'hum',col:0x5a4a3a,skin:0xc89a78,eye:0x222222}};try{alRig73(key);}finally{delete VK72.rigSeen[key];}
 const d=AT73.doc;if(!d||d.tur!=='karakter')return;d.ad='Yeni karakter';d.meta.yerine=undefined;delete d.meta.yerine;if(d.meta.kaynak)delete d.meta.kaynak.anahtar;d.meta.durus='tetikte';d.meta.arketip='insan';
 AT73.tab='anatomi';ui73();toast73('Anatomik beden açıldı · eklemler oyundaki gibi · Anatomi sekmesinde kontrol listesi');}
{const _y=yeniModal73;yeniModal73=function(){const r=_y.apply(this,arguments);try{if(typeof buildRig==='function'&&!SOLO73){const t=AT73.ui.querySelector('#atM73 .at-tpl');
  if(t)t.insertAdjacentHTML('beforeend','<button data-an="yenikar"><b>☻</b>Karakter</button>');}}catch(e){}return r;};}
/* olaylar: yalnız data-an* (73'ün tıklayıcısı bunları tanımaz, geçer) */
function bind104(){if(!AT73.ui||AT73.ui.__an104)return;AT73.ui.__an104=1;
 AT73.ui.addEventListener('click',e=>{const b=e.target.closest('[data-an]');if(!b||!AT73.ui.contains(b))return;const a=b.dataset.an;
  try{if(a==='onizle'){AN104.pose?stop104():start104();uiRight73();}
   else if(a==='isaret'){AN104.mkOn=!AN104.mkOn;marks104(AN104.mkOn);uiRight73();}
   else if(a==='otur'){const p=AT73.sel;if(p&&p.sok)seat104(p,p.sok);}
   else if(a==='yenikar'){modal73(null);yeniKar104();}
   else if(a.startsWith('sh:')){const[,k,f]=a.split(':');shape104(k,+f);}}catch(x){console.warn('anatomi104',x);}});
 AT73.ui.addEventListener('change',e=>{const t=e.target,D=t.dataset;if(!AT73.doc)return;
  if(D.anM){pushU73(snapDoc73());AT73.doc.meta[D.anM]=t.value||undefined;if(!t.value)delete AT73.doc.meta[D.anM];uiRight73();}
  else if(D.anP&&AT73.sel){pushU73(snapDoc73());const p=AT73.sel;if(D.anP==='kat'){p.kat=t.value==='beden'?undefined:t.value;if(t.value!=='aks')p.sok=undefined;}else p.sok=t.value||undefined;uiRight73();}});}
{const _i=init73;init73=function(){const r=_i.apply(this,arguments);try{bind104();css104();}catch(e){}return r;};}
function css104(){if(document.getElementById('an104css'))return;const s=document.createElement('style');s.id='an104css';s.textContent=`
#at73 .at-tabs.an4{gap:3px}#at73 .at-tabs.an4 button{font-size:11px;padding:6px 0;letter-spacing:0;min-width:0;overflow:hidden;text-overflow:clip;white-space:nowrap}
#at73 .an-bas{margin:0 0 8px;padding:7px 9px;border-radius:6px;font-weight:600;font-size:12.5px;border:1px solid}
#at73 .an-bas.ok{border-color:#4a7a3a;color:#c8ffc0;background:#1c2a16}#at73 .an-bas.no{border-color:#8a3a2a;color:#ffb8a8;background:#2a1612}
#at73 .an-row{display:flex;gap:8px;padding:6px 2px;border-bottom:1px solid #2a211a;align-items:flex-start}#at73 .an-row i{font-style:normal;font-weight:700;width:14px;flex:none}
#at73 .an-row.ok i{color:#7ad06a}#at73 .an-row.no i{color:#ff6a5a}#at73 .an-row b{display:block;font-size:12px;color:#f0c878}#at73 .an-row small{display:block;color:#a8977c;font-size:11px;line-height:1.35}
#at73 .an-row.no small{color:#ffc0b8}
#at73 .an-stp{display:flex;align-items:center;gap:6px;margin:4px 0}#at73 .an-stp span{flex:1;color:#e8d8b8;font-size:12px}#at73 .an-stp em{font-style:normal;color:#a8977c;font-size:11.5px;min-width:46px;text-align:right}
#at73 .an-stp button{width:34px;height:30px;padding:0}
#at73 .an-dot{display:inline-block;width:7px;height:7px;border-radius:50%;margin-left:4px;vertical-align:middle}#at73 .an-dot.ok{background:#7ad06a}#at73 .an-dot.no{background:#ff6a5a}`;document.head.appendChild(s);}
/* ================= Stüdyo (95): müstakil karakterin canlı beden denetimi ================= */
function beden104(r){const root=r.root;if(root.__r5)root.__r5.off5=false;root.updateMatrixWorld(true);const camL=typeof camera!=='undefined'?camera.layers:null,V=new THREE.Vector3(),bb=new THREE.Box3(),hb=new THREE.Box3();
 let dc=0,tri=0,prim=0,acc=0;const inHead=o=>{for(let q=o;q&&q!==root;q=q.parent)if(q===r.head)return true;return false;};
 root.traverseVisible(o=>{if(!o.isMesh||!o.geometry)return;const g=o.geometry,pa=g.attributes.position,pc=pa?pa.count:0,drawn=!camL||o.layers.test(camL);
  const blob=(typeof blobMat!=='undefined'&&o.material===blobMat)||/^(Circle|Plane|Ring)(Buffer)?Geometry$/.test(g.type),ol=o.userData.ol&&!o.userData.sk17;
  if(drawn){dc+=Array.isArray(o.material)?o.material.length:1;tri+=Math.round((g.index?g.index.count:pc)/3);}if(blob||ol)return;
  if(!o.userData.sk17){if(/^(Box|Cylinder|Capsule)(Buffer)?Geometry$/.test(g.type))prim++;if(o.userData.acc){let q=o.parent,ok=false;while(q&&q!==root){if(q.userData&&q.userData.sock99){ok=true;break;}q=q.parent;}if(!ok)acc++;}}
  if(!drawn||!pa)return;const st=Math.max(1,Math.floor(pc/600));
  if(o.isSkinnedMesh){if(o.skeleton)o.skeleton.update();for(let i=0;i<pc;i+=st){V.fromBufferAttribute(pa,i);o.boneTransform(i,V);V.applyMatrix4(o.matrixWorld);bb.expandByPoint(V);}return;}
  for(let i=0;i<pc;i+=st){V.fromBufferAttribute(pa,i).applyMatrix4(o.matrixWorld);bb.expandByPoint(V);if(inHead(o))hb.expandByPoint(V);}});
 /* birleşik (sk17) bedende baş parçaları katman 31'de: baş kutusu kaynak parçalardan */
 if(hb.isEmpty()&&r.head)r.head.traverse(o=>{if(!o.isMesh||!o.geometry||o.userData.ol)return;const pa=o.geometry.attributes.position;if(!pa)return;for(let i=0;i<pa.count;i+=Math.max(1,Math.floor(pa.count/300))){V.fromBufferAttribute(pa,i).applyMatrix4(o.matrixWorld);hb.expandByPoint(V);}});
 const py=root.getWorldPosition(new THREE.Vector3()).y,H=bb.isEmpty()?0:bb.max.y-bb.min.y,hh=hb.isEmpty()?0:Math.min(hb.max.y,bb.max.y)-hb.min.y;
 return{dc,tri,prim,acc,ayak:bb.isEmpty()?null:bb.min.y-py,H,bas:hh>.02?H/hh:null};}
function check95_104(c,r){const B=beden104(r),D=c.durus||{},L=[],dg=v=>Math.round(v*180/Math.PI);
 {const nt=[];if(B.prim)nt.push(B.prim+' kutu/silindir parça');if(B.bas!=null&&(B.bas<BAS104[0]||B.bas>BAS104[1]))nt.push('baş oranı '+B.bas.toFixed(1)+' (aralık '+BAS104[0]+'–'+BAS104[1]+')');
  L.push({n:1,ad:'Gövde ve oran',ok:!nt.length,not:nt.join(' · ')||'kutu yok · baş oranı '+(B.bas?B.bas.toFixed(1):'—')});}
 {const nt=[];if(Math.abs(D.gogus||0)>.44)nt.push('göğüs eğimi '+dg(D.gogus)+'° (±25°)');if(Math.abs(D.bas||0)>.53)nt.push('baş eğimi '+dg(D.bas)+'° (±30°)');if((D.kol||0)<-.09||(D.kol||0)>1.05)nt.push('kol açısı '+dg(D.kol)+'° (−5…60°: kol gövdeye girer/kalkık)');
  L.push({n:2,ad:'Duruş',ok:!nt.length,not:nt.join(' · ')||'eğimler doğal · kontrapost, nefes, bakış oyunda'});}
 L.push({n:3,ad:'Bağlantı noktaları',ok:!B.acc,not:B.acc?B.acc+' aksesuar soketsiz (askıda/saplı)':'her aksesuar soketinde'});
 {const a=B.ayak;L.push({n:4,ad:'Zemin teması',ok:a!=null&&Math.abs(a)<=.03,not:a==null?'ölçülemedi':(Math.abs(a)<=.03?'ayak zeminde':(a>0?'süzülüyor ':'gömülü ')+cm104(Math.abs(a))+' (boy/bacak oranı)')});}
 L.push({n:5,ad:'Tür',ok:true,not:'insan / NPC (kasaba bedeni)'});
 {const nt=[];if(B.dc>14)nt.push(B.dc+' çizim çağrısı > 14');if(B.tri>6000)nt.push(B.tri+' üçgen > 6000');L.push({n:6,ad:'Bütçe',ok:!nt.length,not:nt.join(' · ')||B.dc+' çç · '+B.tri+' üçgen (tavan 14 / 6000)'});}
 return{L,ok:L.every(x=>x.ok)};}
if(typeof render95==='function'){
 const rig95=i=>{const o=typeof CH95!=='undefined'&&CH95.list[i];return o&&o.userData.r95||null;};
 const _r=render95;render95=function(){const res=_r.apply(this,arguments);try{if(DV95.tab==='kar'&&DVS95.chars[DV95.chSel]){const r=rig95(DV95.chSel),B=DV95.ui.querySelector('.dv-bd');
   if(r&&B){const C=check95_104(DVS95.chars[DV95.chSel],r);B.insertAdjacentHTML('beforeend',`<h4>Beden denetimi ${C.ok?'<span style="color:#7ad06a">· yeşil</span>':'<span style="color:#ff6a5a">· kayıt kapalı</span>'}</h4>`+
    C.L.map(x=>`<div class="row" style="align-items:flex-start;gap:6px"><b style="color:${x.ok?'#7ad06a':'#ff6a5a'};width:14px">${x.ok?'✔':'✘'}</b><span><b>${x.n} · ${esc95(x.ad)}</b><br><small class="mut">${esc95(x.not)}</small></span></div>`).join(''));}}}
  catch(e){if(!AN104.err++)console.warn('anatomi104 studyo',e);}return res;};
 const _d=chDl95;chDl95=function(c){const i=DVS95.chars.indexOf(c),r=rig95(i);if(r){const C=check95_104(c,r);if(!C.ok){const x=C.L.find(y=>!y.ok);msg95('Kaydedilmedi · beden denetimi: '+x.n+' '+x.ad+' — '+x.not);return;}}return _d.apply(this,arguments);};}
