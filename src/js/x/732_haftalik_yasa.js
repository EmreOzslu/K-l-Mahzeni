/* 732 · V9-B22 · Haftalık yasa: hafta boyunca herkes için aynı üç kat, aynı iki lanet, tek deneme, tek ödül.
   Seviye farkı tabloyu bozmasın diye düşman, senin seviyene göre kurulur (her seviye kendi beklenen katının düşmanını görür).
   Doğrulama: hesabı olan oyuncunun denemesi Firestore'a haftada bir kez EKLENİR (kurallar: tek belge, değişmez, sınır dışı puan reddedilir).
   Hesap yoksa deneme yine oynanır ama "doğrulanmadı" diye ayrı durur. Kapatma: ?c732=0 */
PERSIST.push('hafta732');
const HAFTA732=(()=>{const T=(a,b)=>T16(a,b),AK=acik710(732)&&acik710(730),N=3,LKEY='km_hafta732';
 const yasa=w=>{const r=mulberry(w*7919+13),K=Object.keys(LANET730.L),a=K.splice(Math.floor(r()*K.length),1)[0],b=K[Math.floor(r()*K.length)];const kat=[4+Math.floor(r()*18),4+Math.floor(r()*18),26+Math.floor(r()*22)].map(f=>f===25?26:f);return{w,l:[a,b],kat,seed:kat.map((f,i)=>1+Math.floor(r()*1e8))};};
 const kim=()=>typeof accOn==='function'&&accOn()?ACC.uid:'yerel';
 const rec=()=>{const w=weekNo();let o={};try{o=JSON.parse(localStorage.getItem(LKEY)||'{}')||{};}catch(e){}if(o.w!==w)o={w,d:{}};return o;};
 const deneme=()=>{const o=rec(),a=o.d[kim()],b=P.hafta732&&P.hafta732.w===weekNo()?P.hafta732:null;return a||b;};
 const yaz=x=>{const o=rec();o.d[kim()]=x;try{localStorage.setItem(LKEY,JSON.stringify(o));}catch(e){}P.hafta732=Object.assign({},x,{w:o.w});save();};
 const S={t:0,ol:0,r:null};
 const puan=(kat,t,ol)=>Math.max(0,kat*1000+Math.min(300,ol)*2+(kat>=N?Math.max(0,Math.round(900-t)):0));
 /* beklenen seviye: 1. bölümün eğrisi (50. kat ≈ 42). Kat f'nin düşmanını oyuncunun seviyesinin katına taşı */
 const denk=()=>clamp(Math.round((P.lvl-1)*1.2)+1,1,49);
 const run=Y=>({ad:'hafta',Y,kat:i=>({f:Y.kat[i],seed:Y.seed[i],ad:T('Haftalık Yasa','Weekly Law')+` · ${i+1}/${N}`}),lanet:()=>Y.l,
  guc:i=>{const a=ham(Y.kat[i]),b=ham(denk());return{hp:b.hp/a.hp,dmg:b.dmg/a.dmg};},
  girdi(i,z){if(i===0)after(.6,()=>{if(Z===z)banner(T('Haftalık Yasa','Weekly Law'),LANET730.ad(Y.l));});P.floor=S.f0;},
  gecti(i){S.kat=i+1;},sonraki(i){if(i<N-1){S.kat=i+1;return true;}bitir('bitti');return false;},bitti(n){if(n!=='bitti')bitir(n);}});
 const ham=f=>{const al=typeof floorAlvl==='function'?floorAlvl(f):f,a=al-1,e=typeof EGRI729!=='undefined'?EGRI729.kat(f,false):[1,1];return{hp:(1+.3*a+.02*a*a)*Math.pow(1.022,f-1)*e[0],dmg:dm(al)*e[1]};};
 const dm=al=>{const z={alvl:al,depth:1,mods:{},act:1,ff:0};return zoneMul(z).dmg;};
 function bitir(n){const r=S.r;if(!r)return;S.r=null;const kat=S.kat,t=S.t,ol=S.ol,p=puan(kat,t,ol);yaz({p,kat,t:Math.round(t),ol,son:n,ver:0});P.floor=S.f0;
  const od=kat>=N;if(n==='bitti'){YOL730.S.r=null;YOL730.S.z=null;LANET730.birak();goTown();}
  if(od)after(1,odul);after(n==='oldu'?2.5:1.4,()=>{msg(`<b style="color:#e8c890">${T('Haftalık yasa','Weekly law')}</b> · ${kat}/${N} ${T('kat','floors')} · ${p} ${T('puan','points')}`);});gonder({p,kat,t:Math.round(t),ol});save();}
 function odul(){if(P.hafta732.od)return;P.hafta732.od=1;const o=rec();if(o.d[kim()])o.d[kim()].od=1;try{localStorage.setItem(LKEY,JSON.stringify(o));}catch(e){}const it=makeUnique(Math.max(1,P.lvl));if(it){it.unid=0;if(invCnt()<INV_MAX){P.inv.push(it);it.nw=1;}else dropItem(it,P.x,P.z);banner(T('Yasanın ödülü','The law’s reward'),it.name||'');sfx('unique');}save();}
 /* sunucu kaydı: users'tan ayrı koleksiyon, yalnız ekleme. Kural: firestore.rules /weekly */
 const yol=()=>`https://firestore.googleapis.com/v1/projects/${FB5.projectId}/databases/(default)/documents`;
 async function gonder(x){try{const w=weekNo();TABLO730.yaz('hafta',{p:x.p,kat:x.kat,t:x.t,ol:x.ol});if(!accOn()||!accReady())return'yerel';const tk=await accTok(),i=v=>({integerValue:String(Math.round(v))});
   const r=await fetch(`${HAFTA732.yol()}/weekly/${w}/r?documentId=${ACC.uid}`,{method:'POST',headers:{'Authorization':'Bearer '+tk,'Content-Type':'application/json'},body:JSON.stringify({fields:{uid:{stringValue:ACC.uid},n:{stringValue:String(P.name).slice(0,20)},c:{stringValue:P.cls},l:i(P.lvl),p:i(x.p),kat:i(x.kat),s:i(x.t),ol:i(x.ol),w:i(w)}})});
   const st=r.ok?'tamam':r.status===409?'var':'red';if(P.hafta732)P.hafta732.ver=st==='tamam'?1:0;return st;}catch(e){return'hata';}}
 async function oku(){const w=weekNo();try{if(accOn()&&accReady()){const tk=await accTok(),r=await fetch(`${HAFTA732.yol()}/weekly/${w}/r?pageSize=100&orderBy=p%20desc`,{headers:{'Authorization':'Bearer '+tk}});if(r.ok){const j=await r.json();return(j.documents||[]).map(d=>{const f=d.fields||{},g=k=>+(f[k]&&f[k].integerValue||0);return{n:f.n&&f.n.stringValue,c:f.c&&f.c.stringValue,l:g('l'),p:g('p'),kat:g('kat'),t:g('s'),ver:1};}).sort((a,b)=>b.p-a.p);}}}catch(e){}
  const L=await TABLO730.oku('hafta');return L&&L.sort((a,b)=>b.p-a.p);}
 function basla(){if(!AK)return false;if(NET.on){msg(T('Haftalık yasa tek kişiliktir.','The weekly law is solo.'));return false;}if((P.maxFloor||1)<5){msg(T('Önce 5. kata in.','Reach floor 5 first.'));return false;}if(deneme()){msg(T('Bu haftanın denemesini kullandın.','You have used this week’s attempt.'));sfx('ui_err');return false;}
  const Y=yasa(weekNo());S.t=0;S.ol=0;S.kat=0;S.f0=P.floor;const r=run(Y);yaz({p:0,kat:0,t:0,ol:0,son:'basladi',ver:0});/* yarıda kapatmak denemeyi geri vermez */S.r=r;const ok=YOL730.git(r,0);if(!ok){S.r=null;}return ok;}
 if(AK){ON.add('kill',e=>{if(S.r&&YOL730.var===S.r&&e&&!e.summon&&!e.kalk730)S.ol++;},0,'hafta732');XTICK.push(dt=>{if(S.r&&YOL730.var===S.r&&!P.dead)S.t+=dt;});}
 let L0=null;
 function pano(){const Y=yasa(weekNo()),d=deneme(),kal=Math.ceil(((weekNo()+1)*7-3)-Date.now()/864e5);
  modal(`<div class="rcw iki719"><small>${T('Bu hafta herkes için aynı','The same for everyone this week')} · ${kal} ${T('gün kaldı','days left')}</small><h3>${T('Haftalık Yasa','Weekly Law')}</h3>${Y.l.map(k=>`<p><b style="color:#ff9a6a">${LANET730.L[k].n}</b> · ${LANET730.L[k].d}</p>`).join('')}<p>${T('Üç kat, tek deneme. Üçünü bitirene bir efsanevi eşya. Düşman senin seviyene göre kurulur.','Three floors, one attempt. Clear all three for one legendary. Foes are set to your level.')}</p>
   ${d?`<p><b>${T('Denemen','Your attempt')}</b> · ${d.kat}/${N} · ${d.p} ${T('puan','points')} · ${d.ver?T('sunucu onayladı','verified by the server'):T('doğrulanmadı','not verified')}</p>`:''}
   <div class="rkl">${(L0||[]).slice(0,10).map((x,i)=>`<div class="${x.n===P.name?'me':''}"><span>${i+1}.</span><b>${esc(x.n||'?')}</b><small>${CLASSES[x.c]?CLASSES[x.c].n:''} · Sv ${x.l} · ${x.kat}/${N}${x.ver?'':' · '+T('doğrulanmadı','not verified')}</small><em>${x.p}</em></div>`).join('')}</div>
   <div class="row">${d?'':`<button class="btn pri" data-h732="go">${T('Denemeyi başlat','Start the attempt')}</button>`}<button class="btn" data-h732="tab">${T('Tablo','Board')}</button><button class="btn" data-h732="x">${T('Kapat','Close')}</button></div></div>`,
   o=>o.querySelectorAll('[data-h732]').forEach(b=>b.onclick=async()=>{const k=b.dataset.h732;if(k==='tab'){b.disabled=true;const l=await oku();if(!document.body.contains(b))return;L0=l||L0;modalClose();if(!l)msg(T('Tabloya ulaşılamadı.','The board could not be reached.'));pano();return;}modalClose();if(k==='go')basla();}));}
 /* kaledeki yarış levhası: üç yarış tek yerden */
 function levha(){modal(`<div class="rcw iki719"><small>${T('Kuyunun ağzında','At the mouth of the well')}</small><h3>${T('Yarış Levhası','The Race Board')}</h3><div class="iki719s"><button class="iki719o" data-v732="s"><b>${T('Sonsuz İniş','Endless Descent')}</b><span>${T('Lanet topla, dibe in.','Gather curses, go down.')}</span><em>${SON730.acikMi()?'':T('50. kattan sonra','after floor 50')}</em></button><button class="iki719o" data-v732="h"><b>${T('Hız Koşusu','Speed Run')}</b><span>${T('Beş kat, hayaletine karşı.','Five floors against your ghost.')}</span><em></em></button><button class="iki719o" data-v732="y"><b>${T('Haftalık Yasa','Weekly Law')}</b><span>${T('Tek deneme, tek ödül.','One attempt, one reward.')}</span><em>${deneme()?T('oynandı','played'):''}</em></button></div><div class="row"><button class="btn" data-b734="1">${T('Pazar','Market')}</button><button class="btn" data-v732="x">${T('Kapat','Close')}</button></div></div>`,o=>o.querySelectorAll('[data-v732]').forEach(b=>b.onclick=()=>{const k=b.dataset.v732;modalClose();if(k==='s')SON730.pano();if(k==='h')HIZ731.pano();if(k==='y')pano();}));}
 let kuru=0,tt=1;function kur(){if(kuru||!TOWN||!TOWN.group)return;kuru=1;let p=null;for(const[x,y]of[[36.4,33.4],[24.2,34.8],[33.6,30.6],[26.6,30.6],[34.6,28],[25.6,28],[33.6,34.6],[26.4,34.6]]){if([[0,0],[.7,0],[-.7,0],[0,.7],[0,-.7]].every(d=>cellAt(TOWN,Math.floor(x+d[0]),Math.floor(y+d[1]))===0)&&!TOWN.inter.some(i=>Math.hypot(i.x-x,i.z-y)<2.3)){p=[x,y];break;}}if(!p)return;
  const g=new THREE.Group();g.position.set(p[0],0,p[1]);g.add(new THREE.Mesh(KIR718.paint([[RG.box,-.62,.8,0,.12,1.6,.12,0x3a281a],[RG.box,.62,.8,0,.12,1.6,.12,0x3a281a],[RG.box,0,1.15,0,1.3,.85,.07,0x5a4028],[RG.box,0,1.66,0,1.6,.1,.34,0x2e2018],[RG.box,-.3,1.2,.05,.38,.5,.02,0xcdbb90],[RG.box,.22,1.26,.05,.42,.34,.02,0xbfae86],[RG.box,.26,.92,.05,.3,.2,.02,0xd8cba8]]),KIR718.mt()));TOWN.group.add(g);
  TOWN.inter.push({kind:'levha732',x:p[0],z:p[1]+.6,r:1.5,g,label:T('Yarış Levhası','Race Board'),act:levha});TOWN.labels.push({x:p[0],y:2.1,z:p[1],t:T('Yarış Levhası','Race Board'),sub:T('sonsuz · hız · hafta','endless · speed · weekly')});}
 if(AK)XTICK.push(dt=>{if((tt-=dt)>0)return;tt=5;if(!kuru&&Z===TOWN)kur();});
 return{yasa,deneme,basla,bitir,pano,levha,puan,denk,ham,S,yol,gonder,oku,odul,N,rec,LKEY};})();
