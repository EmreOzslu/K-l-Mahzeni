/* 1140b · Son gün: veda sözleri, kuyu başındaki son taş, dört akıbetin sahnesi, defterin son sayfası ve mühür.
   Sahne kalenin kendi kuyusunda oynar; tek ağ kapak ya da tek beden kurulur, yeni ışık yok. Kare başı iş yalnız sahne sürerken. */
const GUN1140=(()=>{
 const A=SON1140,{T,t2,rec,on}=A,S={z:null,m:null,it:null,sec:null,sc:null,el:null,i:0,L:[],son:null,err:null},b=RG.box,c=RG.cyl,kl=A.C.kl;
 const hata=e=>{S.err=String(e&&e.stack||e);console.warn('1140',e);};
 /* sekiz dilimli taş ve demir kapak; kir: otuz yıl sonra üç dilimi düşmüş */
 function kapakG(kir){const L=[];for(let i=0;i<8;i++){if(kir&&(i===1||i===2||i===5))continue;const w=i*Math.PI/4+.39,s=Math.sin(w),k=Math.cos(w),dy=kir?-.05*((i*3)%4):0,eg=kir?.05*((i%3)-1):0;
   for(const[r,g]of[[3.35,2.42],[2.35,1.72],[1.35,1.02]])L.push([b,s*r,dy,k*r,g,.34,1.04,i%2?0x3f3a34:0x48423b,eg,0,w]);L.push([b,s*2.4,.2+dy,k*2.4,.16,.07,2.9,0x2c241d,eg,0,w]);for(let j=0;j<4;j++)L.push([c,s*(1.2+j*.78),.25+dy,k*(1.2+j*.78),.075,.06,.075,0x6d5536]);}
  if(!kir)L.push([c,0,.06,0,.95,.36,.95,0x342d26],[RG.tor,0,.27,0,.62,.62,.8,0x5e4a30,Math.PI/2]);return KIR718.paint(L);}
 /* ---------- son taş ---------- */
 const tasG=()=>KIR718.paint([[b,0,.1,0,1.25,.2,.8,0x2a2620],[b,0,1.05,0,.82,1.8,.3,0x37322b,-.03],[b,0,1.98,-.02,.94,.12,.38,0x2a2620,-.03],[b,0,1.42,.165,.5,.035,.02,0x8a7350],[b,0,1.28,.17,.38,.03,.02,0x8a7350],[b,0,1.14,.174,.44,.03,.02,0x8a7350],[c,0,.72,.19,.13,.05,.13,0x5c1f16,1.54]]);
 function tas(){const z=TOWN,v=on()&&A.hak()&&!!rec().g&&!rec().muh;if(S.z===z&&!!S.m===v)return;if(S.m){S.m.parent&&S.m.parent.remove(S.m);S.m.geometry.dispose();S.m=null;const i=S.z.inter.indexOf(S.it);if(i>=0)S.z.inter.splice(i,1);}S.z=z;if(!v)return;
  const p=S.p=A.C.yer(z,K21.cx-3.5,K21.cz+9.5,2.2)||{x:K21.cx-3.5,z:K21.cz+9.5};S.m=new THREE.Mesh(tasG(),KIR718.mt());S.m.position.set(p.x,0,p.z);S.m.rotation.y=.3;S.m.name='son1140';S.m.castShadow=!LOW;S.m.receiveShadow=true;S.m.userData.k21=1;S.m.userData.keep12=1;z.group.add(S.m);
  S.it={kind:'son1140',x:p.x,z:p.z,r:1.9,g:null,get label(){const n=A.veN(),g=A.gerek();return n<g?T(`Son taş · veda ${n}/${g}`,`The last stone · ${n}/${g} goodbyes`):T('Son taş','The last stone');},get hidden(){return !!S.sc;},act(){sfx('ui_open');openX('son1140');}};z.inter.push(S.it);}
 /* ---------- pencere ---------- */
 const nerede=n=>{const o=HK29.by&&HK29.by[n];return o&&o.vis&&Z===TOWN?T(`${Math.round(Math.hypot(o.x-P.x,o.z-P.z))} adım ötede`,`${Math.round(Math.hypot(o.x-P.x,o.z-P.z))} paces away`):T('kalede','in the keep');};
 function html(){if(!on())return `<div class="sn11"><p>${T('Ortak oyunda son taş kapalıdır.','The last stone is closed in shared play.')}</p></div>`;const n=A.veN(),g=A.gerek(),h=n>=g,s=S.sec&&A.acikMi(S.sec)?S.sec:null,r=rec();
  return `<div class="sn11"><section class="sn-v"><h3>${T('Vedalar','Goodbyes')} <small>${Math.min(n,g)}/${g}</small></h3>${A.yasar().map(q=>`<p class="${r.v[q]?'ok':''}"><b>${esc(q)}</b><span>${r.v[q]?T('konuştun','spoken to'):nerede(q)}</span></p>`).join('')}</section>
  <section class="sn-a"><h3>${T('Kuyuya ne olacak?','What becomes of the well?')}</h3>${Object.keys(A.AKI).map(k=>{const a=A.AKI[k],ok=A.acikMi(k);return `<button type="button" class="sn-b${s===k?' on':''}" data-sg="${k}"${ok?'':' disabled'} aria-pressed="${s===k}"><b>${t2(a.n)}</b><span>${ok?t2(a.d):T(`Ilsa’nın sayfaları eksik: ${A.olan().not}/10`,`Ilsa’s pages are missing: ${A.olan().not}/10`)}</span><em>${t2(a.o)}</em></button>`;}).join('')}
  <div class="sn-s"><p>${h?T('Bundan sonra kayıt mühürlenir. Silinmez; mührü sonradan kırabilirsin.','After this the save is sealed. It is not deleted; you can break the seal later.'):T(`Önce ${g-n} kişiyle daha vedalaş.`,`Say goodbye to ${g-n} more first.`)}</p><button type="button" class="btn pri" data-sg="bitir"${h&&s?'':' disabled'}>${T('Bununla bitir','End it this way')}</button></div></section></div>`;}
 function bind(body){body.querySelectorAll('[data-sg]').forEach(q=>q.onclick=()=>{const k=q.dataset.sg;if(k==='bitir'){if(S.sec&&A.veN()>=A.gerek()&&A.acikMi(S.sec)){closePanel();basla(S.sec);}return;}S.sec=k;sfx('ui_tick');renderPanel();});}
 /* ---------- sahne ---------- */
 function basla(k){if(S.sc||Z!==TOWN||!on())return;const z=TOWN,cx=K21.cx,cz=K21.cz,p=freeSpot(z,cx+.4,cz+6.6)||{x:cx,z:cz+6.6},q=S.sc={k,t:0,x:p.x,z:p.z,m:null,K:null,a:0};P.x=p.x;P.z=p.z;P.tx=null;sfx('bell');
  if(k==='kapak'){q.m=new THREE.Mesh(kapakG(0),KIR718.mt());q.m.position.set(cx,13,cz);q.m.userData.k21=1;q.m.userData.keep12=1;q.m.castShadow=!LOW;z.group.add(q.m);}
  else if(k==='ilsa'){q.K=GECE1103.kisi({group:z.group,an:{K:[]}},cx-.6,cz+4.9,{ad:'Ilsa',is:'multeci',tur:'ref',g:'f',k:3});q.K.g.position.y=-4.6;q.K.bak=()=>P;}
  q.zo=cam.zoomT;cam.zoomT=1.5;let tv=renderer.domElement;while(tv.parentElement&&tv.parentElement!==document.body)tv=tv.parentElement;tv.classList.add('sn-tuval');document.body.classList.add('sn1140');ortu();}
 const yum=v=>v*v*(3-2*v);
 function tik(dt){const q=S.sc;if(!q||q.bit)return;q.t+=dt;const cx=K21.cx,cz=K21.cz,t=q.t;P.x=q.x;P.z=q.z;P.hp=Math.max(P.hp,1);
  if(q.k==='kapak'){const v=kl(t/5.2,0,1);q.m.position.y=13-(13-1.16)*yum(v);q.m.rotation.y=(1-v)*.5;if(v>=1&&!q.a){q.a=1;sfx('slam');shake(.6);ringFx(cx,cz,0x9a8a72,.6,7,.9);for(let i=0;i<8;i++)smoke(cx+Math.sin(i*.785)*4.2,.7,cz+Math.cos(i*.785)*4.2,4,[.3,.27,.23],.8,1.4);}if(t>8)bitir();}
  else if(q.k==='nobet'){const v=kl((t-1)/2.6,0,1);q.z=q.z0!=null?q.z0-(q.z0-(cz+3.1))*v:(q.z0=q.z);const d=kl((t-3.8)/2.8,0,1);if(P.rig)P.rig.root.position.y=-6*d*d;if(d>=1&&!q.a){q.a=1;if(P.rig)P.rig.root.visible=false;sfx('bell');}if(P.rig&&!q.a&&P.rig.yaw)P.rig.yaw.rotation.y=Math.PI;if(t>8.4)bitir();}
  else if(q.k==='ilsa'){const v=kl(t/4,0,1);q.K.g.position.y=-4.6*(1-yum(v));GECE1103.yuru(q.K,dt);if(v>=1&&!q.a){q.a=1;sfx('chapel');GECE1103.git(q.K,q.x-1.3,q.z-.1,1.1);}q.K.g.position.x=q.K.x;q.K.g.position.z=q.K.z;if(t>9)bitir();}
  else{if(t>1.6&&!q.a){q.a=1;sfx('bell');}if(t>3.4&&q.a<2){q.a=2;sfx('bell');}if(t>5.4)bitir();}}
 function bitir(){S.sc.bit=1;const k=S.sc.k;S.son=k;S.L=A.sayfa(k);S.i=0;ac('sayfa');}
 function topla(){const q=S.sc;if(!q)return;if(q.m){q.m.parent&&q.m.parent.remove(q.m);q.m.geometry.dispose();}if(q.K){q.K.g.parent&&q.K.g.parent.remove(q.K.g);try{disposeRig(q.K.r);}catch(e){}}if(P.rig){P.rig.root.visible=true;P.rig.root.position.y=0;}cam.zoomT=q.zo||1;S.sc=null;document.body.classList.remove('sn1140');}
 /* ---------- örtü: sahnede dokunuşu keser, sonra defterin sayfası olur ---------- */
 function ortu(){if(!S.el){const d=S.el=document.createElement('div');d.id='sn1140';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');document.body.appendChild(d);for(const n of['pointerdown','touchstart','mousedown','wheel','click'])d.addEventListener(n,e=>{e.stopPropagation();if(n==='click')tikla(e);},{passive:n!=='click'});
   addEventListener('keydown',e=>{if(!S.el||!S.el.classList.contains('on'))return;if(e.key==='Tab')return;e.stopImmediatePropagation();if((e.key===' '||e.key==='Enter')&&!(document.activeElement&&S.el.contains(document.activeElement)&&document.activeElement.tagName==='BUTTON')){e.preventDefault();if(S.mod==='sayfa')ileri();}},true);}
  S.el.className='on';S.el.innerHTML='';S.mod='sahne';return S.el;}
 function kapat(){if(S.el){S.el.className='';S.el.innerHTML='';}S.mod='';}
 function ac(mod){const d=ortu();S.mod=mod;d.className='on '+mod;const r=rec(),m=r.ms||{};let h='';
  if(mod==='sayfa')h=`<article><h2>${T('Ölü Defteri, son sayfa','Ledger of the Dead, last page')}</h2><div class="sn-l">${S.L.slice(0,S.i+1).map(q=>`<p>${esc(q)}</p>`).join('')}</div><footer>${S.i<S.L.length-1?`<button type="button" class="btn" data-sp="ileri">${T('Sonraki satır','Next line')}</button>`:r.muh?`<button type="button" class="btn" data-sp="geri">${T('Geri','Back')}</button>`:`<button type="button" class="btn" data-sp="vaz">${T('Vazgeç','Turn back')}</button><button type="button" class="btn pri" data-sp="muhur">${T('Mührü bas','Set the seal')}</button>`}</footer></article>`;
  else h=`<article class="sn-m"><i class="sn-mu" aria-hidden="true"></i><h2>${T('Bu kayıt mühürlü','This save is sealed')}</h2><p>${esc(P.name)} · ${t2(A.AKI[r.son].n)}</p><div class="sn-g"><button type="button" class="btn pri" data-sp="otuz">${T('Otuz yıl sonra','Thirty years on')}</button><button type="button" class="btn" data-sp="oku">${T('Son sayfayı oku','Read the last page')}</button><button type="button" class="btn" data-sp="kir">${S.kir?T('Emin misin? Kır ve devam et','Are you sure? Break it and go on'):T('Mührü kır','Break the seal')}</button></div><p class="sn-u">${T('Otuz yıl sonra, boş bir kayıt yuvasında yeni bir karakterle başlar. Bu kayda dokunmaz.','Thirty years on starts with a new character in an empty save slot. It does not touch this one.')}</p></article>`;
  d.innerHTML=h;const f=d.querySelector('.sn-l');if(f)f.scrollTop=f.scrollHeight;const b0=d.querySelector('footer .btn:last-child,.sn-g .btn');if(b0)try{b0.focus({preventScroll:true});}catch(e){}}
 function ileri(){if(S.i<S.L.length-1){S.i++;sfx('ui_tick');ac('sayfa');}}
 function tikla(e){const q=e.target.closest&&e.target.closest('[data-sp]');if(!q)return;const k=q.dataset.sp;
  if(k==='ileri')ileri();else if(k==='vaz'){topla();kapat();msg(T('Mührü basmadın. Gün sürüyor.','You did not set the seal. The day goes on.'));}
  else if(k==='muhur'){A.muhurle(S.son);sfx('slam');topla();S.kir=0;ac('muhur');}
  else if(k==='oku'){S.L=Array.isArray(rec().sy)&&rec().sy.length?rec().sy.map(String):A.sayfa(rec().son);S.i=S.L.length-1;ac('sayfa');}else if(k==='geri')ac('muhur');
  else if(k==='kir'){if(!S.kir){S.kir=1;sfx('ui_err');ac('muhur');return;}const r=rec();r.kir=1;S.kir=0;save();sfx('break');kapat();msg(T('Mühür kırıldı. Son sayfa defterde kaldı.','The seal is broken. The last page stays in the ledger.'));}
  else if(k==='otuz'){const m=rec().ms;if(!A.gecerli(m))return;A.bekleyen(m);save();location.reload();}}
 if(A.AK){XP.son1140={get t(){return T('Son taş','The last stone');},html,bind};let t=1;
  XTICK.push(dt=>{if(!P||MODE!=='play'||S.err)return;try{if(S.sc)tik(Math.min(dt,.1));if((t-=dt)>0)return;t=.7;if(Z===TOWN)tas();if(on()&&A.bitik()&&!S.sc&&!(S.el&&S.el.classList.contains('on'))&&A.AKI[rec().son])ac('muhur');}catch(e){hata(e);}});
  /* veda: yedi kişinin kartında. Kalıp 1103c ve 1136d ile aynı */
  const _s=show29;show29=function(o){const r=_s.apply(this,arguments);try{const N=HK29.el&&HK29.el.querySelector('nav');if(o&&N&&on()&&rec().g&&!rec().muh&&A.VEDA[o.n]&&!N.querySelector('[data-ve1140]')&&!S.ic){N.insertAdjacentHTML('afterbegin',`<button data-ve1140>${T('Vedalaş','Say goodbye')}</button>`);N.querySelector('[data-ve1140]').onclick=e=>{e.stopPropagation();const q=rec(),y=!q.v[o.n];q.v[o.n]=1;S.ic=1;try{show29(o,A.veda(o.n));}finally{S.ic=0;}if(y){save();const n=A.veN(),g=A.gerek();if(n===g)msg(T('Son taş seni bekliyor.','The last stone is waiting for you.'));}};}}catch(e){console.warn('1140 kart',e);}return r;};
  try{MUHUR780.PAN['x:son1140']='defter';MUHUR780.TUR.son1140='goz';}catch(e){}}
 return{S,kapakG,tas,html,basla,tik,topla,ac,kapat,ileri};
})();
