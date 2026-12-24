/* ================= ODA SİSTEMİ — 5 haneli oda kodu, MQTT (WebSocket) üzerinden röle; sunucu kurulumu yok ================= */
const BROKERS=(()=>{try{const q=new URLSearchParams(location.search).get('broker');if(q)return[q];}catch(e){}return['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];})();
const MQ={ws:null,room:'',cid:'',bi:0,subs:new Set(),onmsg:null,pid:1,ping:0,ok:false};
const _te=new TextEncoder(),_td=new TextDecoder();
function mqStr(s){const b=_te.encode(s);return[b.length>>8,b.length&255,...b];}
function mqLen(n){const o=[];do{let d=n%128;n=Math.floor(n/128);if(n>0)d|=128;o.push(d);}while(n>0);return o;}
function mqPkt(h,body){const len=body.length;const L=mqLen(len),out=new Uint8Array(1+L.length+len);out[0]=h;out.set(L,1);out.set(body,1+L.length);return out;}
function mqSend(u8){if(MQ.ws&&MQ.ws.readyState===1)try{MQ.ws.send(u8);}catch(e){}}
function mqPub(topic,str){const t=_te.encode(topic),p=_te.encode(str),L=mqLen(2+t.length+p.length),out=new Uint8Array(1+L.length+2+t.length+p.length),i=1+L.length;out[0]=0x30;out.set(L,1);out[i]=t.length>>8;out[i+1]=t.length&255;out.set(t,i+2);out.set(p,i+2+t.length);mqSend(out);}
function mqSub(topic){MQ.subs.add(topic);const id=MQ.pid++&0xffff||1;mqSend(mqPkt(0x82,new Uint8Array([id>>8,id&255,...mqStr(topic),0])));}
/* MQTT 3.1.1: at most four length bytes; a game relay packet may not exceed 2 MiB.
   An invalid frame boundary cannot be resynchronized safely: abort that socket. */
const MQ_MAX_PACKET=2*1024*1024;
function mqParse(chunk){let buf=chunk;if(MQ.rb&&MQ.rb.length){buf=new Uint8Array(MQ.rb.length+chunk.length);buf.set(MQ.rb,0);buf.set(chunk,MQ.rb.length);}MQ.rb=null;let i=0;const source=MQ.ws;
 while(i<buf.length){const h=buf[i];let m=1,len=0,j=i+1,okL=false,count=0;
  while(j<buf.length){const d=buf[j++];len+=(d&127)*m;count++;if(!(d&128)){okL=true;break;}if(count===4)return false;m*=128;}
  if(len>MQ_MAX_PACKET)return false;const end=j+len;if(!okL||end>buf.length){MQ.rb=buf.slice(i);break;}
  const type=h>>4;
  if(type===2){if(h!==0x20||len!==2||buf[j]!==0||buf[j+1]!==0)return false;if(MQ._res)MQ._res();}
  else if(type===3&&MQ.ok){
   const qos=(h>>1)&3;if(len>=2&&qos<=1){const tl=(buf[j]<<8)|buf[j+1],topicEnd=j+2+tl,k=topicEnd+(qos?2:0);
    if(tl>0&&k<=end&&(!qos||buf[topicEnd]||buf[topicEnd+1])){const topic=_td.decode(buf.subarray(j+2,topicEnd)),pl=_td.decode(buf.subarray(k,end));
     if(qos&&MQ.ws===source)mqSend(new Uint8Array([0x40,2,buf[topicEnd],buf[topicEnd+1]]));
     try{MQ.onmsg&&MQ.onmsg(topic,pl);}catch(e){console.error(e);}
    }}
  }
  if(MQ.ws!==source)return true;i=end;
 }return true;}
function mqConnectOne(url){return new Promise((res,rej)=>{
 let ws;try{ws=new WebSocket(url,['mqtt']);}catch(e){return rej(e);}ws.binaryType='arraybuffer';
 // This singleton must never accept a late open/message from a superseded attempt.
 clearInterval(MQ.ping);const previous=MQ.ws;if(MQ._cancel)MQ._cancel();else if(previous){MQ.ws=null;MQ.ok=false;MQ.rb=null;try{previous.close();}catch(e){}}
 MQ.ws=ws;MQ.ok=false;MQ.rb=null;let settled=false;
 const fail=(reason,stale=false)=>{if(settled)return;settled=true;clearTimeout(to);
  if(MQ.ws===ws){MQ.ws=null;MQ.ok=false;MQ.rb=null;MQ._res=null;MQ._cancel=null;}
  const e=new Error(reason);if(stale)e.mqStale=true;rej(e);try{ws.close();}catch(e){}};
 const to=setTimeout(()=>fail('zaman aşımı'),6000);
 MQ._cancel=()=>fail('bağlantı iptal edildi',true);
 MQ._res=()=>{if(settled||MQ.ws!==ws)return;settled=true;clearTimeout(to);MQ._res=null;MQ._cancel=null;MQ.ok=true;res(ws);};
 ws.onopen=()=>{if(MQ.ws!==ws){try{ws.close();}catch(e){}return;}
  const cid=_te.encode('km'+Math.random().toString(36).slice(2,12));const body=[...mqStr('MQTT'),4,2,0,60,cid.length>>8,cid.length&255,...cid];try{ws.send(mqPkt(0x10,new Uint8Array(body)));}catch(e){fail('bağlantı reddedildi');}};
 ws.onmessage=ev=>{if(MQ.ws!==ws||ws.readyState!==1)return;if(!mqParse(new Uint8Array(ev.data))){if(!settled)fail('geçersiz röle yanıtı');else try{ws.close();}catch(e){}}};
 ws.onerror=()=>{if(MQ.ws===ws&&!settled)fail('bağlantı reddedildi');};
 ws.onclose=()=>{if(MQ.ws!==ws)return;if(!settled){fail('bağlantı kapandı');return;}MQ.ws=null;MQ.ok=false;MQ.rb=null;clearInterval(MQ.ping);if(NET.on&&NET.room)roomLost();};
 });}
async function mqConnect(prefer){const order=prefer!=null?[prefer]:BROKERS.map((_,i)=>i);let last;for(const i of order){if(!BROKERS[i])continue;try{const ws=await mqConnectOne(BROKERS[i]);if(MQ.ws!==ws||!MQ.ok){const e=new Error('bağlantı iptal edildi');e.mqStale=true;throw e;}MQ.bi=i;clearInterval(MQ.ping);MQ.ping=setInterval(()=>mqSend(new Uint8Array([0xc0,0])),25000);return i;}catch(e){if(e.mqStale)throw e;last=e;}}
 throw new Error('Röle sunucusuna ulaşılamadı ('+(last&&last.message||'?')+'). Bu pencere internet bağlantısını engelliyor olabilir — oyunu GitHub linkinden (emreozslu.github.io/Yeni5) aç.');}
function mqClose(){clearInterval(MQ.ping);if(MQ._cancel)MQ._cancel();const w=MQ.ws;MQ.ws=null;MQ.ok=false;MQ.rb=null;MQ._res=null;MQ._cancel=null;MQ.subs.clear();if(w){try{w.send(new Uint8Array([0xe0,0]));}catch(e){}try{w.close();}catch(e){}}}
const RCH='ABCDEFGHJKLMNPQRSTUVWXYZ';
function roomTopic(s){return'kulmahzeni/v1/'+NET.room+'/'+s;}
/* host */
async function roomHost(){if(NET.on)netLeave();const bi=await mqConnect();let code='';for(let i=0;i<4;i++)code+=RCH[Math.random()*RCH.length|0];code+=String(bi+1);
 NET.on=true;NET.host=true;NET.pid=0;NET.room=code.slice(0,4);NET.code=code;NET.peers=[];MQ.cid='h';
 MQ.onmsg=(t,pl)=>{let o;try{o=JSON.parse(pl);}catch(e){return;}if(!o||!o.c)return;let p=NET.peers.find(q=>q.cid===o.c);
  if(o.j){if(!p){if(NET.peers.length>=3){mqPub(roomTopic('g/'+o.c),JSON.stringify({k:'full'}));return;}p={mq:1,cid:o.c,pid:[1,2,3].find(i=>!NET.peers.some(q=>q.pid===i)),open:true,last:performance.now()};NET.peers.push(p);onPeerOpen(p);setTimeout(()=>p2pOffer(p),300);}return;}
  if(!p)return;p.last=performance.now();if(o.m)netRecv(p,o.m);};
 mqSub(roomTopic('h'));return code;}
/* guest */
async function roomJoin(code){code=(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==5||!/[1-9]/.test(code[4]))throw new Error('Oda kodu 5 haneli olmalı (ör. KXQP1)');
 if(NET.on)netLeave();const bi=(+code[4])-1;await mqConnect(BROKERS.length>1?bi:0);
 NET.on=true;NET.host=false;NET.room=code.slice(0,4);NET.code=code;MQ.cid=(typeof cid733==='function'&&cid733(code))||Math.random().toString(36).slice(2,9);const hp={mq:1,toHost:1,open:false,last:performance.now(),pid:0};NET.peers=[hp];
 MQ.onmsg=(t,pl)=>{let m;try{m=JSON.parse(pl);}catch(e){return;}hp.last=performance.now();if(m.k==='full'){NETUI.err='Oda dolu (4 kişi).';netLeave();renderPanelIf('net');return;}if(!hp.open){hp.open=true;onPeerOpen(hp);}netRecv(hp,m);};
 mqSub(roomTopic('g/'+MQ.cid));
 const hello=()=>mqPub(roomTopic('h'),JSON.stringify({c:MQ.cid,j:1,n:P.name}));hello();let n=0;const iv=setInterval(()=>{if(!NET.on||NET.peers[0]!==hp||hp.open||n++>6){clearInterval(iv);if(NET.on&&NET.peers[0]===hp&&!hp.open&&n>6){NETUI.err='Oda bulunamadı. Kodu kontrol et; oda sahibi oyunda ve parti panelinde odayı açık tutmalı.';netLeave();renderPanelIf('net');}return;}hello();},1200);
 return code;}
function roomLost(){if(!NET.on)return;msg('<span style="color:#ff8a6a">Oda bağlantısı koptu</span>');netLeave();}
function mqPeerSend(p,s){if(!MQ.ok)return;if(p.toHost)mqPub(roomTopic('h'),'{"c":"'+MQ.cid+'","m":'+s+'}');else mqPub(roomTopic('g/'+p.cid),s);}
/* ---- P2P yükseltme: oda kodu ile bağlanınca röle üzerinden WebRTC kurulur; açılırsa doğrudan bağlantıya geçilir (düşük ping), olmazsa röle devam ---- */
function hasRTC(){return!!(window.RTCPeerConnection||window.webkitRTCPeerConnection);}
function p2pWire(p,pc){p.pc=pc;pc.onconnectionstatechange=()=>{if(p.pc!==pc||!NET.on||!NET.peers.includes(p))return;const s=pc.connectionState;if(s==='connected'){p.p2p=true;renderPanelIf('net');}if(s==='failed'||s==='closed'||s==='disconnected'){p.p2p=false;p.rel=null;p.st=null;p.pc=null;try{pc.close();}catch(e){}}};}
function p2pDC(p,dc){const pc=p.pc,field=dc.label==='rel'?'rel':'st';p[field]=dc;
 const current=()=>p.pc===pc&&p[field]===dc&&NET.on&&NET.peers.includes(p);
 dc.onmessage=ev=>{if(!current())return;try{p.last=performance.now();netRecv(p,JSON.parse(ev.data));}catch(e){console.error(e);}};
 dc.onopen=()=>{if(current()&&field==='rel'){p.p2p=true;msg('<span style="color:#7fe0ff">Doğrudan bağlantı kuruldu · düşük gecikme</span>');renderPanelIf('net');}};}
/* The relay can replace a peer while ICE promises are pending. Never publish SDP
   or overwrite the active direct channel on behalf of the retired owner. */
async function p2pOffer(p){if(!hasRTC()||p.pc||!NET.on||!NET.peers.includes(p))return;let pc;try{pc=new(window.RTCPeerConnection||window.webkitRTCPeerConnection)({iceServers:ICE});p2pWire(p,pc);p2pDC(p,pc.createDataChannel('rel',{ordered:true}));p2pDC(p,pc.createDataChannel('st',{ordered:false,maxRetransmits:0}));
 await pc.setLocalDescription(await pc.createOffer());await waitIce(pc);if(p.pc===pc&&NET.on&&NET.peers.includes(p))mqPeerSend(p,JSON.stringify({k:'sdp',t:'o',s:pc.localDescription.sdp}));}catch(e){if(p.pc===pc)p.pc=null;}}
async function p2pRecv(p,m){try{if(m.t==='o'){if(!hasRTC()||!NET.on||!NET.peers.includes(p))return;if(p.pc){try{p.pc.close();}catch(e){}}
 const pc=new(window.RTCPeerConnection||window.webkitRTCPeerConnection)({iceServers:ICE});p2pWire(p,pc);pc.ondatachannel=ev=>{if(p.pc===pc&&NET.on&&NET.peers.includes(p))p2pDC(p,ev.channel);};
 await pc.setRemoteDescription({type:'offer',sdp:m.s});await pc.setLocalDescription(await pc.createAnswer());await waitIce(pc);if(p.pc===pc&&NET.on&&NET.peers.includes(p))mqPeerSend(p,JSON.stringify({k:'sdp',t:'a',s:pc.localDescription.sdp}));}
 else if(m.t==='a'&&p.pc&&NET.on&&NET.peers.includes(p))await p.pc.setRemoteDescription({type:'answer',sdp:m.s});}catch(e){}}
