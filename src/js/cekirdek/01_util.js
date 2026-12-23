/* ================= ÇEKİRDEK YARDIMCILAR: NET durumu, $ seçiciler, matematik, rastgelelik, ses motoru (AU) ve sentez sfx ================= */
const NET={on:false,host:false,pid:0,peers:[],remote:{},pend:null,cosm:false,tg:null,tsnap:0,tps:0,hostKey:'',pup:false,name:''};
'use strict';
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const R=(a,b)=>a+Math.random()*(b-a),RI=(a,b)=>Math.floor(R(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,chance=p=>Math.random()<p;
const dist=(ax,az,bx,bz)=>Math.hypot(ax-bx,az-bz);
const easeOut=t=>1-(1-t)*(1-t),easeIn=t=>t*t;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
function wpick(list,wf){let t=0;for(const x of list)t+=wf(x);let r=Math.random()*t;for(const x of list){r-=wf(x);if(r<=0)return x;}return list[list.length-1];}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const fmt=v=>Number.isInteger(v)?String(v):(Math.round(v*10)/10).toString();
const angDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const hexArr=h=>[((h>>16)&255)/255,((h>>8)&255)/255,(h&255)/255];

/* ---------- noise ---------- */
function hash2(x,y,s){let h=(x*374761393+y*668265263+(s|0)*1442695041)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296;}
function vnoise(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
 const a=hash2(xi,yi,s),b=hash2(xi+1,yi,s),c=hash2(xi,yi+1,s),d=hash2(xi+1,yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
function fbm(x,y,o,s){let t=0,a=.5,f=1;for(let i=0;i<o;i++){t+=vnoise(x*f,y*f,s+i*17)*a;f*=2;a*=.5;}return t;}

/* ---------- audio ---------- */
const AU={ctx:null,last:{}};
function auInit(){if(AU.ctx){auWake();return;}if(!audible10())return;try{const C=window.AudioContext||window.webkitAudioContext;AU.ctx=new C();AU.out=AU.ctx.createDynamicsCompressor();AU.gate=AU.ctx.createGain();AU.gate.gain.value=0;AU.out.connect(AU.gate);AU.gate.connect(AU.ctx.destination);AU.m=AU.ctx.createGain();AU.m.gain.value=.34;AU.m.connect(AU.out);
 {const L=AU.ctx.sampleRate*2.2,ir=AU.ctx.createBuffer(2,L,AU.ctx.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.6);}AU.rv=AU.ctx.createConvolver();AU.rv.buffer=ir;AU.rvg=AU.ctx.createGain();AU.rvg.gain.value=.32;AU.rv.connect(AU.rvg);AU.rvg.connect(AU.out);}
 setTimeout(()=>{try{loadBgm();}catch(e){}try{loadSamples();}catch(e){}},0);
 const n=AU.ctx.sampleRate;const b=AU.ctx.createBuffer(1,n,n);const d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;AU.nb=b;
 AU.ctx.addEventListener('statechange',auWake);auWake();}catch(e){AU.ctx=null;}}
function tone(f,d,type,v,f2,delay,rv){const c=AU.ctx,t=c.currentTime+(delay||0);const o=c.createOscillator(),g=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.01,d*.2));g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AU.m);if(rv)g.connect(AU.rv);o.start(t);o.stop(t+d+.02);}
function nz(d,f,v,q,f2,type,delay){const c=AU.ctx,t=c.currentTime+(delay||0);const s=c.createBufferSource();s.buffer=AU.nb;const fl=c.createBiquadFilter();fl.type=type||'bandpass';fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+d);fl.Q.value=q||1;
 const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(fl);fl.connect(g);g.connect(AU.m);if(type&&type.rv)g.connect(AU.rv);s.start(t,Math.random()*.5);s.stop(t+d+.02);}
