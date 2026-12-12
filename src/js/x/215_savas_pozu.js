/* 215 · Zindan gardı ve sekiz temel saldırı. Oyun saati / girdi değişmez.
   Yalnız animRig'in görsel örneğini temas veya bırakış anına eşle.
   Uç, avuç ve ikincil el için mevcut 94/170/214 zinciri son sözü söyler. */
{
 // Continuous tangents only for the authored multi-stage cues. Stop at a
 // genuine reversal, not at every intermediate key. Keep the old clips as-is.
 const oldPose253=poseAt;
 function tangent253(a,b){return a*b>0?2*a*b/(a+b):0;}
 poseAt=function(keys,t){
  if(!keys.cont253)return oldPose253.apply(this,arguments);
  let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;
  const [a,p]=keys[i],[b,n]=keys[i+1],s=b-a,k=clamp((t-a)/s,0,1),q=k*k,c=q*k;
  const prev=keys[i-1],next=keys[i+2],out={};
  for(const f of AF){
   const x=p[f]||0,y=n[f]||0,m=(y-x)/s;
   const v=prev?tangent253((x-(prev[1][f]||0))/(a-prev[0]),m):0;
   const w=next?tangent253(m,((next[1][f]||0)-y)/(next[0]-b)):0;
   out[f]=(2*c-3*q+1)*x+(c-2*q+k)*s*v+(-2*c+3*q)*y+(c-q)*s*w;
  }
  for(const f of ['aL','aR','aLz','aRz'])if(p[f]===undefined&&n[f]===undefined)out[f]=undefined;
  return out;
 };
 const basic={sovalye:'s_yarma',bekci:'z_savur',dansci:'y_kesik',rahibe:'m_durtus',
  avci:'a_hizli',arbalet:'b_atis',cadi:'c_kivilcim',rahip:'r_kesik'};
 // Göğüs: eğilme, dönüş, yatış. Üst kollar: sağ, sol, sağ açıklık, sol açıklık.
 // İki el kilidinde omuz hattını bir bütün olarak çevir; dirsekleri zorlamadan.
 const guard={
  sovalye:[.025,.155,-.028,-.12,-.16,-.07,.035],
  bekci:[.085,-.145,.072,.045,-.2,-.13,.075],
  dansci:[.012,-.21,-.07,-.235,.115,-.115,.19],
  rahibe:[.043,.18,-.025,0,0,0,0],
  avci:[.04,.235,.052,0,0,0,0],
  arbalet:[.075,-.065,.026,0,0,0,0],
  cadi:[-.044,.116,-.056,-.035,-.245,-.055,.16],
  rahip:[.044,-.18,.06,0,0,0,0]
 };
 // Yeni üçlemeler: yay çiz, geri al, sona erdir. Darbe .4; vurgu sonrası
 // ağırlık kısa süre hareket yönünde kalır. Kökü döndürme / ileri sıçratma yok.
 function phrase(a,b,c){return [[0,{}],[.24,a],[.4,b],[.63,c],[1,{}]];}
 const chains={
  bekci:[ // Zincir: omuz üstü savurma, alçak dönüş, dikey kapama
   phrase({aR:-2.28,aRz:-.72,aL:-.6,chY:.8,chX:-.1,lg:.15},{aR:-1.22,aRz:.25,aL:-.38,chY:-.36,chX:.21,fw:.18,lg:.23},{aR:-.77,aRz:.89,chY:-.83,chX:.16,lg:.16}),
   phrase({aR:-.74,aRz:.84,chY:-.7,aL:-.29,lg:.24},{aR:-1.48,aRz:-.23,chY:.29,chZ:-.1,aL:-.83,fw:.14,lg:.19},{aR:-1.79,aRz:-.68,chY:.68,aL:-.63,lg:.08}),
   phrase({aR:-2.94,aL:-1.29,chX:-.26,chY:.24,lg:.09},{aR:-1.08,aL:-.55,chX:.44,lg:.38,fw:.23},{aR:-.6,aL:-.32,chX:.36,chY:-.21,lg:.35,fw:.16})],
  dansci:[ // Karşı omuzdan geçen iki kesik, iki elle makas
   phrase({aR:-1.92,aRz:-.69,aL:-.61,aLz:.48,chY:.62,chZ:-.16},{aR:-1.22,aRz:.44,aL:-.3,aLz:.67,chY:-.49,fw:.17,lg:.17},{aR:-.76,aRz:.55,aL:-.72,chY:-.72,lg:.13}),
   phrase({aL:-1.8,aLz:.71,aR:-.85,aRz:-.35,chY:-.65,chZ:.12},{aL:-1.38,aLz:-.49,aR:-.57,aRz:-.69,chY:.4,fw:.15,lg:.21},{aL:-1.01,aLz:-.56,aR:-.62,chY:.7,lg:.14}),
   [[0,{}],[.13,{aR:-.81,aL:-1.04,chY:.39,chZ:-.09,lg:.13}],[.255,{aR:-1.06,aL:-1.52,aRz:.49,aLz:-.47,chX:.08,chY:.61,chZ:-.15,lg:.32,lk:-.13}],
    [.4,{aR:-1.84,aL:-1.38,aRz:-.53,aLz:.55,chX:.18,chY:-.30,fw:.19,lg:.17,lk:.15}],[.54,{aR:-1.66,aL:-1.08,aRz:-.87,aLz:.85,chY:-.62,chZ:.09,lg:.19,lk:.17}],
    [.72,{aR:-1.05,aL:-.89,aRz:-.35,aLz:.37,chX:.066,chY:-.20,lg:.10,lk:.08}],[1,{}]]],
  rahibe:[ // Aynı hat; alt gard, yüksek gard ve uzun hamle
   phrase({aR:-.41,aL:-.92,chY:.43,chX:-.06,lg:.13},{aR:-1.42,aL:-1.25,chY:-.35,chX:.16,fw:.2,lg:.18},{aR:-1.21,aL:-1.03,chY:-.24,fw:.1,lg:.11}),
   phrase({aR:-1.5,aRz:-.38,aL:-1.04,chY:.34,chZ:.1},{aR:-1.74,aL:-1.31,chY:-.26,fw:.16,lg:.08},{aR:-1.5,aL:-1.2,chY:-.13,fw:.08}),
   phrase({aR:-.45,aL:-.93,chY:.58,chX:-.13,lg:.24,fw:-.07},{aR:-1.56,aL:-1.48,chY:-.44,chX:.25,fw:.34,lg:.29},{aR:-1.44,aL:-1.19,chY:-.4,chX:.19,fw:.22,lg:.23})],
  // Tek mermiye iki sahte atış ekleme. Çekiş .36'da biter, arbalet .30'da teper.
  avci:[G.bow(),G.bow(.04,.26),G.bow(.1,.4)],
  arbalet:[G.xb(.105),G.xb(.135,.018,.19),G.xb(.185,.04,.31)]
 };
 const accents={avci:[.36,.36,.36],arbalet:[.30,.30,.30],sovalye:[.29,.25,.33],
  cadi:[.18,.23,.35],rahip:[.32,.27,.33]};
 // Aynı sınıf farklı silah: hazırlık kolu, dikey / yatay iz ve toparlanma farklı.
 // Preparatory shoulder load, fast controlled contact, then a decelerating
 // follow-through. Sampled against the old contact clock; no gameplay frame changes.
 function weighted253(side,force,vertical,curve){
  const s=side,wt=force,hi=vertical,sc=curve;
  return [[0,{aR:-.52,aL:-.68}],
   [.135,{aR:-.73-hi*.24,aL:-.79,aRz:-.13*s,aLz:.14*s,chY:.16*s*wt,chX:-.038*wt,lg:.066*wt}],
   [.275,{aR:-1.57-hi*.66,aL:-1.18-hi*.37,aRz:-.45*s*(1-hi*.6),aLz:.29*s,chY:.52*s*wt,chX:(-.10-.09*hi)*wt,chZ:.065*s,lg:.16*wt,lk:-.049*s}],
   [.395,{aR:-1.37+hi*.28,aL:-1.26+hi*.12,aRz:.20*s,aLz:-.12*s,chY:-.22*s*wt,chX:(.09+.17*hi)*wt,chZ:-.065*s,lg:.21*wt,lk:.077*s,fw:.062*wt}],
   [.525,{aR:-.96+hi*.32,aL:-.85+hi*.14,aRz:(.39+sc*.26)*s,aLz:-.16*s,chY:-(.48+sc*.17)*s*wt,chX:(.14+.18*hi)*wt,chZ:-.08*s,lg:.193*wt,lk:.066*s,fw:.058*wt}],
   [.69,{aR:-.66,aL:-.78,aRz:.20*s,aLz:-.08*s,chY:-.26*s*wt,chX:.079*wt,lg:.12*wt,fw:.027*wt}],
   [.84,{aR:-.59,aL:-.72,aRz:.065*s,chY:-.06*s,chX:.018*wt,lg:.045*wt}],
   [1,{aR:-.52,aL:-.68}]];
 }
 const alt={
  sovalye:{axe:[weighted253(1,.94,.19,.7),weighted253(-1,1.01,.42,.45),weighted253(1,1.13,.93,.21)],
   great:[weighted253(1,1.04,.14,.78),weighted253(-1,1.04,.25,.58),weighted253(1,1.13,1,.18)],
   hammer:[weighted253(1,1.04,.72,.17),weighted253(-1,.98,.37,.54),weighted253(1,1.14,1,.10)],
   mace:[G.chop(0,.19,0),G.back(.13),G.chop(.1,.29,0)]},
  cadi:{orb:[G.push(-1,.07),G.push(1,.08),G.both(.15)],staff:[G.push(1,.12),G.both(.1),G.thrust(.18)]},
  rahip:{scythe:[weighted253(1,.98,.13,.91),weighted253(-1,.92,.35,.76),weighted253(1,1.09,.67,.52)],wand:[G.push(1,.1),G.back(.13),G.both(.2)],staff:[G.slash(1,.71,.11,0,1),G.thrust(.16),G.chop(0,.18,1)]},
  avci:{dagger:[G.push(1,.12),G.thrust(.18),G.push(1,.28)]}
 };
 for(const c in alt)for(const w in alt[c])alt[c][w]=alt[c][w].map((keys,i)=>{
  const id='c17_215_'+c+'_'+w+'_'+i;if(keys.length===8)keys.cont253=true;ANIMS[id]=keys;
  return {id,cue:keys.length===8?.395:keys[1][0]+.2*(keys[2][0]-keys[1][0])};
 });
 // Named weapons keep their own rehearsed 3-beat sequence; these are
 // visual accents for the existing skill, not extra hits or an input shortcut.
 const weapon255={
  dansci:[
   // Çırak: compact diagonal cuts, then a low cross that stays inside the guard.
   [[1,.53,.12,.50,.18],[ -1,.49,.13,.47,.28],[1,.67,.28,.73,.41]],
   // Kör Ayna: high feint on the outer arm, fast inner return, open shoulder finish.
   [[-1,.70,.15,.75,.38],[1,.82,.23,.60,.64],[-1,.68,.22,.89,.51]],
   // Tutulma: crossed preparation and two outward edges on the closing beat.
   [[1,.60,.21,.81,.26],[-1,.62,.24,.85,.43],[1,.96,.37,1,.78]]],
  rahibe:[
   // Harman: short, forward jabs.
   [[1,.19,.07,.40,.12],[1,.24,.11,.48,.21],[1,.30,.16,.56,.37]],
   // Tırnak: angled recovery, wrist held down; the actual hit still follows the thrust.
   [[-1,.52,.14,.71,.62],[1,.48,.20,.59,.49],[-1,.64,.25,.77,.69]],
   // Yarık Güneş: tall preparation, then tightly aligned centreline at contact.
   [[1,.47,.17,.83,.31],[-1,.59,.23,.80,.52],[1,.76,.28,.91,.72]]]
 };
 const named255=new Map();
 function blade255(i,j,s,yaw,low,wide,hesitate){
  const twin=j===2&&i===2,reverse=i===1&&j===0;
  return [[0,{aR:-.38,aL:-.46}],
   [.12,{aR:-.86,aL:-.73,chY:.22*s*yaw,chZ:-s*.052,lg:low*.37}],
   [.265,{aR:-1.38-(twin?.10:.32)*wide,aL:-.79-(twin?.79:.15)*wide,aRz:-.51*s*wide,aLz:.45*s*wide,
    chX:.055+hesitate*.055,chY:s*yaw*.72,chZ:-.10*s*wide,lg:low,lk:-s*.078}],
   [.4,{aR:-1.38-(twin?.34:.11)*wide,aL:-1.05-(twin?.28:.32)*wide,aRz:.49*s*wide,aLz:-.49*s*wide,
    chX:.14+(reverse?.04:0),chY:-s*yaw*.27,chZ:.045*s,lg:low*.71,fw:.115+low*.14,lk:s*.11}],
   [.545,{aR:-1.20,aL:-.98,aRz:(twin?.94:.60)*s*wide,aLz:-(twin?.99:.56)*s*wide,
    chX:.113,chY:-s*yaw*.61,chZ:.075*s,lg:low*.84,lk:s*.125,fw:.094}],
   [.755,{aR:-.75,aL:-.73,aRz:.24*s*wide,aLz:-.21*s*wide,chY:-s*yaw*.27,lg:low*.25,fw:.035}],
   [1,{aR:-.38,aL:-.46}]];
 }
 function lance255(i,j,s,yaw,low,wide,hesitate){
  const lift=(j===1?.52:j===0?.20:.10)+i*.11,rank=i===2?1:0;
  return [[0,{aR:-.68,aL:-.91}],
   [.10,{aR:-.59-lift*.38,aL:-.96-lift*.28,chY:.16*s*yaw,lg:low*.32}],
   [.245,{aR:-.52-lift,aL:-1.01-lift*.52,aRz:-.34*s*wide,aLz:.19*s*wide,chY:s*yaw*.69,chX:-.085-hesitate*.043,lg:low*.90,fw:-.03-rank*.044}],
   [.4,{aR:-1.37-.16*wide,aL:-1.24-.11*wide,aRz:-.035*s,aLz:.033*s,chY:-.13*s*yaw,chX:.13+low*.16,lg:low*.76,fw:.13+rank*.073}],
   [.535,{aR:-1.23-lift*.18,aL:-1.1,aRz:.17*s*wide,aLz:-.10*s*wide,chY:-s*yaw*.33,chX:.13,lg:low*.71,fw:.091+rank*.055}],
   [.722,{aR:-.86,aL:-.91,aRz:.04*s,chY:-s*yaw*.17,chX:.064,lg:low*.4,fw:.045}],
   [1,{aR:-.68,aL:-.91}]];
 }
 for(const [c,rows] of Object.entries(weapon255)){
  // Registration is lazy: the names are declared later in the generated bundle.
  for(let i=0;i<rows.length;i++)for(let j=0;j<3;j++){
   const id='c17_255_'+c+'_'+i+'_'+j,fn=c==='dansci'?blade255:lance255,keys=fn(i,j,...rows[i][j]);
   keys.cont253=true;ANIMS[id]=keys;
  }
 }
 // Kit-specific draw / recoil / recovery, with a single release cue.
 const ranged257={
  avci:[[[.015,.12,.20],[.035,.18,-.18],[.07,.21,.25]],[[.07,.17,-.29],[.11,.24,.17],[.13,.31,-.35]],[[.16,.26,.30],[.20,.29,-.31],[.24,.38,.37]]],
  arbalet:[[[.075,.05,.10],[.080,.11,-.12],[.091,.13,.14]],[[.11,.16,-.14],[.13,.20,.11],[.14,.24,-.18]],[[.16,.22,.12],[.18,.26,-.17],[.20,.33,.20]]]
 };
 function bow257(u,kn,tw){
  return [[0,{aL:-1.05,aR:-.83}],[.115,{aL:-1.37-u,aR:-1.13-u,aRz:.19,lg:kn*.50,chY:tw*.36}],
   [.257,{aL:-1.52-u,aR:-1.29-u,aRz:.46,aLz:-.045,chX:-u*.41,chY:tw,lg:kn}],
   [.36,{aL:-1.6-u,aR:-.87-u,aRz:.81,aLz:-.051,chX:-u*.43-.089,chY:tw*.60,fw:-.041,lg:kn}],
   [.49,{aL:-1.48-u,aR:-.78-u,aRz:.69,chX:-u*.3-.05,chY:tw*.34,fw:-.037,lg:kn*.72}],
   [.697,{aL:-1.37-u,aR:-1.02-u,aRz:.42,chY:tw*.22,lg:kn*.49}],[1,{aL:-1.05,aR:-.83}]];
 }
 function xbow257(k,kn,tw){
  return [[0,{aL:-1.17,aR:-1.26}],[.105,{aL:-1.32,aR:-1.40,chX:.053,chY:tw*.38,lg:kn*.45}],
   [.225,{aL:-1.44,aR:-1.52,chX:.021,chY:tw,lg:kn}],
   [.30,{aL:-1.53-k*.79,aR:-1.51-k*1.26,chX:-k*.89,chY:tw*.53,fw:-k*.50,lg:kn,hd:-k*.55}],
   [.43,{aL:-1.38-k*.31,aR:-1.47-k*.53,chX:-k*.69,chY:tw*.26,fw:-k*.37,lg:kn*.75}],
   [.73,{aL:-1.27,aR:-1.39,chX:-k*.11,chY:tw*.2,fw:-k*.08,lg:kn*.40}],[1,{aL:-1.17,aR:-1.26}]];
 }
 for(const [c,profiles] of Object.entries(ranged257))for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const isBow=c==='avci',id=(isBow?'k_a_257_':'c17_257_')+c+'_'+i+'_'+j;
  const keys=(isBow?bow257:xbow257)(...profiles[i][j]);keys.cont253=true;ANIMS[id]=keys;
 }
 function namedVariant255(c,it,step){
  if(!it||it.uid)return null;
  const names=c==='dansci'?DANCE245:c==='rahibe'?SPEAR241:c==='avci'?BOW242:c==='arbalet'?EXTRA247.arbalet:null;
  if(!names)return null;
  const i=names.indexOf(it.base);
  if(i<0)return null;
  const pre=c==='avci'?'k_a_257_':c==='arbalet'?'c17_257_':'c17_255_',cue=c==='avci'?.36:c==='arbalet'?.30:.4;
  const id=pre+c+'_'+i+'_'+step;
  if(!named255.has(id))named255.set(id,{id,cue});
  return named255.get(id);
 }
 const clips={},names=['light_a','light_b','light_c'];
 for(const c in basic){
  const row=clips[c]=[];
  for(let i=0;i<3;i++){
   const name=(c==='avci'?'k_a_215_':'c17_215_'+c+'_')+i;
   if(chains[c]){ANIMS[name]=chains[c][i];if(c==='dansci'&&i===2)ANIMS[name].cont253=true;}
   row.push(chains[c]?name:'c17_'+c+'_'+i);
  }
 }
 function active(r){return P&&r===P.rig&&CLS17.on&&Z?.kind==='dungeon'&&gate180(P,r)&&
  P.eq?.weapon&&r.weapon?.visible&&guard[P.cls];}
 function primary(p){return p.actSk&&p.actSk===SKILLS[basic[p.cls]]&&p.load[0]===basic[p.cls]&&p.act!=='rollstrike'&&p.act!=='combo3';}
 // Koşuda öne yük, omuzların karşı dönüşü, yan ağırlık, hareketli gard,
 // soluk frekansı ve gardın oturma hızı. Bacak / ayak kilidi 180'de kalır.
 const gait={
  sovalye:[.067,.076,.028,.47,2.05,9], bekci:[.094,.092,.052,.42,1.8,8],
  dansci:[.018,.116,.063,.64,2.35,16],rahibe:[.042,.052,.022,.62,2.1,12],
  avci:[.105,.064,.031,.55,2.6,15],arbalet:[.079,.033,.012,.75,2.25,10],
  cadi:[-.056,.044,.026,.68,1.7,11],rahip:[.087,.069,.048,.56,1.55,8]
 };
 // Klipteki omuz dönüşünün taşınan yüke kalan payı, oturma hızı,
 // dönüşte gövde eğimi; serbest kol için sağ/sol omuz, dirsek, dışa açı, salınım.
 // İki avuç kilidinde yalnız gövdeyi dengele, 94/214'ün zincirine girme.
 const load={
  sovalye:[.45,21,.075, .02,-.18,.62,.89,.17,.23,.27],
  bekci:  [.49,18,.097, .10,-.09,.52,.73,.23,.19,.33],
  dansci: [.69,31,.145,-.12, .13,.71,.46,.30,.36,.46],
  avci:   [.52,27,.112, .10,-.11,.68,.50,.17,.22,.39],
  cadi:   [.35,22,.049, .05,-.27,.88,.73,.19,.25,.19],
  arbalet:[.28,20,.043],rahibe:[.39,24,.086],rahip:[.38,18,.064]
 };
 function balance(r,m,c,hold,ph){
  const p=load[c],ch=r.chest.rotation,hd=r.head.rotation,h=r.hips.rotation;
  const a=m.pace,rate=1-Math.exp(-p[1]*m.dt);
  // Boşta klibin +kalça / -göğüs karşı dönüşü birbirini zaten götürür.
  // Dünya yönüne göre kalan savrulmayı süz; adım saati ve ayaklar değişmesin.
  const guardY=hold*guard[c][1],yaw=ch.y+h.y;
  if(!m.flow){m.pitch=ch.x;m.twist=yaw;m.lean=ch.z;m.turn=0;m.flow=0;}
  m.flow+=(1-m.flow)*rate;
  const k=m.w*klip125.G*m.flow;
  const turn=clamp(angDiff(P.face,r.yaw.rotation.y),-1,1);
  m.turn+=(turn-m.turn)*rate;
  m.twist+=(guardY+(yaw-guardY)*p[0]+.07*m.turn-m.twist)*rate;
  m.pitch+=(ch.x-m.pitch)*rate;
  m.lean+=(ch.z-a*m.turn*p[2]-m.lean)*rate;
  const dx=(m.pitch-ch.x)*k,dy=(m.twist-yaw)*k,dz=(m.lean-ch.z)*k;
  ch.x+=dx;ch.y+=dy;ch.z+=dz;
  hd.x-=dx*.73;hd.y+=.17*m.turn*k-dy*.84;hd.z-=dz*.56;
  if(p.length===3||TWOH10[r.wm10]||r.wm10==='staff'||r.wm10==='xbow')return;
  // Karşı adımda dirseği topla; taşınan el merkez çizgisini kesmesin.
  // Avcının sol eli yayda, yakın gardda tek el hedefi 15'in denetiminde.
  const w=k*(1-unit180((r.g15?.cb||0)*1.2)),s=a*Math.cos(ph),swing=p[9]*s;
  if(w<.002)return;
  const R=r.armR.rotation,L=r.armL.rotation;
  R.x=lerp(R.x,p[3]-swing,.66*w);R.z=lerp(R.z,p[7],.88*w);
  r.elbowR.rotation.x=lerp(r.elbowR.rotation.x,-p[5]-.19*a-.13*s,.78*w);
  if(r.wm10==='bow')return;
  L.x=lerp(L.x,p[4]+swing,.66*w);L.z=lerp(L.z,-p[8],.88*w);
  r.elbowL.rotation.x=lerp(r.elbowL.rotation.x,-p[6]-.18*a+.13*s,.78*w);
 }
 // q_idle/q_walk/q_run ortak klibi önceki gövde gardını tamamen ezebiliyor.
 // Aynı örnekleme bittikten sonra hareketin üstüne ekle. Sonraki karede 125
 // kayıtlı dönüşleri geri koyar; açı birikmez, iki el bağı ayrıca oynatılmaz.
 function carry(r,m,c,bank){
  if(m.w<.001){m.flow=0;return;}
  const b=gait[c],g=guard[c],a=m.pace,w=m.w,rest=w*(1-a),hold=w*(1-a*(1-b[3]));
  const ph=bank?klip125.u*6.28318530718:r.ph||0,step=w*a*Math.sin(ph);
  const breath=.013*Math.sin(T*b[4])*rest;
  const x=hold*g[0]+w*(a*b[0]+.078*m.start)+breath;
  const y=hold*g[1]+step*b[1],z=hold*g[2]+w*a*b[2]*Math.cos(ph);
  const ch=r.chest.rotation,hd=r.head.rotation;
  ch.x+=x;ch.y+=y;ch.z+=z;hd.x-=x*.72;
  if(bank){hd.y-=y*.76;hd.z-=z*.57;}
  if(!TWOH10[r.wm10]&&r.wm10!=='bow'&&r.wm10!=='xbow'){
   const k=rest+.32*a*w;
   r.armR.rotation.x+=k*g[3];r.armL.rotation.x+=k*g[4];
   r.armR.rotation.z+=k*g[5];r.armL.rotation.z+=k*g[6];
  }
  // Temel vuruşun ilk karelerinde pozun son düzeltmesini gardla birlikte söndür.
  // Temasta sıfır. Yeni gardı ancak hareket tekrar başladığında kur.
  if(bank&&r.kg170&&r.yaw&&(!P.act||m.flow)&&!r.ev215?.left&&!(P.hurt>0)&&!r.vA&&!CHG10.on)balance(r,m,c,hold,ph);
  else m.flow=0;
 }
 // Kaçış, gövdeyi ayak çevresinde tam tur döndürmek yerine eklemlere
 // dağılır. Öne eğim, ön omuz, yan yatış, diz, ön adım, iniş eğimi, toparlanma.
 const evade={
  sovalye:[.32,-.67,-.085,.72,.24,.155,.17], // sol omuz önde
  bekci:[.28,.46,.1,.82,-.19,.18,.19],      // çapraz ağırlık
  avci:[.36,.32,-.13,.94,.34,.19,.14],      // alçak sıçrayış
  arbalet:[-.16,-.18,.065,.69,-.38,.105,.16],
  rahibe:[.21,.29,-.05,.54,.32,.11,.145],
  dansci:[.14,-.55,-.16,.66,-.3,.075,.12],
  cadi:[-.065,.19,.045,.34,-.13,.04,.16],
  rahip:[.27,-.32,.085,.48,.14,.115,.18]
 };
 // Giriş → itiş → öndeki dizle fren → mevcut koşu/gard pozuna geçiş.
 // Sadece görünür poz. Saat, yön, kök konumu, dokunulmazlık aynen kalır.
 function recover(r,dt){
  const p=P,e=evade[p.cls],d=p.dashS;
  let q=r.ev215;
  if(!e||!r.knee10||r.gm||p.dead||p.riding||p.jump||p.leap||p.whirl||
     p.ail?.frozen>0||MODE!=='play'||(p.act&&p.actSk?.a!=='dash'&&!d)){
   if(q)q.left=0;return;
  }
  if(p.roll>0||d){
   if(!q)q=r.ev215={};
   q.back=!!d?.back;q.zone=Z;q.left=e[6];q.t=unit180(1-(d?d.t/.24:p.roll/.34));
  }else{
   if(!q||!q.left||q.zone!==Z||p.hurt>0){if(q)q.left=0;return;}
   q.left=Math.max(0,q.left-dt);q.t=1;
  }
  const t=q.t,w=ease180(t/.25)*ease180(q.left/e[6]);if(w<.001)return;
  // Taklada duran 168, girişten kalan yükseklik yerine 99'un son basışından devam etsin.
  if(p.roll>0&&t>.6&&r.fp99?.S&&SET.fp99!==false&&Number.isFinite(r.pl168))r.pl168=r.yaw.position.y;
  const push=1-ease180((t-.52)/.45),plant=ease180((t-.58)/.35);
  const lead=e[4]*(q.back?-1:1),pitch=lerp(e[5],q.back?-.12:e[0],push);
  const turn=e[1]*(.33+.67*push),knee=e[3]*(.58+.42*push);
  const step=lead*(.38+.62*push),side=e[2]*(push-.34*plant);
  const ch=r.chest.rotation,hd=r.head.rotation,h=r.hips.rotation;
  ch.x=lerp(ch.x,pitch,w);ch.y=lerp(ch.y,turn,w);ch.z=lerp(ch.z,side,w);
  hd.x=lerp(hd.x,-pitch*.64,w);hd.y=lerp(hd.y,-turn*.62,w);
  h.x=lerp(h.x,.045*plant,w);h.y=lerp(h.y,-turn*.28,w);
  // Karşı ayak açılırken uyluk/diz zıt yönde katlanır. Ayak
  // sabitleme, omurga retarget ve iki el IK'sı son sözü söyler.
  r.legL.rotation.x=lerp(r.legL.rotation.x,-knee*.52-step,w);
  r.legR.rotation.x=lerp(r.legR.rotation.x,-knee*.52+step,w);
  r.kneeL.rotation.x=lerp(r.kneeL.rotation.x,knee+step*.31,w);
  r.kneeR.rotation.x=lerp(r.kneeR.rotation.x,knee-step*.31,w);
  r.hips.position.y-=w*.074*knee*knee;
 }
 const draw=animRig,original=attack180,sample=klip125.uygula;
 klip125.uygula=function(r,dt,s){
  const result=sample.apply(this,arguments),m=r.m215;
  if(m&&m.pending&&!this.ad){m.pending=false;carry(r,m,P.cls,this.has);}
  if(!this.ad&&(P.roll>0||P.dashS||r.ev215?.left))recover(r,dt);
  return result;
 };
 function finish(r,m,c){
  if(klip125.hook&&klip125.ok&&r.knee10&&!r.gm)m.pending=true;
  else carry(r,m,c,false);
 }
 attack180=function(p){
  const k=original(p),m=p.rig?.m215;
  return k&&k!=='heavy'&&m&&m.stamp===p.actStamp&&active(p.rig)&&primary(p)?names[m.i]:k;
 };
 animRig=function(r,dt,s){
  if(dt&&s&&P&&r===P.rig&&(!klip125.hook||!klip125.ok)&&(P.roll>0||P.dashS||r.ev215?.left)){
   const result=draw.apply(this,arguments);recover(r,dt);return result;
  }
  if(!dt||!s||!active(r)){
   if(r?.m215){r.m215.flow=0;r.m215.pending=false;r.m215.w=0;r.m215.pace=0;}
   return draw.apply(this,arguments);
  }
  const p=P,c=p.cls,m=r.m215||(r.m215={stamp:-1,i:0,at:-10,w:0,pace:0,edge:0,pending:false,view:{}});
  m.dt=Math.min(dt,.06);m.pending=false;
  const speed=unit180((s.spd||0)/4.2);
  m.pace+=(speed-m.pace)*(1-Math.exp(-dt*(speed>m.pace?14:10)));
  m.start=speed-m.pace;
  if(s.act&&s.act===p.act&&s.actDur>0&&primary(p)){
   // 64_anim bütün sınıflarda temel saldırıyı aynı üç hareketle maskeliyordu.
   // Yalnız o geçici pozu bırak; sendeleme, zafer ve diğer beceriler korunur.
   if(r.vA&&!BASIC3.includes(r.vA.n)){m.flow=0;return draw.apply(this,arguments);}
   if(r.vA)r.vA=null;
   if(m.stamp!==p.actStamp){
    // Mızrak 'line': oyun kombo sayacı yok. Yalnız görsel, araya başka beceri girince sıfırla.
    m.i=c==='rahibe'?(p.actStamp===m.stamp+1&&T-m.at<1.1?(m.i+1)%3:0):
     clamp((p.actSk.a==='proj'?p.pc:p.combo)||0,0,2);
    m.edge=m.w;m.stamp=p.actStamp;m.at=T;m.contact=impact180(p);
   }
   const view=m.view,phase=unit180(s.actT/s.actDur);
   const contact=yarma17(p)?CH17.contact:m.contact;
   view.spd=s.spd;view.T=s.T;view.hurt=s.hurt;view.actDur=s.actDur;
   const variant=namedVariant255(c,p.eq?.weapon,m.i)||alt[c]?.[r.wm10]?.[m.i];
   view.act=variant?.id||clips[c][m.i];
   view.actT=s.actDur*remap180(phase,contact,variant?.cue||accents[c]?.[m.i]||.4);
   // k_a_ adı GRIP10 çekişini açar; 91'in duvar saatine bağlı ikinci aynalamasını önle.
   if(c==='avci'){r.cbS10=p.actStamp;r.cb10=0;}
   // Gardı tek karede düşürme. Gerçek temas çevresinde %0 katkı;
   // son bölümde dönüşü başlat, zincir erken girerse kaldığı açıdan al.
   const back=(phase-contact)/Math.max(.1,1-contact);
   m.w=m.edge*(1-ease180(phase/Math.max(.025,.62*contact)))+ease180((back-.5)*2);
   const out=draw.call(this,r,dt,view);
   finish(r,m,c);return out;
  }
  const result=draw.apply(this,arguments);
  if(s.act||r.vA||s.hurt>0){m.flow=0;m.w=0;return result;}
  m.w+=(1-m.w)*(1-Math.exp(-dt*gait[c][5]));
  finish(r,m,c);
  return result;
 };
}
