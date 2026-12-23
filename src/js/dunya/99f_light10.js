/* ================= 1.0.7+ · Işık: bölge/kısım geçişinde sis, gök, yönlü ışık 1,5 sn harmanlanır (sıçrama yok); oyuncu çevresinde sıcak kor, ortamda soğuk ay dolgusu ================= */
const LB10={t:1,dur:1.5,old:null,tgt:null,last:null};
const LBK10=['fog','bg','hc','hg','dc'];
function lbGet10(){return{fog:scene.fog.color.getHex(),bg:scene.background&&scene.background.isColor?scene.background.getHex():0,hc:hemi.color.getHex(),hg:hemi.groundColor.getHex(),dc:dirL.color.getHex(),hi:hemi.intensity,di:dirL.intensity,fn:scene.fog.near,ff:scene.fog.far};}
const LBC10=new THREE.Color(),LBD10=new THREE.Color(),LBCOLD10=new THREE.Color(0x3a5478);
{const _ae=applyEnv;applyEnv=function(z){const prev=Z&&LB10.started?lbGet10():null;_ae.apply(this,arguments);try{
  /* soğuk ay dolgusu: zindanlarda gök ışığı hafif maviye çekilir (sıcak meşale/kor ile kontrast) */
  if(z&&z.kind==='dungeon'&&!LOW){hemi.color.lerp(LBCOLD10,.22);}
  MES999.karart(z);/* 999: mahzen %20 daha karanlık */
  LB10.started=1;if(!prev){LB10.t=1;return;}LB10.old=prev;LB10.tgt=lbGet10();LB10.last=null;LB10.t=0;}catch(e){LB10.t=1;}};}
function lbMix10(a,b,k){LBC10.setHex(a);LBD10.setHex(b);return LBC10.lerp(LBD10,k).getHex();}
function lbTick10(dt){if(LB10.t>=1||!LB10.old)return;LB10.t=Math.min(1,LB10.t+dt/LB10.dur);const k=smooth(LB10.t),O=LB10.old,G=LB10.tgt,L=LB10.last,cur=lbGet10();
 /* bu karede başka bir sistem değeri değiştirdiyse yeni hedef odur */
 if(L)for(const key in cur){if(cur[key]!==L[key])G[key]=cur[key];}
 const w={fog:lbMix10(O.fog,G.fog,k),bg:lbMix10(O.bg,G.bg,k),hc:lbMix10(O.hc,G.hc,k),hg:lbMix10(O.hg,G.hg,k),dc:lbMix10(O.dc,G.dc,k),hi:lerp(O.hi,G.hi,k),di:lerp(O.di,G.di,k)};
 scene.fog.color.setHex(w.fog);if(scene.background&&scene.background.isColor)scene.background.setHex(w.bg);hemi.color.setHex(w.hc);hemi.groundColor.setHex(w.hg);dirL.color.setHex(w.dc);hemi.intensity=w.hi;dirL.intensity=w.di;
 LB10.last=lbGet10();if(LB10.t>=1){LB10.old=null;}}
{let lt=performance.now();const _rn=render;render=function(){const now=performance.now(),dt=Math.min(.25,(now-lt)/1000);lt=now;try{lbTick10(dt);}catch(e){LB10.t=1;}return _rn.apply(this,arguments);};}
/* sıcak kor: oyuncu meşalesi Orta/Yüksek profilde #ff9c4a */
if(!LOW)try{torch.color.setHex(0xff9c4a);}catch(e){}
