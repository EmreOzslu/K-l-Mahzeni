/* ================= BECERİ ANİMASYON KÜTÜPHANESİ: her beceriye anahtar kareli poz eğrileri (ANIMS) =================
   every skill gets its own keyframed motion (anticipation → strike ≈ 0.3 → follow-through)
   pose fields: aL/aR arm pitch (− = forward/up), aLz/aRz arm roll, chX lean, chY twist, chZ side lean,
   y hop, sp spin (rad), fw lunge, lg kneel, lk leg kick, hd head pitch */
const AF=['aL','aR','aLz','aRz','chX','chY','chZ','y','sp','fw','lg','lk','hd'];
const ANIMS={};
const N0={};
const smooth=t=>t*t*(3-2*t);
// Üçüncü argüman yalnız dahili, anlık tüketilen poz veya göğüs dönüşü içindir.
// İki argümanlı çağrılar önceki gibi bağımsız bir nesne döndürür.
function poseAt(keys,t,target){let i=0;while(i<keys.length-2&&t>keys[i+1][0])i++;const[a,pa]=keys[i],[b,pb]=keys[i+1];let k=b>a?clamp((t-a)/(b-a),0,1):1;
 k=pb.e==='out'?1-Math.pow(1-k,3):pb.e==='in'?k*k*k:pb.e==='snap'?1-Math.pow(1-k,5):smooth(k);
 if(target==='chY'){const va=pa.chY||0,vb=pb.chY||0;return va+(vb-va)*k;}
 const o=target&&typeof target==='object'?target:{};for(const f of AF){const va=pa[f]||0,vb=pb[f]||0;o[f]=va+(vb-va)*k;}
 for(let j=0;j<4;j++){const f=AF[j];if(pa[f]===undefined&&pb[f]===undefined)o[f]=undefined;}return o;}
