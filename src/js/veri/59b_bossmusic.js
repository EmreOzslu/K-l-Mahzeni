/* ================= GÖMÜLÜ MÜZİK: patron teması (BMUS64; web derlemesinde assets/boss_music.mp3) ================= */
const BMUS64='@assets/boss_music.mp3';
/* ================= BOSS MÜZİĞİ: The Warlord's Omen · %50 · boss savaşı sürerken ================= */
let BMB=null,BMS=null,BMGn=null,BMLoad=0;
function bmusLoad(){if(BMB||BMLoad||!AU.ctx)return;BMLoad=1;try{const bin=atob(BMUS64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);AU.ctx.decodeAudioData(u.buffer,buf=>{BMB=buf;},()=>{BMLoad=0;});}catch(e){BMLoad=0;}}
function bossFightOn(){if(MODE!=='play'||!Z||Z.kind==='town'||!SET.sound||(P&&P.dead))return false;if(Z.sealed)return true;if(Z.bossE&&!Z.bossE.dead)return true;if(Z.lord&&Z.lord.e&&!Z.lord.e.dead)return true;
 if(Z.enemies)for(const e of Z.enemies)if(!e.dead&&(e.boss||e.lord)&&e.aggro&&Math.abs(e.x-P.x)<22&&Math.abs(e.z-P.z)<22)return true;return false;}
let BMON=false;
setInterval(()=>{try{if(!AU.ctx)return;if(!BMB){bmusLoad();return;}const c=AU.ctx,on=bossFightOn();
 if(on&&!BMON){BMON=true;if(BMS){try{BMS.stop();}catch(e){}}BMS=c.createBufferSource();BMS.buffer=BMB;BMS.loop=true;BMGn=c.createGain();BMGn.gain.value=0;BMS.connect(BMGn);BMGn.connect(AU.m);BMS.start();BMGn.gain.setTargetAtTime(.5,c.currentTime,.5);}
 else if(!on&&BMON){BMON=false;if(BMGn)BMGn.gain.setTargetAtTime(0,c.currentTime,1.2);const s=BMS;setTimeout(()=>{try{if(s!==BMS||!BMON)s.stop();}catch(e){}},6000);}
 if(typeof DMG!=='undefined'&&DMG)DMG.gain.setTargetAtTime(BMON?0:(dmusWant()?.4:0),c.currentTime,BMON?.4:1.5);}catch(e){}},400);
