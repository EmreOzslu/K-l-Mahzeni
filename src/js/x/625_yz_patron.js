/* ================= 625 · Öğrenen patron, faz kuralları, zekâ bütçesi =================
  11 · Öğrenen patron: patron hamlesini zar atarak değil, sana göre seçer. Uzaktaysan uzak hamle, dibindeysen yakın hamle;
       senden iki kez boşa çıkan hamleyi 20 sn rafa kaldırır, seni vuranları daha sık dener. 2. fazda %35, son fazda %50
       ihtimalle iki hamleyi zincirler. Her patron (adıyla) seni hatırlar: P.yz625'te hangi hamlesinin tuttuğu saklanır,
       bir sonraki karşılaşmada açılışı ona göre yapar ve bir cümleyle söyler.
  12 · Faz kuralları: 2. fazdan sonra arena ısınır. 5 sn'de bir (son fazda 3,5 sn) etrafına 2–3 elemente göre renkli
       uyarı halkası düşer (1,1 sn sonra patlar, patrondan değil senin çevrenden). Son fazda patron %10 hızlanır.
  17 · Zekâ bütçesi: Denge katmanının (36) düşman canı çarpanı ×3,2'ye kadar çıkıyordu. Can artık çarpanın yarısından azını
       alır (en çok ×2 civarı); hasar ve tecrübe aynı kalır. Aradaki zorluk akıllı davranışla gelir: I (0–1) çarpandan,
       kattan ve senin zorlanmandan (ölüm, düşük can) hesaplanır. I yakın dövüş jeton sayısını (2–4) ve özelliklerin
       açılma eşiklerini belirler. Zorlanıyorsan I düşer, düşmanlar yumuşar. İlk iki katta jeton 2.
 Kapatma: SET.yz625=false (patron ve bütçe), SET.yz621=false hepsini kapatır. Çevrimiçi misafirde çalışmaz. */
const YZ625={I:.35,str:0,T:0,pick:null,
 NEED:{kiskac:.15,haberci:0,destek:.2,komutan:.35,pusu:.3,fici:.1,siper:.15,arama:.1,aliskanlik:.4,sahte:.45,sinerji:.25,savunma:.2,sek:.25},
 on(){return YZ621.on()&&!(typeof SET!=='undefined'&&SET.yz625===false);},
 allow(k){if(!this.on())return true;return this.I>=(this.NEED[k]||0)-1e-9;},
 mem(e){if(!P.yz625||typeof P.yz625!=='object')P.yz625={};const k=(e&&(e.t||e.name))||'?';let m=P.yz625[k];
  if(!m){const ks=Object.keys(P.yz625);if(ks.length>=30)delete P.yz625[ks[0]];m=P.yz625[k]={p:{},n:0};}return m;}
};
if(typeof PERSIST!=='undefined'&&PERSIST.indexOf&&PERSIST.indexOf('yz625')<0)PERSIST.push('yz625');
const NEAR625={cleave:1,slam:1,nova:1,spin:1,stomp:1,ring:.5,sweep:1},FAR625={rain:1,line:1,wave:1,spiral:1,blink:1,pools:1,beam:1,volley:1,summon:.5};

/* ---------- 11 · hamle seçimi ---------- */
function choose625(e,d){const pool=e.d.pat;if(!pool||!pool.length)return null;const m=YZ625.mem(e),now=performance.now()/1000,f=e.f625||(e.f625={u:{},bench:{},first:1});
 let best=null,bw=-1;
 for(const p of pool){if((f.bench[p]||0)>now)continue;const h=m.p[p]||{u:0,h:0},u=f.u[p]||{u:0,h:0};
  let w=1+((h.h+u.h*2+.5)/(h.u+u.u*2+2))*2.2;
  if(NEAR625[p])w*=d<4?1.6:d>7?.45:1;if(FAR625[p])w*=d>5?1.5:d<2.5?.6:1;if(p==='blink')w*=d>7?1.8:.5;
  if(p===e.tm.previous277)w*=.35;if(f.first&&h.u>=2)w*=1+h.h/h.u*2;
  w*=.75+Math.random()*.5;if(w>bw){bw=w;best=p;}}
 if(f.first&&m.n>0&&best){const h=m.p[best];if(h&&h.h>0)try{if(typeof BK602!=='undefined'&&BK602.L){BK602.L.learn625=BK602.L.learn625||[['Geçen sefer bu seni devirmişti.','Last time, this brought you down.'],['Hamlelerini ezberledim.','I memorised your moves.'],['Aynı hatayı bekliyorum.','I am waiting for the same mistake.']];BK602.show(e,'learn625',true);}}catch(_){}}
 f.first=0;return best;}
