/* ================= 1.0.7+ · Oda sahibi göçü: oda sahibi ayrılıp geri gelmezse en küçük oyuncu numaralı konuk aynı oda koduyla odayı devralır, diğerleri ona bağlanır.
   Geri dönen eski oda sahibi önce konuk olarak dener (oda devralınmışsa ikinci bir oda açmaz) ================= */
const MIG10={pids:[],code:null,me:-1,t:0,tried:0};
setInterval(()=>{try{if(NET.on&&NET.peers.length&&NET.code){MIG10.pids=[NET.pid].concat(Object.keys(NET.remote).map(Number));MIG10.code=NET.code;MIG10.me=NET.pid;MIG10.t=Date.now();MIG10.tried=0;}}catch(e){}},2000);
{const _rc=rm9Reconnect;rm9Reconnect=async function(){const s=rm9Get();if(!s||RM9.userLeave||RM9.busy||NET.on||MODE!=='play'||document.hidden)return _rc.apply(this,arguments);
 try{/* konuk: ilk yeniden bağlanma başarısız oldu ve kalanların en küçük numarası bensem odayı devral */
  if(!s.host&&RM9.retry>=1&&MIG10.code===s.code&&Date.now()-MIG10.t<180000){const others=MIG10.pids.filter(p=>p>0);if(others.length&&Math.min.apply(null,others)===MIG10.me){RM9.busy=1;try{await roomHost(s.code);rm9Set(true);RM9.retry=0;llPush('👑 Oda sahibi ayrıldı · odayı sen devraldın ('+s.code+')');try{renderPanelIf('net');}catch(e){}}catch(e){}RM9.busy=0;if(NET.on)return;}}
  /* eski oda sahibi: oda devralınmış olabilir → önce konuk olarak dene */
  if(s.host&&!MIG10.tried&&MIG10.code===s.code){MIG10.tried=1;RM9.busy=1;try{await roomJoin(s.code);const t0=performance.now();while(performance.now()-t0<4500){if(NET.on&&NET.peers[0]&&NET.peers[0].open){rm9Set(false);llPush('🔗 Oda devralınmış · konuk olarak katıldın');RM9.busy=0;return;}await new Promise(r=>setTimeout(r,300));}try{netLeave();}catch(e){}}catch(e){try{netLeave();}catch(x){}}RM9.busy=0;}}catch(e){}
 return _rc.apply(this,arguments);};}
