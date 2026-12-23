/* 952 · Feneri kıs (Emre'nin 15. seçimi). Işığını kısarsın; mahzen seni görmez, sen uyuyanların ensesine yürürsün.
   Kısık   Fener bir köz kadar kalır, dünya soğur. Habersiz düşmanın bakışı yere yelpaze gibi çizilir ve kısalır: önünde 9 değil 3,8 adım, yakında 3 değil 1,2.
           Yürüyüşün yavaşlar, ayak sesin duyulmaz. Beceri sesi yine duyulur.
   Ense    Habersiz düşmanın arkasına sokulunca başında hançer yanar. Vuruş tuşu (ya da etkileşim) onu tek darbede, sessizce indirir; yanındaki uyanmaz.
           Seçkinin canının yarısı gider, sersemler. Üst üste sessiz indirmeler sayılır: her biri biraz can, beşinci ve onuncu ganimet verir. Fark edilince sayı düşer.
   Parlat  En az bir nefes kısık kaldıktan sonra feneri açarsan parlar: beş adım içindekiler kör olup sersemler (12 sn'de bir).
   Bekçi, patron, çağrılan ve kaçkın eskisi gibi görür. Ortak fener ışığına (LANT) dokunmaz, yalnız kısıkken üst sınır koyar. Fenerli diyarda kısık fener yağ yakmaz.
   Tuş: Büyük harf (Caps Lock), kumandada sol çubuğa bas, dokunmatikte soldaki fener. Misafirde yalnız ışık kısılır. Kapatma: Ayarlar ya da ?c952=0 */