function sfx(k){if(!AU.ctx||!SET.sound)return;const now=performance.now();if(AU.last[k]&&now-AU.last[k]<50)return;AU.last[k]=now;try{
 if(sampleLayer(k))return;
 switch(k){
 case'swing':nz(.14,1400,.22,1.2,300);break;
 case'hit':tone(140,.12,'sine',.3,50);nz(.05,2500,.12,1);break;
 case'crit':tone(R(160,220),.22,'square',.1,50);nz(.14,R(2500,3500),.25,2);nz(.18,400,.35,.8,90,'lowpass');break;
 case'fire':nz(.4,900,.24,.7,200,'lowpass');break;
 case'boom':nz(.5,600,.35,.6,80,'lowpass');tone(70,.4,'sine',.35,30);break;
 case'ice':tone(1800,.25,'triangle',.07,900);nz(.3,5000,.1,4,2000,'highpass');break;
 case'zap':tone(R(600,1200),.12,'square',.06,R(100,300));nz(.12,4000,.1,3);break;
 case'slam':tone(60,.45,'sine',.5,30);nz(.4,300,.35,.8,60,'lowpass');break;
 case'roll':nz(.18,700,.13,1,300);break;
 case'pick':tone(880,.12,'triangle',.1);tone(1320,.18,'triangle',.08,null,.06);break;
 case'gold':tone(1600,.06,'triangle',.07);tone(2100,.08,'triangle',.06,null,.05);break;
 case'rare':tone(660,.3,'triangle',.1);tone(990,.4,'triangle',.08,null,.08);break;
 case'unique':[523,659,784,1046].forEach((f,i)=>tone(f,.6,'triangle',.09,null,i*.09));break;
 case'lvl':[392,523,659,784].forEach((f,i)=>tone(f,.35,'square',.05,null,i*.08));break;
 case'hurt':tone(220,.2,'sawtooth',.1,90);break;
 case'die':nz(.5,500,.18,.7,90,'lowpass');break;
 case'shield':tone(300,.4,'sine',.12,900);break;
 case'boss':tone(55,1.6,'sawtooth',.15,40);nz(1.5,200,.22,.5,60,'lowpass');break;
 case'portal':tone(300,.8,'sine',.1,900);tone(450,.8,'sine',.07,1300);break;
 case'shrine':[440,554,659].forEach((f,i)=>tone(f,.8,'sine',.09,null,i*.05));break;
 case'craft':tone(500,.15,'square',.05,900);nz(.2,3000,.1,2);break;
 case'flesh':nz(.09,R(500,900),.3,1,R(120,200),'lowpass');tone(R(90,130),.1,'sine',.3,45);nz(.04,R(2200,3200),.08,2);break;
 case'clang':tone(R(1800,2600),.18,'triangle',.06,R(1200,1600));tone(R(3200,4200),.1,'sine',.03);break;
 case'beat':tone(60,.12,'sine',.35,40);tone(55,.14,'sine',.3,38,.18);break;
 case'ready':tone(1400,.08,'sine',.04,1800);break;
 case'evade':nz(.1,3000,.08,2);break;
 case'break':nz(.25,1200,.25,.8,300);tone(180,.15,'triangle',.1,90);break;
 case'tele':tone(900,.25,'sine',.08,200);break;
 case'drop0':tone(1200,.05,'triangle',.04);break;
 case'drop1':tone(1320,.18,'sine',.07,null,0,1);tone(1980,.25,'sine',.04,null,.05,1);break;
 case'drop2':[880,1320,1760].forEach((f,i)=>tone(f,.5,'sine',.07,null,i*.06,1));tone(220,.3,'triangle',.08,null,0,1);break;
 case'drop3':tone(110,1.6,'sine',.22,80,0,1);tone(55,1.2,'triangle',.18,40,0,1);nz(1.2,3000,.08,1,600,'bandpass',.05);[660,990,1320].forEach((f,i)=>tone(f,1.4,'sine',.05,null,.15+i*.1,1));break;
 case'drop4':[262,330,392,523,659].forEach((f,i)=>{tone(f,2.2,'sawtooth',.025,null,i*.03,1);tone(f*2,1.8,'sine',.04,null,.2+i*.07,1);});tone(65,1.8,'sine',.25,45,0,1);break;
 case'shatter':for(let i=0;i<5;i++)tone(R(2000,4200),.12,'triangle',.05,R(800,1600),i*.025);nz(.3,6000,.15,2,3000,'highpass');break;
 case'gib':nz(.25,500,.32,.8,120,'lowpass');tone(90,.2,'sine',.25,40);nz(.15,1800,.12,3,600,'bandpass',.04);break;
 case'ash':nz(.6,2500,.12,.6,300,'lowpass');break;
 case'roar':nz(.8,300,.3,.6,140,'lowpass');tone(90,.7,'sawtooth',.12,60);break;
 case'streak':[523,784,1046].forEach((f,i)=>tone(f,.4,'square',.05,null,i*.07,1));tone(130,.6,'sawtooth',.1,65);break;
 case'step':nz(.06,Z&&Z.act===2&&Z.kind!=='town'?600:900,.05,1.5,200,'lowpass');break;
 case'whinny':tone(700,.5,'sawtooth',.05,1100);tone(900,.4,'sawtooth',.04,500,.3);break;
 case'gallop':tone(120,.08,'sine',.12,60);tone(110,.08,'sine',.1,55,.09);break;
 case'summon':tone(150,.6,'sawtooth',.08,60,0,1);nz(.6,800,.12,1,200,'bandpass');break;
 case'bell':[98,196,294,392].forEach((f,i)=>tone(f,3,'sine',.12/(i+1),null,0,1));break;
 case'buff':tone(220,.5,'square',.06,440,0,1);tone(330,.5,'square',.05,660,.05,1);break;
 case'arrow':nz(.12,3500,.08,4,1200);tone(600,.08,'triangle',.03,200);break;
 case'leap':nz(.3,900,.14,.8,300);break;
 case'chest':tone(180,.2,'triangle',.12,120);[523,659,784].forEach((f,i)=>tone(f,.4,'triangle',.06,null,.1+i*.06,1));break;
}}catch(e){}}

