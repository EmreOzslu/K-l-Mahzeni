/* ================= DENGE: 50. seviyeye kadar %40 daha az ama %40 daha güçlü düşman; sonrasında yavaşça normale ================= */
var SKP5=0;
function eFac(alvl){const a=alvl||1;return a<=45?1.82:a>=65?1:1.82-(a-45)/20*.82;}
let SPZ=null;
{const _sz=spawnZone;spawnZone=function(z){SPZ=z;try{return _sz.apply(this,arguments);}finally{SPZ=null;}};}
/* denge-15 · 1: 1. bölgede kat 1–15 can ×1,55 hasar ×1,35; 15–30 arası yumuşak geçişle ×1,82'ye. Doğma atlaması eski f ile aynı. */
function eFacK15(z,f){if(!z||f<=1||(z.act||0)!==0||!(z.ff>0))return[f,f];const t=smooth(clamp((z.ff-15)/15,0,1));return[1.55+.27*t,1.35+.47*t];}
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const f=eFac(z&&z.alvl);if(SPZ===z&&f>1&&!(o&&(o.boss||o.summon))&&(rar||0)===0&&Math.random()<.4*Math.min(1,(f-1)/.4)){SKP5=(typeof SKP5==="number"?SKP5:0)+1;return null;}const e=_se.apply(this,arguments);
 try{if(e&&f>1&&!(o&&o.summon)){const k=eFacK15(z,f);e.max*=k[0];e.hp=e.max;e.dmg*=k[1];e.xpm=(e.xpm==null?1:e.xpm)*1.25;}}catch(x){}return e;};}
/* ================= GENİŞ LABİRENT: zindan ızgarası ×1,3 büyütülür (koridorlar 2→3, odalar daha geniş) ================= */
const GSC=1.3;
{const _gd=genDungeon;genDungeon=function(z){const r=_gd.apply(this,arguments);try{if(!z||z.boss||z.noScale9||z.world||z.kind!=='dungeon'&&z.kind!=='map'||z.chasm||!z.grid||(ACTS[z.act]&&ACTS[z.act].outdoor))return r;
 const W=z.W,H=z.H,g=z.grid,W2=Math.round(W*GSC),H2=Math.round(H*GSC),g2=new Uint8Array(W2*H2).fill(1);
 for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){const sx=Math.min(W-1,Math.floor(x/GSC)),sy=Math.min(H-1,Math.floor(y/GSC));g2[y*W2+x]=g[sy*W+sx];}
 for(let x=0;x<W2;x++){g2[x]=1;g2[(H2-1)*W2+x]=1;}for(let y=0;y<H2;y++){g2[y*W2]=1;g2[y*W2+W2-1]=1;}
 const pil=new Set();for(const i of z.pil){const px=i%W,py=(i/W)|0;const nx=Math.floor((px+.5)*GSC),ny=Math.floor((py+.5)*GSC);pil.add(ny*W2+nx);
  for(let yy=Math.floor(py*GSC);yy<Math.ceil((py+1)*GSC);yy++)for(let xx=Math.floor(px*GSC);xx<Math.ceil((px+1)*GSC);xx++){if(yy*W2+xx!==ny*W2+nx&&g2[yy*W2+xx]===1&&!(g[py*W+px]===1&&false))g2[yy*W2+xx]=0;}g2[ny*W2+nx]=1;}
 const done=new Set();for(const rm of z.rooms){if(done.has(rm))continue;done.add(rm);rm.x=Math.round(rm.x*GSC);rm.y=Math.round(rm.y*GSC);rm.w=Math.round(rm.w*GSC);rm.h=Math.round(rm.h*GSC);rm.cx=Math.floor((rm.cx+.5)*GSC);rm.cy=Math.floor((rm.cy+.5)*GSC);g2[rm.cy*W2+rm.cx]=0;}
 if(z.exitRoom&&!done.has(z.exitRoom)){const rm=z.exitRoom;rm.x=Math.round(rm.x*GSC);rm.y=Math.round(rm.y*GSC);rm.w=Math.round(rm.w*GSC);rm.h=Math.round(rm.h*GSC);rm.cx=Math.floor((rm.cx+.5)*GSC);rm.cy=Math.floor((rm.cy+.5)*GSC);}
 z.W=W2;z.H=H2;z.grid=g2;z.pil=pil;if(z.start){z.start={x:z.start.x*GSC,z:z.start.z*GSC};const sx=Math.floor(z.start.x),sz=Math.floor(z.start.z);g2[sz*W2+sx]=0;}z.seen=new Uint8Array(W2*H2);}catch(e){console.warn('scale',e);}return r;};}
/* güç açılımları: 20. seviyeden sonra kombolar ve patlamalar kademeli açılır */
const UNL=[[20,'Element reaksiyonları · Aşırı öldürme · Elementsel zemin'],[22,'Zırh kırığı patlatması'],[24,'Ritim bitiricisi'],[25,'Zincir: 3 beceri → nova'],[26,'Takla saldırısı'],[28,'Kırılganlık patlaması'],[30,'Yankı'],[32,'Öfke Kalbi (R)'],[35,'Kritik fırtınası']];
let UNLV=-1;XTICK.push(()=>{if(!P||MODE!=='play')return;if(UNLV<0){UNLV=P.lvl;return;}if(P.lvl>UNLV){for(const[l,n]of UNL)if(l>UNLV&&l<=P.lvl){setTimeout(()=>{try{if(MOBILE)banner(T16('Yeni güç','New power'),esc(n));else inv5Toast('YENİ GÜÇ AÇILDI',n,'#ffd070');sfx('lvl');}catch(e){}},900);}UNLV=P.lvl;}});
