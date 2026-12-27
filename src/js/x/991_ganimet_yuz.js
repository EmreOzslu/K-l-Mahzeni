/* 991 · Ganimetin yüzü: sandık, yerdeki eşya, kurumaya başlayan kan ve kat sonu özeti.
   sandık    kaburgalı kapak, demir kuşak, köşebent, asma kilit; altın ve lanetli sandığın kendi işçiliği. Açılınca kilit düşer, içinden altın ışır
   eşya      yerdeki kutu yerine eşyanın biçimi: kılıç, asa, miğfer, zırh, çizme, eldiven, kemer, yüzük, tılsım; renk nadirliği söyler
   kan       leke zamanla koyulaşıp kahverengiye döner
   özet      mahzen katından çıkınca süre, en sert vuruş, düşen düşman ve bulunan eşyalar tek kartta (dokunmayı engellemez)
   Var olan nesneye giydirir; yer, etkileşim, ganimet oranı aynı. Kapatma: ?c991=0 */
const GANIMET991=(()=>{
 const AK=acik710(991),T=(a,b)=>T16(a,b),S={z:null,t:0,err:0,sn:0,es:0,K:null,oz:null,el:null,say:0},G={},PI=Math.PI;
 let P1=null;const q=()=>P1||(P1={b:new THREE.BoxGeometry(1,1,1),c:new THREE.CylinderGeometry(1,1,1,10),y:new THREE.CylinderGeometry(1,1,1,12,1,false,-PI/2,PI),s:new THREE.SphereGeometry(1,10,8),y2:new THREE.SphereGeometry(1,10,6,0,PI*2,0,PI/2),k:new THREE.ConeGeometry(1,1,8),k4:new THREE.ConeGeometry(1,1,4),o:new THREE.OctahedronGeometry(1),t:new THREE.TorusGeometry(1,.16,6,18),t2:new THREE.TorusGeometry(1,.24,6,14,PI)});
 const yap=(ad,f)=>G[ad]||(G[ad]=KIR718.paint(f(q())));
 /* ---------- sandık ---------- */
 const R1=[{w:0x3f2a19,w2:0x2f1f13,m:0x3c3a38,p:0x6b655c},{},{w:0x3a1c14,w2:0x29130e,m:0x8a6526,p:0xd0a03e},{w:0x1d1512,w2:0x140e0c,m:0x3a1412,p:0x9a2418}];
 const govde=k=>yap('govde'+k,a=>{const c=R1[k],L=[[a.b,0,.05,0,.74,.06,.44,c.w2],[a.b,0,.235,-.225,.76,.33,.045,c.w],[a.b,-.36,.235,0,.045,.33,.44,c.w],[a.b,.36,.235,0,.045,.33,.44,c.w]];
  for(let i=0;i<3;i++)L.push([a.b,0,.125+i*.112,.23,.76,.1,.05,i%2?c.w2:c.w]);
  for(const x of[-.27,.27])L.push([a.b,x,.235,.262,.07,.37,.022,c.m],[a.o,x,.14,.275,.022,.022,.02,c.p],[a.o,x,.33,.275,.022,.022,.02,c.p]);
  for(const x of[-1,1])for(const z of[-1,1])L.push([a.b,x*.375,.235,z*.235,.07,.4,.07,c.m],[a.b,x*.385,.03,z*.245,.11,.06,.11,c.p]);
  for(const x of[-1,1])L.push([a.t2,x*.4,.24,0,.07,.07,.09,c.m,PI,0,PI/2]);L.push([a.b,0,.405,.25,.8,.04,.05,c.m]);
  /* içi: altın yığını */L.push([a.s,0,.25,0,.33,.12,.19,0xb07a20]);for(let i=0;i<16;i++){const t=i*2.4,r=.05+.017*i;L.push([a.c,Math.cos(t)*r,.35-r*.22,Math.sin(t)*r*.6,.035,.012,.035,i%3?0xffc648:0xe09a2c,Math.sin(i)*.7,Math.cos(i)*.7]);}
  if(k===3)for(const x of[-.14,0,.14])L.push([a.k4,x,.46,.27,.025,.1,.025,0xb8b0a0]);return L;});
 const kapak=k=>yap('kapak'+k,a=>{const c=R1[k],L=[];for(let i=0;i<5;i++){const t=(i+.5)/5*PI;L.push([a.b,0,.035+Math.sin(t)*.135,.25-Math.cos(t)*.215,.77,.05,.165,i%2?c.w2:c.w,0,0,0]);}
  for(const x of[-.385,.385])L.push([a.b,x,.05,.25,.035,.13,.46,c.w2],[a.b,x,.13,.25,.035,.09,.3,c.w2]);for(const x of[-.27,.27])for(let i=0;i<5;i++){const t=(i+.5)/5*PI;L.push([a.b,x,.052+Math.sin(t)*.145,.25-Math.cos(t)*.225,.075,.045,.17,c.m],[a.o,x,.08+Math.sin(t)*.15,.25-Math.cos(t)*.235,.02,.018,.02,c.p]);}
  L.push([a.b,0,.02,.505,.8,.05,.04,c.m]);if(k===2)L.push([a.o,0,.24,.25,.07,.05,.07,0xff5a3a],[a.t,0,.225,.25,.1,.1,.12,c.p,PI/2]);if(k===3)for(const x of[-.27,0,.27])L.push([a.k,x,.27,.25,.03,.15,.03,0xa89c88,.2]);return L;});
 const kilit=k=>yap('kilit'+k,a=>{const c=R1[k];return[[a.b,0,-.06,0,.15,.14,.06,c.p],[a.b,0,-.06,.02,.11,.1,.05,c.m],[a.t2,0,.01,0,.05,.075,.07,c.m],[a.c,0,-.045,.05,.018,.012,.018,0x0a0808,PI/2],[a.b,0,-.08,.05,.012,.045,.01,0x0a0808]];});
 let mS=null;const mat=()=>mS||(mS=new THREE.MeshLambertMaterial({vertexColors:true,color:0x8a8078,emissive:0x0c0805}));
 const mk=(g,p,m)=>{const o=new THREE.Mesh(g,m||mat());o.userData.keep12=1;p.add(o);return o;};
 function sandik(it){const g=it.g,l=g.userData.lid;g.userData.s991=1;const k=it.cursed||/lanet|curs/i.test(it.kind)||g.children.some(c=>c.material&&c.material.color&&c.material.color.getHex()===0x8a1010)?3:/gchest|vault/.test(it.kind)?2:0;
  for(const c of g.children)if(c.isMesh)c.visible=false;for(const c of l.children)if(c.isMesh)c.visible=false;mk(govde(k),g);mk(kapak(k),l);const q1=mk(kilit(k),g);q1.position.set(0,.4,.3);S.say++;return{it,g,k:q1,v:0,a:it.used?2:0};}
 function kilitDus(o){const m=o.k,x0=m.position.x;let vy=1.5,vz=1.3,don=0;const e=o.g.getWorldPosition(new THREE.Vector3());PA.emit(e.x,.5,e.z,0,1.4,.6,.35,.06,[1,.75,.35],6,1,.2);
  addFx(new THREE.Object3D(),1.1,(p,k,dt)=>{dt=dt||.016;if(don>1)return;vy-=9.5*dt;m.position.y+=vy*dt;m.position.z+=vz*dt;m.rotation.x+=dt*9;if(m.position.y<.08&&vy<0){m.position.y=.08;vy*=-.32;vz*=.5;don++;if(don===1)sesDus();if(don>1)m.rotation.x=PI/2;}});
  for(let i=0;i<qn(14);i++)PA.emit(e.x+R(-.25,.25),.45,e.z+R(-.12,.12),R(-.5,.5),R(1.2,2.6),R(-.3,.5),R(.5,1),R(.04,.09),[1,.72,.28],3,1,0);}
 function sesDus(){try{if(typeof playS==='function'&&SMP.metalP)playS('metalP',.35,.8);}catch(e){}}
 /* ---------- yerdeki eşya ---------- */
 const CE=0x7d7870,CK=0x47433e,DR=0x3a2818,AL=0xc89a3c;
 const BIC={
  kilic:a=>[[a.b,0,.05,.22,.085,.03,.8,CE],[a.k4,0,.05,.68,.06,.16,.021,CE,PI/2],[a.b,0,.068,.2,.02,.012,.7,CK],[a.b,0,.05,-.2,.34,.06,.07,AL],[a.c,0,.05,-.34,.028,.24,.028,DR,PI/2],[a.o,0,.05,-.49,.05,.05,.05,AL]],
  asa:a=>[[a.c,0,.05,-.05,.026,1.15,.026,DR,PI/2],[a.t,0,.08,.6,.13,.13,.2,AL,PI/2],[a.o,0,.09,.6,.075,.075,.11,0xffffff],[a.k,0,.05,-.66,.03,.1,.03,CK,-PI/2],[a.c,0,.05,.1,.034,.18,.034,AL,PI/2]],
  helm:a=>[[a.y2,0,.12,0,.2,.26,.23,CE],[a.c,0,.08,0,.205,.13,.235,CK],[a.b,0,.14,.225,.035,.22,.03,AL],[a.b,0,.17,.222,.26,.035,.03,0x0c0a09],[a.b,0,.36,-.02,.03,.1,.34,AL]],
  armor:a=>[[a.b,0,.12,0,.42,.16,.5,CK],[a.s,-.1,.18,.05,.13,.09,.17,CE],[a.s,.1,.18,.05,.13,.09,.17,CE],[a.s,-.27,.15,.17,.12,.1,.11,CE],[a.s,.27,.15,.17,.12,.1,.11,CE],[a.b,0,.2,-.17,.38,.05,.07,AL],[a.b,0,.2,.05,.03,.1,.36,AL]],
  boots:a=>[-1,1].flatMap(x=>[[a.c,x*.12,.2,-.06,.075,.36,.085,DR],[a.b,x*.12,.05,.03,.14,.1,.3,CK],[a.s,x*.12,.06,.17,.07,.06,.08,CE],[a.c,x*.12,.37,-.06,.088,.05,.098,AL]]),
  gloves:a=>[-1,1].flatMap(x=>[[a.k,x*.14,.08,-.1,.1,.26,.08,CE,PI/2],[a.b,x*.14,.08,.1,.15,.08,.17,CK],[a.b,x*.14,.07,.23,.13,.06,.12,DR],[a.b,x*.05,.07,.1,.05,.05,.12,DR],[a.b,x*.14,.125,.1,.13,.02,.04,AL]]),
  belt:a=>[[a.t,0,.05,0,.27,.2,.5,DR,PI/2],[a.b,0,.07,.21,.17,.12,.05,AL],[a.b,0,.07,.235,.09,.06,.02,0x120e0a],[a.b,.2,.06,.14,.08,.11,.07,CK,0,0,.7]],
  ring:a=>[[a.t,0,.17,0,.13,.13,.2,AL,.35],[a.o,0,.33,-.05,.07,.085,.07,0xffffff,.35]],
  amulet:a=>[[a.t,0,.03,-.08,.21,.25,.12,AL,PI/2],[a.o,0,.07,.24,.09,.05,.12,0xffffff],[a.t,0,.05,.24,.1,.13,.18,AL,PI/2]],
  tas:a=>[[a.o,0,.17,0,.12,.18,.12,0xffffff],[a.o,.09,.09,.06,.06,.1,.06,0xd8d8d8,.3,-.4]],
  parsomen:a=>[[a.c,0,.07,0,.06,.4,.06,0xb8a47c,0,PI/2],[a.c,-.21,.07,0,.075,.04,.075,DR,0,PI/2],[a.c,.21,.07,0,.075,.04,.075,DR,0,PI/2],[a.c,0,.07,0,.066,.05,.066,0xffffff,0,PI/2]]};
 const MR={};const eMat=(c)=>MR[c]||(MR[c]=new THREE.MeshLambertMaterial({vertexColors:true,color:new THREE.Color(0xffffff).lerp(new THREE.Color(c),.5),emissive:new THREE.Color(c).multiplyScalar(.2)}));
 const bicim=it=>it.kind==='waystone'?'parsomen':it.kind!=='gear'?'tas':it.slot==='weapon'?((it.cls||(baseOf(it.base)||{}).cls)==='cadi'?'asa':'kilic'):/^ring/.test(it.slot)?'ring':BIC[it.slot]?it.slot:'tas';
 function esya(o){const b=o.g&&o.g.children[0];o.y991=1;if(!b||!b.isMesh||b.geometry!==RG.box)return;const it=o.it,c=it.kind==='support'?0x5fe0c8:it.kind==='charm'?0x9fe8ff:it.kind==='waystone'?0xb0c8d8:RCOL[it.rar]||0xc8c0b0,k=bicim(it);
  b.geometry=yap('e_'+k,BIC[k]);b.material=eMat(c);const s=(it.rar>=3?1.35:it.rar>=1?1.2:1.05)*(k==='kilic'||k==='asa'?.82:1);b.scale.setScalar(s);b.position.y=.02;S.es++;}
 /* ---------- kan kurur ---------- */
 let kanT=null;const KU=[1,1,1];function kuru(){if(typeof FX13==='undefined'||!FX13.dec.length)return;if(!kanT)kanT=new Set([0,1,2,3].map(i=>{try{return fxt13('blood',i);}catch(e){return null;}}));
  for(const d of FX13.dec){const m=d.d.material;if(!kanT.has(m.map))continue;if(d.t0===undefined)d.t0=d.t;const y=Math.min(1,(d.t0-d.t)/14);m.color.setRGB(KU[0]-.42*y,1-.5*y,1-.55*y);}}
 /* ---------- kat özeti ---------- */
 const mah=z=>!!(z&&z.kind==='dungeon'&&z.floor&&!z.train&&!z.pvp);
 const idler=()=>{const s=new Set();for(const i of P.inv)if(i&&i.kind==='gear')s.add(i.id);for(const k in P.eq)if(P.eq[k])s.add(P.eq[k].id);return s;};
 function basla(z){S.K=mah(z)?{z,f:z.floor,t:0,ol:0,mx:0,mk:'',kr:0,id:idler(),p:P}:null;}
 if(AK){ON.add('hit',(e,s,d,c)=>{const K=S.K;if(K&&d>K.mx&&!e.dummy10){K.mx=d;K.kr=!!c;}},0,'ozet991');ON.add('kill',()=>{if(S.K)S.K.ol++;},0,'ozet991');}
 function bitir(K){if(!K||K.p!==P||K.t<20||K.ol<3||P.dead)return;const Y=[];for(const i of P.inv.concat(Object.values(P.eq)))if(i&&i.kind==='gear'&&!K.id.has(i.id)&&!Y.includes(i))Y.push(i);Y.sort((a,b)=>b.rar-a.rar);goster(K,Y);}
 const sure=t=>{t=Math.round(t);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
 function goster(K,Y){if(!S.el){S.el=document.createElement('div');S.el.id='ozet991';S.el.setAttribute('role','status');document.body.appendChild(S.el);}
  const n=Y.length,L=Y.slice(0,4).map(i=>`<li class="${rarCls(i)}"><i></i>${esc(i.unid?T('Tanımsız eşya','Unidentified item'):LANG12==='en'?trItemName12(i.n||i.name||labelText(i)):labelText(i))}</li>`).join('');
  const ic=`<header><small>${T('Kat tamamlandı','Floor cleared')}</small><b>${T(K.f+'. kat','Floor '+K.f)}</b></header><dl><div><dt>${T('Süre','Time')}</dt><dd>${sure(K.t)}</dd></div><div><dt>${T('En sert vuruş','Best hit')}</dt><dd class="${K.kr?'kr':''}">${Math.round(K.mx).toLocaleString()}</dd></div><div><dt>${T('Düşen düşman','Slain')}</dt><dd>${K.ol}</dd></div><div><dt>${T('Bulunan eşya','Found')}</dt><dd>${n}</dd></div></dl>${n?`<ul>${L}${n>4?`<li class="dv">+${n-4}</li>`:''}</ul>`:''}`;
  /* 1155: özet üstteki simgeye gider; şerit kapalıysa eski kart */if(typeof SERIT1155!=='undefined'&&SERIT1155.ozet(ic))return;
  S.el.innerHTML=ic;S.oz=6.5;S.el.classList.add('on');}
 if(AK)XTICK.push(dt=>{if(S.oz!=null&&MODE==='play'){if(typeof AKICI754==='undefined'||!AKICI754.S.on)S.oz-=dt;if(S.oz<=0){S.oz=null;S.el.classList.remove('on');}}
  if(MODE!=='play'||!P||!Z||S.err>4)return;if(S.z!==Z){const K=S.K;S.z=Z;S.L=null;try{bitir(K);}catch(e){S.err++;console.warn('991 özet',e);}basla(Z);S.t=0;}
  if(S.K&&!P.dead)S.K.t+=dt;if((S.t-=dt)>0)return;S.t=.12;S.sn=(S.sn+1)%8;
  try{const Y=Z.ground;if(Y)for(let i=Y.length-1;i>=0;i--){const o=Y[i];if(o.kind==='item'&&!o.y991)esya(o);}
   if(!S.L||S.sn===0||S.il!==Z.inter.length){S.il=Z.inter.length;S.L=S.L||[];for(const i of Z.inter)if(i.g&&i.g.userData.lid&&!i.g.userData.s991)S.L.push(sandik(i));kuru();}
   for(const o of S.L)if(o.a===0&&(o.it.used||o.g.userData.lid.rotation.x<-.05)){o.a=1;kilitDus(o);}}catch(e){S.err++;console.warn('991',e);}});
 /* ---------- ses: adımda zırh ya da kumaş, vuruşta düşmanın malzemesi; oda büyüdükçe yankıya daha çok gider ---------- */
 let gur=null;function ses(f,q,d,g,tip){const c=AU.ctx;if(!gur||gur.c!==c){const b=c.createBuffer(1,c.sampleRate*.25,c.sampleRate),y=b.getChannelData(0);for(let i=0;i<y.length;i++)y[i]=Math.random()*2-1;gur={c,b};}
  const s=c.createBufferSource(),b=c.createBiquadFilter(),a=c.createGain(),t=c.currentTime;s.buffer=gur.b;s.loop=true;b.type=tip||'bandpass';b.frequency.value=f*(.9+Math.random()*.2);b.Q.value=q;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.004);a.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b);b.connect(a);a.connect(AU.sfx10||AU.m);const Y=typeof SES737!=='undefined'&&SES737.S&&SES737.S.gir;if(Y&&Z.kind==='dungeon')a.connect(Y);s.start(t,Math.random()*.1);s.stop(t+d+.02);s.onended=()=>{try{a.disconnect();}catch(e){}};}
 const sesli=()=>AK&&AU.ctx&&AU.ctx.state==='running'&&SET.sound&&SET.sfxVol!==0&&P&&!P.dead;let adim=0,sonV=0;
 if(AK&&typeof stepSnd7==='function'){const _s=stepSnd7;stepSnd7=function(){const r=_s.apply(this,arguments);try{if(sesli()){adim++;const z=P.eq.armor,ag=z?Math.min(1,.55+(z.rar||0)*.09):.4;if(P.cls==='sovalye'){ses(3300,7,.07,.05*ag);if(adim&1)ses(5200,12,.10,.028*ag);}else if(P.cls==='cadi')ses(1500,.8,.16,.022);}}catch(e){}return r;};}
 if(AK)ON.add('hit',(e,s,d,c)=>{const t=performance.now();if(t-sonV<110||!sesli())return;sonV=t;const r=e.d&&e.d.rig,g=c?1.35:1;if(r==='skel'){ses(1900,5,.05,.10*g);ses(2900,9,.08,.05*g);}else if(r==='golem'){ses(240,1.2,.16,.20*g);ses(1100,2,.07,.06*g);}else if(r==='wraith')ses(900,.6,.22,.045*g);else if(e.d&&e.d.helm){ses(2600,14,.16,.09*g);ses(4100,18,.2,.045*g);}else ses(320,1,.09,.15*g,'lowpass');},-5,'ses991');
 return{AK,S,goster,bicim,BIC,G,kuru};
})();
