/* 350 · Zıpkın. Kısa bir toplanış, .30'daki gerçek salım ve tek omuz yankısı.
   215/262 zamanı oyunun actContact07 değerine eşler. Alt beden, mermi ve
   temas değişmez. 94 ve 214'teki genel kurma hareketi bu klibe ait değil. */
{
 const skill=SKILLS.b_harpun,q=SKILLPOSE279.find('arbalet',skill);
 const beats=[
  // faz, göğüs eğimi / dönüş / yana yatış, baş, iki üst kol
  [.11,.106,.044,.019,-.049,-1.37,-1.33],
  [.23,.117,.064,.032,-.064,-1.46,-1.43],
  [.30,.167,.116,.048,-.077,-1.55,-1.47],
  [.44,-.173,.092,.068,.074,-1.72,-1.61],
  [.69,.119,-.017,.004,-.049,-1.38,-1.31]
 ];
 if(q?.mode==='pose'&&q.cue===.30&&q.keys===ANIMS[q.id]&&q.keys.length===beats.length+2&&
    beats.every(([t],i)=>q.keys[i+1][0]===t)){
  for(let i=0;i<beats.length;i++){
   const [,chX,chY,chZ,hd,aR,aL]=beats[i];
   Object.assign(q.keys[i+1][1],{chX,chY,chZ,hd,aR,aL});
  }
  const release=SKILLPOSE279.release;
  SKILLPOSE279.release=function(c,sk){
   // İki el sabit bir dünya konumuna değil, animasyonlu nesneye bağlı kalır.
   if(sk===skill&&c==='arbalet'&&P?.cls===c&&P.actSk===sk&&P.act&&P.act!=='rollstrike'&&
      P.actContactStamp07===P.actStamp&&P.actContact07>0&&P.actDur>P.actContact07&&
      MODE==='play'&&Z?.kind==='dungeon'&&P.rig?.wm10==='xbow'&&!P.rig.roll10&&!P.rig.gm&&
      CLS17.on&&!SET.nf12&&SET.motion180!==false&&!KOR182.reduce.matches&&!CHG10.on&&
      !P.dead&&!P.riding&&!P.hurt&&!P.roll&&!P.leap&&!P.dashS&&!P.jump&&!P.whirl&&!P.ail?.frozen)return false;
   return release.apply(this,arguments);
  };
 }
}
