/* 1103c · Ölü Defteri, Yıl 7 sayfası. Kuyu başında boş bir levha durur; defter oradan açılır. Beş sütun beş ağızdır, satırlar aynı sorulardır; hiçbir satırda iki cevap aynı çıkmaz.
   Üçü dinlenince birinin altına mühür basılabilir. Basılınca öbür dört sütun silinir, levha yazılır, o dört kişi kendi anlattığını hatırlamaz.
   Kasabada tek ağ (levha), yeni ışık yok; işaretli (k21) nesnedir. */
const DEF1103=(()=>{
 const K=KAPAK1103,T2=K.T2,S={sec:null,on:0,z:null,m:null,im:null,ya:-1};
 const nerede=k=>{const o=HK29.by&&HK29.by[K.anlatan(k)];return o&&o.vis&&Z===TOWN?T2(`${Math.round(Math.hypot(o.x-P.x,o.z-P.z))} adım ötede`,`${Math.round(Math.hypot(o.x-P.x,o.z-P.z))} paces away`):T2('kalede','in the keep');};
 const satir=(k,i)=>{const r=K.rec().g[k];if(!r)return '<i>…</i>';if(i>2&&!r.includes(i-3))return `<i>${T2('görmedin','unseen')}</i>`;return T2(...K.A[k].f[i]);};
 function sutun(k,y){const a=K.A[k],d=K.dinle(k),n=K.anlatan(k),as=n!==a.n;
  return `<section class="kp-s${d?'':' yok'}${y?' tek':''}"><header><b>${esc(a.n)}</b><small>${d?T2(...a.b):as?T2('Artık anlatamaz','Can no longer tell it'):nerede(k)}</small></header>
  ${d?`<dl>${K.FAD.map((f,i)=>`<dt>${T2(...f)}</dt><dd>${satir(k,i)}</dd>`).join('')}</dl>`:`<p>${as?T2('Asger ağzından ne aldıysa yazmış.','Asger wrote down what was said.'):T2('Yanına git, o geceyi sor.','Go and ask about that night.')}</p>`}
  <footer>${y?'':d?`<button type="button" class="btn${S.sec===k?' pri':''}" data-kp="sec" data-k="${k}"${K.yazar(k)?'':' disabled'}>${T2('Bunu yaz','Write this')}</button>`:as?`<button type="button" class="btn" data-kp="din" data-k="${k}">${T2('Asger’den dinle','Hear it from Asger')}</button>`:''}</footer></section>`;}
 function html(){if(!P)return '';if(!K.on())return `<div class="kp11"><p>${T2('Ortak oyunda defter kapalıdır.','The ledger is closed in shared play.')}</p></div>`;const r=K.rec(),n=K.say();
  if(r.y){const a=K.A[r.y];return `<div class="kp11"><h3>${T2('Yıl 7','Year 7')}</h3><p class="kp-y">${T2(...a.oz)}</p><div class="kp-g bir">${sutun(r.y,1)}</div><p class="kp-n">${T2(...a.et)}</p><p class="kp-n">${T2(n>1?`Sen ${n} ayrı gece gördün. Sayfada bir tane var.`:'Sayfada bir gece var.',n>1?`You saw ${n} different nights. The page holds one.`:'The page holds one night.')}</p></div>`;}
  const s=S.sec&&K.yazar(S.sec)?K.A[S.sec]:null;
  return `<div class="kp11"><p class="kp-u">${n<K.ES?T2(`Kapağın çatladığı gece. Sayfa boş; yazmak için en az ${K.ES} kişiyi dinle (${n}/5).`,`The night the lid cracked. The page is blank; hear at least ${K.ES} people before you write (${n}/5).`):T2('Beşi de o geceyi gördüğünü söylüyor. Hiçbir satır tutmuyor.','All five say they know that night. No line agrees with another.')}</p>
  <div class="kp-g">${K.SIRA.map(k=>sutun(k)).join('')}</div>
  ${s?`<div class="kp-o" role="status"><div><b>${T2(...s.b)}</b><p>${T2(...s.et)}</p></div><button type="button" class="btn pri" data-kp="yaz">${T2('Mührü bas. Silinmez.','Press the seal. It cannot be undone.')}</button></div>`:''}</div>`;}
 function bind(b){b.querySelectorAll('[data-kp]').forEach(e=>e.onclick=()=>{const w=e.dataset.kp,k=e.dataset.k;if(w==='sec'){S.sec=S.sec===k?null:k;sfx('ui_tab');renderPanel();const o=document.querySelector('#panel .kp-o');if(o)o.scrollIntoView({block:'nearest'});return;}if(w==='din'){closePanel();GECE1103.gir(k);return;}
   if(w==='yaz'&&S.sec&&K.yaz(S.sec)){sfx('stamp');sfx('thud');S.sec=null;renderPanel();levha();}});}
 const ac=()=>{if(K.AK){S.sec=null;sfx('ui_open');openX('kapak1103');}};
 /* ---------- levha: kuyu başında, yazılana kadar boş ---------- */
 function levhaG(y){const b=RG.box,A=[[b,0,.1,0,1.7,.2,.8,0x4c463c],[b,0,.95,-.06,1.35,1.6,.24,0x585249,-.09],[b,0,1.78,-.13,1.5,.14,.34,0x575046,-.09],[b,0,1.42,.075,.9,.05,.03,0x3a352d,-.09],[b,-.62,.95,.06,.06,1.45,.05,0x575046,-.09],[b,.62,.95,.06,.06,1.45,.05,0x575046,-.09]];
  if(y>=0){for(let i=0;i<5;i++)A.push([b,(i%2?-.04:.03),1.24-i*.13,.095-i*-.012,.86-((i*37)%5)*.09,.042,.02,0x241d15,-.09]);A.push([RG.cyl,.3,.5,.165,.13,.04,.13,0x7a2418,1.48]);}else A.push([b,-.1,.86,.115,.5,.02,.015,0x8a8172,-.09,.25],[b,.08,.8,.12,.42,.02,.015,0x8a8172,-.09,-.2]);/* kazınmış yer */return KIR718.paint(A);}
 function levha(){const z=TOWN;if(!z||!z.group||!K.on()){if(S.m&&S.m.parent)S.m.parent.remove(S.m);if(!K.on())S.z=null;return;}const y=K.rec().y?K.SIRA.indexOf(K.rec().y):-1;if(S.z===z&&S.ya===y&&S.m&&S.m.parent===z.group)return;
  if(S.m){if(S.m.parent)S.m.parent.remove(S.m);S.m.geometry.dispose();}if(S.im&&S.z){const i=S.z.inter.indexOf(S.im);if(i>=0)S.z.inter.splice(i,1);}const p=S.z===z&&S.p||CK1078.yer(z,37,34.5,2.4);if(!p)return;S.p=p;S.z=z;S.ya=y;
  const m=S.m=new THREE.Mesh(levhaG(y),KIR718.mt());m.position.set(p.x,0,p.z);m.rotation.y=-.25;m.name='levha1103';m.castShadow=!LOW;m.receiveShadow=true;m.userData.k21=1;m.userData.keep12=1;z.group.add(m);
  S.im={kind:'levha1103',x:p.x,z:p.z,r:1.9,g:null,label:y>=0?T2('Yıl 7 levhası','The Year 7 slab'):T2('Kazınmış levha · Yıl 7','A scraped slab · Year 7'),get hidden(){return !K.on();},act(){ac();}};z.inter.push(S.im);}
 if(K.AK){
  XP.kapak1103={get t(){return T2('Ölü Defteri','Ledger of the Dead');},html,bind};K.S.degis=levha;
  let t=1;XTICK.push(dt=>{if((t-=dt)>0)return;t=1.2;if(!P||Z!==TOWN)return;try{levha();}catch(e){K.S.err=String(e);console.warn('1103 levha',e);t=1e9;}});
  /* konuşma: anlatanın kartında o gece; sayfa dolduysa yalan değil, unutmuş */
  const _s=show29;show29=function(o){const r=_s.apply(this,arguments);try{const k=o&&K.on()&&K.SIRA.find(q=>K.A[q].n===o.n),N=HK29.el&&HK29.el.querySelector('nav');if(k&&N&&!N.querySelector('[data-kp1103]')){const y=K.rec().y;
   N.insertAdjacentHTML('afterbegin',`<button data-kp1103="${k}">${T2('Kapağın çatladığı gece','The night the lid cracked')}</button>`);N.querySelector('[data-kp1103]').onclick=e=>{e.stopPropagation();
    if(y){show29(o,y===k?T2(...K.A[k].oz)+' '+T2('Bunu bilmeyen mi var?','Who does not know that?'):T2(...K.A[k].red)+' '+T2(...K.A[y].oz));return;}
    show29(o,T2(...K.A[k].ac));const M=HK29.el.querySelector('nav'),b=M&&M.querySelector('[data-kp1103]');if(b){b.textContent=T2(K.dinle(k)?'Bir daha anlat':'Anlat, dinliyorum',K.dinle(k)?'Tell it again':'Tell me, I am listening');b.onclick=q=>{q.stopPropagation();close29();GECE1103.gir(k);};}};}}catch(e){console.warn('1103 kart',e);}return r;};
  try{MUHUR780.PAN['x:kapak1103']='defter';MUHUR780.TUR.levha1103='goz';}catch(e){}
 }
 return{S,ac,html,levha};
})();