const FEN952=(()=>{
 const T=KSF950.T,on=()=>KSF950.acik(952);
 KSF950.ayar(952,['Feneri kısma','Dim the lantern'],['Işığını kısıp uyuyanlara arkadan yaklaşırsın.','Dim your light and slip up behind sleepers.']);
 const S={on:false,k:0,t:0,cd:0,hd:null,n:0,z:null,yel:null,al:0,tt:0,err:0,ip:0,b:null,vur:0,par:0};
 /* d800'ün 22. dörtlüsü: x kısıklık, y parlama */
 if(!KG800.off)KG800.ekle('son',`if(d800[22].x>.001){float q9=smoothstep(1.5,5.4,hd+n678(w6.xz*.8)*.9),l9=dot(c6,vec3(.3,.59,.11));vec3 s9=mix(c6,vec3(l9)*vec3(.48,.70,1.12),.74);c6=mix(c6,s9*mix(.92,.09,q9),d800[22].x);c6+=vec3(1.,.55,.2)*(d800[22].y*smoothstep(5.5,0.,hd)*.55);}`);
 const izin=()=>on()&&P&&!P.dead&&Z&&Z.kind==='dungeon'&&!Z.pvp&&!Z.train&&MODE==='play';
 /* habersiz mi, arkasından inebilir miyim */
 const uygunE=e=>!!e&&!e.dead&&!e.aggro&&!e.boss&&!e.guard&&!e.ally&&!e.neutral&&!e.summon&&!e.amb623&&!e.mapBoss&&!e.lord&&!e.av954&&!e.rise&&e.rig&&!(e.ledge>0);
 const arka=e=>Math.abs(angDiff(Math.atan2(P.x-e.x,P.z-e.z),e.face||0))>1.45;
 function hedef(){let b=null,bd=9;for(const e of Z.enemies){const dx=e.x-P.x,dz=e.z-P.z;if(dx>3||dx<-3||dz>3||dz<-3||!uygunE(e))continue;const d=Math.hypot(dx,dz)-(e.r||.4);if(d<1.75&&d<bd&&arka(e)&&losClear(P.x,P.z,e.x,e.z)){bd=d;b=e;}}return b;}
 /* ---------- aç / kıs ---------- */
 function gec(v,sebep){v=!!v;if(v===S.on)return;if(v&&!izin()){return;}S.on=v;S.tt=0;P.kis952=0;
  if(v){S.t=0;if(P.riding)dismount(true);sfx('ui_tab');if(KSF950.ses())nz(.3,900,.05,.7,180,'lowpass');if(S.ip<2){S.ip++;msg(`<b style="color:#a8c4ff">${T('Feneri kıstın.','You dim the lantern.')}</b> ${T('Bakışlarına girme, arkadan sokul, vur.','Stay out of their sight, come up behind, strike.')}`);}}
  else{S.hd=null;if(!sebep&&S.t>1&&S.cd<=0)parla();else if(KSF950.ses())nz(.2,500,.05,.7,1400,'lowpass');}
  calcStats();dugme();perde(v);}
 /* kenardan çöken karanlık: gölgelendiricinin kapalı olduğu cihazda da görünür, yalnız açılıp kapanırken dokunur */
 function perde(v){let d=S.pr;if(!d){if(!v)return;d=S.pr=document.createElement('div');d.id='kr952';const h=document.getElementById('hud');h.insertBefore(d,h.firstChild||null);}d.classList.toggle('zor',!KG800.on());requestAnimationFrame(()=>d.classList.toggle('ac',S.on));}
 function parla(){S.cd=12;S.par=1;sfx('fire');flashFx(P.x,1.6,P.z,0xffc070,5,.4);ringFx(P.x,P.z,0xffc070,.4,5.2,.35);shake(.12);if(guestNet())return;let n=0;
  for(const e of Z.enemies){if(e.dead||e.boss||e.ally||dist(e.x,e.z,P.x,P.z)>5.2||!losClear(P.x,P.z,e.x,e.z))continue;n++;e.act=null;e.ail.stunned=Math.max(e.ail.stunned||0,e.guard||e.rar>=2?.7:1.6);if(!e.amb623)aggro(e);}
  if(n)msg(`<b style="color:#ffd090">${T('Fener parladı.','The lantern flares.')}</b> ${T('Gözleri kamaştı.','They are blinded.')}`);}
 /* ---------- sessiz indirme ---------- */
 function indir(e){if(!e||e.dead||guestNet())return false;const a=Math.atan2(e.x-P.x,e.z-P.z),d=dist(e.x,e.z,P.x,P.z);P.face=a;moveEnt(P,Math.sin(a)*Math.max(0,d-e.r-.55),Math.cos(a)*Math.max(0,d-e.r-.55),.3);
  P.act='combo2';P.actSk=SKILLS[P.load[0]]||P.actSk;P.actStamp=(P.actStamp||0)+1;P.actT=0;P.actDur=.42;P.busy=Math.max(P.busy,.4);S.vur=.5;S.tut=.7;S.hd=null;YZ623.noise=0;
  const z=Z;after(.13,()=>{if(Z!==z||e.dead)return;YZ623.noise=0;sfx('crit');if(KSF950.ses())nz(.12,5200,.07,2,1800);camPunch(Math.sin(a),Math.cos(a),.16);hitstop(.07);slashFx(e.x-Math.sin(a)*.4,e.z-Math.cos(a)*.4,a,0xc8d8ff,3.2,true);
   if(e.rar>=2||e.champ){const v=Math.max(1,Math.round(Math.min(e.hp-1,e.max*.5)));e.hp-=v;e.flash=.12;dmgNum(e.x,e.z,v,'phys',true);e.ail.stunned=Math.max(e.ail.stunned||0,2);blood(e.x,.9,e.z,12);bigMsg(T('ENSEDEN','FROM BEHIND'),'#c8d8ff');after(.3,()=>{if(!e.dead)e.aggro=true;});return;}
   const h=e.hp;dmgNum(e.x,e.z,Math.round(h),'phys',true);killEnemy(e,null,{dx:Math.sin(a),dz:Math.cos(a),over:.3,crit:1,el:'phys'});YZ623.noise=0;
   S.n++;P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.05);bigMsg(S.n>1?T('SESSİZ x','SILENT x')+S.n:T('SESSİZ','SILENT'),'#c8d8ff');if(S.n%5===0){dropLoot(e.x,e.z,S.n%10===0?3:2,false);sfx('myth');msg(`<b style="color:#c8d8ff">${T('Kimse duymadı.','Nobody heard.')}</b> ${S.n} ${T('kişi uykusunda gitti.','went in their sleep.')}`);}});
  return true;}
 /* vuruş tuşu hançer yanarken beceri yerine enseye iner */
 ON.add('preSkill',()=>{if(S.on&&S.hd&&!(P.busy>0)&&!(P.roll>0)&&uygunE(S.hd)&&hedef()===S.hd){indir(S.hd);}},60,'fener952');
 ON.add('skill',()=>{if(S.on&&!(S.vur>0)){/* gürültü: kısık fener sesi örtmez */S.sesli=.6;}},0,'fener952');
 ON.add('preHit',(e,s,C)=>{if(S.on&&!guestNet()&&uygunE(e)&&arka(e))C.m*=1.5;},14,'fener952');
 ON.add('hurt',()=>{if(S.on)gec(false,'hasar');},-60,'fener952');
 ON.add('floor',()=>{S.n=0;S.hd=null;if(S.on)gec(false,'kat');if(S.y)S.y.visible=false;},-70,'fener952');
 /* kendiliğinden atılan mızrak ve Tanrı Çağrısı uyuyanı uyandırmasın: kısıkken beklerler */
 if(typeof castSpear==='function'){const _c=castSpear;castSpear=function(){if(S.on)return;return _c.apply(this,arguments);};}
 if(typeof godCall==='function'){const _g=godCall;godCall=function(){if(S.on)return;return _g.apply(this,arguments);};}
 XSTAT.push(add=>{if(S.on)add('move',-26);});
 /* ---------- algı: 623'ün görme kuralı kısıkken daralır ---------- */
 const UZ=3.8,YAK=1.2,ACI=.82;
 {const _s=YZ623.sees;YZ623.sees=function(e){if(!S.on)return _s.apply(this,arguments);const dx=P.x-e.x,dz=P.z-e.z,d=Math.hypot(dx,dz);
   if(this.noise>0&&Math.hypot(e.x-this.nx,e.z-this.nz)<this.nr)return true;const a=Math.abs(angDiff(Math.atan2(dx,dz),e.face||0));if(d<YAK*.5+(e.r||.4))return !(S.hd===e||a>1.45);if(d<YAK+(e.r||.4))return a<1.45;return d<UZ+(e.r||.4)&&a<ACI;};}
 /* ---------- bakış yelpazeleri: tek çizim ---------- */
 const NY=14;
 function yelKur(){const g=new THREE.InstancedBufferGeometry(),p=[0,0,0],ix=[],n=14;for(let i=0;i<=n;i++){const a=-ACI+2*ACI*i/n;p.push(Math.sin(a),0,Math.cos(a));if(i)ix.push(0,i,i+1);}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);
  S.ya=new THREE.InstancedBufferAttribute(new Float32Array(NY*4),4);S.yb=new THREE.InstancedBufferAttribute(new Float32Array(NY*2),2);S.ya.setUsage(THREE.DynamicDrawUsage);S.yb.setUsage(THREE.DynamicDrawUsage);g.setAttribute('a1',S.ya);g.setAttribute('a2',S.yb);g.instanceCount=0;
  S.y=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false,side:THREE.DoubleSide,
   vertexShader:'attribute vec4 a1;attribute vec2 a2;varying vec3 v;void main(){float s=sin(a1.w),c=cos(a1.w);vec2 q=position.xz*a2.x;v=vec3(length(position.xz),a2.y,position.x);gl_Position=projectionMatrix*viewMatrix*vec4(a1.x+q.x*c+q.y*s,a1.y+.07,a1.z-q.x*s+q.y*c,1.);}',
   fragmentShader:'varying vec3 v;void main(){float k=smoothstep(.86,.97,v.x)*(1.-smoothstep(.985,1.,v.x)),a=(.13+.12*v.x+k*.45)*min(1.,v.y);vec3 c=mix(vec3(.95,.72,.32),vec3(1.,.2,.1),clamp(v.y-1.,0.,1.));gl_FragColor=vec4(c*(1.+k*.6),a);}'}));
  S.y.frustumCulled=false;S.y.renderOrder=5;S.y.name='bakis952';S.y.userData.keep12=1;}
 function yelpaze(){if(!S.y)yelKur();const a=S.ya.array,b=S.yb.array;let n=0;if(S.k>.05)for(const e of Z.enemies){if(n>=NY)break;if(e.dead||e.aggro||e.boss||e.ally||e.neutral||e.amb623||!e.rig)continue;const d=dist(e.x,e.z,P.x,P.z);if(d>11)continue;const i=n*4,bk=exempt623(e);a[i]=e.x;a[i+1]=typeof gY10==='function'?gY10(e.x,e.z)||0:0;a[i+2]=e.z;a[i+3]=e.rig.yaw?e.rig.yaw.rotation.y:e.face||0;b[n*2]=(bk?6.5:UZ)+(e.r||.4);b[n*2+1]=S.k*Math.min(1,(11-d)/3)+(d<UZ+1.4?Math.max(0,1-(d-UZ*.5)/3)*.9:0);n++;}
  S.y.geometry.instanceCount=n;S.y.visible=n>0;if(n){S.ya.needsUpdate=S.yb.needsUpdate=true;if(S.y.parent!==scene)scene.add(S.y);}}
 /* ---------- düğme ---------- */
 function dugme(){let b=S.b;const g=izin();if(!b){if(!g)return;b=S.b=document.createElement('button');b.id='fk952';b.type='button';b.setAttribute('aria-label',T('Feneri kıs','Dim lantern'));b.innerHTML='<svg viewBox="0 0 24 24"><path d="M9 4.5h6M12 2.2v2.3M8.2 7h7.6l1.2 11.5H7zM6.6 21h10.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path class="al" d="M12 9.4c1.7 2.1 2.3 3.3 2.3 4.5a2.3 2.3 0 0 1-4.6 0c0-1.2.6-2.4 2.3-4.5z" fill="currentColor"/></svg><span class="k"></span>';
   b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();auInit();gec(!S.on);});document.getElementById('hud').appendChild(b);}
  const w=(g?1:0)+(S.on?2:0)+(S.cd>0?4:0);if(b._w!==w){b._w=w;b.classList.toggle('hide',!g);b.classList.toggle('kis',S.on);b.classList.toggle('bek',S.cd>0);b.setAttribute('aria-pressed',S.on?'true':'false');}}
 /* Büyük harf tuşu (sol elin altında, oyunda boştu; ayarlardan değişir). Mac'te bu tuş her basışta yalnız bir olay yollar: yanarken keydown, sönerken keyup */
 const mac=/Mac/.test(navigator.platform||'');
 const tus=e=>{if(e.code!=='CapsLock'||e.repeat||MODE!=='play'||typeof PANEL!=='undefined'&&PANEL)return;const t=e.target&&e.target.tagName;if(t==='INPUT'||t==='TEXTAREA')return;e.preventDefault();gec(!S.on);};
 addEventListener('keydown',tus);addEventListener('keyup',e=>{if(mac&&!e.__kb12)tus(e);});
 if(typeof KB12!=='undefined'&&on())KB12.push([T('Feneri kıs','Dim the lantern'),'CapsLock']);
 let padE=0;function pad(){if(!navigator.getGamepads||MOBILE&&!INP.pad)return;const L=navigator.getGamepads();let v=0;for(const p of L)if(p&&p.connected&&p.buttons[10]&&p.buttons[10].pressed)v=1;if(v&&!padE&&!PANEL&&!(typeof FERAH994!=='undefined'&&FERAH994.on()))gec(!S.on);padE=v;}/* 994 açıkken L3'ü o yönetir: kısa basış fener, uzun basış sanal imleç */
 /* ---------- kare ---------- */
 const V=new THREE.Vector3();
 function kare(dt){
  if(S.tut>0){S.tut-=dt;/* aynı basış tampondan ikinci vuruş olarak çıkmasın */if(typeof IBUF!=='undefined'&&IBUF.i===0)IBUF.i=-1;if(typeof INB10!=='undefined'&&INB10.sk===0)INB10.sk=-1;if(typeof TQ26!=='undefined'&&TQ26.i===0)TQ26.i=-1;}
  if(S.cd>0)S.cd-=dt;if(S.vur>0)S.vur-=dt;if(S.sesli>0)S.sesli-=dt;S.par=Math.max(0,S.par-dt*1.8);if(S.on&&!izin())gec(false,'yer');
  const h=S.on?1:0;S.k+=(h-S.k)*(1-Math.exp(-(h?4.5:9)*dt));if(S.k<.004)S.k=0;if(!KG800.off){KG800.D[88]=S.k;KG800.D[89]=S.par;}
  if(S.k>0||S.par>0){if(S.on)LANT.intensity=Math.min(LANT.intensity,lerp(LANT.intensity,.16,S.k));else if(S.par>.5)LANT.intensity=Math.max(LANT.intensity,3*S.par);}
  if((S.tt-=dt)<=0){S.tt=.12;dugme();pad();
   if(S.on&&!guestNet()){S.t+=.12;S.hd=hedef();if(typeof LAW712!=='undefined'&&LAW712.S.k==='mahzen'&&LAW712.S.z===Z)LAW712.S.v=Math.min(100,LAW712.S.v+.12*1.15);
    if(S.n){for(const e of Z.enemies)if(!e.dead&&e.aggro&&!e.ally&&dist(e.x,e.z,P.x,P.z)<9){S.n=0;break;}}}}
  if(S.k>0)yelpaze();else if(S.y&&S.y.visible)S.y.visible=false;
  if(S.on&&S.hd&&!S.hd.dead){const e=S.hd,y=(e.d.sc||1)*1.95+.55+(typeof gY10==='function'?gY10(e.x,e.z)||0:0);S.al+=dt;KSF950.surekli(3,e.x,y+Math.sin(S.al*5)*.07,e.z,1.05,0xdfe8ff,.97);if((S.rt=(S.rt||0)-dt)<=0){S.rt=.7;ringFx(e.x,e.z,0xc8d8ff,.3,.9,.6,.05);}}}
 XTICK.push(dt=>{if(!P||!Z||!(dt>0))return;if(MODE!=='play'){if(S.b)dugme();return;}try{kare(dt);}catch(e){if(++S.err<3)console.warn('952',e);}});
 return{S,gec,hedef,indir,parla,uygunE,arka,izin};
})();
