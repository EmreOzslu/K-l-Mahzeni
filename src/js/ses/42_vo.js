/* ================= SESLİ ANLATIM (ElevenLabs): bariton anlatıcı + karakterler, hafif yankı, yazı sesle senkron akar ================= */
const VO={
 intro:{f:'intro',n:'Anlatıcı',t:'Dinle… Kül ilk yağdığında, kimse korkmadı. Sıcaktı. Çocuklar onu avuçlarına aldı… yaşlılar pencerelerini ardına kadar açtı. Sonra… ateş konuştu. Aşağıdan. Derinden. Bir annenin, kaybettiği çocuğunu çağırdığı gibi. Ve o gece Kül Kalesi\'nde… hiç kimse… bir daha uyumadı.'},
 ozan0:{f:'ozan0',n:'Demirci Aldrek',t:'Demek uyandın… Kapı yine açık, evlat. Üç kez mühürledim onu… üçünde de şafakta aralık buldum. Güneydeki portal seni ağzına kadar götürür. Yanına iksir al. Çünkü aşağıda… kimse sana su vermez.'},
 a1pro:{f:'a1pro',n:'Anlatıcı',t:'Kül Mahzeni. Taşlar ıslak… oysa buraya tek bir yağmur damlası bile ulaşmadı. Duvarlardaki tırnak izlerine bak. Kaçmak isteyenlerin değil bunlar… daha derine inmek isteyenlerin.'},
 a1ozan:{f:'a1ozan',n:'Demirci Aldrek',t:'O kapıyı ben mühürledim. Üç kez. Aşağıdaki şey çıkmak istemiyor… bizi çağırıyor. Ve en korkuncu ne, biliyor musun? Bazı geceler… gitmek istiyorum.'},
 hask:{f:'hask',n:'Kapı Bekçisi Hask',t:'Ozan mı gönderdi seni? Kapıyı kapatasın diye mi? Ha! Kapı içeriden açılır, evlat… Ve ben… içerideyim.'},
 a1mid:{f:'a1mid',n:'Anlatıcı',t:'Muhafızın küllerinin arasında… bir mühür parçası parlıyor. Üzerindeki damga tanıdık. Ozan\'ın çekici. Kapıyı ilk açan… oydu.'},
 a1pre:{f:'a1pre',n:'Mezar Kralı Vorh',t:'Yukarıda… hâlâ yağmur yağıyor mu? Ben unuttum. Kül her şeyi unutturur, ölümlü. Önce yüzleri… sonra isimleri… ve en son… neden burada beklediğini.'},
 a1epi:{f:'a1epi',n:'Mezar Kralı Vorh',t:'Ben… kapıyı tutuyordum. Bin yıl… tek başıma. Şimdi… kim tutacak?'},
 a1epi2:{f:'a1epi2',n:'Anlatıcı',t:'Taht boşaldı. Ama kül… durmadı. Daha derinden, suyun altından… boğuk bir çan yükseliyor. Biri hâlâ dua ediyor.'}};
/* hikâye satırlarını seslendirilmiş metinle değiştir */
try{const S=STORY[0];S.pro=[['Anlatıcı',VO.a1pro.t,'a1pro'],['Demirci Aldrek',VO.a1ozan.t,'a1ozan']];S.mid=[S.mid[0],['Anlatıcı',VO.a1mid.t,'a1mid']];S.pre=[['Mezar Kralı Vorh',VO.a1pre.t,'a1pre']];S.epi=[['Mezar Kralı Vorh',VO.a1epi.t,'a1epi'],['Anlatıcı',VO.a1epi2.t,'a1epi2']];}catch(e){}
const VOV='v2';const VOB={};let VOCUR=null;
/* Safari geri çağrı verilse de ayrıca bir söz döndürür ve o da düşer: ikisi de burada karşılanır, sahipsiz kalan söz hata kutusunu açar */
function sesCoz10(c,ab){return new Promise((ok,no)=>{try{const p=c.decodeAudioData(ab,ok,no);if(p&&p.catch)p.catch(no);}catch(e){no(e);}});}
/* gelmeyen kayıt (404, kopan bağlantı) sese çevrilmeye çalışılmaz ve akılda tutulmaz: satır yazıyla akar, sonraki istek yeniden dener */
function voBuf(k){if(VOB[k])return VOB[k];const v=VO[k];if(!v||!AU.ctx)return Promise.reject();
 const s=VOB[k]=fetch(ASSET_BASE+'vo/'+v.f+'_'+VOV+'.mp3').then(r=>{if(!r.ok)throw Error('ses '+r.status);return r.arrayBuffer();}).then(b=>sesCoz10(AU.ctx,b)).catch(e=>{if(VOB[k]===s)delete VOB[k];throw e;});return s;}
