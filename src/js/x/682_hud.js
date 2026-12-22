/* 682 · HUD trafiği (V9-A17, A18, A19, A22): ekranın üst orta bandı tek yerden sıralanır.
 body.bb682 hedef çubuğu açık, body.dv682 dövüş sürüyor. Sınıf yalnız durum değişince yazılır, ölçüm yapılmaz; yerleşim 682_hud.css'te.
 oda: odaya girilince odanın tamamı mini haritada açılır (karanlık boş daire kalmaz). Kapatma: SET.hud682=false. */
const HUD682=(()=>{
 const S={t:0,bb:0,dv:0,bos:0,of:0,mz:0,z:null,oda:null,n:0},cl=(k,v,c)=>{if(S[k]===v)return;S[k]=v;document.body.classList.toggle(c,!!v);};
 const on=()=>!(typeof SET!=='undefined'&&SET.hud682===false);
 function odaAc(z){
  if(S.z!==z){S.z=z;S.oda=new Set();}if(!z.rooms||!z.seen||!z.fogx7||z.kind!=='dungeon')return;
  for(let i=0;i<z.rooms.length;i++){const r=z.rooms[i];if(S.oda.has(i)||!(P.x>=r.x&&P.z>=r.y&&P.x<=r.x+r.w&&P.z<=r.y+r.h))continue;
   S.oda.add(i);S.n++;const x0=Math.max(0,Math.floor(r.x)-1),x1=Math.min(z.W,Math.ceil(r.x+r.w)+1),y0=Math.max(0,Math.floor(r.y)-1),y1=Math.min(z.H,Math.ceil(r.y+r.h)+1);
   for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++)z.seen[y*z.W+x]=1;z.fogx7.fillRect(x0,y0,x1-x0,y1-y0);}
 }
 XTICK.push(dt=>{S.t-=dt;if(S.t>0)return;S.t=.2;if(!on()||!Z||!P)return;
  let tg=Z.bossE&&!Z.bossE.dead?Z.bossE:null,n=0;for(const e of Z.enemies||[])if(!e.dead&&!e.ally&&e.aggro){const d=dist(e.x,e.z,P.x,P.z);if(d<11)n++;if(!tg&&e.rar>=2&&d<9)tg=e;}
  cl('bb',tg?1:0,'bb682');cl('dv',n?1:0,'dv682');const b=typeof BOSS11!=='undefined'&&BOSS11.b;cl('bos',b&&tg===b?1:0,'evre682');cl('of',b&&b.enr11?1:0,'ofke682');
  cl('mz',Z.kind==='dungeon'?1:0,'mz682');try{odaAc(Z);}catch(e){}});
 return {S};
})();
