/* ================= Alfa 1.2 · Oyun sonu döngüsü
   • Uber kademe: 250. katı bir kez geçen, Kül Kalesi'ndeki Uber Sunağı'ndan son patronu ×3 can, ×1,6 hasar ile çağırır; garanti mitik + Uber Nişanı
   • Haftalık rotasyon: her hafta bir bölge patronu "haftanın patronu"; o hafta ilk yenişte ek ödül (eşsiz + kor + altın)
   • ★T1: en üst %15'lik dilimde atılmış özelliği olan eşya yerde ve ipucunda ★ ile işaretlenir
   • Kademe kırpması: 20+ eşya seviyesinde, en yüksek kademenin 2 altındaki tabanlar artık düşmez
   • Üretim tezgâhında seçili etiketin isabet olasılığı tablosu (merhamet: 5 Parıltı → garanti, zaten vardı) ================= */
PERSIST.push('uber12','wk12');
const UB12={on:false};
function weekBoss12(){return weekNo()%ACTS.length;}
function uberOk12(){return(P.maxFloor||1)>=MAXFLOOR;}
function enterUber12(){if(!uberOk12()){msg('Uber Sunağı 250. katı geçince açılır');return;}if(typeof guestNet==='function'&&guestNet()){msg('Partide lider girer');return;}
 UB12.on=true;enterFloor(MAXFLOOR);banner('UBER KADEME','Son patron ×3 can · ×1,6 hasar · garanti mitik');try{sfx('roar');}catch(e){}}
{const _gt=goTown;goTown=function(){UB12.on=false;return _gt.apply(this,arguments);};}
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(e&&UB12.on&&o&&o.boss&&z&&z.floor===MAXFLOOR){e.max*=3;e.hp=e.max;e.dmg=(e.dmg||0)*1.6;e.uber12=1;e.name='Uber '+(e.name||'');}}catch(x){}return e;};}
{const _bd=bossDefeated;bossDefeated=function(e){const r=_bd.apply(this,arguments);try{
  if(e&&e.uber12){P.uber12=(P.uber12||0)+1;UB12.on=false;for(let i=0;i<2;i++)after(.8+i*.3,()=>{try{dropItem(makeMythic(Z.alvl+5,null,P.cls),e.x+R(-1,1),e.z+1.5);}catch(x){}});banner('UBER YENİLDİ','Uber Nişanı ×'+P.uber12);try{ntfCrit10('◆ UBER PATRON DÜŞTÜ','#3dffd0','uber');}catch(x){}}
  const wk='w'+weekNo();P.wk12=P.wk12||{};if(e&&!e.mapBoss&&Z&&Z.act===weekBoss12()&&!P.wk12[wk]){P.wk12={[wk]:1};
   after(1.4,()=>{try{const u=makeUnique(Z.alvl+2);u.unid=false;dropItem(u,e.x+1,e.z+1);P.mats.kor=(P.mats.kor||0)+10;dropGold(Math.round(1200*(1+Z.alvl*.6)*TIERS[P.tier].drop),e.x+1,e.z-1);banner('HAFTANIN PATRONU','Haftalık ödül: eşsiz eşya · +10 Kor Özü · altın');}catch(x){}});}
  save();}catch(x){console.warn('end12',x);}return r;};}
try{townStation('uber12',15,27,0xff3a7a,'Uber Sunağı','oyun sonu · haftanın patronu',()=>openUber12());}catch(e){console.warn('uber12 st',e);}
function openUber12(){const wb=weekBoss12(),done=P.wk12&&P.wk12['w'+weekNo()];const nx=7-((Date.now()/864e5+3)%7);
 modal(`<div class="rcw" style="border-color:#ff3a7a88;max-width:520px"><small>UBER SUNAĞI</small><h3>Oyun sonu</h3>
 <div style="text-align:left;line-height:1.6;font-size:13px"><b>Haftanın patronu:</b> ${esc(ACTS[wb].n)} bölge patronu (${(wb+1)*50}. kat) · ${done?'<span style="color:#7f7">bu hafta alındı</span>':'ilk yenişte eşsiz eşya + 10 Kor + altın'} · yenilenmeye ${Math.ceil(nx)} gün<br>
 <b>Uber kademe:</b> son patron ×3 can, ×1,6 hasar · 2 garanti mitik · yenilen: ${P.uber12||0}<br>${uberOk12()?'':'<span style="color:#ffb060">Açılması için 250. katı geç.</span>'}</div>
 <div class="row" style="gap:8px;margin-top:12px;justify-content:center"><button class="btn pri" data-u12 ${uberOk12()?'':'disabled'}>Uber'e gir</button><button class="btn" data-u12x>Kapat</button></div></div>`,o=>{o.querySelector('[data-u12]').onclick=()=>{modalClose();enterUber12();};o.querySelector('[data-u12x]').onclick=modalClose;});}
/* ---- ★T1 ---- */
function t1Of12(it){if(!it||it.kind!=='gear'||!it.mods)return 0;let n=0;for(const m of it.mods){const a=AFFK[m.k];if(!a||typeof m.v!=='number'||a.b===a.a)continue;const tm=tierM(it.il,a.p)||1;if((m.v/tm-a.a)/(a.b-a.a)>=.85)n++;}return n;}
{const _lt=labelText;labelText=function(it){const s=_lt.apply(this,arguments);try{return t1Of12(it)>0?'★ '+s:s;}catch(e){return s;}};}
{const _th=tipHTML;tipHTML=function(it){let h=_th.apply(this,arguments);try{const n=t1Of12(it);if(n&&!it.unid)h+=`<div style="color:#ffd860;font-size:11px">★ ${n} özellik en üst dilimde (T1)</div>`;}catch(e){}return h;};}
/* ---- kademe kırpması ---- */
{const _mg=makeGear;makeGear=function(il,rar,slot){if(il>=20&&rar!==4&&rar!==5){const tmx=Math.min(4,Math.floor(il/10));for(let i=0;i<4;i++){const it=_mg.apply(this,arguments);if((it.bt||0)>=tmx-2||i===3)return it;}}return _mg.apply(this,arguments);};}
/* ---- üretim olasılık tablosu ---- */
{const _h=XP.tezgah.html;XP.tezgah.html=function(){let h=_h.apply(this,arguments);try{const it=tzCur();if(!it||!TZ.tag)return h;const L=craftPool(it,TZ.tag);const hit=L.filter(x=>TAGS[TZ.tag][1].includes(x.a.k)).reduce((s,x)=>s+x.p,0);
  const top=L.slice().sort((a,b)=>b.p-a.p).slice(0,6);
  h+=`<div class="tzp12" style="margin-top:8px;padding:6px 8px;background:#0006;border-radius:6px;font-size:12px"><b>Olasılık</b> · "${TAGS[TZ.tag][0]}" etiketi tutma: <b>%${Math.round(hit*100)}</b> · Parıltı ${P.par||0}/5 (5'te garanti)<br>${top.map(x=>`${esc(modText(x.a.k,'#').replace('#','').trim())} %${(x.p*100).toFixed(1)}`).join(' · ')}<br>Yüce Dokunuş: %70 +%18 · %30 kırılma</div>`;}catch(e){}return h;};}
