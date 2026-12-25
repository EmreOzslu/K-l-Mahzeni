/* 1134d · Kattaki usta, geç kalınan ustanın işareti, kaledeki talim yeri ve pencere. */
const TALIM1134=(()=>{
 const A=USTA1134,E=USUL1134,{T,t2,U,UK,GR,GAD,rec,on}=A,S={z:null,p:null,me:null,im:null,nk:'',K:[],kt:null,soz:'',err:null};
 const kur=u=>BEDEN1134.kur(u);
 const sok=r=>{r.root.parent&&r.root.parent.remove(r.root);try{disposeRig(r);}catch(e){}},imsil=(z,i)=>{const k=z&&i?z.inter.indexOf(i):-1;if(k>=0)z.inter.splice(k,1);};
 /* ---- katta ---- */
 function izG(){const x=RG.box,c=RG.cyl,s=RG.sph;return KIR718.paint([[s,0,.05,0,.9,.16,.7,0x4e4840],[s,.24,.09,.14,.3,.16,.24,0x6a6258],[s,-.26,.08,-.1,.34,.15,.28,0x5e574d],[s,.05,.1,-.22,.26,.16,.22,0x746b5f],[c,0,.62,0,.032,1.15,.032,0x4a3524,.07,.05],[x,.03,1.02,.03,.34,.035,.035,0x4a3524,.07,.05,.2],[x,.12,.86,.05,.16,.26,.012,0x3a2622,.07,.1,.2],[x,.15,.7,.05,.1,.12,.012,0x2e1e1b,.07,-.1,.2]]);}
 function koy(){S.kt=null;const r=rec(),z=Z;if(!r||!on()||!z||!z.group||!realFloor(z)||!z.rooms||z.lordArena)return;const f=z.floor,u=A.burada(r,f);if(!u||r.l[u]&&!r.o[u])return;
  let p=z.us34;if(!p){const R=z.rooms,o=R[Math.max(1,Math.min(R.length-2,Math.floor(R.length*.4)))]||R[0];p=z.us34=freeSpot(z,o.cx+.5,o.cy+.5);}
  if(r.o[u]){const m=new THREE.Mesh(S.ig||(S.ig=izG()),KIR718.mt());m.position.set(p.x,0,p.z);m.rotation.y=f;m.name='iz1134';m.receiveShadow=true;m.userData.keep12=1;z.group.add(m);const it={kind:'iz1134',x:p.x,z:p.z,r:1.5,g:null,label:T(`${U[u].ad} buradaydı`,`${U[u].ad} was here`),act(){msg(`<i>${r.l[u]?T(`${A.ad(u)}. Bildiği sende.`,`${A.ad(u)}. What they knew is with you.`):T(`${A.ad(u)}. Ne bildiğini soran olmadı.`,`${A.ad(u)}. Nobody came to ask what they knew.`)}</i>`);}};z.inter.push(it);return;}
  if(z.allies.some(a=>a.us34===u))return;const g=kur(u);g.root.position.set(p.x,0,p.z);g.root.name='usta1134';z.group.add(g.root);
  const it={kind:'usta1134',x:p.x,z:p.z,r:1.7,g:null,label:A.ad(u),act(){konus(u);}};z.inter.push(it);S.kt={u,z,g,it,x:p.x,y:p.z,n:0,act:null,at:0,bk:1};
  after(1.2,()=>{if(S.kt&&S.kt.u===u&&S.kt.z===Z)msg(`<b style="color:#e8c07a">${T(`${A.ad(u)} bu katta.`,`${A.ad(u)} is on this floor.`)}</b>`);});}
 /* ilk konuşma işini söyler, ikincisi dersi başlatır */
 function konus(u){const k=S.kt,r=rec();if(!k||k.u!==u)return;sfx('ui_open');k.n++;k.act='cast';k.at=0;if(k.n===1&&!r.p[u]){say(U[u].ad,[t2(U[u].s)],'#e8c07a');k.it.label=T(`${U[u].ad} · Göster`,`${U[u].ad} · Show me`);return;}
  imsil(k.z,k.it);const x=k.x,y=k.y;sok(k.g);S.kt=null;if(E.basla(u,x,y,kur)){say(U[u].ad,[T(`${t2(U[u].u)}. Bak, sonra sen yap.`,`${t2(U[u].u)}. Watch, then you do it.`)],'#e8c07a');msg(`<b>${t2(U[u].u)}</b> ${t2(U[u].e)}`);msg(`<i>${T(`${t2(U[u].d)}. O ölürse bildiği de ölür.`,`${t2(U[u].d)}. If they die, it dies with them.`)}</i>`);}}
 /* ---- kale: talim yeri ---- */
 const koyu=h=>((h>>16&255)*.6|0)<<16|((h>>8&255)*.6|0)<<8|((h&255)*.6|0);
 function direkG(r){const x=RG.box,c=RG.cyl,s=RG.sph,Q=[[c,0,.05,0,.5,.1,.46,0x4a443c],[c,0,.95,0,.13,1.8,.13,0x553c26,.01],[c,0,1.32,0,.27,.62,.25,0x7a6238],[c,0,1.12,0,.285,.05,.265,0x4a3a22],[c,0,1.52,0,.285,.05,.265,0x4a3a22],[c,0,1.86,0,.2,.24,.19,0x8a7040],[c,.02,1.4,.05,.032,1.25,.032,0x4a3222,0,Math.PI/2],[s,.3,.06,.24,.2,.12,.16,0x5a5248],
   /* defter tahtası */[x,1.5,.6,-.3,.09,1.2,.09,0x4a3422],[x,2.5,.6,-.3,.09,1.2,.09,0x4a3422],[x,2,1.28,-.3,1.3,.86,.07,0x5e452c],[x,2,1.73,-.3,1.4,.07,.16,0x3e2c1c],[x,2,.86,-.3,1.4,.05,.1,0x3e2c1c]];
  UK.forEach((u,i)=>{const X=2-.5+(i%8)*.143,Y=1.55-Math.floor(i/8)*.25;Q.push([c,X,Y,-.255,.012,.05,.012,0x8a8478,Math.PI/2]);if(r.l[u])Q.push([x,X,Y-.055,-.245,.075,.1,.014,r.o[u]?0x6a4a3a:0xc89a52,0,0,(i%3-1)*.06]);else if(r.o[u])Q.push([x,X,Y-.06,-.247,.05,.12,.008,0x1c1816,0,0,(i%3-1)*.12]);});for(const q of Q)q[7]=koyu(q[7]);return KIR718.paint(Q);}
 const kaledekiler=r=>{const t=GR.map(g=>r.w[g]).filter(u=>u&&r.k[u]&&!r.o[u]);for(const u of UK)if(t.length<3&&r.k[u]&&!r.o[u]&&!t.includes(u))t.push(u);return t.slice(0,3);};
 function talim(){const z=TOWN;if(!z||!z.group)return;const r=rec();if(!on()||!r){if(S.me&&S.me.parent)S.me.parent.remove(S.me);S.z=null;return;}
  const p=S.p||(S.p=CK1078.yer(z,K21.cx-11,K21.cz+11,3));if(!p)return;const nk=JSON.stringify([r.l,r.o]);
  if(!(S.z===z&&S.me&&S.me.parent===z.group&&nk===S.nk)){S.nk=nk;if(S.me){S.me.parent&&S.me.parent.remove(S.me);S.me.geometry.dispose();}const m=S.me=new THREE.Mesh(direkG(r),KIR718.mt());m.position.set(p.x,0,p.z);m.rotation.y=.2;m.name='talim1134';m.castShadow=!LOW;m.receiveShadow=true;m.userData.k21=1;m.userData.keep12=1;z.group.add(m);}
  if(S.z!==z){imsil(S.imz,S.im);for(const k of S.K)sok(k.g);S.K.length=0;S.z=S.imz=z;S.im={kind:'talim1134',x:p.x+1.6,z:p.z+.2,r:1.8,g:null,label:T('Talim yeri','Training yard'),get hidden(){return !on();},act(){sfx('ui_open');S.soz='';openX('usta1134');}};z.inter.push(S.im);}
  const L=kaledekiler(r);for(let i=S.K.length-1;i>=0;i--)if(!L.includes(S.K[i].u)){imsil(z,S.K[i].im);sok(S.K[i].g);S.K.splice(i,1);}
  if(Math.hypot(P.x-p.x,P.z-p.z)>18)return;for(const u of L){if(S.K.some(k=>k.u===u))continue;const i=[0,1,2].find(i=>!S.K.some(k=>k.i===i)),w=[[-1.15,.7],[.35,1.35],[-1.5,-1]][i],q=freeSpot(z,p.x+w[0],p.z+w[1]),g=kur(u);g.root.position.set(q.x,0,q.z);g.root.name='usta1134';g.root.userData.k21=1;z.group.add(g.root);const f=Math.atan2(p.x-q.x,p.z-q.z);g.yaw.rotation.y=f;
   const k={u,i,g,x:q.x,y:q.z,f,act:null,at:0,bk:1+i*.8};k.im={kind:'usta1134',x:q.x,z:q.z,r:1.3,g:null,label:A.ad(u),act(){k.act='cast';k.at=0;say(U[u].ad,[t2(U[u][Math.random()<.5?'s':'b'])],'#e8c07a');}};z.inter.push(k.im);S.K.push(k);break;}}
 function canlan(k,dt,x,z,vur){const d=Math.hypot(P.x-x,P.z-z),y=d<4,f=y?Math.atan2(P.x-x,P.z-z):k.f==null?.4:k.f;k.g.yaw.rotation.y+=angDiff(f,k.g.yaw.rotation.y)*Math.min(1,dt*5);if(k.act){k.at+=dt;if(k.at>.62)k.act=null;}else if(vur&&!y&&(k.bk-=dt)<=0){k.bk=1.5+Math.random()*1.6;k.act='swing';k.at=0;}animRig(k.g,dt,{spd:0,act:k.act,actT:k.at,actDur:.62,hurt:0,T:performance.now()/1000+x});}
 /* ---- pencere ---- */
 function sat(r,u){const q=U[u],b=!!r.l[u],o=r.o[u],w=r.w[q.g]===u,k=A.kat(r,u);
  if(b)return `<li class="${w?'on':''}"><b>${t2(q.u)}</b><p>${t2(q.e)}</p><small>${o?T(`${A.ad(u)}, ${o}. katta öldü`,`${A.ad(u)}, died on floor ${o}`):r.k[u]?T(`${A.ad(u)}, kalede. Usul dörtte bir güçlü.`,`${A.ad(u)}, in the castle. A quarter stronger.`):A.ad(u)}</small><button type="button" class="btn" data-us="${u}" aria-pressed="${w}">${w?T('Bırak','Take off'):T('Kullan','Use')}</button></li>`;
  if(o)return `<li class="ol"><b>${A.ad(u)}</b><small>${T(`${o}. katta öldü. Ne bildiğini kimse öğrenmedi.`,`Died on floor ${o}. Nobody learned what they knew.`)}</small></li>`;
  const n=r.p[u]|0;return `<li><b>${A.ad(u)}</b><small>${T(`${k}. katta`,`On floor ${k}`)}${n?T(`, ders ${n} / ${q.n}`,`, lesson ${n} / ${q.n}`):''}.</small></li>`;}
 function html(){const r=rec();if(!r||!on())return `<div class="us"><p>${T('Ortak inişte usta aranmaz.','No masters are sought in a shared descent.')}</p></div>`;const ust=(P.maxFloor||1)+6,gor=u=>r.l[u]||r.o[u]||A.kat(r,u)<=ust,og=UK.filter(u=>r.l[u]).length,ol=UK.filter(u=>r.o[u]&&!r.l[u]).length,kr=UK.filter(u=>!gor(u)).length;
  return `<div class="us"><p>${T('Kuyuda yirmi dört usta var, her biri tek bir usul bilir. Katına in, yanında dövüş, gösterdiğini yap. Ders bitmeden ölürse usulü kaybolur.','There are twenty-four masters in the well, and each knows one craft. Go down to their floor, fight beside them, do what they show you. If they die before the lesson ends, the craft is lost.')}</p>
   <p class="uo"><b>${og}</b> ${T('usul sende','learned')}${ol?` <b>${ol}</b> ${T('usul kayboldu','lost')}`:''}</p>
   ${GR.map(g=>{const L=UK.filter(u=>U[u].g===g&&gor(u)).sort((a,b)=>(r.l[b]|0)-(r.l[a]|0)||(r.o[a]?1:0)-(r.o[b]?1:0)||A.kat(r,a)-A.kat(r,b));return `<section><h4>${t2(GAD[g])}</h4>${L.length?`<ul>${L.map(u=>sat(r,u)).join('')}</ul>`:`<p class="yk">${T('Bildiğin katlarda bu işin ustası yok.','No master of this on the floors you know.')}</p>`}</section>`;}).join('')}
   ${kr?`<p class="yk">${T(`Daha aşağıda ${kr} usta var. ${ust}. kattan ötesini bilen yok.`,`There are ${kr} more further down. Nobody knows past floor ${ust}.`)}</p>`:''}</div>`;}
 function bind(b){b.querySelectorAll('[data-us]').forEach(x=>x.onclick=()=>{const r=rec();if(Z&&Z.kind==='town'&&A.tak(r,x.dataset.us)){sfx('ui_ok');E.guncel();calcStats();try{save();}catch(e){}}else sfx('ui_err');renderPanel();});}
 if(A.AK){XP.usta1134={get t(){return T('Ustalar','The masters');},html,bind};try{MUHUR780.PAN['x:usta1134']='defter';MUHUR780.TUR.talim1134='goz';MUHUR780.TUR.usta1134='goz';MUHUR780.TUR.iz1134='goz';}catch(e){}
  const dene=f=>{if(S.err)return;try{return f();}catch(e){S.err=String(e&&e.stack||e);console.warn('1134',e);}};let t=1.7;
  ON.add('bolge',()=>dene(()=>{if(S.kt&&S.kt.z!==Z){imsil(S.kt.z,S.kt.it);sok(S.kt.g);S.kt=null;}if(!S.kt)koy();}),-450,'yer1134');
  XTICK.push(dt=>{if(!P||MODE!=='play')return;dt=Math.min(dt,.1);dene(()=>{if(Z===TOWN){for(const k of S.K){const v=Math.hypot(P.x-k.x,P.z-k.y)<18;k.g.root.visible=v;if(v)canlan(k,dt,k.x,k.y,1);}if((t-=dt)<=0){t=.7;talim();}}else if(S.kt&&S.kt.z===Z){const k=S.kt,v=Math.hypot(P.x-k.x,P.z-k.y)<20;k.g.root.visible=v;if(v)canlan(k,dt,k.x,k.y,0);}});});}
 return{S,kur,koy,konus,talim,html,bind};
})();
