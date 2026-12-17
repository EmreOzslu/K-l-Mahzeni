/* Mahzen ayak sesi: eski kayıt ve zemin sesi, aynı gerçek adımda. */
(()=>{
 const rawTerrain=stepSnd7,rawUpdate=updatePlayer;
 let player=null,zone=null,due=0;
 const walking=()=>P&&Z&&Z.kind==='dungeon'&&!P.riding;
 // 77'nin ayrı mesafe sayacı mahzende ikinci bir ayak sesi başlatmasın.
 stepSnd7=function(){if(!walking())return rawTerrain.apply(this,arguments);};
 updatePlayer=function(dt){
  if(!walking()||P.dead){player=null;zone=null;due=0;return rawUpdate.apply(this,arguments);}
  const p=P,z=Z,x=p.x,w=p.z,ground=!p.roll&&!p.leap&&!p.dashS;
  const play=sfx;
  // Sadece yerel yürüyüşün eski zamanlayıcısını sustur; öteki sesler aynen geçer.
  sfx=function(k){if(k!=='step')return play.apply(this,arguments);};
  let result;
  try{result=rawUpdate.apply(this,arguments);}finally{sfx=play;}
  if(P!==p||Z!==z||p.dead||p.riding){
   player=null;zone=null;due=0;return result;
  }
  if(player!==p||zone!==z){player=p;zone=z;due=0;}
  if(!ground||dt<=0||!p.moving||(!INP.mv.x&&!INP.mv.z))return result;
  const distance=Math.hypot(p.x-x,p.z-w);
  // Duvara yaslanma, donma, sıçrama ve büyük konum sıçramaları adım değildir.
  if(!(distance>0.0001&&distance<=Math.min(1.5,p.moving*dt+.01)))return result;
  due-=distance;
  if(due<=1e-6){
   due+=1.5;
   // Web Audio freezes currentTime while suspended; never queue an old footfall.
   // Distance has already been consumed, so waking preserves the next cadence.
   if(!AU.ctx||AU.ctx.state!=='running'||!audible10()||AU.gate?.gain.value===0)return result;
   const had=Object.prototype.hasOwnProperty.call(SET,'s628adim'),previous=SET.s628adim;
   // 628'in yeni metal/kumaş katmanını bu iki eşzamanlı ses için devre dışı bırak.
   SET.s628adim=false;
   try{play('step');rawTerrain();}finally{if(had)SET.s628adim=previous;else delete SET.s628adim;}
  }
  return result;
 };
})();
