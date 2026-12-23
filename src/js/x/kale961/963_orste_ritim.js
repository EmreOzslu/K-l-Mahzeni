/* 963 · Örste ritim: Demirhane'deki örste eşyanı kendin döversin. Notalar soldaki kor çizgiye gelince vur; çekiç de vuruştan önce kalkar, yani ses kapalıyken de gözle çalınır.
   Üç ezgi üç ayrı iz bırakır (Ağır Dövüş, Koşan Çekiç, Aksak Ağıt). Her vuruş eşyanın yüzünde bir nokta olur ve orada kalır; hepsi kusursuzsa iz altın olur ve dövenin adını taşır.
   Eşya başına tek iz: daha iyisi eskisinin yerine geçer, daha kötüsü hiçbir şeyi bozmaz. Eşya zarar görmez, yalnız ücret gider (Tavlama ile aynı ölçü).
   Kayıt: eşyanın üstünde iz963={r,l,k,v,p,a}; el alışkanlığı SET.ors963. Kare işi yalnız örs açıkken. Kapatma: ?c963=0 */
const ORS963=(()=>{
 const T=KB961.T,AK=acik710(963),EZ={
  agir:{n:T('Ağır Dövüş','The Heavy Beat'),d:T('Yavaş ve sert. Güç ya da can bırakır.','Slow and hard. Leaves strength or life.'),bpm:84,p:'x.x.x.x.x.xxx...x.x.x.x.x.xxx...x.x.x.x'},
  kosan:{n:T('Koşan Çekiç','The Running Hammer'),d:T('Hızlı ve düz. Çeviklik ya da iyileşme bırakır.','Quick and even. Leaves speed or recovery.'),bpm:116,p:'x.x.xxx.x.x.xxx.xxx.x.x.x.x.xxx.'},
  aksak:{n:T('Aksak Ağıt','The Limping Dirge'),d:T('Ayağı topal. Kritik ya da direnç bırakır.','It walks with a limp. Leaves criticals or resistance.'),bpm:98,p:'x..x..x.x..x..x.x..x.xx.x..x..x.x..x.xx.'}};
 for(const k in EZ){const e=EZ[k],b=30/e.bpm;e.L=[];for(let i=0;i<e.p.length;i++)if(e.p[i]==='x')e.L.push(i*b);e.L=e.L.slice(0,18);}
 const SV=[.45,.7,.9],ROM=['','I','II','III'],KUS=.075,IYI=.155;
 const ucret=it=>({gold:60+it.il*9,demir:3});
 const buyu=it=>it.m==='wand'||it.m==='staff'||it.cls==='cadi'||it.cls==='rahip';
 function etki(it,r,l,kus){const s=it.slot,t=tierM(it.il),i=l-1,c=kus?1.25:1;let k,v;
  if(s==='weapon'||s==='gloves'){if(r==='agir'){k=buyu(it)?'spellP':'physP';v=[5,8,12][i];}else if(r==='kosan'){k=buyu(it)&&s==='weapon'?'cspd':'aspd';v=[3,4,6][i];}else{k='critM';v=[7,11,16][i];}}
  else if(['ring','amulet'].includes(s)){if(r==='agir'){k='life';v=[8,13,20][i]*t;}else if(r==='kosan'){k='regen';v=[.6,1,1.6][i]*t;}else{k='crit';v=[.6,1,1.6][i];}}
  else{if(r==='agir'){k='life';v=[8,13,20][i]*t;}else if(r==='kosan'){if(s==='boots'){k='move';v=[2,3,5][i];}else{k='regen';v=[.6,1,1.6][i]*t;}}else{k='allRes';v=[3,4,6][i];}}
  v*=c;return{k,v:v<10?Math.round(v*10)/10:Math.round(v)};}
 const deger=z=>z?z.l+(z.p&&!/[012]/.test(z.p)?1:0):0;
 /* kalıcı iz: sayı, ipucu */
 XSTAT.push(add=>{if(!AK)return;for(const sl of EQS){const it=P.eq[sl];if(it&&it.iz963&&!it.unid)add(it.iz963.k,it.iz963.v);}});
 const nokta=p=>`<span class="n963" aria-hidden="true">${String(p||'').split('').map(c=>`<i class="v${c}"></i>`).join('')}</span>`;
 const izHTML=z=>{const k=deger(z)===4;return `<div class="iz963${k?' kus':''}"><b>${k?T('Kusursuz örs izi','Flawless anvil mark'):T('Örs izi','Anvil mark')+' '+ROM[z.l]}</b> · ${esc(modText(z.k,z.v))}${nokta(z.p)}${k?`<small>${T('Döven','Struck by')}: ${esc(z.a||'')}</small>`:''}</div>`;};
 if(AK){const _t=tipHTML;tipHTML=function(it){const h=_t.apply(this,arguments);return it&&it.iz963&&!it.unid?h+izHTML(it.iz963):h;};}
 /* ---------- panel ---------- */
 const U={id:null,r:'agir'};
 const L0=()=>[...EQS.map(s=>P.eq[s]),...P.inv].filter(i=>i&&i.kind==='gear'&&!i.unid);
 XP.ors963={get t(){return T('Örs','The Anvil');},html(){const L=L0();if(!L.length)return `<p class="xnote">${T('Dövecek tanımlı bir eşyan yok.','You have no identified gear to work.')}</p>`;let it=L.find(i=>i.id==U.id);if(!it){it=L[0];U.id=it.id;}const c=ucret(it),ok=P.gold>=c.gold&&(P.mats.demir||0)>=c.demir;
   return `<div class="o963"><div class="o963l"><div class="grid">${L.slice(0,60).map(i=>`<span class="o963c${i.iz963?' iz':''}">${cellHTML(i,`data-ors="${i.id}"`,i===it)}</span>`).join('')}</div></div><div class="o963r"><h3 class="${rarCls(it)}">${esc(it.name)}</h3>${it.iz963?izHTML(it.iz963):`<p>${T('Üstünde henüz iz yok.','It bears no mark yet.')}</p>`}
    <div class="o963e">${Object.keys(EZ).map(k=>{const e=etki(it,k,3);return `<button type="button" class="xwo${U.r===k?' on':''}" data-ez="${k}"><b>${EZ[k].n}</b><small>${EZ[k].d}</small><span class="o9m">${T('en çok','up to')} ${esc(modText(e.k,e.v))}</span></button>`;}).join('')}</div>
    <div class="o963g"><button type="button" class="btn pri" data-orsgo ${ok?'':'disabled'}>${T('Çekici al','Take the hammer')}</button><span>${c.gold} ${T('altın','gold')} · ${c.demir} ${T('demir','iron')}</span></div><small class="o963n">${T('Eşya zarar görmez. Daha iyi bir iz eskisinin yerine geçer.','The item is never harmed. A better mark replaces the old one.')}</small></div></div>`;},
  bind(B){B.querySelectorAll('[data-ors]').forEach(b=>b.onclick=()=>{U.id=b.dataset.ors;sfx('ui_tab');const s=B.querySelector('.o963l'),y=s?s.scrollTop:0;renderPanel();const q=document.querySelector('.o963l');if(q)q.scrollTop=y;});B.querySelectorAll('[data-ez]').forEach(b=>b.onclick=()=>{U.r=b.dataset.ez;sfx('ui_tab');renderPanel();});const g=B.querySelector('[data-orsgo]');if(g)g.onclick=()=>{const it=L0().find(i=>i.id==U.id);if(it)basla(it,U.r);};}};
 try{MUHUR780.PAN['x:ors963']='ors';MUHUR780.TUR.ors963='ors';}catch(e){}
 /* ---------- çalış ---------- */
 const S={on:0,it:null,ez:null,i:0,h:[],t0:0,t:0,isi:.5,cek:0,vz:-9,son:'',sont:-9,er:[],raf:0,C:null,X:null,p:null,bit:0,padp:false};
 const KV=48,KI=new Float32Array(KV*5);let ki=0;/* kıvılcım: x,y,vx,vy,ömür */
 const vakit=()=>S.saat!=null?S.saat:performance.now()/1000;/* saat: sınama için */
 function basla(it,r){const c=ucret(it);if(S.on||!it||it.unid||!EZ[r]||P.gold<c.gold||(P.mats.demir||0)<c.demir)return false;P.gold-=c.gold;P.mats.demir-=c.demir;SS25.sp=(SS25.sp||0)+c.gold;closePanel();S.on=1;S.it=it;S.r=r;S.ez=EZ[r];S.h=S.ez.L.map(()=>-1);S.i=0;S.isi=.55;S.er.length=0;S.bit=0;S.cek=0;S.vz=-9;S.son='';S.sont=-9;S.dent=[];S.metro=0;KI.fill(0);
  const E=KB961.katman('ors963',`<canvas></canvas><div class="o9h"><b>${esc(it.name)}</b><small>${S.ez.n}</small></div><p class="o9p">${T('Nota kor çizgiye gelince vur','Strike as each mark meets the ember line')} · ${MOBILE?T('dokun','tap'):T('Boşluk ya da tık','Space or click')}</p><button type="button" class="btn o9x" data-kapat961>${T('Bırak','Leave')}</button>`,{vur:()=>vur(),kapat:()=>kapat()});
  S.C=E.querySelector('canvas');S.X=S.C.getContext('2d');S.ipucu=E.querySelector('.o9p');const sl=it.slot==='weapon'?'silah':{helm:'migfer',armor:'zirh',gloves:'eldiven',boots:'cizme',belt:'kemer',amulet:'kolye',ring:'yuzuk'}[it.slot]||'yuzuk';try{S.p=new Path2D(DAMGA781[sl][0]);}catch(e){S.p=null;}boy();S.t0=vakit()+2.4;don();return true;}
 function boy(){const d=Math.min(2,devicePixelRatio||1);S.W=innerWidth;S.H=innerHeight;S.C.width=S.W*d;S.C.height=S.H*d;S.C.style.width=S.W+'px';S.C.style.height=S.H+'px';S.X.setTransform(d,0,0,d,0,0);}
 function don(){if(!S.on)return;S.raf=requestAnimationFrame(()=>{don();kare(vakit()-S.t0);});}
 const kay=()=>Math.max(-.09,Math.min(.09,+SET.ors963||0));
 function vur(){if(!S.on||S.bit)return;const t=vakit()-S.t0;S.vz=S.t=t;const L=S.ez.L;let bi=-1,bd=IYI;for(let i=S.i;i<L.length&&L[i]<t+.3;i++){if(S.h[i]>=0)continue;const d=Math.abs(t-kay()-L[i]);if(d<bd){bd=d;bi=i;}}
  if(bi<0){if(t>-.4){S.isi=Math.max(.1,S.isi-.12);yargi(T('Boş','Empty'),0);KB961.ses(()=>nz(.05,900,.1,2));S.bos=(S.bos||0)+1;}return;}
  const d=t-L[bi],k=bd<=KUS;S.er.push(d);S.h[bi]=k?3:2;S.isi=Math.min(1,S.isi+(k?.09:.03));S.dent.push([bi/(L.length-1),k]);yargi(k?T('Kusursuz','Flawless'):T('İyi','Good'),k?2:1);hap(k?18:9);if(k)shake(.05);sac(k?14:6);
  KB961.ses(()=>{const f=k?[1568,1760,1976,2093,2349][bi%5]:1244;tone(f,.34,'triangle',k?.09:.05,f*.985,0,1);tone(f*2.76,.16,'sine',k?.04:.02,null,0,1);nz(.05,4200,k?.16:.08,2);tone(130,.1,'sine',.22,60);});}
 function yargi(m,r){S.son=m;S.sr=r;S.sont=S.t;}
 function sac(n){for(let i=0;i<n;i++){const o=ki*5;ki=(ki+1)%KV;KI[o]=0;KI[o+1]=0;KI[o+2]=(Math.random()-.5)*560;KI[o+3]=-120-Math.random()*380;KI[o+4]=.35+Math.random()*.4;}}
 function kare(t){if(!S.on)return;const dt=Math.max(0,Math.min(.05,t-S.t));S.t=t;const L=S.ez.L,N=L.length;
  const h=!!(INP.pad&&INP.hold[0]);if(h&&!S.padp)vur();S.padp=h;
  while(S.i<N&&(S.h[S.i]>=0||t>L[S.i]+IYI+.02)){if(S.h[S.i]<0){S.h[S.i]=0;S.isi=Math.max(.1,S.isi-.1);yargi(T('Kaçtı','Missed'),0);}S.i++;}
  /* körük: her çeyrekte alçak bir nefes; sesle de sayılsın */const q=60/S.ez.bpm;if(t>-q*4&&t>=S.metro-.001){S.metro=Math.ceil((t+.01)/q)*q;KB961.ses(()=>tone(t<0?196:98,.07,'sine',t<0?.12:.09,t<0?180:70));}
  S.isi=Math.max(.12,S.isi-dt*.035);if(!S.bit&&S.i>=N&&t>L[N-1]+.8){S.bit=1;son();}
  ciz(t,dt);}
 function ciz(t,dt){const X=S.X,W=S.W,H=S.H,L=S.ez.L,cx=W/2,az=H*.50,k=Math.min(W/900,H/520),q=60/S.ez.bpm;X.clearRect(0,0,W,H);
  let g=X.createRadialGradient(cx,az,20,cx,az,Math.max(W,H)*.62);g.addColorStop(0,`rgba(${70+60*S.isi|0},${30+18*S.isi|0},14,.90)`);g.addColorStop(1,'rgba(9,7,6,.95)');X.fillStyle=g;X.fillRect(0,0,W,H);
  X.save();X.translate(cx,az);X.scale(k,k);
  /* örs */X.fillStyle='#1b1714';X.beginPath();X.moveTo(-190,34);X.lineTo(-118,28);X.lineTo(150,28);X.lineTo(150,66);X.lineTo(66,74);X.lineTo(46,118);X.lineTo(104,150);X.lineTo(104,176);X.lineTo(-104,176);X.lineTo(-104,150);X.lineTo(-46,118);X.lineTo(-62,76);X.quadraticCurveTo(-150,70,-190,34);X.fill();X.fillStyle=`rgba(255,${130+60*S.isi|0},70,${.18+.3*S.isi})`;X.fillRect(-118,27,268,4);X.fillStyle='rgba(255,170,90,.10)';X.fillRect(-104,150,208,2);
  /* eşya: ısındıkça açılır, vuruş yerleri yüzünde kalır */
  if(S.p){const yz=(t-S.vz)<.09?3:0;X.save();if(S.it.slot==='weapon'){X.translate(92,-86+yz);X.rotate(1.5708);X.scale(4.3,6.2);X.translate(6,0);}else{X.translate(-74,-116+yz);X.scale(4.65,4.65);}const a=X.createLinearGradient(0,0,0,32),i=S.isi;a.addColorStop(0,`rgb(${150+105*i|0},${60+130*i|0},${36+60*i*i|0})`);a.addColorStop(1,`rgb(${110+140*i|0},${40+80*i|0},24)`);X.shadowColor=`rgba(255,120,40,${.35+.5*i})`;X.shadowBlur=26;X.fillStyle=a;X.fill(S.p);X.shadowBlur=0;X.clip(S.p);for(const[d,ku]of S.dent){X.fillStyle=ku?'rgba(255,240,190,.95)':'rgba(60,20,8,.55)';X.beginPath();const w=S.it.slot==='weapon';X.arc(w?16+Math.sin(d*19)*1.6:4+d*24,w?3+d*17:16+Math.sin(d*19)*8,ku?(w?.7:1.05):(w?.55:.8),0,7);X.fill();}X.restore();}
  /* çekiç: sıradaki vuruştan önce kalkar */
  {const n=L[S.i]!=null?L[S.i]:1e9,b=n-t,vv=t-S.vz;let a=.42+.6*Math.max(0,1-Math.abs(b-.16)/.34);if(vv<.16)a=vv<.05?0:(vv-.05)/.11*.42;const ey=S.it.slot==='weapon'?-52:-118;X.save();X.translate(214,ey);X.rotate(a);X.fillStyle='#4a3322';X.fillRect(-196,-8,210,15);X.fillStyle='#5d5650';X.fillRect(-232,-38,50,76);X.fillStyle='#8b8278';X.fillRect(-232,24,50,14);X.restore();}
  X.globalCompositeOperation='lighter';for(let j=0;j<KV;j++){const o=j*5;if(KI[o+4]<=0)continue;KI[o+4]-=dt;KI[o]+=KI[o+2]*dt;KI[o+1]+=KI[o+3]*dt;KI[o+3]+=900*dt;X.strokeStyle=`rgba(255,${150+60*KI[o+4]|0},70,${Math.min(1,KI[o+4]*3)})`;X.lineWidth=2.4;X.beginPath();X.moveTo(KI[o],KI[o+1]);X.lineTo(KI[o]-KI[o+2]*.02,KI[o+1]-KI[o+3]*.02);X.stroke();}X.globalCompositeOperation='source-over';X.restore();
  /* yol: notalar sağdan gelir */
  const y=H*.84,x0=W*.24,hz=Math.max(230,W*.30),R1=Math.max(13,17*k);X.fillStyle='rgba(12,9,7,.82)';X.fillRect(0,y-R1*1.9,W,R1*3.8);X.fillStyle='#5a4935';X.fillRect(0,y-R1*1.9,W,1);X.fillRect(0,y+R1*1.9,W,1);
  X.fillStyle='rgba(140,115,75,.28)';for(let z=Math.ceil(t/q)*q;x0+(z-t)*hz<W;z+=q)X.fillRect(x0+(z-t)*hz,y-R1*1.9,1,R1*3.8);
  const vz=Math.max(0,1-(t-S.vz)/.16);X.fillStyle=`rgba(255,130,56,${.16+.4*vz})`;X.fillRect(x0-KUS*hz,y-R1*1.9,KUS*2*hz,R1*3.8);X.fillStyle='#ff9a4a';X.fillRect(x0-1.5,y-R1*2.4,3,R1*4.8);
  for(let i=0;i<L.length;i++){const x=x0+(L[i]-t)*hz;if(x<-30||x>W+30)continue;const v=S.h[i];let r=R1;if(v>=2){const e=(t-L[i])/.25;if(e>1)continue;X.globalAlpha=1-e;r*=1+e;}else if(v===0)X.globalAlpha=.35;X.fillStyle=v===0?'#4a3a30':v===3?'#fff0c8':'#e8b468';X.beginPath();X.moveTo(x,y-r);X.lineTo(x+r*.8,y);X.lineTo(x,y+r);X.lineTo(x-r*.8,y);X.fill();X.globalAlpha=1;}
  /* söz ve sayaç */
  const e=t-S.sont;if(e<.5&&S.son){X.globalAlpha=1-e/.5;X.fillStyle=['#b08a78','#e8cf9c','#fff0c0'][S.sr];X.font=`700 ${Math.round(26*Math.max(.8,k))}px Cinzel,serif`;X.textAlign='center';X.fillText(S.son,cx,az-150*k-e*22);X.globalAlpha=1;}
  if(t<0){X.fillStyle='#f0dfbd';X.font=`700 ${Math.round(54*Math.max(.7,k))}px Cinzel,serif`;X.textAlign='center';const n=Math.ceil(-t/q);if(n<=3)X.fillText(String(n),cx,az-150*k);}}
 function sonuc(){const N=S.h.length,p=S.h.filter(x=>x===3).length,g=S.h.filter(x=>x===2).length,b=Math.min(4,S.bos||0),q=(p+g*.5-b*.35)/N;let l=0;for(const s of SV)if(q>=s)l++;return{p,g,N,l,kus:p===N&&!b};}
 function son(){const r=sonuc(),it=S.it,o=it.iz963;S.bos=0;/* el alışkanlığı: ekran ve ses gecikmesi */if(S.er.length>5){const m=S.er.slice().sort((a,b)=>a-b)[S.er.length>>1];SET.ors963=Math.max(-.09,Math.min(.09,kay()*.6+m*.4));try{saveSet();}catch(e){}}
  let h='',yeni=null;if(r.l){const e=etki(it,S.r,r.l,r.kus);yeni={r:S.r,l:r.l,k:e.k,v:e.v,p:S.h.join('')};if(r.kus)yeni.a=P.name||'';}
  if(yeni&&(deger(yeni)>deger(o)||deger(yeni)===deger(o)&&o.r!==yeni.r||deger(yeni)===deger(o)&&yeni.p>o.p)){it.iz963=yeni;delete it._k;calcStats();save();sfx(r.kus?'unique':'rare');if(r.kus){stat('ors963');}h=`<h3>${r.kus?T('Kusursuz','Flawless'):T('İz bıraktın','You left a mark')}</h3>${izHTML(yeni)}`;}
  else if(yeni)h=`<h3>${T('Eski iz daha iyi','The old mark is better')}</h3>${izHTML(o)}`;else h=`<h3>${T('Demir tutmadı','The iron did not take')}</h3><p>${T('Bu kez iz kalmadı. Eşya olduğu gibi.','No mark this time. The item is as it was.')}</p>`;
  const c=ucret(it),ok=P.gold>=c.gold&&(P.mats.demir||0)>=c.demir,E=KB961.K.el;if(!E)return;const d=document.createElement('div');d.className='o9c';d.dataset.serbest961='1';d.innerHTML=`${h}<small>${r.p} ${T('kusursuz','flawless')} · ${r.g} ${T('iyi','good')} · ${r.N-r.p-r.g} ${T('kaçan','missed')}</small><div class="row"><button type="button" class="btn" data-o="k">${T('Kapat','Close')}</button><button type="button" class="btn pri" data-o="b" ${ok?'':'disabled'}>${T('Bir daha','Again')} · ${PARA728.yaz(c.gold)}</button></div>`;E.appendChild(d);
  d.querySelector('[data-o="k"]').onclick=()=>kapat();d.querySelector('[data-o="b"]').onclick=()=>{const i=S.it,z=S.r;kapat();basla(i,z);};}
 function kapat(){if(!S.on)return;S.on=0;cancelAnimationFrame(S.raf);KB961.katmanKapat();S.C=S.X=null;}
 addEventListener('resize',()=>{if(S.on&&S.C)boy();});
 /* ---------- örsün başı ---------- */
 if(AK){let t=1.5;XTICK.push(dt=>{if((t-=dt||.016)>0)return;t=2;const z=TOWN;if(!P||Z!==z||!z.k21||z.ors963)return;const b=KB21.find(q=>q.id==='demir'),a=b&&b.furn.find(f=>f[0]==='anvil');if(!a)return;z.ors963=1;z.inter.push({kind:'ors963',x:a[1]-.2,z:a[2]+1.0,r:1.5,g:null,label:T('Örs · kendin döv','The Anvil · forge it yourself'),act(){sfx('ui_open');openX('ors963');}});});
  /* demircinin Tavlama sekmesinden de geçilir */
  const _n=npcHTML;npcHTML=function(){const h=_n.apply(this,arguments);return NPCK==='smith'&&PTAB==='temper'?`<div class="row o963b"><button type="button" class="btn" data-ors963="1">${T('Örste kendin döv','Forge it yourself at the anvil')}</button></div>`+h:h;};
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-ors963]'))openX('ors963');});}
 return{S,EZ,basla,vur,kare,etki,sonuc,son,kapat,ucret,deger,izHTML,vakit};
})();
