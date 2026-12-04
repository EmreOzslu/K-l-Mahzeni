/* ================= FIX28 · Online parti mahzene inemiyordu =================
   Neden: kale21'in kafes asansörü sinematiği enterFloor'u 2,4 sn ERTELİYOR. Erteleme sırasında NET.lock (misafir: "lider götürdü")
   ve NET.rcGo (oda sahibi: "herkes hazır") bayrakları sıfırlanmış oluyor; ertelenmiş çağrı bu yüzden
   - misafirde yeniden "lidere iniş isteği" gönderip kasabada kalıyor,
   - oda sahibinde yeniden hazır-mısın sorusu açıp sonsuz döngüye giriyor.
   Çözüm: online iken sinematik atlanır, iniş anında ve bayraklar yerindeyken olur (çevrimdışı tek oyuncuda sinematik aynen). ================= */
{const _ef=enterFloor;enterFloor=function(){if(!(NET&&NET.on)||typeof K21==='undefined')return _ef.apply(this,arguments);const g=K21.go;K21.go=1;
 try{return _ef.apply(this,arguments);}finally{K21.go=g;}};}
/* ---- Kale: görev ünlemleri NPC'yle birlikte taşınsın; "MAHZENE İN" yazısı yerine kuyuda ince altın kabuk ----
   kale21 görev verenleri binalara taşıyor ama 98_town10'un ünlem sprite'ı eski yerde (biri tam kuyunun üstünde) havada kalıyordu.
   Yarım saniyede bir ikon, NPC'nin gerçek konumuna (baş üstü) taşınır; NPC görünmüyorsa ikon da gizlenir. */
const FIX28={t:0,sh:null,top:null,ph:0};
function well28(){if(typeof K21==='undefined'||!K21.cage||!TOWN||!TOWN.group||(FIX28.sh&&FIX28.sh.parent===TOWN.group))return;
 const mb=o=>new THREE.MeshBasicMaterial({color:0xffcf5a,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,fog:false});
 const sh=new THREE.Mesh(new THREE.CylinderGeometry(3.1,3.14,.82,48,1,true),mb(.1));sh.position.set(K21.cx,.41,K21.cz);
 const top=new THREE.Mesh(new THREE.TorusGeometry(3.12,.028,4,64),mb(.6));top.rotation.x=-Math.PI/2;top.position.set(K21.cx,.8,K21.cz);
 sh.renderOrder=top.renderOrder=3;TOWN.group.add(sh,top);FIX28.sh=sh;FIX28.top=top;}
XTICK.push(dt=>{if(Z!==TOWN||!TOWN)return;
 if(FIX28.sh){FIX28.ph+=dt;const k=.5+.5*Math.sin(FIX28.ph*2.6);FIX28.sh.material.opacity=.04+k*.12;FIX28.top.material.opacity=.22+k*.6;}
 FIX28.t-=dt;if(FIX28.t>0)return;FIX28.t=.5;
 try{well28();}catch(e){}
 try{for(const a of (typeof NAV14!=='undefined'?NAV14.items:[]))if(a.z===TOWN){if(a.sp)a.sp.visible=false;if(a.grp)a.grp.visible=false;}}catch(e){}
 try{if(typeof TL10!=='undefined'&&TL10.qg)for(const k in TL10.qg){const g=TL10.qg[k];if(!g||!g.icon||!g.rig)continue;const p=g.rig.root.position;
   if(g.icon.position.x!==p.x||g.icon.position.z!==p.z){g.icon.position.x=p.x;g.icon.position.z=p.z;}g.icon.visible=g.rig.root.visible!==false&&!!g.rig.root.parent;}}catch(e){}});
/* ---- Panel/dokunma: yazı kutusuna odaklanınca basılı kalan hareket tuşlarını bırak; bilgi kartları dokunuşu yutmasın ----
   "İlk adımlar" kartı ve "Bugünün hedefleri" kutusu ekranın oynanan bölgesinde duruyor ve tüm dokunuşu alıyordu:
   üstlerine denk gelen dokunuş oyuna gitmiyordu. Artık yalnız düğmeleri dokunulur; yazı alanları seçilebilir/yazılabilir (iOS). */
document.addEventListener('focusin',e=>{try{if(edit28(e.target)&&typeof INP!=='undefined'&&INP.keys)for(const k in INP.keys)INP.keys[k]=false;}catch(_){}});
(function(){const st=document.createElement('style');st.textContent=`#tut25,#gl14,#ml17{pointer-events:none}
#tut25 button,#tut25 [data-tx25],#gl14 button,#gl14 a{pointer-events:auto}
input,textarea,[contenteditable="true"]{-webkit-user-select:text;user-select:text}`;document.head.appendChild(st);})();
