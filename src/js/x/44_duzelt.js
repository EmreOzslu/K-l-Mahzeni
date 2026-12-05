/* ================= DUZ44 · Hata düzeltmeleri (Aralık 2026 turu) =================
 1) Kat lordu "Mühürlü Kapı" (boss mahzeni girişi) ile "Alt kata in" portalı aynı noktaya konuyordu (ikisi de çıkış odasının merkezi):
    lord ve kapısı artık çıkış odasının portala en uzak serbest köşesine/kenarına yerleşir (en az 4,5 m).
 Diğer maddeler aşağıda kendi başlıklarıyla. ================= */
const DUZ44={on:!(typeof SET!=='undefined'&&SET.duz44===false)};
/* ---------- 1) lord kapısı ↔ iniş portalı ---------- */
function lordSpot44(z){const er=z.exitRoom;if(!er)return null;const ex=z.exitIt,Ex=ex?ex.x:er.cx+.5,Ez=ex?ex.z:er.cy+.5;
 const hw=Math.max(1,(er.w||8)/2-2.2),hh=Math.max(1,(er.h||8)/2-2.2),C=[[hw,0],[-hw,0],[0,hh],[0,-hh],[hw,hh],[-hw,hh],[hw,-hh],[-hw,-hh]];
 let best=null,bd=0;for(const [dx,dy] of C){const x=er.cx+.5+dx,y=er.cy+.5+dy;if(cellAt(z,Math.floor(x),Math.floor(y))!==0)continue;const d=dist(x,y,Ex,Ez);if(d>bd){bd=d;best={x,y};}}
 if(!best||bd<4.5){/* küçük oda: portaldan 5,5 m öteye (açık yöne) */for(let a=0;a<6.28;a+=.4){const x=Ex+Math.cos(a)*5.5,y=Ez+Math.sin(a)*5.5;if(cellAt(z,Math.floor(x),Math.floor(y))===0){const d=dist(x,y,Ex,Ez);if(d>bd){bd=d;best={x,y};}break;}}}
 return best&&bd>=3.5?best:null;}
{const _ls=lordSetup;lordSetup=function(z){if(!DUZ44.on||!z||!z.exitRoom)return _ls.apply(this,arguments);let s=null;try{s=lordSpot44(z);}catch(e){}
 if(!s)return _ls.apply(this,arguments);const er=z.exitRoom,ox=er.cx,oy=er.cy;
 /* lordSetup freeSpot(z,r.cx+.5,r.cy+.5) kullanır: merkezi geçici kaydır */
 er.cx=s.x-.5;er.cy=s.y-.5;try{return _ls.apply(this,arguments);}finally{er.cx=ox;er.cy=oy;}};}
/* ---------- 1b) 25. kat Bölüm Muhafızı arenası çıkış odasında kuruluyor, iniş portalı arenanın ortasında kalıyordu:
   portal (ışığı ve parıltısıyla) arenanın 9–15 m dışındaki açık bir noktaya taşınır ---------- */
function clear44(z,x,y){for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)if(cellAt(z,Math.floor(x)+a,Math.floor(y)+b)!==0)return false;return true;}
function moveExit44(z,ax,az,rMin){const ex=z&&z.exitIt;if(!ex||dist(ex.x,ex.z,ax,az)>=rMin)return false;
 let best=null;for(let r=rMin;r<=rMin+6&&!best;r+=1)for(let a=0;a<6.283;a+=.3){const x=ax+Math.cos(a)*r,y=az+Math.sin(a)*r;if(clear44(z,x,y)){best={x:Math.floor(x)+.5,y:Math.floor(y)+.5};break;}}
 if(!best)return false;const ox=ex.x,oz=ex.z;
 for(const L of [z.lights,z.emit])if(L)for(const l of L)if(l&&Math.abs(l.x-ox)<.01&&Math.abs(l.z-oz)<.01){l.x=best.x;l.z=best.y;}
 ex.x=best.x;ex.z=best.y;if(ex.g)ex.g.position.set(best.x,0,best.y);return true;}
{const _ma=midArena;midArena=function(){const r=_ma.apply(this,arguments);try{if(DUZ44.on&&Z&&Z.mid)moveExit44(Z,Z.mid.x,Z.mid.z,9);}catch(e){console.warn('duz44',e);}return r;};}
