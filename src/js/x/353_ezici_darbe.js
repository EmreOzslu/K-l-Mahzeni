/* 353 · Ezici Darbe, kılıç/büyük kılıç. Sahneye özel siluet: ağırlığı topla,
   dizlerin üzerine in, omuzları darbeyi takip ettir ve kılıcı gardda karşıla.
   Oyunun temas saati ve 214'teki iki avuç çözümü değişmez. */
{
 const id='scene353_ezici_darbe',original=ANIMS.scene261_sovalye_s_ezici,skill=SKILLS.s_ezici;
 if(original&&skill){
  const keys=[
   [0,{...original[0][1]}],
   [.155,{aR:-1.30,aL:-1.23,aRz:-.23,aLz:.17,chX:-.10,chY:.28,chZ:.094,lg:.13,lk:-.035,fw:-.045,hd:.048}],
   [.28,{aR:-2.28,aL:-1.93,aRz:-.30,aLz:.24,chX:-.24,chY:.51,chZ:.143,lg:.27,lk:-.12,fw:-.058,hd:.119}],
   [.42,{aR:-.73,aL:-1.43,aRz:.13,aLz:.20,chX:.49,chY:-.18,chZ:-.088,lg:.41,lk:.09,fw:.17,hd:-.14}],
   [.556,{aR:-.42,aL:-1.13,aRz:.26,aLz:.14,chX:.44,chY:-.49,chZ:-.124,lg:.34,lk:.06,fw:.135,hd:-.13}],
   [.779,{aR:-.53,aL:-.78,aRz:.14,aLz:.05,chX:.15,chY:-.20,chZ:-.036,lg:.15,fw:.038,hd:-.033}],
   [1,{...original.at(-1)[1]}]
  ];
  keys.cont253=true;
  ANIMS[id]=keys;
  const pose={id,skill:'s_ezici',cue:.42,mode:'pose',owner:'sovalye',keys};
  const find=SKILLPOSE279.find;
  SKILLPOSE279.find=function(c,sk){
   const p=P,r=p?.rig;
   if(sk===skill&&c==='sovalye'&&p?.cls===c&&p.actSk===sk&&p.act&&p.act!=='rollstrike'&&
      p.actContactStamp07===p.actStamp&&p.actContact07>0&&p.actDur>p.actContact07&&
      MODE==='play'&&Z?.kind==='dungeon'&&(r?.wm10==='sword'||r?.wm10==='great')&&
      r.weapon?.visible&&r.weapon.parent===r.handR&&!r.shield?.visible&&!r.weaponL10?.visible&&
      CLS17.on&&!SET.nf12&&SET.motion180!==false&&!KOR182.reduce.matches&&!CHG10.on&&
      !r.roll10&&!r.gm&&!p.dead&&!p.riding&&!p.hurt&&!p.roll&&!p.leap&&!p.dashS&&!p.jump&&!p.whirl&&!p.ail?.frozen)
    return pose;
   return find.apply(this,arguments);
  };
 }
}