/* ---------- procedural textures ---------- */
const TEX={};
function cnv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function ctex(c,srgb,rep){const t=new THREE.CanvasTexture(c);if(srgb!==false)t.encoding=THREE.sRGBEncoding;if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t;}
function stoneTex(p){
 const S=256,c=cnv(S,S),h=cnv(S,S),e=p.glow?cnv(S,S):null;
 const cx=c.getContext('2d'),hx=h.getContext('2d');const cd=cx.createImageData(S,S),hd=hx.createImageData(S,S);const ex=e&&e.getContext('2d'),ed=e&&ex.createImageData(S,S);
 const cr=new Uint8Array(S*S),sd=p.seed||1;
 for(let k=0;k<4;k++){let x=R(20,236),y=R(20,236),a=R(0,6.3);const L=RI(20,70);for(let i=0;i<L;i++){a+=R(-.6,.6);x+=Math.cos(a)*1.6;y+=Math.sin(a)*1.6;const xi=x|0,yi=y|0;if(xi>10&&yi>10&&xi<S-11&&yi<S-11){cr[yi*S+xi]=2;cr[yi*S+xi+1]=1;}}}
 const split=Math.random()<.5?RI(96,160):-1,splitY=Math.random()<.35?RI(96,160):-1;
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const i=y*S+x;
  let ed2=Math.min(x,y,S-1-x,S-1-y);
  if(split>0)ed2=Math.min(ed2,Math.abs(x-split-((fbm(x/24,y/24,2,sd)*8)|0)));
  if(splitY>0&&x<(split>0?split:S))ed2=Math.min(ed2,Math.abs(y-splitY));
  const n=fbm(x/46,y/46,4,sd),n2=fbm(x/7,y/7,2,sd+9);
  let hh,mort=0;
  if(ed2<5){mort=1;hh=.12+n2*.15;}else{hh=.5+Math.min(1,(ed2-5)/10)*.22+(n-.5)*.5+(n2-.5)*.18;if(cr[i])hh-=.18*cr[i];}
  hh=clamp(hh,0,1);
  const sh=.45+hh*.8,tint=fbm(x/90,y/90,2,sd+3);
  let r=p.b[0]*sh*(.85+tint*.3),g=p.b[1]*sh*(.85+tint*.3),b=p.b[2]*sh*(.9+tint*.2);
  if(mort||cr[i]){const k=mort?.72:.5;r=lerp(r,p.m[0],k);g=lerp(g,p.m[1],k);b=lerp(b,p.m[2],k);}
  const o=i*4;cd.data[o]=r;cd.data[o+1]=g;cd.data[o+2]=b;cd.data[o+3]=255;
  const hv=hh*255;hd.data[o]=hd.data[o+1]=hd.data[o+2]=hv;hd.data[o+3]=255;
  if(ed){const gl=(mort||cr[i])?clamp(.4+n2*.9,0,1):0;ed.data[o]=p.glow[0]*gl;ed.data[o+1]=p.glow[1]*gl;ed.data[o+2]=p.glow[2]*gl;ed.data[o+3]=255;}
 }
 cx.putImageData(cd,0,0);hx.putImageData(hd,0,0);if(ed)ex.putImageData(ed,0,0);
 return{map:ctex(c),bump:ctex(h,false),em:e?ctex(e):null};
}
function brickTex(p){
 const S=256,c=cnv(S,S),h=cnv(S,S),cx=c.getContext('2d'),hx=h.getContext('2d'),cd=cx.createImageData(S,S),hd=hx.createImageData(S,S),rh=S/6,sd=p.seed||3;
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const row=Math.floor(y/rh),off=(row%2)*64,bx=(x+off)%256,col=Math.floor(bx/128),lx=bx%128,ly=y-row*rh;
  const e=Math.min(lx,127-lx,ly,rh-1-ly),mort=e<3.2,bv=.78+hash2(row,col,sd)*.36,n=fbm(x/30,y/30,3,sd),n2=fbm(x/5,y/5,2,sd+4);
  let hh=mort?.18+n2*.1:.55+Math.min(1,(e-3)/6)*.2+(n-.5)*.35+(n2-.5)*.15;hh=clamp(hh,0,1);
  const sh=(.5+hh*.7)*bv;let r=p.b[0]*sh,g=p.b[1]*sh,b=p.b[2]*sh;if(mort){r=p.m[0];g=p.m[1];b=p.m[2];}
  const dirt=clamp((1-y/S)*.0+fbm(x/60,y/60,2,sd+8)-.45,0,1)*.6;r*=1-dirt;g*=1-dirt;b*=1-dirt;
  const o=(y*S+x)*4;cd.data[o]=r;cd.data[o+1]=g;cd.data[o+2]=b;cd.data[o+3]=255;hd.data[o]=hd.data[o+1]=hd.data[o+2]=hh*255;hd.data[o+3]=255;}
 cx.putImageData(cd,0,0);hx.putImageData(hd,0,0);return{map:ctex(c),bump:ctex(h,false)};
}
function makeTextures(){
 // grime: subtle detail multiplier for characters
 {const S=64,c=cnv(S,S),x=c.getContext('2d'),d=x.createImageData(S,S);for(let y=0;y<S;y++)for(let X=0;X<S;X++){const v=180+fbm(X/9,y/9,3,5)*75;const o=(y*S+X)*4;d.data[o]=d.data[o+1]=d.data[o+2]=v;d.data[o+3]=255;}x.putImageData(d,0,0);TEX.grime=ctex(c,true,true);}
 // wood
 {const S=128,c=cnv(S,S),x=c.getContext('2d'),d=x.createImageData(S,S);for(let y=0;y<S;y++)for(let X=0;X<S;X++){const pl=X%32,edge=pl<2?.55:1,gr=.5+.5*Math.sin(X*.7+fbm(X/18,y/70,3,7)*9);const v=(.55+gr*.3)*edge;const o=(y*S+X)*4;d.data[o]=110*v;d.data[o+1]=72*v;d.data[o+2]=44*v;d.data[o+3]=255;}x.putImageData(d,0,0);TEX.wood=ctex(c);}
 // web
 {const c=cnv(128,128),x=c.getContext('2d');x.strokeStyle='rgba(230,230,230,.55)';x.lineWidth=1;for(let i=0;i<9;i++){const a=i/8*Math.PI/2;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(a)*128,Math.sin(a)*128);x.stroke();}for(let r=14;r<128;r+=13){x.beginPath();for(let i=0;i<=8;i++){const a=i/8*Math.PI/2,rr=r+Math.sin(i*2.3)*3;i?x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):x.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);}x.stroke();}TEX.web=ctex(c);}
 // blood decals
 TEX.blood=[0,1,2].map(k=>{const c=cnv(128,128),x=c.getContext('2d');x.fillStyle='rgba(90,6,6,.95)';for(let i=0;i<RI(6,12);i++){const r=R(4,22),a=R(0,6.3),d=R(0,30);x.beginPath();x.arc(64+Math.cos(a)*d,64+Math.sin(a)*d,r,0,7);x.fill();}
  for(let i=0;i<RI(6,14);i++){const a=R(0,6.3),d=R(30,60),r=R(1.5,4);x.beginPath();x.arc(64+Math.cos(a)*d,64+Math.sin(a)*d,r,0,7);x.fill();}return ctex(c);});
 {const c=cnv(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(0,0,0,.95)');g.addColorStop(.6,'rgba(20,10,5,.6)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
  const d=x.getImageData(0,0,128,128);for(let i=0;i<d.data.length;i+=4){const p=i/4,X=p%128,Y=(p/128)|0;d.data[i+3]*=.6+fbm(X/10,Y/10,3,11)*.8;}x.putImageData(d,0,0);TEX.scorch=ctex(c);}
 // cracks decal
 {const c=cnv(128,128),x=c.getContext('2d');x.strokeStyle='rgba(10,6,4,.9)';x.lineCap='round';for(let k=0;k<9;k++){let px=64,py=64,a=k/9*6.28+R(-.3,.3);x.lineWidth=R(2,4);x.beginPath();x.moveTo(px,py);for(let i=0;i<8;i++){a+=R(-.5,.5);px+=Math.cos(a)*8;py+=Math.sin(a)*8;x.lineTo(px,py);}x.stroke();}TEX.crack=ctex(c);}
 // rune circle
 {const S=256,c=cnv(S,S),x=c.getContext('2d');x.strokeStyle='#fff';x.fillStyle='#fff';x.lineWidth=5;x.beginPath();x.arc(128,128,120,0,7);x.stroke();x.lineWidth=2.5;x.beginPath();x.arc(128,128,100,0,7);x.stroke();x.beginPath();x.arc(128,128,46,0,7);x.stroke();
  x.beginPath();for(let i=0;i<=7;i++){const a=i*Math.PI*2*3/7-Math.PI/2;const px=128+Math.cos(a)*98,py=128+Math.sin(a)*98;i?x.lineTo(px,py):x.moveTo(px,py);}x.stroke();
  for(let i=0;i<24;i++){const a=i/24*6.283;x.save();x.translate(128+Math.cos(a)*110,128+Math.sin(a)*110);x.rotate(a);x.fillRect(-1.5,-5,3,10);if(i%3===0)x.fillRect(-5,-1.5,10,3);x.restore();}TEX.rune=ctex(c);}
 // soft dot for sprites / glows
 {const c=cnv(64,64),x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.35,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);TEX.dot=ctex(c);}
 // water ripple & lava flow
 {const S=128,c=cnv(S,S),x=c.getContext('2d'),d=x.createImageData(S,S);for(let y=0;y<S;y++)for(let X=0;X<S;X++){const v=Math.abs(Math.sin((fbm(X/18,y/18,3,21)*12)));const o=(y*S+X)*4;d.data[o]=40+v*60;d.data[o+1]=120+v*90;d.data[o+2]=120+v*80;d.data[o+3]=255;}x.putImageData(d,0,0);TEX.water=ctex(c,true,true);}
 {const S=128,c=cnv(S,S),x=c.getContext('2d'),d=x.createImageData(S,S);for(let y=0;y<S;y++)for(let X=0;X<S;X++){const n=fbm(X/16,y/16,4,31);const v=clamp((n-.35)*2.2,0,1);const o=(y*S+X)*4;d.data[o]=60+v*195;d.data[o+1]=10+v*v*150;d.data[o+2]=v*v*v*40;d.data[o+3]=255;}x.putImageData(d,0,0);TEX.lava=ctex(c,true,true);}
 // swirl for portals
 {const S=128,c=cnv(S,S),x=c.getContext('2d'),d=x.createImageData(S,S);for(let y=0;y<S;y++)for(let X=0;X<S;X++){const dx=X-64,dy=y-64,r=Math.hypot(dx,dy)/64,a=Math.atan2(dy,dx);const v=clamp(.5+.5*Math.sin(a*3+r*14),0,1)*(1-r)*(r<1?1:0);const o=(y*S+X)*4;d.data[o]=d.data[o+1]=d.data[o+2]=255;d.data[o+3]=v*255;}x.putImageData(d,0,0);TEX.swirl=ctex(c);}
}
function clothTex(col,emb){
 const c=cnv(64,128),x=c.getContext('2d',{willReadFrequently:true});/* ekran kartından geri okuma beklemesi yok */x.fillStyle=col;x.fillRect(0,0,64,128);const d=x.getImageData(0,0,64,128);
 for(let y=0;y<128;y++)for(let X=0;X<64;X++){const o=(y*64+X)*4,n=.75+fbm(X/6,y/6,2,emb)*.45,ed=Math.min(X,63-X)<3?.6:1;d.data[o]*=n*ed;d.data[o+1]*=n*ed;d.data[o+2]*=n*ed;
  if(y>104){const cut=104+fbm(X/4,1,2,emb+3)*24;if(y>cut)d.data[o+3]=0;}}
 x.putImageData(d,0,0);x.strokeStyle='#c8a050';x.fillStyle='#c8a050';x.lineWidth=2.5;
 if(emb%3===0){x.beginPath();x.arc(32,48,13,0,7);x.stroke();x.beginPath();x.arc(32,48,4,0,7);x.fill();}
 else if(emb%3===1){x.beginPath();x.moveTo(32,28);x.lineTo(46,62);x.lineTo(18,62);x.closePath();x.stroke();x.fillRect(30,40,4,14);}
 else{x.beginPath();x.moveTo(32,26);x.lineTo(44,48);x.lineTo(32,70);x.lineTo(20,48);x.closePath();x.stroke();x.beginPath();x.moveTo(32,34);x.lineTo(32,62);x.stroke();}
 x.fillRect(4,10,56,3);x.fillRect(4,88,56,3);return ctex(c);
}

