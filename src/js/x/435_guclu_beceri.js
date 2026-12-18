/* 435 · Beceri çıkışı: Kül Şövalyesi ve Fırtına Cadısı becerileri ses, ışık ve gövdeyle "güç toplar".
   Emre: "Skiller alalade hareketler değil, sesiyle etkisiyle hareketiyle görünürde çok güçlü olmalı".
   Vuruş anı 428'de; burada kullanım anı: ayak altında elementine göre halka, yükselen kıvılcım, el ucunda parlama,
   katmanlı yordamsal ses (şimşek çatlağı + gök gürültüsü, ateş uğultusu, buz çınlaması; şövalyede zırh ve yer gümbürtüsü)
   ve kısa bir gövde toplanması (cadı göğsü açıp geriye kavislenir, şövalye öne yüklenir). Gövde vurgusu özgündür,
   tür oyunlarındaki büyü ve ağır darbe sezgisinden; hiçbir oyunun hareketi kopyalanmadı. Kollar oyunun kendi
   saldırı yayında kalır, yalnız gövde, boyun ve baş bükülür (434 ile aynı kemik ölçekleri).
   Maliyetsiz temel saldırılar yalnız küçük kıvılcım alır. Yeni ışık yok, kare başına ayırma yok.
   SET.impact ve hareket azaltma tercihine uyar. Kapatma: SET.beceri435=false */
const BECERI435={
 t0:0,row:null,dur:.5,last:0,q:[],
 rows:{
  cadi:[[.22,[-9,0,0],[],[],[-7,0,0]],[.45,[-13,4,-3],[],[],[-10,3,0]],[.7,[7,-2,2],[],[],[5,-1,0]]],
  sovalye:[[.25,[-6,-6,0],[],[],[4,0,0]],[.5,[15,5,2],[],[],[9,-3,0]],[.75,[8,2,0],[],[],[4,0,0]]]
 },
 on(){return SET.beceri435!==false&&MODE==='play'&&!!P&&!P.dead&&(P.cls==='sovalye'||P.cls==='cadi');},
 snd(){return !!(AU.ctx&&SET.sound);},
 hand(){const K=P.rig?.kg170,h=K?.bones?.find(o=>o.n==='hand_r')?.b;if(!h)return null;h.getWorldPosition(this.v);return this.v;},
 v:new THREE.Vector3(),
 later(t,f){this.q.push([performance.now()+t,f]);},
 // Yordamsal ses katmanları (örnekleme yok)
 voice(cls,el,w){
  if(!this.snd())return;
  try{
   if(cls==='sovalye'){
    tone(52,.42,'sine',.32*w,30);nz(.32,420,.26*w,.8,70,'lowpass');      // yer gümbürtüsü
    nz(.12,3200,.09*w,3,1800);tone(620,.3,'triangle',.035*w,480,.03);    // zırh şıngırtısı
   }else if(el==='light'){
    nz(.06,7000,.2*w,1.5,2500);nz(.05,5200,.14*w,2,1800,'bandpass',.07); // çatlak
    tone(48,.7,'sawtooth',.1*w,26,.05);nz(.8,260,.24*w,.7,55,'lowpass',.05); // gök gürültüsü
   }else if(el==='fire'){
    nz(.55,700,.26*w,.6,160,'lowpass');tone(90,.5,'sine',.18*w,40);nz(.2,2400,.08*w,1.2,900,'bandpass',.06);
   }else{
    tone(1760,.35,'sine',.05*w,2200);tone(2640,.28,'sine',.035*w,3100,.04);nz(.45,5200,.1*w,1.4,2600,'highpass');
    tone(70,.4,'sine',.15*w,40);
   }
  }catch(_){}
 },
 cast(idx){
  if(!this.on())return;
  const V=VURUS428,lv=V.lv();if(!lv)return;
  const sk=SKILLS[P.load?.[idx]];if(!sk)return;
  const now=performance.now();
  const basic=!(sk.cost>0),el=V.COL[sk.el]?sk.el:'phys',cols=V.COL[el],hex=V.HEX[el],calm=V.calm();
  if(basic){if(now-this.last<180)return;this.last=now;sparks(P.x,.25,P.z,cols,4,2.4,.3,.05,-2);return;}
  this.last=now;
  const w=Math.min(1,V.weight(sk)*1.15)*lv,cls=P.cls;
  // gövde
  if(!calm){this.row=this.rows[cls];this.t0=now;this.dur=cls==='cadi'?.48:.42;}
  // ayak altı halkalar ve yükselen kıvılcım
  const x=P.x,z=P.z,r=1.6+1.4*w;
  ringFx(x,z,cls==='sovalye'?0xff8a3a:hex,.35,r,.42,.19,.85);
  this.later(110,()=>ringFx(x,z,cls==='sovalye'?0xffd29a:0xffffff,.2,r*.7,.32,.2,.55));
  sparks(x,.15,z,cls==='sovalye'?V.COL.fire:cols,10+16*w,3+3*w,.55,.08,cls==='sovalye'?3:-3);
  if(cls==='sovalye'){smoke(x,.1,z,4+5*w,[.12,.1,.08],.7,.7,.5);impactDecal(TEX.scorch,x,z,1.2+w,0xffffff,.45,6);}
  // el ucunda parlama
  const h=this.hand();
  if(h){flashFx(h.x,h.y,h.z,cls==='sovalye'?0xffb060:hex,.5+.5*w,.22);sparks(h.x,h.y,h.z,cols,6+8*w,2+2*w,.3,.06,cls==='cadi'?-1:6);}
  if(!calm){shake(.05+.08*w);if(typeof camPunch==='function'&&cls==='sovalye')camPunch(Math.sin(P.face),Math.cos(P.face),.08+.1*w);}
  this.voice(cls,el,.6+.4*w);
 },
 tick(){const now=performance.now();for(let i=this.q.length-1;i>=0;i--)if(this.q[i][0]<=now){const f=this.q[i][1];this.q.splice(i,1);try{f();}catch(_){}}}
};
ON.add('skill',idx=>{try{BECERI435.cast(idx);}catch(_){}},-1,'beceri435');
XTICK.push(()=>{if(BECERI435.q.length)BECERI435.tick();});
{const before435=applyStance180;applyStance180=function(r,K,p=P){
 const out=before435.apply(this,arguments);
 try{
  const B=BECERI435;
  if(B.row&&r&&K?.s&&p===P&&r===P.rig&&!LOW&&B.on()&&!(p.roll>0)){
   const u=(performance.now()-B.t0)/1000/B.dur;
   if(u>=1)B.row=null;
   else if(ACRO434.sample(B.row,u,1))ACRO434.draw(K);
  }
 }catch(e){}
 return out;};}
