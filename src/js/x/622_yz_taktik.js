/* ================= 622 · Düşman YZ taktikleri (621 Grup Beyni üstüne) =================
  2  · Kıskaç: oyuncu öndeki düşmanla meşgulken kanat türleri (flank) sırtına dolanır; arkadan vurmadan önce hırlar (ses uyarısı).
       Komutan "kuşat" derse ön saftaki herkes kanatlara açılır. 3. kattan önce yok.
  3  · Okçu hattı: önünde dost duran menzilli düşman ateş etmez, yana kayıp atış yolu açar. Ezici (slammer) türler okçunun
       önüne, oyuncuyla okçunun arasına girer: önce kalkanı aşman gerekir.
  14 · Arazi: oyuncu dar geçitteyse yakın saldırı jetonu 2'ye iner ve en yakın ezici "kalkan duvarı" olur (önden %40 az hasar,
       yavaş ilerler); açık alanda dört ve üstü ön saf kanatlara yayılır.
  16 · Destek: çağırıcılar ve paketteki bir cüppeli menzilli "destekçi" olur: canı %60 altındaki ön safı 0,8 sn'lik büyüyle
       %20 iyileştirir ya da oyuncuyla boğuşana 2,2 sn kalkan örer. Büyü sırasında vurulursa kesilir. 6. kattan önce yok.
  4  · Komutan (100'lük belge 39): dört ve üstü düşmanlı mangada bir seçkin (yoksa en iri ön saf) Çavuş olur; 6,5 sn'de bir
       boru çalar (sarı halka): kuşat, hücum (jeton +1, %15 hız) ya da geri çekil. Öldürülünce manga morali çöker. 8. kattan önce yok.
  5  · Moral (belge 20): manga morali 0–100. Ölüm (çavuş 40, seçkin 14, sıradan 7) ve Zincir İnfazı (22) düşürür; sessizlikte geri
       dolar. Cesaret eşiğinin altına düşen düşman kaçar (2,5 sn, sonsuz kovalatmaz), siner (1,8 sn, %20 fazla hasar alır) ya da
       çılgına döner (%25 hız, %20 hasar). Patron, bekçi, lord ve çavuş korkmaz.
  6  · Haberci: uyanan düşman bazen 0,95 sn bağırır (sarı halka, hırıltı); vurulup sersemlerse ya da ölürse bağıramaz. Bağırırsa
       20 m içindeki en çok 3 uyuyan düşman uyanıp gelir. Yeni düşman doğmaz (tohum bozulmaz). 2. kattan önce yok.
 Kare başına: manga listesi 621'den; sabit tablolar; büyü/bağırma zamanlayıcıları düşmanın üstünde.
 Kapatma: SET.yz622=false. Çevrimiçi misafirde çalışmaz. */
const YZ622={T:0,M:100,mT:0,emptyT:0,order:null,orderT:0,cmdT:0,herT:0,corr:0,
 MIN:{kiskac:3,haberci:2,destek:6,komutan:8,moral:1,arazi:1},
 on(){return YZ621.on()&&!(typeof SET!=='undefined'&&SET.yz622===false);},
 gate(k){if(!this.on())return false;const f=(typeof Z!=='undefined'&&Z&&(Z.ff||Z.floor))||1;if(f<(this.MIN[k]||1))return false;
  return typeof YZ625==='undefined'||YZ625.allow(k);}
};
function reach622(e){return e.d.reach*(e.d.sc||1)*(e.rar===2?1.1:1)+.3;}
function id622(e){return e.id622||(e.id622=1+(Math.random()*997|0));}
function brave622(e){return e.boss||e.guard||e.lord||e.cmd622||e.mapBoss;}
/* dar geçit: oyuncunun iki yanı (mangaya dik) duvarsa */
function corridor622(){const S=YZ621.S;if(!S.n||typeof blocked!=='function')return 0;let ux=S.cx-P.x,uz=S.cz-P.z;const l=Math.hypot(ux,uz);if(l<.5)return 0;ux/=l;uz/=l;
 const a=blocked(P.x+uz*1.7,P.z-ux*1.7,.2),b=blocked(P.x-uz*1.7,P.z+ux*1.7,.2);return a&&b?1:0;}
function fx622(x,z,col){try{ringFx(x,z,col,.3,2.2,.5);}catch(_){}}