let AMB=null;
function setAmbience(kind){if(!AU.ctx)return;if(AMB){const o=AMB;o.g.gain.setTargetAtTime(0,AU.ctx.currentTime,.6);setTimeout(()=>{try{o.nodes.forEach(n=>n.stop&&n.stop());}catch(e){}},2500);AMB=null;}if(!kind||!SET.sound)return;
 const c=AU.ctx,g=c.createGain();g.gain.value=0;g.connect(AU.m);const nodes=[];const P2={crypt:[46,49,300,.5],water:[55,58,500,.6],forest:[0,0,900,.35],forge:[40,42,260,.55],cathedral:[65,98,700,.4],town:[0,0,600,.3],boss:[41,43.5,180,.8]}[kind]||[50,52,400,.4];
 if(P2[0]){[P2[0],P2[1]].forEach(f=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=f;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=180;const og=c.createGain();og.gain.value=.12;o.connect(lp);lp.connect(og);og.connect(g);o.start();nodes.push(o);
  const l=c.createOscillator();l.frequency.value=R(.05,.12);const lg=c.createGain();lg.gain.value=60;l.connect(lg);lg.connect(lp.frequency);l.start();nodes.push(l);});}
 const s=c.createBufferSource();s.buffer=AU.nb;s.loop=true;const bp=c.createBiquadFilter();bp.type=kind==='forest'?'bandpass':'lowpass';bp.frequency.value=P2[2];bp.Q.value=.6;const sg=c.createGain();sg.gain.value=P2[3]*.5;s.connect(bp);bp.connect(sg);sg.connect(g);s.start();nodes.push(s);
 const l2=c.createOscillator();l2.frequency.value=.07;const l2g=c.createGain();l2g.gain.value=P2[3]*.3;l2.connect(l2g);l2g.connect(sg.gain);l2.start();nodes.push(l2);
 g.gain.setTargetAtTime(kind==='boss'?.5:.35,c.currentTime,1.2);AMB={g,nodes,kind};}
