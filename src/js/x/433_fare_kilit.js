/* 433 · Fare boştayken en yakın düşmana kilitlenme.
   Emre: "üç saniyedir mouse etkinliği yoksa karakter combatı en yakındaki düşmana kitleyerek yapsın".
   Fare 3 sn kıpırdamaz ve tuşu basılı değilse nişan imleçten çıkar: saldırı ve beceriler en yakın görünür düşmana
   kilitlenir, hedef ölene ya da menzilden çıkana kadar korunur. Fare kıpırdayınca ya da tıklanınca imleç nişanı döner.
   Tıklama ve basılı tutma etkinlik sayılır. Dokunmatik ve kumanda nişanına dokunmaz. Kapatma: SET.fare433=false */
const FARE433={
 t:performance.now(),on:false,e:null,ms:3000,
 idle(){return SET.fare433!==false&&MODE==='play'&&INP.mouse&&!INP.padAim&&!INP.joy&&!INP.pad&&!INP.mDown&&!INP.rDown&&performance.now()-this.t>this.ms;},
 ok(e){return e&&!e.dead&&!e.ally&&!e.gone&&e.rig?.root?.visible&&Z&&Z.enemies.indexOf(e)>=0;},
 near(range){let best=null,bd=range;for(const e of Z.enemies){if(!this.ok(e))continue;const d=dist(e.x,e.z,P.x,P.z);if(d<bd&&(d<2.5||losClear(P.x,P.z,e.x,e.z))){bd=d;best=e;}}return best;}
};
{
 const wake=e=>{if(e.pointerType&&e.pointerType!=='mouse')return;FARE433.t=performance.now();FARE433.on=false;FARE433.e=null;};
 addEventListener('pointermove',wake,{passive:true});addEventListener('pointerdown',wake,{passive:true});addEventListener('wheel',wake,{passive:true});
 // Diğer modüller nişanı INP.mouse&&INP.mAim ile okur: boşta bu false döner, yazılan değer saklanır.
 let m=!!INP.mAim;
 Object.defineProperty(INP,'mAim',{configurable:true,enumerable:true,get(){return m&&!FARE433.on;},set(v){m=v;}});
 XTICK.push(()=>{try{const was=FARE433.on;FARE433.on=FARE433.idle();if(was&&!FARE433.on)FARE433.e=null;}catch(_){FARE433.on=false;}});
}
{const _at=aimTarget;aimTarget=function(range){const r=_at.apply(this,arguments);
 try{
  if(!FARE433.on||(INP.lockE&&!INP.lockE.dead)||!Z||!P)return r;
  const R0=range||8,o=FARE433.e;
  if(FARE433.ok(o)&&dist(o.x,o.z,P.x,P.z)<=R0*1.2){TG15.e=o;TG15.t=performance.now();return{x:o.x,z:o.z,e:o};}
  const e=FARE433.near(R0);FARE433.e=e;
  if(e){TG15.e=e;TG15.t=performance.now();return{x:e.x,z:e.z,e};}
 }catch(_){}
 return r;};}