/* ---------- 6 · Haberci + 16 · destek büyüsü + 4 · çavuş borusu: hepsi "kanal" (cast) ---------- */
function chan622(e,kind,t,tg){e.ch622={k:kind,t,tg};e.act='cast';e.actT=0;e.actDur=t;e.hitDone=1;e.onAct=null;}
function chanTick622(e,dt){const c=e.ch622;if(!c)return false;
 const cut=e.dead||(e.ail&&(e.ail.stunned>0||e.ail.frozen>0))||e.hurt>.55;
 if(cut){e.ch622=null;e.act=null;if(!e.dead&&c.k==='her')try{msg(T16('Haberci susturuldu','Herald silenced'));}catch(_){}return false;}
 c.t-=dt;e.actT=e.actDur-c.t;if(c.t>0)return true;e.ch622=null;e.act=null;e.cd=Math.max(e.cd||0,.4);
 if(c.k==='her'){let n=0;const L=pool621().filter(o=>!o.dead&&!o.aggro&&!o.boss&&Math.hypot(o.x-e.x,o.z-e.z)<20).sort((a,b)=>Math.hypot(a.x-e.x,a.z-e.z)-Math.hypot(b.x-e.x,b.z-e.z));
  for(const o of L){if(n>=3)break;o.aggro=true;o.aw622=1;o.call622=1;n++;fx622(o.x,o.z,0xffc040);}
  if(n)try{sfx('roar');}catch(_){}}
 else if(c.k==='heal'&&c.tg&&!c.tg.dead){c.tg.hp=Math.min(c.tg.max,c.tg.hp+c.tg.max*.2*DAY1081.sifa(c.tg));fx622(c.tg.x,c.tg.z,0x60ff90);try{sparks(c.tg.x,1.2,c.tg.z,[[.5,1,.6]],12,3,.4,.1);}catch(_){}}
 else if(c.k==='shield'&&c.tg&&!c.tg.dead){c.tg.shieldT=Math.max(c.tg.shieldT||0,2.2);try{sfx('shield');}catch(_){}}
 else if(c.k==='cmd'){YZ622.order=c.tg;YZ622.orderT=c.tg==='cekil'?2:4;fx622(e.x,e.z,0xffd060);
  try{bigMsg(T16(c.tg==='kusat'?'KUŞATIN!':c.tg==='hucum'?'HÜCUM!':'ÇEKİLİN!',c.tg==='kusat'?'SURROUND!':c.tg==='hucum'?'CHARGE!':'FALL BACK!'),'#ffd060');}catch(_){}}
 return false;}

/* ---------- basicAI sarmalayıcı: korku, kanal, kıskaç, okçu hattı, koruma, kalkan duvarı ---------- */
{const _ba=basicAI;basicAI=function(e,dt,d,dx,dz,slow){
 if(!YZ622.on()||!e||!e.d||e.boss)return _ba.apply(this,arguments);
 if(e.ch622)return chanTick622(e,dt)?0:0;
 const ai=e.d.ai,S=YZ621.S,rc=reach622(e);
 /* 5 · korku */
 const f=e.fear622;
 if(f&&f.t>0){f.t-=dt;
  if(f.k==='kac'){e.act=null;const st=e.spd*slow*dt*1.05;moveEnt(e,-dx/d*st,-dz/d*st,e.r);e.face=Math.atan2(-dx,-dz);if(f.t<=0)e.fear622={k:'cilgin',t:1e9};return e.spd;}
  if(f.k==='sin'){e.act=null;e.face=Math.atan2(dx,dz);if(f.t<=0)e.fear622=null;return 0;}}
 let sl=slow,dm0=null;if(f&&f.k==='cilgin'){sl*=1.25;dm0=e.dmg;e.dmg*=1.2;}
 if(YZ622.order==='hucum'&&YZ621.role(e)==='on')sl*=1.15;
 const call=(D,X,Zz)=>{const r=_ba.call(this,e,dt,D,X,Zz,sl);if(dm0!=null)e.dmg=dm0;return r;};
 if(e.act)return call(d,dx,dz);
 /* çavuşun geri çekil emri */
 if(YZ622.order==='cekil'&&YZ621.role(e)==='on'&&d<7){const st=e.spd*sl*dt*.9;moveEnt(e,-dx/d*st,-dz/d*st,e.r);e.face=Math.atan2(dx,dz);if(dm0!=null)e.dmg=dm0;return e.spd;}
 /* 3 · okçu hattı: önünde dost varsa yana kay */
 if(ai==='ranged'&&d<10&&S.n>1){for(const o of S.list){if(o===e||o.dead)continue;const ox=o.x-e.x,oz=o.z-e.z,t=(ox*dx+oz*dz)/(d*d);if(t<.12||t>.92)continue;
   const px=ox-dx*t,pz=oz-dz*t;if(px*px+pz*pz<.36){const sd=e.ln622||(e.ln622=id622(e)%2?1:-1);const st=e.spd*sl*dt*.9;
    if(typeof blocked==='function'&&blocked(e.x+dz/d*sd*.6,e.z-dx/d*sd*.6,e.r))e.ln622=-sd;moveEnt(e,dz/d*e.ln622*st,-dx/d*e.ln622*st,e.r);e.face=Math.atan2(dx,dz);e.cd=Math.max(e.cd||0,.2);if(dm0!=null)e.dmg=dm0;return e.spd;}}}
 /* 14 · kalkan duvarı: yavaş ve dik ilerler */
 if(e.wall622){return call(d,dx,dz)*.6;}
 /* 3 · koruma: ezici, oyuncuya yakın okçunun önüne girer */
 if(ai==='slammer'&&S.arka>0&&d>rc+1.2&&d<11){let a=null,ad=9;for(const o of S.list){if(o.dead||o.d.ai!=='ranged')continue;const od=Math.hypot(o.x-e.x,o.z-e.z);if(od<ad&&Math.hypot(o.x-P.x,o.z-P.z)<9){ad=od;a=o;}}
  if(a){const gx=a.x+(P.x-a.x)*.4-e.x,gz=a.z+(P.z-a.z)*.4-e.z,gd=Math.hypot(gx,gz);if(gd<.6){e.face=Math.atan2(dx,dz);if(dm0!=null)e.dmg=dm0;return 0;}
   const r=call(Math.max(gd,rc+.05),gx,gz);e.face=Math.atan2(dx,dz);return r;}}
 /* 2 · kıskaç */
 const flk=ai==='flank'||(YZ622.order==='kusat'&&YZ621.role(e)==='on'&&ai!=='slammer')||(!YZ622.corr&&S.on>=4&&ai==='melee'&&id622(e)%3===0);
 if(flk&&YZ622.gate('kiskac')&&(S.engaged||YZ622.order==='kusat')&&d<9&&e!==YZ622.front){
  const lane=e.ln622b||(e.ln622b=(e.tm&&e.tm.lane)||(id622(e)%2?1:-1)),ba=(S.face||0)+Math.PI+lane*.55,rr=Math.max(.9,rc*.85);
  const bx=P.x+Math.sin(ba)*rr,bz=P.z+Math.cos(ba)*rr,gx=bx-e.x,gz=bz-e.z,gd=Math.hypot(gx,gz);
  /* arkadaysa normal saldırı (ilk saldırıda hırıltı) */
  const back=Math.abs(angDiff(Math.atan2(e.x-P.x,e.z-P.z),(S.face||0)+Math.PI))<.9;
  if(back&&d<rc+.4){const st0=e.actStamp,r=call(d,dx,dz);if(e.actStamp!==st0&&!e.bc622){e.bc622=1;try{if(typeof growl==='function')growl(e);else sfx('roar');}catch(_){}}return r;}
  if(gd>.3&&!(typeof blocked==='function'&&blocked(bx,bz,e.r))){const r=call(Math.max(gd,rc+.05),gx,gz);e.face=Math.atan2(dx,dz);return r;}}
 return call(d,dx,dz);};}

