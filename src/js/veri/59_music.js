/* ================= GÖMÜLÜ MÜZİK: zindan teması (DMUS64; web derlemesinde assets/dungeon_music.mp3) ================= */
const DMUS64='@assets/dungeon_music.mp3';
/* ================= ZİNDAN MÜZİĞİ: Relentless Flow · %40 · döngü · kasabada eski tema ================= */
let DMB=null,DMS=null,DMG=null,DMF=null,DMLoad=0;
function dmusLoad(){if(DMB||DMLoad||!AU.ctx)return;DMLoad=1;try{const bin=atob(DMUS64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);AU.ctx.decodeAudioData(u.buffer,buf=>{DMB=buf;dmusSync(true);},()=>{DMLoad=0;});}catch(e){DMLoad=0;}}
function dmusWant(){return MODE==='play'&&Z&&Z.kind!=='town'&&SET.sound;}
function dmusSync(force){if(!AU.ctx)return;if(!DMB){dmusLoad();return;}const c=AU.ctx,want=dmusWant();
 if(want&&!DMS){DMS=c.createBufferSource();DMS.buffer=DMB;DMS.loop=true;DMG=c.createGain();DMG.gain.value=0;DMF=c.createBiquadFilter();DMF.type='lowpass';DMF.frequency.value=18000;DMS.connect(DMF);DMF.connect(DMG);DMG.connect(AU.m);DMS.start();}
 if(DMG&&!(typeof BMON!=='undefined'&&BMON))DMG.gain.setTargetAtTime(want?.4:0,c.currentTime,want?.8:.5);
 if(typeof BGMG!=='undefined'&&BGMG)BGMG.gain.setTargetAtTime(want?0:(SET.sound?.3:0),c.currentTime,.6);}
setInterval(()=>{try{dmusSync();}catch(e){}},700);
/* ================= PORTAL GEÇİŞİ: anında atlamak yok · girdap + kısa gecikme ================= */
let PWARP=0;
function pwarp(fn,col){
 if(PWARP)return;
 const owner={p:P,z:Z,mode:MODE};PWARP=owner;let d;
 const finish=()=>{
  if(PWARP!==owner)return;
  try{
   // An expired wipe must not act on another zone, save slot or life.
   if(P===owner.p&&Z===owner.z&&MODE===owner.mode&&!P?.dead)fn();
  }catch(e){console.error(e);}
  finally{
   if(PWARP===owner)PWARP=0;
   d?.classList.add('out');
  }
 };
 try{
  d=document.createElement('div');d.id='pwarp';if(col)d.style.setProperty('--pc',col);d.innerHTML='<i></i>';document.body.appendChild(d);
  try{sfx('portal');sfx('b_wipe');ringFx(P.x,P.z,0x3fe0cc,.3,2.2,.6);flashFx(P.x,1.2,P.z,0x7fffe0,1.6,.5);}catch(e){}
  if(P)P.ifr=Math.max(P.ifr||0,1.4);
  setTimeout(finish,520);setTimeout(()=>d.remove(),1100);
 }catch(e){
  // Cosmetic wipe failure must release its lease, not block every future portal.
  try{d?.remove();}catch(_){}
  finish();
 }
}
{const _pa=portalAct;portalAct=function(kind){const a=arguments,t=this;if(MODE!=='play'||P.dead)return _pa.apply(t,a);pwarp(()=>_pa.apply(t,a),kind==='town'||kind==='back'?'#ffa040':'#3fe0cc');};}
{const _gt=goTown;goTown=function(){const a=arguments,t=this;if(MODE!=='play'||!P||P.dead||!Z||Z===TOWN)return _gt.apply(t,a);pwarp(()=>_gt.apply(t,a),'#ffa040');};}
{const _rd=returnToDungeon;returnToDungeon=function(){const a=arguments,t=this;if(MODE!=='play'||!P||P.dead)return _rd.apply(t,a);pwarp(()=>_rd.apply(t,a));};}