const G={
 slash:(sd=1,hi=1,lg=.25,spin=0,two=0)=>[[0,{}],[.22,{aR:-2.1*hi-.3,aRz:-.55*sd,chY:.7*sd,chX:-.12,fw:-.06,aL:two?-2*hi:-.35,hd:-.1,e:'out'}],
  [.34,{aR:.75,aRz:-.2,chY:-.8*sd,chX:.32,fw:lg,sp:spin*.55,aL:two?.55:.25,lg:.15,e:'snap'}],[.68,{aR:.85,aRz:-.15,chY:-.88*sd,chX:.24,fw:lg*.85,sp:spin*.95,aL:two?.6:.3,lg:.12}],[1,{sp:spin}]],
 back:(lg=.25)=>[[0,{}],[.2,{aR:-.6,aRz:.9,chY:-.75,chX:-.08,aL:-.3,e:'out'}],[.34,{aR:-1.2,aRz:-1.5,chY:.85,chX:.28,fw:lg,aL:.3,lg:.12,e:'snap'}],[.7,{aR:-1.1,aRz:-1.6,chY:.9,chX:.2,fw:lg*.8}],[1,{}]],
 chop:(hop=0,kn=.25,two=1)=>[[0,{}],[.24,{aR:-3.05,aL:two?-3.05:-.4,chX:-.38,y:hop*.35,hd:-.25,fw:-.08,e:'out'}],[.36,{aR:.55,aL:two?.55:.2,chX:.62,y:0,lg:kn,fw:.32,hd:.2,e:'snap'}],[.72,{aR:.5,aL:two?.5:.2,chX:.55,lg:kn*.9,fw:.3}],[1,{}]],
 thrust:(lg=.55)=>[[0,{}],[.2,{aR:.35,aRz:-.2,chY:.55,chX:-.1,fw:-.12,aL:-.6,e:'out'}],[.32,{aR:-1.62,aRz:-.05,chY:-.45,chX:.35,fw:lg,aL:.4,lg:.18,e:'snap'}],[.7,{aR:-1.55,chY:-.4,chX:.3,fw:lg*.9,aL:.4,lg:.15}],[1,{}]],
 upper:()=>[[0,{}],[.22,{aR:.6,aRz:-.3,chX:.35,lg:.35,y:-.05,e:'out'}],[.36,{aR:-3,aRz:-.15,chX:-.35,y:.45,hd:-.3,e:'snap'}],[.7,{aR:-2.9,chX:-.3,y:.2}],[1,{}]],
 spin:(turns=1,hop=0)=>[[0,{}],[.15,{aLz:1.2,aRz:-1.2,aL:-.4,aR:-.4,chX:.1,e:'out'}],[.85,{aLz:1.45,aRz:-1.45,aL:-.2,aR:-.3,sp:Math.PI*2*turns,y:hop,chX:.15,e:'in'}],[1,{sp:Math.PI*2*turns}]],
 roar:()=>[[0,{}],[.2,{aL:.4,aR:.4,chX:.3,lg:.2,hd:.2,e:'out'}],[.36,{aL:-2.6,aR:-2.6,aLz:.9,aRz:-.9,chX:-.42,hd:-.55,y:.12,e:'snap'}],[.78,{aL:-2.5,aR:-2.5,aLz:1,aRz:-1,chX:-.38,hd:-.5,y:.05}],[1,{}]],
 stomp:()=>[[0,{}],[.24,{lk:-1.1,aLz:.9,aRz:-.9,chX:-.15,y:.1,e:'out'}],[.36,{lk:.15,aLz:1.1,aRz:-1.1,chX:.35,lg:.3,e:'snap'}],[.75,{aLz:1,aRz:-1,chX:.3,lg:.25}],[1,{}]],
 bash:()=>[[0,{}],[.2,{aL:-.6,aLz:.4,chY:-.5,fw:-.15,e:'out'}],[.34,{aL:-1.45,aLz:.1,chY:.25,chX:.4,fw:.7,lg:.2,e:'snap'}],[.7,{aL:-1.4,chX:.35,fw:.6}],[1,{}]],
 leap:()=>[[0,{}],[.15,{lg:.5,aL:.5,aR:.5,chX:.3,e:'out'}],[.5,{aL:-3,aR:-3,chX:-.3,y:.1,hd:-.3}],[.75,{aL:.6,aR:.6,chX:.7,lg:.45,fw:.2,e:'snap'}],[1,{}]],
 ground:()=>[[0,{}],[.22,{aR:-2.6,chX:-.2,y:.15,e:'out'}],[.36,{aR:.9,chX:.85,lg:.75,fw:.2,hd:.3,e:'snap'}],[.8,{aR:.9,chX:.8,lg:.7,fw:.2}],[1,{}]],
 dash:()=>[[0,{}],[.15,{chX:.55,aL:.6,aR:-1.4,lg:.2,e:'out'}],[.8,{chX:.6,aL:.7,aR:-1.5,fw:.2}],[1,{}]],
 /* casting */
 push:(sd=1,rec=.15)=>[[0,{}],[.18,{aR:sd>0?.3:-.3,aL:-.3,chY:.4*sd,chX:-.1,e:'out'}],[.3,{aR:sd>0?-1.65:-.5,aL:sd>0?-.4:-1.65,aRz:-.05,chY:-.3*sd,chX:.22,fw:rec*.5,e:'snap'}],[.65,{aR:sd>0?-1.6:-.4,aL:sd>0?-.3:-1.6,chX:.15,fw:rec*.4}],[1,{}]],
 both:(rec=.12)=>[[0,{}],[.2,{aL:-.8,aR:-.8,aLz:.5,aRz:-.5,chX:-.2,fw:-.08,e:'out'}],[.32,{aL:-1.7,aR:-1.7,aLz:-.15,aRz:.15,chX:.25,fw:rec,e:'snap'}],[.7,{aL:-1.6,aR:-1.6,chX:.2,fw:rec*.8}],[1,{}]],
 raise:(hop=.1)=>[[0,{}],[.22,{aL:-.4,aR:-.4,lg:.25,chX:.2,e:'out'}],[.36,{aL:-3,aR:-3,aLz:.3,aRz:-.3,chX:-.4,y:hop,hd:-.6,e:'snap'}],[.82,{aL:-2.95,aR:-2.95,aLz:.35,aRz:-.35,chX:-.38,hd:-.55,y:hop*.5}],[1,{}]],
 nova:()=>[[0,{}],[.25,{aL:-1.3,aR:-1.3,aLz:-.7,aRz:.7,chX:.3,lg:.3,e:'out'}],[.36,{aL:-1,aR:-1,aLz:1.5,aRz:-1.5,chX:-.25,y:.18,hd:-.3,e:'snap'}],[.78,{aL:-.9,aR:-.9,aLz:1.45,aRz:-1.45,chX:-.2,y:.08}],[1,{}]],
 whip:(sd=1)=>[[0,{}],[.2,{aR:-1.2,aRz:.9*sd,chY:.7*sd,e:'out'}],[.32,{aR:-1.3,aRz:-1.4*sd,chY:-.8*sd,chX:.2,fw:.12,e:'snap'}],[.7,{aR:-1.2,aRz:-1.5*sd,chY:-.85*sd,chX:.15}],[1,{}]],
 circle:()=>[[0,{}],[.2,{aL:-1.2,aR:-1.2,aLz:.6,aRz:.2,chY:.3}],[.4,{aL:-1.6,aR:-.8,aLz:-.2,aRz:-.6,chY:-.3}],[.6,{aL:-.8,aR:-1.6,aLz:.6,aRz:.2,chY:.3}],[.8,{aL:-2.4,aR:-2.4,aLz:.4,aRz:-.4,chX:-.3,y:.1,e:'snap'}],[1,{}]],
 pray:()=>[[0,{}],[.3,{aL:-1.3,aR:-1.3,aLz:-.45,aRz:.45,chX:.25,hd:.35,lg:.25}],[.45,{aL:-3,aR:-3,aLz:-.1,aRz:.1,chX:-.35,hd:-.5,y:.1,e:'snap'}],[.85,{aL:-2.9,aR:-2.9,chX:-.3,hd:-.45}],[1,{}]],
 twirl:()=>[[0,{}],[.2,{aR:-2.9,aL:-.6,chX:-.2}],[.75,{aR:-2.9,aL:-.6,sp:Math.PI*2,y:.25,e:'in'}],[.88,{aR:.6,chX:.5,lg:.3,sp:Math.PI*2,e:'snap'}],[1,{sp:Math.PI*2}]],
 snap:()=>[[0,{}],[.15,{aR:-.9,aRz:.4,e:'out'}],[.24,{aR:-1.75,aRz:-.3,chX:.12,e:'snap'}],[.5,{aR:-1.6,aRz:-.3}],[1,{}]],
 meteor:()=>[[0,{}],[.4,{aL:-3,aR:-3,aLz:.2,aRz:-.2,chX:-.5,hd:-.7,y:.15}],[.55,{aL:-.2,aR:-.2,chX:.75,lg:.6,y:0,fw:.15,e:'snap'}],[.88,{aL:-.1,aR:-.1,chX:.7,lg:.55}],[1,{}]],
 ward:()=>[[0,{}],[.25,{aL:-1.6,aR:-1.6,aLz:-.8,aRz:.8,chX:.3,lg:.3,e:'out'}],[.4,{aL:-1.2,aR:-1.2,aLz:1.2,aRz:-1.2,chX:-.15,y:.08,e:'snap'}],[.8,{aL:-1.1,aR:-1.1,aLz:1.1,aRz:-1.1}],[1,{}]],
 summon:()=>[[0,{}],[.25,{aL:.3,aR:.3,aLz:.6,aRz:-.6,chX:.6,lg:.4,hd:.3}],[.45,{aL:-2.4,aR:-2.4,aLz:.9,aRz:-.9,chX:-.35,y:.12,hd:-.5,e:'snap'}],[.85,{aL:-2.3,aR:-2.3,aLz:.9,aRz:-.9,chX:-.3}],[1,{}]],
 curse:()=>[[0,{}],[.2,{aR:-.8,aRz:.5,chY:.4,hd:.1}],[.34,{aR:-1.8,aRz:-.1,chY:-.2,chX:.2,fw:.12,hd:-.1,e:'snap'}],[.85,{aR:-1.75,chY:-.2,chX:.2,fw:.1}],[1,{}]],
 blood:()=>[[0,{}],[.25,{aR:-1.6,aRz:.7,aL:-1.2,aLz:-.5,chX:.4,lg:.2}],[.4,{aR:-2.2,aL:-2.2,aLz:.8,aRz:-.8,chX:-.3,y:.1,e:'snap'}],[.8,{aR:-2.1,aL:-2.1,aLz:.8,aRz:-.8}],[1,{}]],
 /* bow */
 bow:(up=0,kn=0,rapid=0)=>[[0,{}],[.18,{aL:-1.55-up,aR:-1.4-up,aRz:.25,aLz:-.05,chX:-up*.4,chY:.15,lg:kn,e:'out'}],[.3,{aL:-1.55-up,aR:-1.2-up,aRz:.55,chX:-up*.4-.05,chY:.25,lg:kn}],[.38,{aL:-1.6-up,aR:-.9-up,aRz:.9,chX:-up*.4-.12,fw:-.06,lg:kn,e:'snap'}],
  ...(rapid?[[.55,{aL:-1.55-up,aR:-1.3-up,aRz:.4,chX:-up*.4,lg:kn}],[.68,{aL:-1.6-up,aR:-.9-up,aRz:.9,chX:-up*.4-.12,fw:-.06,lg:kn,e:'snap'}]]:[]),[.85,{aL:-1.4-up,aR:-1-up,aRz:.6,lg:kn*.8}],[1,{}]],
 bowSpin:()=>[[0,{}],[.15,{aL:-1.55,aR:-1.3,aRz:.5}],[.8,{aL:-1.55,aR:-1,aRz:.8,sp:Math.PI*2,y:.2,e:'in'}],[1,{sp:Math.PI*2}]],
 flip:()=>[[0,{}],[.15,{lg:.4,chX:.3,e:'out'}],[.5,{y:.55,fw:-.6,chX:-.7,aL:-1.5,aR:-1.1,aRz:.6,lk:-.9,hd:-.4}],[.8,{y:.1,fw:-.5,chX:-.2,aL:-1.5,aR:-1,lg:.35}],[1,{}]],
 toss:(over=0)=>over?[[0,{}],[.25,{aR:-2.9,aRz:.4,chX:-.3,chY:.4,e:'out'}],[.38,{aR:-.8,aRz:-.2,chX:.35,chY:-.4,fw:.15,e:'snap'}],[.7,{aR:-.6,chX:.3,chY:-.4}],[1,{}]]
  :[[0,{}],[.25,{aR:.9,chX:.35,lg:.35,chY:.3,e:'out'}],[.38,{aR:-1.4,chX:-.05,lg:.15,chY:-.2,fw:.1,e:'snap'}],[.7,{aR:-1.3,lg:.1}],[1,{}]],
 /* crossbow */
 xb:(rec=.18,up=0,kn=0,n=1,sw=0)=>{const k=[[0,{aL:-1.35-up,aR:-1.45-up,chX:-up*.45,lg:kn}],[.18,{aL:-1.4-up,aR:-1.5-up,chX:-up*.45-.02,lg:kn,chY:sw?.55:0}]];for(let i=0;i<n;i++){const t0=.22+i*(.5/n);
   k.push([t0+.04,{aL:-1.85-up,aR:-1.95-up,chX:-up*.45-rec*1.6,fw:-rec,lg:kn,hd:-.15,chY:sw?.55-1.1*(i+1)/n:0,e:'snap'}]);k.push([t0+.5/n*.85,{aL:-1.4-up,aR:-1.5-up,chX:-up*.45,fw:-rec*.4,lg:kn,chY:sw?.55-1.1*(i+1)/n:0}]);}
  k.push([1,{aL:-.3,aR:-.4}]);return k;},
 xblast:()=>[[0,{aL:-1.35,aR:-1.45}],[.15,{aL:-1.4,aR:-1.5,lg:.3,chX:.15}],[.24,{aL:-2.3,aR:-2.4,chX:-.6,fw:-.55,y:.18,hd:-.4,e:'snap'}],[.6,{aL:-1.7,aR:-1.8,chX:-.25,fw:-.5,lg:.25}],[1,{}]],
 xcharge:()=>[[0,{aL:-1.4,aR:-1.5}],[.12,{aL:-1.42,aR:-1.52,chY:.05,lg:.2}],[.2,{aL:-1.38,aR:-1.48,chY:-.05,lg:.22}],[.28,{aL:-1.42,aR:-1.52,chY:.05,lg:.24}],[.36,{aL:-2.1,aR:-2.2,chX:-.45,fw:-.3,hd:-.3,e:'snap'}],[.7,{aL:-1.5,aR:-1.6,chX:-.1,fw:-.25}],[1,{}]],
 reload:()=>[[0,{}],[.2,{aR:-1.4,aL:-.9,aLz:.5,chX:.2}],[.35,{aR:-1.4,aL:-1.5,aLz:-.2}],[.5,{aR:-1.4,aL:-.9,aLz:.5}],[.65,{aR:-1.4,aL:-1.5,aLz:-.2}],[.8,{aR:-2.8,aL:-2.8,aLz:.6,aRz:-.6,chX:-.4,y:.12,hd:-.4,e:'snap'}],[1,{}]],
 kickflip:()=>[[0,{}],[.18,{lk:-1.5,chX:-.25,aL:-1.4,aR:-1.5,e:'snap'}],[.45,{y:.5,fw:-.6,chX:-.6,lk:-.6,aL:-1.6,aR:-1.7,hd:-.3}],[.8,{y:.08,fw:-.45,lg:.4,aL:-1.4,aR:-1.5}],[1,{}]],
 deploy:()=>[[0,{}],[.25,{lg:.75,chX:.7,aR:-.6,aL:-.6,fw:.15}],[.4,{lg:.8,chX:.8,aR:.5,aL:.5,fw:.2,e:'snap'}],[.8,{lg:.5,chX:.4,aR:-.2,aL:-.2}],[1,{}]],
 mortar:()=>[[0,{}],[.25,{lg:.65,chX:-.55,aL:-2.5,aR:-2.6,hd:-.6}],[.36,{lg:.8,chX:-.9,aL:-2.9,aR:-3,fw:-.45,y:.1,hd:-.7,e:'snap'}],[.8,{lg:.6,chX:-.6,aL:-2.5,aR:-2.6,fw:-.35}],[1,{}]]
};
function defAnim(k,g){ANIMS[k]=g;}
const SKA={
 s_yarma:['slash',1,1,.3],s_ezici:['chop',0,.35],s_nara:['roar'],s_hamle:['leap'],s_kasirga:['spin',2],s_alev:['slash',1,.7,.45,0,1],s_kalkan:['bash'],s_deprem:['ground'],
 s_demir:['ward'],s_kilic:['whip',1],s_yeryarigi:['chop',.2,.5],s_totem:['stomp'],s_gok:['upper'],s_zincir:['whip',-1],s_kiyamet:['meteor'],s_kanli:['back'],
 c_kivilcim:['snap'],c_atestopu:['push',1,.2],c_buzhalka:['nova'],c_zincir:['whip',1],c_buzmizrak:['push',-1,.3],c_alevduvar:['circle'],c_isin:['dash'],c_kar:['raise',.15],
 c_yorunge:['circle'],c_goktasi:['meteor'],c_ejder:['both',.3],c_buzkalkan:['ward'],c_tesla:['stomp'],c_yildirim:['raise',.25],c_sifir:['twirl'],c_atesyag:['raise',.1],
 a_hizli:['bow',0,0,0],a_coklu:['bow',.05,0,0],a_bicak:['slash',1,.6,.35],a_geri:['flip'],a_yagmur:['bow',.55,0,0],a_patlayici:['bow',0,.35,0],a_tuzak:['toss',0],a_golge:['dash'],
 a_buzoku:['bow',.1,0,1],a_dans:['spin',1],a_duman:['toss',1],a_isaret:['curse'],a_balista:['deploy'],a_yildirim:['bow',0,0,1],a_delici:['bow',0,.6,0],a_olum:['bowSpin'],
 r_kesik:['slash',-1,.8,.3,0,1],r_mizrak:['push',1,.25],r_iskelet:['summon'],r_ceset:['curse'],r_kangolu:['ground'],r_kemikzirh:['ward'],r_curume:['curse'],r_dalga:['nova'],
 r_buyucu:['summon'],r_hapis:['raise',.05],r_kanmizrak:['blood'],r_firtina:['circle'],r_golem:['pray'],r_hasat:['spin',1],r_hale:['nova'],r_can:['pray'],
 b_atis:['xb',.16],b_sacma:['xblast'],b_bomba:['toss',1],b_takla:['kickflip'],b_harpun:['xb',.32,0,.2],b_tuzak:['toss',0],b_taret:['deploy'],b_yagmur:['xb',.2,.65,0,3],
 b_zincir:['xb',.2,0,0,1,1],b_isaret:['curse'],b_havan:['mortar'],b_barut:['reload'],b_alev:['xb',.08,0,0,4,1],b_yildirim:['xcharge'],b_kiyamet:['xb',.14,.3,.25,5]
};
for(const k in SKA){const[g,...a]=SKA[k];if(G[g])ANIMS['k_'+k]=G[g](...a);if(SKILLS[k])SKILLS[k].anim='k_'+k;}
/* basic-attack combo variants for arc skills */
ANIMS.combo1=G.back(.3);ANIMS.combo2=G.chop(.35,.4);
ANIMS.combo3=G.spin(1,.45);ANIMS.rollstrike=G.thrust(.9);