function ambTick(dt){if(!AMB||!AU.ctx||!SET.sound)return;AMB.t=(AMB.t||R(2,6))-dt;if(AMB.t>0)return;AMB.t=R(3,9);const k=AMB.kind;try{if(chance(.45)&&ambSample(k))return;
 if(k==='water'||k==='crypt'){tone(R(900,1600),.25,'sine',.03,R(400,700),0,1);}
 else if(k==='forest'){if(chance(.5))[0,1,2].forEach(i=>tone(R(2200,3200),.08,'sine',.02,R(1800,2600),i*.12,1));else nz(1.5,700,.05,.5,300,'lowpass');}
 else if(k==='forge'){tone(R(180,260),.6,'triangle',.06,null,0,1);tone(R(600,900),.4,'triangle',.03,null,.02,1);}
 else if(k==='cathedral'){[R(196,220),R(262,294)].forEach((f,i)=>tone(f,3,'sine',.03,null,i*.4,1));}
 else if(k==='town'){nz(.4,1200,.03,.8,null,'bandpass');}}catch(e){}}
function grassTex(p){const S=256,c=cnv(S,S),h=cnv(S,S),cx=c.getContext('2d'),hx=h.getContext('2d'),cd=cx.createImageData(S,S),hd=hx.createImageData(S,S),sd=p.seed||5;
 for(let y=0;y<S;y++)for(let x=0;x<S;x++){const n=fbm(x/40,y/40,4,sd),n2=fbm(x/4,y/4,2,sd+3),dirt=clamp((fbm(x/70,y/70,3,sd+9)-.5)*3,0,1);
  const r=lerp(p.b[0],p.m[0]*1.6,dirt)*(.7+n*.5+n2*.2),g=lerp(p.b[1],p.m[1]*1.5,dirt)*(.7+n*.5+n2*.25),b=lerp(p.b[2],p.m[2]*1.4,dirt)*(.7+n*.4+n2*.15);
  const o=(y*S+x)*4;cd.data[o]=r;cd.data[o+1]=g;cd.data[o+2]=b;cd.data[o+3]=255;hd.data[o]=hd.data[o+1]=hd.data[o+2]=(n*.6+n2*.4)*255;hd.data[o+3]=255;}
 cx.putImageData(cd,0,0);hx.putImageData(hd,0,0);const m=ctex(c,true,true),bm=ctex(h,false,true);return{map:m,bump:bm};}
