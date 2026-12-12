/* 215 · Zindan gardı ve sekiz temel saldırı. Oyun saati / girdi değişmez.
   Yalnız animRig'in görsel örneğini temas veya bırakış anına eşle.
   Uç, avuç ve ikincil el için mevcut 94/170/214 zinciri son sözü söyler. */
{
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
   phrase({aR:-1.06,aL:-1.52,aRz:.49,aLz:-.47,chX:.08,lg:.34},{aR:-1.84,aL:-1.38,aRz:-.53,aLz:.55,chX:.18,fw:.24,lg:.16},{aR:-1.43,aL:-.98,aRz:-.97,aLz:.98,chX:.11,lg:.12})],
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
 const alt={
  sovalye:{axe:[G.slash(1,1,.16,0,1),G.slash(-1,.93,.18,0,1),G.chop(0,.31,1)],
   great:[G.slash(1,1.11,.21,0,1),G.slash(-1,1.01,.22,0,1),G.chop(.12,.36,1)],
   mace:[G.chop(0,.19,0),G.back(.13),G.chop(.1,.29,0)]},
  cadi:{orb:[G.push(-1,.07),G.push(1,.08),G.both(.15)],staff:[G.push(1,.12),G.both(.1),G.thrust(.18)]},
  rahip:{wand:[G.push(1,.1),G.back(.13),G.both(.2)],staff:[G.slash(1,.71,.11,0,1),G.thrust(.16),G.chop(0,.18,1)]},
  avci:{dagger:[G.push(1,.12),G.thrust(.18),G.push(1,.28)]}
 };
 for(const c in alt)for(const w in alt[c])alt[c][w]=alt[c][w].map((keys,i)=>{
  const id='c17_215_'+c+'_'+w+'_'+i;ANIMS[id]=keys;
  return {id,cue:keys[1][0]+.2*(keys[2][0]-keys[1][0])};
 });
 const clips={},names=['light_a','light_b','light_c'];
 for(const c in basic){
  const row=clips[c]=[];
  for(let i=0;i<3;i++){
   const name=(c==='avci'?'k_a_215_':'c17_215_'+c+'_')+i;
   if(chains[c])ANIMS[name]=chains[c][i];
   row.push(chains[c]?name:'c17_'+c+'_'+i);
  }
 }
 function active(r){return P&&r===P.rig&&CLS17.on&&Z?.kind==='dungeon'&&gate180(P,r)&&
  P.eq?.weapon&&r.weapon?.visible&&guard[P.cls];}
 function primary(p){return p.actSk&&p.actSk===SKILLS[basic[p.cls]]&&p.load[0]===basic[p.cls]&&p.act!=='rollstrike'&&p.act!=='combo3';}
 const draw=animRig,original=attack180;
 attack180=function(p){
  const k=original(p),m=p.rig?.m215;
  return k&&k!=='heavy'&&m&&m.stamp===p.actStamp&&active(p.rig)&&primary(p)?names[m.i]:k;
 };
 animRig=function(r,dt,s){
  if(!dt||!s||!active(r))return draw.apply(this,arguments);
  const p=P,c=p.cls,m=r.m215||(r.m215={stamp:-1,i:0,at:-10,w:0,view:{}});
  if(s.act&&s.act===p.act&&s.actDur>0&&primary(p)){
   // 64_anim bütün sınıflarda temel saldırıyı aynı üç hareketle maskeliyordu.
   // Yalnız o geçici pozu bırak; sendeleme, zafer ve diğer beceriler korunur.
   if(r.vA&&!BASIC3.includes(r.vA.n))return draw.apply(this,arguments);
   if(r.vA)r.vA=null;
   if(m.stamp!==p.actStamp){
    // Mızrak 'line': oyun kombo sayacı yok. Yalnız görsel, araya başka beceri girince sıfırla.
    m.i=c==='rahibe'?(p.actStamp===m.stamp+1&&T-m.at<1.1?(m.i+1)%3:0):
     clamp((p.actSk.a==='proj'?p.pc:p.combo)||0,0,2);
    m.stamp=p.actStamp;m.at=T;m.contact=impact180(p);
   }
   const view=m.view,phase=unit180(s.actT/s.actDur);
   const contact=yarma17(p)?CH17.contact:m.contact;
   view.spd=s.spd;view.T=s.T;view.hurt=s.hurt;view.actDur=s.actDur;
   const variant=alt[c]?.[r.wm10]?.[m.i];
   view.act=variant?.id||clips[c][m.i];
   view.actT=s.actDur*remap180(phase,contact,variant?.cue||accents[c]?.[m.i]||.4);
   // k_a_ adı GRIP10 çekişini açar; 91'in duvar saatine bağlı ikinci aynalamasını önle.
   if(c==='avci'){r.cbS10=p.actStamp;r.cb10=0;}
   m.w=0;
   return draw.call(this,r,dt,view);
  }
  const result=draw.apply(this,arguments);
  const target=s.act||r.vA||s.hurt>0?0:1-ease180((s.spd||0)/1.7);
  m.w+=(target-m.w)*(1-Math.exp(-dt*(target>m.w?10:21)));
  if(m.w>.001&&!s.act&&!r.vA){
   const w=m.w,g=guard[c],ch=r.chest.rotation;
   ch.x+=w*g[0];ch.y+=w*g[1];ch.z+=w*g[2];r.head.rotation.x-=w*g[0]*.67;
   if(!TWOH10[r.wm10]){
    r.armR.rotation.x+=w*g[3];r.armL.rotation.x+=w*g[4];
    r.armR.rotation.z+=w*g[5];r.armL.rotation.z+=w*g[6];
   }
  }
  return result;
 };
}