function voStop(){if(VOCUR){try{VOCUR.src.stop();}catch(e){}VOCUR=null;}}
// Only spoken in-world characters in the crypt. Narration and standalone cinematic audio stay unchanged.
const VO_CRYPT_NPC=new Set(['ozan0','a1ozan','hask','a1pre','a1epi']);
function voPlay(k,onDur,isCurrent,voiceScale=1){if(!SET.sound||!AU.ctx){onDur&&onDur(0);return;}voBuf(k).then(buf=>{if(isCurrent&&!isCurrent())return;voStop();const c=AU.ctx,s=c.createBufferSource(),g=c.createGain();s.buffer=buf;g.gain.value=1.25*voiceScale;s.connect(g);g.connect(AU.out||c.destination);
 /* hafif yankı: ayrı küçük bir gönderim */if(AU.rv){const sg=c.createGain();sg.gain.value=.18;g.connect(sg);sg.connect(AU.rv);}
 if(AU.m){const m=AU.m.gain;m.setTargetAtTime(.2,c.currentTime,.25);s.onended=()=>{m.setTargetAtTime(.34,c.currentTime,.6);if(VOCUR&&VOCUR.src===s)VOCUR=null;};}
 s.start();VOCUR={src:s,k};onDur&&onDur(buf.duration);}).catch(()=>{if(!isCurrent||isCurrent())onDur&&onDur(0);});}
/* ön yükleme: oyunun başındaki sesler */
function voPre(){['intro','ozan0','a1pro','a1ozan','hask'].forEach(k=>voBuf(k).catch(()=>{}));}
/* Ses varsa bütün yazıyı göster; süreyi yalnız hâlâ açık olan repliğin sesi uzatabilir. */
{const _say=say;say=function(name,lines,col,vk){if(vk&&VO[vk]){DLG.q.push({n:name,l:lines[0],c:col||'#ffb060',vo:vk});if(!DLG.on)dlgNext();return;}return _say(name,lines,col);};}
{const _dn=dlgNext;let epoch=0;dlgNext=function(){
 const seq=++epoch;voStop();
 const d=DLG.q[0],ret=_dn.apply(this,arguments),el=$('#dlg');
 if(!el)return ret;
 el.classList.toggle('vo',!!d?.vo);
 const p=el.querySelector('p');
 if(!d?.vo||!p)return ret;
 const current=()=>seq===epoch&&DLG.on&&el.isConnected&&el.classList.contains('on')&&p.isConnected;
 voPlay(d.vo,dur=>{if(current()&&dur>0)DLG.t=Math.max(DLG.t,dur+1.2);},current,Z?.kind==='dungeon'&&VO_CRYPT_NPC.has(d.vo)?.70:1);
 return ret;
};}
/* hikâye: satırın 3. öğesi ses anahtarı */
{const _ws=w4Story;w4Story=function(a,k){X3();P.story=P.story||{};const id=a+':'+k;if(P.story[id])return;const S=STORY[a]&&STORY[a][k];if(!S)return;if(!S.some(x=>x[2]))return _ws(a,k);P.story[id]=1;after(k==='pro'?2.5:1.2,()=>{for(const[n,l,vk]of S)say(n,[l],n==='Anlatıcı'?'#c9b48a':n==='Gölge'?'#ff6a4a':'#ffb060',vk);});save();};}
/* açılış: sinematik ekran yazıları anlatıcıyla birlikte, Ozan seslendirilmiş */
{const _wi=w4Intro;w4Intro=function(done){auInit&&auInit();voPre();let o=document.getElementById('w4intro');if(!o){o=document.createElement('div');o.id='w4intro';document.body.appendChild(o);}
 const sent=VO.intro.t.split(/(?<=[.…])\s+/);o.innerHTML='<div class="rain"></div><div class="vt"></div><h1>KÜL MAHZENİ</h1><button class="sk">Geç ›</button>';o.classList.add('on');const vt=o.querySelector('.vt'),h1=o.querySelector('h1');h1.style.animation='none';h1.style.opacity=0;
 let fin=false;const end=()=>{if(fin)return;fin=true;voStop();o.classList.add('out');setTimeout(()=>{o.remove();done&&done();},900);};o.querySelector('.sk').onclick=end;
 voPlay('intro',dur=>{const D=dur||16;const tot=sent.reduce((a,s)=>a+s.length,0);let acc=0;sent.forEach(s=>{const at=acc/tot*D;acc+=s.length;setTimeout(()=>{if(fin)return;const p=document.createElement('p');p.textContent=s;vt.appendChild(p);while(vt.children.length>3)vt.removeChild(vt.firstChild);},at*1000);});
  setTimeout(()=>{if(fin)return;vt.style.opacity=.25;h1.style.animation='';h1.style.animationDelay='0s';},D*1000+200);setTimeout(end,D*1000+4200);});};}
{const _sg2=startGame;startGame=function(p,fresh){if(!fresh)return _sg2.apply(this,arguments);const _say0=say;let once=0;say=function(n,l,c,vk){if(!once&&n==='Demirci Aldrek'&&!vk&&l&&l.length===2){once=1;say=_say0;return _say0(n,[VO.ozan0.t],c,'ozan0');}return _say0.apply(this,arguments);};const r=_sg2.apply(this,arguments);setTimeout(()=>{if(say!==_say0&&!once)say=_say0;},60000);return r;};}
/* Hask repliği seslendirilmiş */
{const _s3=say;say=function(n,l,c,vk){if(!vk&&n==='Kapı Bekçisi Hask'&&l&&l.length===1)return _s3(n,[VO.hask.t],c,'hask');return _s3.apply(this,arguments);};}