/* ---------- 0,2 sn'lik taktik tıkı ---------- */
function tick622(dt){const S=YZ621.S;
 /* 14 · arazi */
 YZ622.corr=YZ622.gate('arazi')?corridor622():0;let front=null,fd=99;
 for(const e of S.list){if(YZ621.role(e)==='on'&&e.d621<fd){fd=e.d621;front=e;}e.wall622=0;}YZ622.front=front;
 if(YZ622.corr){if(YZ621.tok>2)YZ621.tok=2;let w=null,wd=99;for(const e of S.list)if(e.d.ai==='slammer'&&e.d621<wd){wd=e.d621;w=e;}if(w)w.wall622=1;}
 /* emir süresi */
 if(YZ622.orderT>0){YZ622.orderT-=dt;if(YZ622.orderT<=0){YZ622.order=YZ622.order==='cekil'?'hucum':null;YZ622.orderT=YZ622.order?3:0;}}
 if(YZ622.order==='hucum')YZ621.tok=Math.min(4,YZ621.tok+1);
 /* 6 · haberci */
 YZ622.herT=Math.max(0,YZ622.herT-dt);
 for(const e of pool621()){if(e.dead||!e.aggro||e.aw622)continue;e.aw622=1;
  if(e.boss||e.act||e.guard||e.summon||e.call622||YZ622.herT>0||!YZ622.gate('haberci'))continue;
  const sleepers=pool621().some(o=>!o.dead&&!o.aggro&&!o.boss&&Math.hypot(o.x-e.x,o.z-e.z)<20);
  const ch=.2+.3*(typeof YZ625!=='undefined'?YZ625.I:.3);if(!sleepers||Math.random()>ch)continue;
  YZ622.herT=8;chan622(e,'her',.95);fx622(e.x,e.z,0xffc040);try{if(typeof growl==='function')growl(e);sfx('roar');}catch(_){}}
 /* 16 · destek */
 if(YZ622.gate('destek')){let hasSup=0;for(const e of S.list)if(e.sup622)hasSup=1;
  for(const e of S.list){if(!e.sup622&&(e.d.ai==='summoner'||(!hasSup&&e.d.ai==='ranged'&&e.d.rig==='robe'))){e.sup622=1;hasSup=1;}
   if(!e.sup622||e.act||e.ch622)continue;e.sp622=(e.sp622==null?2:e.sp622)-dt;if(e.sp622>0)continue;
   let tg=null,lo=.6,eng=null;for(const o of S.list){if(o===e||o.dead||YZ621.role(o)!=='on'||Math.hypot(o.x-e.x,o.z-e.z)>7)continue;const h=o.hp/o.max;if(h<lo){lo=h;tg=o;}if(!eng&&o.d621<2.6&&!(o.shieldT>0))eng=o;}
   if(tg){chan622(e,'heal',.8,tg);fx622(tg.x,tg.z,0x60ff90);e.sp622=7+Math.random()*2;}
   else if(eng){chan622(e,'shield',.6,eng);e.sp622=8+Math.random()*2;}else e.sp622=1;}}
 /* 4 · çavuş */
 let cmd=null;for(const e of S.list)if(e.cmd622&&!e.dead)cmd=e;
 if(!cmd&&S.n>=4&&YZ622.gate('komutan')){let best=null;for(const e of S.list){if(e.tr622||YZ621.role(e)!=='on'||e.guard)continue;e.tr622=1;if(!best||e.rar>best.rar||(e.rar===best.rar&&e.max>best.max))best=e;}
  if(best&&(best.rar>=2||Math.random()<.5)){best.cmd622=1;best.name=T16('Çavuş','Sergeant')+' · '+(best.name||'');try{best.rig.root.scale.multiplyScalar(1.08);}catch(_){}YZ622.cmdT=2.5;cmd=best;}}
 if(cmd){YZ622.cmdT-=dt;if(YZ622.cmdT<=0&&!cmd.act&&!cmd.ch622){YZ622.cmdT=6.5;let hp=0;for(const o of S.list)hp+=o.hp/o.max;hp/=Math.max(1,S.n);
   const o=hp<.45?'cekil':(S.engaged&&S.on>=3?'kusat':'hucum');chan622(cmd,'cmd',.6,o);try{sfx('roar');}catch(_){}}}
 /* 5 · moral */
 if(!S.n){YZ622.emptyT+=dt;if(YZ622.emptyT>3){YZ622.M=100;YZ622.order=null;}return;}YZ622.emptyT=0;
 YZ622.mT+=dt;if(YZ622.mT>3)YZ622.M=Math.min(100,YZ622.M+4*dt);
 if(!YZ622.gate('moral'))return;
 for(const e of S.list){if(e.fd622||brave622(e))continue;if(e.cr622==null)e.cr622=e.rar>=2?12:22+Math.random()*20;if(YZ622.M>=e.cr622)continue;e.fd622=1;
  const r=Math.random(),k=e.rar>=2?'cilgin':r<.55?'kac':r<.8?'sin':'cilgin';e.fear622={k,t:k==='kac'?2.5:k==='sin'?1.8:1e9};
  try{if(k==='cilgin'&&typeof spr13==='function'&&FX13.on&&!LOW)spr13('ember',e.x,2.1*(e.d.sc||1),e.z,.8,.7,{col:0xff3020,gr:.6});else smoke(e.x,.4,e.z,3,[.2,.18,.15]);}catch(_){}}}
