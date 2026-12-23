/* 736 · V9-B26 · Diyar müziği: beş diyarın kendi tonu ve temposu, her birinde üç katman (sakin, gerilim, dövüş); Vorh, bölüm muhafızı ve lordlar için ayrı tema.
   Durum kararını 603 verir (KM603.decide); burada yalnız hangi parçanın, hangi ÖLÇÜDE gireceği belirlenir:
   her geçiş çalan parçanın bir sonraki ölçü başına yazılır (AudioParam zamanlaması), tempo farklı olsa da kulak kesik duymaz.
   Bellek: yalnız bulunulan diyar ve o katın patronu çözülür, eskisi bırakılır. Kaynak: tools/diyar_muzik736.py (kül mahzeni 603'ün dosyaları).
   Düşük kalitede ve "klasik" müzikte 603'ün davranışı aynen kalır. Kapatma: ?c736=0 */
const MUZ736=(()=>{const PAD=.5,LEAD=.03;
 const D={mahzen:{bpm:80,f:['kat603_0','kat603_1','kat603_2']},buz:{bpm:64},bahce:{bpm:72},kor:{bpm:96},bosluk:{bpm:76},vorh:{bpm:84,b:1},muhafiz:{bpm:104,b:1},lord:{bpm:92,b:1},eski:{bpm:80,b:1,f:['kat603_3']}};
 for(const k in D){const d=D[k];d.bar=240/d.bpm;d.len=8*d.bar;d.f=(d.f||(d.b?['p736_'+k]:[0,1,2].map(i=>`d736_${k}_${i}`))).map(x=>'@assets/muzik/'+x+'.mp3');}
 const MIX={explore:[1.35,0,0],tension:[1,1,0],combat:[.8,1,1],boss:[0,0,0],off:[0,0,0]};
 const S={b:{},cur:null,boss:null,st:'off',z:null,realm:'mahzen',pat:null,olay:[],off:0,yuk:0,hata:{}};
 const jobs=Object.create(null);
 const acikMi=()=>acik710(736)&&KM603.mode()==='katmanli'&&!(typeof LOW!=='undefined'&&LOW);
 function diyar(z){if(!z||z.kind!=='dungeon')return'mahzen';const B=(z.biome5&&z.biome5.n)||'';if(/Buz|Kristal/.test(B))return'buz';if(/Kök|Batık/.test(B))return'bahce';if(/Dökümhane/.test(B))return'kor';if(/Obsidyen/.test(B))return'bosluk';if(B)return'mahzen';return['mahzen','bahce','buz','kor','bosluk'][(Math.floor(((z.ff||z.floor||1)-1)/5)+(z.act||0))%5];}
 const patron=z=>!z?null:z.lord?'lord':z.mid?'muhafiz':z.boss?((z.act||0)===0?'vorh':'eski'):null;
 function yukle(k){if(!k||S.b[k]||S.hata[k]>2)return;const c=AU.ctx,token={};jobs[k]=token;S.b[k]='y';Promise.all(D[k].f.map(p=>fetch(p.slice(1)).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer();}).then(b=>jobs[k]===token?new Promise((ok,no)=>{const q=c.decodeAudioData(b,ok,no);if(q&&q.then)q.then(ok,no);}):null)))
   .then(b=>{if(jobs[k]!==token)return;if(b.some(x=>!x||x.duration<PAD+D[k].len))throw Error('kısa');S.b[k]=b;}).catch(()=>{if(jobs[k]===token){S.b[k]=null;S.hata[k]=(S.hata[k]||0)+1;}}).finally(()=>{if(jobs[k]===token)delete jobs[k];});}
 function trim(...keep){for(const k in S.b)if(!keep.includes(k)){delete S.b[k];delete jobs[k];}}
 const hazir=k=>Array.isArray(S.b[k]);
 const cik=()=>AU.mus10||AU.m;
 /* çalan parçanın bir sonraki ölçü başı */
 const olcu=x=>{const c=AU.ctx.currentTime+LEAD;if(!x)return c;const n=Math.ceil((c-x.t0)/x.d.bar-1e-6);return x.t0+Math.max(0,n)*x.d.bar;};
 function kur(k,t){const c=AU.ctx,d=D[k],x={k,d,t0:t,g:[],s:[],m:c.createGain()};x.m.gain.value=.5;x.m.connect(cik());S.b[k].forEach((b,i)=>{const g=c.createGain(),s=c.createBufferSource();g.gain.value=0;g.connect(x.m);s.buffer=b;s.loop=true;s.loopStart=PAD;s.loopEnd=PAD+d.len;s.connect(g);s.start(t,PAD);x.g.push(g);x.s.push(s);});return x;}
 function ses(x,v,t,hiz){x.g.forEach((g,i)=>{const p=g.gain;if(p.cancelAndHoldAtTime)p.cancelAndHoldAtTime(AU.ctx.currentTime);else p.cancelScheduledValues(AU.ctx.currentTime);p.setTargetAtTime(v[i]||0,t,hiz);});}
 function bitir(x,t){if(x.retired)return;x.retired=true;ses(x,[0,0,0],t,.5);let left=x.s.length;
  // Audio clock pauses when the tab is suspended. Disconnect only when its scheduled source actually ends.
  x.s.forEach((s,i)=>{let done=false;const end=()=>{if(done)return;done=true;s.onended=null;try{s.disconnect();}catch(e){}try{x.g[i].disconnect();}catch(e){}if(!--left)try{x.m.disconnect();}catch(e){}};s.onended=end;try{s.stop(t+3);}catch(e){end();}});}
 const not=(ne,t,x)=>{S.olay.push({ne,t,faz:x?((t-x.t0)/x.d.bar)%1:0});if(S.olay.length>24)S.olay.shift();};
 function sus(){if(S.cur){bitir(S.cur,AU.ctx.currentTime);S.cur=null;}if(S.boss){bitir(S.boss,AU.ctx.currentTime);S.boss=null;}S.st='off';}
 /* 603'ün 0,15 sn'lik adımının yerine geçer; true dönerse 603 kendi sesini çalmaz */
 function adim(dt){if(!acikMi()||!AU.ctx){const had=S.cur||S.boss||S.playRealm;if(S.cur||S.boss)sus();if(had){S.playRealm=false;trim();}return false;}
  if(Z!==S.z){S.z=Z;S.realm=diyar(Z);S.pat=patron(Z);}else if(!S.pat&&Z&&(Z.lord||Z.mid))S.pat=patron(Z);
  if(Z&&Z.kind!=='town'&&!Z.world){S.playRealm=true;yukle(S.realm);if(S.pat)yukle(S.pat);trim(S.realm,S.pat,S.cur?.k,S.boss?.k);}
  else if(S.playRealm){S.playRealm=false;trim(S.cur?.k,S.boss?.k);}
  const st=KM603.decide(dt);
  if(st==='off'){if(S.cur||S.boss){S.off+=dt;if(S.st!=='off'){if(S.cur)ses(S.cur,MIX.off,AU.ctx.currentTime,1.1);if(S.boss)ses(S.boss,[0],AU.ctx.currentTime,.8);S.st='off';}if(S.off>4){sus();if(!S.playRealm)trim();}}return true;}
  S.off=0;if(!hazir(S.realm)&&!S.cur)return false;
  if(hazir(S.realm)&&(!S.cur||S.cur.k!==S.realm)){const t=olcu(S.cur),y=kur(S.realm,t);if(S.cur){bitir(S.cur,t);not('diyar',t,S.cur);}S.cur=y;S.st='';}
  if(st!==S.st&&S.cur){const b=st==='boss',kaynak=S.boss||S.cur,t=olcu(kaynak);
   if(b){const k=S.pat&&hazir(S.pat)?S.pat:null;if(!k){ses(S.cur,MIX.combat,t,.35);not('dövüş',t,kaynak);if(S.pat)return true;}
    else{ses(S.cur,MIX.off,t,.25);if(S.boss)bitir(S.boss,t);S.boss=kur(k,t);S.boss.g[0].gain.setTargetAtTime(1.15,t,.06);not('patron',t,S.cur);}}
   else{if(S.boss){bitir(S.boss,t);not('patron sonu',t,S.boss);S.boss=null;}ses(S.cur,MIX[st],t,st==='combat'?.12:st==='tension'?.4:1.1);not(st,t,kaynak);}
   S.st=st;}
  return true;}
 if(acik710(736)){KM603.S.ust=adim;}
 return{D,S,MIX,diyar,patron,olcu,adim,sus,yukle};})();
