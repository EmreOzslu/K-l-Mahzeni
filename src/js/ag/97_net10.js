/* ================= 1.0.6+ · Ağ: hızlı kanaldan ping (EMA + sarsıntı), uyarlanır enterpolasyon gecikmesi, P2P geçici kopmada sabır + yeniden deneme, yol göstergesi, PvP takla gecikme telafisi ================= */
/* --- ping: 1 sn'de bir sırasız/yeniden göndermesiz 'st' kanalından (sıralı kanalın kuyruk beklemesi ölçüme girmesin) --- */
pingTick=function(){if(!NET.on)return;const now=performance.now();if(now-(NET.tpi||0)<1000)return;NET.tpi=now;
 if(NET.host){bcast({k:'pi',t:now},true);const pm={};for(const p of NET.peers)if(p.ping!=null)pm[p.pid]=p.ping;bcast({k:'pg',p:pm});}else if(NET.peers[0])sendP(NET.peers[0],{k:'pi',t:now},true);};
{const _nr=netRecv;netRecv=function(p,m){if(m&&m.k==='pi'&&p){sendP(p,{k:'po',t:m.t},true);return true;}
 if(m&&m.k==='po'&&p){const rtt=performance.now()-m.t;if(rtt>=0&&rtt<5000){p.rtt10=p.rtt10==null?rtt:p.rtt10+(rtt-p.rtt10)*.25;p.jit10=(p.jit10||0)+(Math.abs(rtt-p.rtt10)-(p.jit10||0))*.25;p.ping=Math.round(p.rtt10);NET.ping=p.ping;}return true;}
 return _nr.apply(this,arguments);};}
/* --- enterpolasyon: sabit 110 ms yerine her uzak oyuncunun paket aralığı ve sarsıntısına göre (30 Hz P2P'de ~45 ms, rölede ~100 ms) --- */
{const _sp=snapPush;snapPush=function(r,m){const now=performance.now();if(r.at10){const ia=Math.min(400,now-r.at10);r.ia10=r.ia10==null?ia:r.ia10+(ia-r.ia10)*.1;r.ja10=(r.ja10||0)+(Math.abs(ia-r.ia10)-(r.ja10||0))*.1;}r.at10=now;return _sp.apply(this,arguments);};}
function idelay10(r){const ia=r.ia10||66,ja=r.ja10||10;return clamp(ia*1.1+ja*2+5,28,140);}
snapAt=function(r){const b=r.buf;if(!b||!b.length)return null;const T=performance.now()-idelay10(r);if(T<=b[0].t)return b[0];
 for(let i=b.length-1;i>0;i--){const a=b[i-1],c=b[i];if(T>=a.t&&T<=c.t){const k=(T-a.t)/Math.max(1,c.t-a.t);return{x:lerp(a.x,c.x,k),z:lerp(a.z,c.z,k),f:a.f+angDiff(c.f,a.f)*k};}}
 /* paket gecikti: en fazla 90 ms hız tabanlı öngörü */
 const L=b[b.length-1],P2=b[b.length-2];if(!P2)return L;const ex=Math.min(.09,(T-L.t)/1000),dt=Math.max(.001,(L.t-P2.t)/1000);return{x:L.x+(L.x-P2.x)/dt*ex,z:L.z+(L.z-P2.z)/dt*ex,f:L.f};};
/* --- P2P: 'disconnected' çoğu zaman geçicidir → 4 sn sabret (bu sürede röleden gönder); kopunca oda sahibi arka planda yeniden dener --- */
p2pWire=function(p,pc){clearTimeout(p.dcT10);p.dcT10=null;p.pc=pc;const current=()=>p.pc===pc&&NET.on&&NET.peers.includes(p);const drop=()=>{if(!current())return;clearTimeout(p.dcT10);p.dcT10=null;p.p2p=false;p.rel=null;p.st=null;p.pc=null;try{pc.close();}catch(e){}p.p2pF10=(p.p2pF10||0)+1;try{renderPanelIf('net');}catch(e){}};
 pc.onconnectionstatechange=()=>{if(!current())return;const s=pc.connectionState;clearTimeout(p.dcT10);p.dcT10=null;
  if(s==='connected'){p.p2p=true;p.p2pF10=0;renderPanelIf('net');}
  else if(s==='disconnected'){p.dcT10=setTimeout(()=>{if(pc.connectionState!=='connected')drop();},4000);}
  else if(s==='failed'||s==='closed')drop();};};
{const _sp=sendP;sendP=function(p,m,un){try{if(p&&p.mq&&p.pc&&p.pc.connectionState==='disconnected'&&typeof mqPeerSend==='function'){mqPeerSend(p,typeof m==='string'?m:JSON.stringify(m));return;}}catch(e){}return _sp.apply(this,arguments);};}
setInterval(()=>{try{if(!NET.on||!NET.host||!hasRTC())return;const now=performance.now();for(const p of NET.peers){if(!p.mq||!p.open||p.pc||p.p2p)continue;
  if(now<(p.p2pN10||0))continue;p.p2pN10=now+Math.min(60000,5000*Math.pow(2,Math.min(4,p.p2pF10||0)));p2pOffer(p);}}catch(e){}},1000);
/* kopyala-yapıştır davetiyle kurulan doğrudan bağlantı: geçici 'disconnected' partiden atmasın (4 sn sabır) */
mkPeer=function(pc){const p={pc,rel:null,st:null,pid:0,open:false};pc.onconnectionstatechange=()=>{if(p.pc!==pc)return;const s=pc.connectionState;clearTimeout(p.dcT10);p.dcT10=null;
 if(s==='failed'||s==='closed')peerGone(p);else if(s==='disconnected')p.dcT10=setTimeout(()=>{if(p.pc===pc&&pc.connectionState!=='connected')peerGone(p);},4000);};return p;};
/* --- PvP gecikme telafisi: vuruş paketi geldiğinde kurbanın takla dokunulmazlığına, saldırganın vurduğu ana (tek yönlü gecikme kadar önce) göre bakılır --- */
const IVH10={t:new Float64Array(48),v:new Uint8Array(48),i:0};
XTICK.push(()=>{if(!NET.on||!P)return;const i=IVH10.i=(IVH10.i+1)%48;IVH10.t[i]=performance.now();IVH10.v[i]=P.ifr>0?1:0;});
function ivAt10(t){let best=-1,bd=1e9;for(let k=0;k<48;k++){const d=Math.abs(IVH10.t[k]-t);if(IVH10.t[k]&&d<bd){bd=d;best=k;}}return best<0||bd>120?null:!!IVH10.v[best];}
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){let lag=false;try{if(src&&src.net&&Z&&Z.pvp&&P&&P.ifr>0)lag=ivAt10(performance.now()-Math.min(150,(NET.ping||80)/2))===false;}catch(e){}
 if(!lag)return _eh.apply(this,arguments);const f=P.ifr;P.ifr=0;try{return _eh.apply(this,arguments);}finally{P.ifr=f;}};}