function morale622(v){YZ622.M=Math.max(0,YZ622.M-v);YZ622.mT=0;}
if(typeof ON!=='undefined'){
 ON.add('enemies',dt=>{if(!YZ622.on())return;YZ622.T-=dt;if(YZ622.T>0)return;const st=.2-YZ622.T;YZ622.T=.2;tick622(st);},4,'yz622');
 ON.add('kill',e=>{if(!YZ622.on()||!e||e.summon||e.ally||!P||Math.hypot(e.x-P.x,e.z-P.z)>14)return;morale622(e.cmd622?40:e.rar>=2?14:7);
  if(e.cmd622){YZ622.order=null;try{msg(T16('Çavuş düştü: manga sarsıldı','Sergeant down: the pack wavers'));}catch(_){}}},-25,'yz622k');
 ON.add('preHit',(e,s,C)=>{if(!YZ622.on()||!e||!C)return;
  if(e.fear622&&e.fear622.k==='sin'&&e.fear622.t>0)C.m*=1.2;
  if(e.wall622){const a=Math.atan2(P.x-e.x,P.z-e.z);if(Math.abs(angDiff(a,e.face||0))<.8){C.m*=.6;try{sparks(e.x,1.1,e.z,[[1,.9,.6]],6,3,.3,.08);}catch(_){}}}},10,'yz622h');
}
if(typeof KD599!=='undefined'&&KD599.on)KD599.on('infaz',()=>{if(YZ622.on())morale622(22);});