function use625(e,p){const m=YZ625.mem(e),f=e.f625||(e.f625={u:{},bench:{},first:0});(m.p[p]||(m.p[p]={u:0,h:0})).u++;(f.u[p]||(f.u[p]={u:0,h:0})).u++;
 if(e.lp625&&!e.lh625){f.miss=f.miss||{};f.miss[e.lp625]=(f.miss[e.lp625]||0)+1;if(f.miss[e.lp625]>=2){f.bench[e.lp625]=performance.now()/1000+20;f.miss[e.lp625]=0;}}
 e.lp625=p;e.lh625=0;e.lt625=performance.now()/1000;}
{const _dp=doPattern;doPattern=function(e,p,d,dx,dz){
 if(YZ625.pick===e&&YZ625.on()&&e&&e.d&&e.d.pat){YZ625.pick=null;const c=choose625(e,d);
  if(c&&c!==p){const r=_dp.call(this,e,c,d,dx,dz);if(r){use625(e,c);return r;}}
  const r=_dp.apply(this,arguments);if(r)use625(e,p);return r;}
 return _dp.apply(this,arguments);};}

/* ---------- bossAI: seçim bayrağı, zincir, arena tehlikesi ---------- */
{const _bai=bossAI;bossAI=function(e,dt,d,dx,dz,slow){
 if(!YZ625.on()||!e||!e.boss||(typeof NET!=='undefined'&&NET.on&&!NET.host))return _bai.apply(this,arguments);
 const t=e.tm;if(!e.act&&!(e.phT>0)&&(t.pat==null?1.5:t.pat)-dt<=0)YZ625.pick=e;
 const lt0=e.lt625,r=_bai.apply(this,arguments);YZ625.pick=null;
 if(e.lt625!==lt0){
  const ch=(e.ph3?.5:e.ph2?.35:0)*(.6+YZ625.I*.6);if(!e.cn625&&Math.random()<ch){t.pat=.15;e.cn625=1;}else e.cn625=0;}
 /* 12 · arena tehlikesi */
 if(e.hz625&&!(e.phT>0)){e.hzT625=(e.hzT625==null?2:e.hzT625)-dt;if(e.hzT625<=0){e.hzT625=e.ph3?3.5:5;const n=2+(Math.random()<.4+YZ625.I*.4?1:0),el=e.d.el;
  const col=el==='fire'?0xff5020:el==='cold'?0x50a0ff:el==='light'?0xc060ff:0xff3020;
  for(let i=0;i<n;i++){const a=Math.random()*6.283,rr=1.5+Math.random()*3.5,x=P.x+Math.sin(a)*rr,z=P.z+Math.cos(a)*rr;
   if(typeof blocked==='function'&&blocked(x,z,.3))continue;if(Math.hypot(x-e.x,z-e.z)<2.5)continue;
   try{tele({shape:'circle',x,z,r:1.4,delay:1.1,dmg:e.dmg*.6,el:el||'phys',own:'e',src:e,col});}catch(_){}}}}
 return r;};}
{const _bp=bossPhase;bossPhase=function(e,n){const r=_bp.apply(this,arguments);try{if(YZ625.on()&&e&&n>=2){e.hz625=1;if(n===3&&!e.sp625){e.sp625=1;e.spd*=1.1;}}}catch(_){}return r;};}

/* ---------- 17 · zekâ bütçesi ---------- */
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);
 try{if(e&&e.ds36>1&&!e.boss&&YZ625.on()){const m=e.ds36,k=(1+(m-1)*.45)/m;e.max*=k;e.hp=Math.min(e.hp,e.max);e.hp=e.max;e.yz625=1+(m-1)*.45;}}catch(_){}return e;};}
function intensity625(){const f=(Z&&(Z.ff||Z.floor))||1,m=(P.ds36&&isFinite(P.ds36.m))?P.ds36.m:1;
 const base=Math.min(1,Math.max(0,(m-1)/2.2))*.6+Math.min(1,f/20)*.5;return Math.max(0,Math.min(1,base)-YZ625.str*.6);}
if(typeof ON!=='undefined'){
 ON.add('enemies',dt=>{if(!YZ625.on())return;YZ625.T-=dt;if(YZ625.T>0)return;const st=.5-YZ625.T;YZ625.T=.5;
  if(P&&P.hp!=null&&ST&&ST.maxHp)YZ625.str=Math.max(0,Math.min(1,YZ625.str+(P.hp<ST.maxHp*.3?.04:-.01)*st));
  YZ625.I=intensity625();const f=(Z&&(Z.ff||Z.floor))||1;YZ621.tokBase=f<=2?2:2+(YZ625.I>.25?1:0)+(YZ625.I>.7?1:0);},1,'yz625');
 ON.add('hurt',(dmg,src,el,kind)=>{if(!src||!src.boss||!src.lp625||src.lh625)return;const now=performance.now()/1000;if(now-src.lt625>2.6)return;src.lh625=1;
  const m=YZ625.mem(src),f=src.f625;(m.p[src.lp625]||(m.p[src.lp625]={u:0,h:0})).h++;if(f&&f.u[src.lp625])f.u[src.lp625].h++;},-55,'yz625h');
 ON.add('kill',e=>{if(e&&e.boss&&YZ625.on()){const m=YZ625.mem(e);m.n++;}},-27,'yz625k');
 ON.add('die',()=>{YZ625.str=Math.min(1,YZ625.str+.5);try{for(const e of (Z&&Z.enemies)||[])if(e.boss&&!e.dead&&e.f625){YZ625.mem(e).n++;}}catch(_){}return undefined;},-90,'yz625d');
 ON.add('floor',()=>{YZ625.str*=.6;},-30,'yz625f');
}
