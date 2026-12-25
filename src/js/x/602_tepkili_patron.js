/* 602 · Tepkili patronlar: dövüşte konuşan ve seni hatırlayan patronlar (Opus · 5 büyük gelişim, 4/5)
 Neden: D4 patronları ve PoE2 lordları dövüş sırasında oyuncuya karşılık verir; bizimkiler sessizdi.
 Burada patron/lord (e.boss||e.lord) dövüş boyunca ne yaptığına tepki verir: ilk karşılaşma, rövanş
 (seni daha önce öldürdüyse ya da sen onu yendiysen), karşı duruşun (599), dengesinin kırılması, infaz,
 iksir içmen, canın azalınca, kendi canı yarıya ve dörtte bire inince, ölümün ve kendi ölümü.
 Gösterim: patron çubuğunun altında, tıklanmayan tek satır altyazı (#bark602). En sık 5,5 sn'de bir.
 Hafıza: P.bark602 = {ad:{m:karşılaşma,d:seni öldürme,w:yenilme}} (en çok 40 ad, kayıtla taşınır).
 Söylenenler isim, yer ve kanon olayı içermez: K-01..K-34 kararlarına dokunmaz.
 Ayar: SET.bark602 (false = kapalı). */
const BK602=(()=>{
 const L={
  intro:[['Bir nefes daha. Kül hepsini sayar.','One more breath. The ash counts them all.'],['Kapıyı sen açtın. Kapatmak bana düşer.','You opened the door. Closing it falls to me.'],['Burada adlar unutulur. Seninki de.','Names are forgotten here. Yours too.']],
  again:[['Yine sen. Külün bile senden çok direniyor.','You again. Even the ash resists more than you.'],['Geçen sefer düştüğün yer hâlâ sıcak.','Where you fell last time is still warm.'],['Döndün. Ölüm sana yakışmadı demek.','You came back. Death did not suit you.']],
  revenge:[['Beni bir kez yıktın. Kül unutmaz.','You broke me once. Ash does not forget.'],['Yeniden doğmak acıtır. Sana da öğreteceğim.','Rising again hurts. I will teach you that too.']],
  parry:[['Demirin öğrenmiş.','Your steel has learned.'],['Hah! Bir daha dene.','Hah! Try that again.'],['Gözlerin çabuk. Ya dizlerin?','Quick eyes. And your knees?']],
  broken:[['Dizlerim… hayır!','My knees… no!'],['Bu taş beni taşımaz oldu.','This stone no longer carries me.']],
  infaz:[['Kül… benim külüm…','Ash… my ash…'],['Bu darbe hatırlanacak.','This blow will be remembered.']],
  potion:[['İç bakalım. Şişe sonsuz değil.','Drink up. The flask is not endless.'],['Kanını şişeden mi alıyorsun?','You borrow blood from a bottle?']],
  lowP:[['Nefesin kısaldı.','Your breath grows short.'],['Diz çök. Daha kolay.','Kneel. It is easier.'],['Ocak çok uzakta, değil mi?','The hearth is far away, is it not?']],
  half:[['Şimdi uyandım.','Now I am awake.'],['Isınma bitti.','The warm-up is over.']],
  lowB:[['Daha bitmedi!','It is not over!'],['Son nefesim bile seni yakar.','Even my last breath will burn you.']],
  pdie:[['Kül seni de aldı.','The ash took you too.'],['Bir dahaki sefere, belki.','Next time, perhaps.'],['Adını yazmaya gerek yok.','No need to write your name.']],
  win:[['Ocağına… dön…','Return… to your… hearth…'],['Kül… yine kalkar…','Ash… rises again…']]
 };
 const S={t:0,next:0,el:null,hideT:0,cur:null,st:new WeakMap(),lowP:false,lastK:{},scanT:0};
 const on=()=>!(typeof SET!=='undefined'&&SET&&SET.bark602===false);
 const boss=e=>!!(e&&!e.dead&&!e.ally&&(e.boss||e.lord));
 function mem(){if(typeof P==='undefined'||!P)return null;const m=P.bark602&&typeof P.bark602==='object'?P.bark602:(P.bark602={});return m;}
 function rec(e){const m=mem();if(!m||!e||!e.name)return null;const k=String(e.name).slice(0,40);
  if(!m[k]){const ks=Object.keys(m);if(ks.length>=40)delete m[ks[0]];m[k]={m:0,d:0,w:0};}return m[k];}
 function pick(k){const a=L[k];if(!a)return null;let i=Math.floor(Math.random()*a.length);if(a.length>1&&i===S.lastK[k])i=(i+1)%a.length;S.lastK[k]=i;return a[i];}
 function show(e,k,force){
  if(!on()||!e)return false;if(!force&&S.t<S.next)return false;
  if(typeof SAHNE1025!=='undefined'&&SAHNE1025.sira&&!SAHNE1025.sira(e,k))return false;/* 1025: önemli bir yazı varken laf sırasını bekler */
  const ln=pick(k);if(!ln||typeof document==='undefined'||!document.body)return false;
  if(!S.el){S.el=document.createElement('div');S.el.id='bark602';S.el.setAttribute('aria-hidden','true');S.el.innerHTML='<b></b><span></span>';document.body.appendChild(S.el);}
  S.el.firstChild.textContent=e.name||'';S.el.lastChild.textContent=T16(ln[0],ln[1]);
  S.el.classList.remove('on');void S.el.offsetWidth;S.el.classList.add('on');
  S.next=S.t+5.5;S.hideT=S.t+4.2;return true;
 }
 function state(e){let s=S.st.get(e);if(!s){s={intro:0,half:0,low:0};S.st.set(e,s);}return s;}
 function scan(){
  if(typeof Z==='undefined'||!Z||!Z.enemies||typeof P==='undefined'||!P||P.dead)return;
  let best=null,bd=1e9;
  for(const e of Z.enemies){if(!boss(e)||!e.aggro)continue;const d=Math.hypot(e.x-P.x,e.z-P.z);if(d<18&&d<bd){bd=d;best=e;}}
  S.cur=best;if(!best)return;const s=state(best);
  if(!s.intro){s.intro=1;const r=rec(best);let k='intro';if(r){if(r.d>0)k='again';else if(r.w>0)k='revenge';r.m++;}show(best,k,true);return;}
  const f=best.max>0?best.hp/best.max:1;
  if(!s.half&&f<=.5){s.half=1;show(best,'half',true);return;}
  if(!s.low&&f<=.22){s.low=1;show(best,'lowB',true);return;}
  if(typeof ST!=='undefined'&&ST&&ST.maxHp>0){const lp=P.hp/ST.maxHp<.25;if(lp&&!S.lowP)show(best,'lowP');S.lowP=lp;}
 }
 function near(e){return e&&S.cur===e;}
 if(typeof XTICK!=='undefined')XTICK.push(dt=>{
  S.t+=dt;if(S.el&&S.hideT&&S.t>=S.hideT){S.hideT=0;S.el.classList.remove('on');}
  S.scanT-=dt;if(S.scanT>0)return;S.scanT=.3;
  if(typeof MODE==='undefined'||MODE!=='play'||typeof Z==='undefined'||!Z||Z.kind==='town'){S.cur=null;return;}
  scan();
 });
 if(typeof KD599!=='undefined'&&KD599.on){
  KD599.on('parry',e=>{if(near(e)||boss(e))show(e,'parry');});
  KD599.on('break',e=>{if(boss(e))show(e,'broken',true);});
  KD599.on('infaz',e=>{if(e&&(e.boss||e.lord))show(e,'infaz',true);});
 }
 if(typeof flask==='function'){const _f=flask;flask=function(i){const b=typeof P!=='undefined'&&P&&P.fl?P.fl[i]:0;const r=_f.apply(this,arguments);try{if(S.cur&&P.fl&&P.fl[i]<b)show(S.cur,'potion');}catch(x){}return r;};}
 if(typeof ON!=='undefined'){
  ON.add('die',()=>{try{const e=S.cur;if(e&&!e.dead){const r=rec(e);if(r)r.d++;show(e,'pdie',true);}}catch(x){}return undefined;},-90,'bk602');
  ON.add('kill',e=>{try{if(e&&(e.boss||e.lord)&&!e.ally){const r=rec(e);if(r)r.w++;if(S.st.get(e))show(e,'win',true);if(S.cur===e)S.cur=null;}}catch(x){}},-60,'bk602');
 }
 if(typeof PERSIST!=='undefined'&&PERSIST.push)PERSIST.push('bark602');
 if(typeof setHTML==='function'){const _sh=setHTML;setHTML=function(){
  const v=on(),b=(x,t,o)=>`<button class="btn sm${o?' pri':''}" data-bark602="${x}">${t}</button>`;
  return _sh.apply(this,arguments)+`<div class="clw"><div class="row">${T16('Patron konuşmaları','Boss taunts')} ${b(1,T16('açık','on'),v)}${b(0,T16('kapalı','off'),!v)}</div></div>`;};}
 if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',ev=>{
  const t=ev.target&&ev.target.closest&&ev.target.closest('[data-bark602]');if(!t)return;
  SET.bark602=t.dataset.bark602==='1';saveSet();if(typeof renderPanel==='function')renderPanel();
 });
 return {L,S,show,scan,rec,state};
})();
