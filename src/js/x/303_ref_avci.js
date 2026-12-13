/* 303 · Gölge Avcısı, on ayrı görsel vurgu.
   Referanslar yapımcı görüntülerinden alınmış tasarım yönleri; üçüncü taraf poz/varlık yok.
   262'nin var olan animasyon zamanları, kimliği ve gerçek beceri kuyrukları değişmez. */
{
 const channels=['chX','chY','chZ','hd','aRz','aLz','lk'];
 // Hazırlık, vurgu ve açılmaya üç ayrı eksen; her giriş ayrı bir okunur silüet.
 // Son kanal bacak yatağı, yalnız sabit poz için. Geri kaçışta var olan iniş korunur.
 const profiles={
  a_geri:      [[ .09,-.19, .10,-.06, .10,-.08, 0],[-.19, .06,-.14, .12, .21, .11, 0],[ .16, .19, .06,-.07,-.11,-.04, 0]],
  a_yagmur:    [[-.13,-.11,-.04,-.14, .07,-.05,-.07],[-.29, .08, .02,-.27, .16,-.10, .08],[-.09,-.03,-.04,-.05, .05,-.05, .02]],
  a_patlayici: [[ .12,-.17, .05,-.08, .02, .04, .10],[-.13, .24,-.12, .18, .26, .03,-.10],[-.07, .11, .06, .06, .06,-.07, .03]],
  a_buzoku:    [[ .02, .08,-.05,-.02,-.05,-.02,-.08],[-.03,-.12, .03,-.04, .11, .08,-.04],[ .03, .02,-.09, .02,-.07, .02, .03]],
  a_yildirim:  [[-.02,-.16, .08, .03,-.07,-.03, .06],[-.03, .27,-.08,-.02, .20,-.09,-.05],[ .06,-.20, .08, .02,-.14, .11, .03]],
  a_delici:    [[ .17,-.18,-.07, .06, .11,-.08,-.10],[-.12, .35, .08,-.09, .22, .02, .14],[-.14, .10,-.04, .09, .17,-.06,-.03]],
  a_olum:      [[-.26,-.34, .08,-.11, .13,-.08,-.07],[-.38, .24,-.15,-.20, .28,-.13, .11],[-.15,-.18, .11, .05,-.09, .11,-.04]],
  a_tuzak:     [[ .18, .17, .15,-.05,-.13, .11, .08],[ .34,-.09, .11, .16, .18,-.13,-.09],[ .13,-.16,-.08, .09, .05,-.04, .05]],
  a_isaret:    [[ .03,-.16,-.04,-.02,-.09, .04, .01],[-.05, .10, .13, .07, .09,-.09, .02],[ .02,-.05,-.10,-.05,-.06, .12,-.01]],
  a_duman:     [[-.14, .30, .14, .07,-.17, .16,-.08],[ .16,-.22,-.13,-.08, .28,-.10, .12],[ .24, .07, .08, .15,-.11, .11, .05]]
 };
 const classPoses=SKILLPOSE279.get().avci;
 const ease=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
 function pose(row,t,cue,scratch){
  // Compose the source’s own irregularly spaced beats; exact endpoints remain original.
  const gather=cue*.61,release=cue+(1-cue)*.32;
  let a,b,u;
  if(t<gather){a=null;b=row[0];u=ease(t/gather);}
  else if(t<cue){a=row[0];b=row[1];u=ease((t-gather)/(cue-gather));}
  else if(t<release){a=row[1];b=row[2];u=ease((t-cue)/(release-cue));}
  else{a=row[2];b=null;u=ease((t-release)/(1-release));}
  for(let i=0;i<channels.length;i++){const x=a?.[i]||0,y=b?.[i]||0;scratch[i]=x+(y-x)*u;}
 }
 const scratch=new Float32Array(channels.length);
 for(const [id,row] of Object.entries(profiles)){
  const clip=classPoses?.[id],keys=clip?.keys;
  if(!keys?.length||clip.owner!=='avci'||ANIMS[clip.id]!==keys)continue;
  // Preserve the owning keyframe array: 215 pose layer and 262 dash layer
  // both refer to it. Only these local, native keyed poses are changed.
  for(let i=1;i<keys.length-1;i++){
   const [t,target]=keys[i];pose(row,t,clip.cue,scratch);
   for(let j=0;j<channels.length;j++){
    const field=channels[j];
    // General stance solver still decides placement. Cap extra knee bias.
    target[field]=Math.max(-2.4,Math.min(2.4,(target[field]||0)+scratch[j]));
   }
  }
 }
 // Direct footage pass: Varus E separates the up-cast from the field, Q settles
 // back toward neutral before the target effect ends. These are chest/head
 // accents only, not new attack beats or altered grip/stance. Stay off cue.
 const video303={
  a_yagmur:[[-.075, .015,-.018,-.032],[.055,-.014, .018, .036]],
  a_delici:[[ .016,-.046, .024,-.008],[.052,-.073,-.029,-.023]]
 };
 for(const [id,[load,settle]] of Object.entries(video303)){
  const clip=classPoses?.[id];if(clip?.owner!=='avci'||ANIMS[clip.id]!==clip.keys)continue;
  for(const [t,p] of clip.keys.slice(1,-1)){
   const d=t<clip.cue?load:t>clip.cue?settle:null;
   if(!d)continue;
   for(let i=0;i<4;i++){const k=channels[i];p[k]=(p[k]||0)+d[i];}
  }
 }
}
