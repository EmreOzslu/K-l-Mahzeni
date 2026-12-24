/* ================= 1.0.7+ · Güvenlik ağı: cihazdaki hataları yakala (Ayarlar → "Hata kaydını kopyala"), kayıt bozulursa son sağlam yedekten yükle ================= */
const ERR10=[];
function errPush10(kind,m){try{const s=String(m&&m.stack||m&&m.message||m).slice(0,400);if(ERR10.length&&ERR10[ERR10.length-1].m===s){ERR10[ERR10.length-1].n++;return;}ERR10.push({t:new Date().toISOString().slice(11,19),k:kind,m:s,n:1,z:Z?(Z.kind+':'+(Z.floor||0)):'-'});if(ERR10.length>40)ERR10.shift();}catch(e){}}
addEventListener('error',e=>errPush10('hata',e.error||e.message));
addEventListener('unhandledrejection',e=>errPush10('söz',e.reason));
{const _w=console.warn,_e=console.error;console.warn=function(){errPush10('uyarı',[...arguments].map(String).join(' '));return _w.apply(console,arguments);};console.error=function(){errPush10('hata',[...arguments].map(x=>x&&x.stack||String(x)).join(' '));return _e.apply(console,arguments);};}
function errReport10(){return['Ashbelow v'+KMVER+' · '+navigator.userAgent,'profil '+QL+' · FGOV '+(typeof FGOV!=='undefined'?FGOV.lv:'-')+' · DPR '+renderer.getPixelRatio().toFixed(2)+' · ekran '+innerWidth+'×'+innerHeight+' · online '+(NET.on?(NET.host?'ev sahibi':'konuk'):'kapalı'),
 ...ERR10.map(e=>`[${e.t}] ${e.k}${e.n>1?' ×'+e.n:''} (${e.z}) ${e.m}`)].join('\n');}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Hata kaydı <button class="btn sm" data-err10="1">Kopyala (${ERR10.length})</button></div><small style="opacity:.7">Bir sorun yaşarsan bunu kopyalayıp geliştiriciye gönder.</small></div>`;};}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-err10]');if(!a)return;const t=errReport10();const ok=()=>msg('Hata kaydı panoya kopyalandı');
 try{navigator.clipboard.writeText(t).then(ok,()=>{prompt('Kopyala:',t);});}catch(x){try{prompt('Kopyala:',t);}catch(y){}}});
/* Kayıt yedeği: aynı ham kaydı ikinci kez çözme/yazma. Tek, sınırlı
   ham metin önbelleği; slot veya başka sekme değişirse bayt karşılaştırması geçersiz kılar. */
const saveMetaCache10={raw:null,m:null};
function saveMeta10(raw){if(!raw||typeof raw!=='string')return null;
 if(raw===saveMetaCache10.raw)return saveMetaCache10.m;
 let m=null;try{const d=JSON.parse(raw);if(d&&typeof CLASSES!=='undefined'&&Object.prototype.hasOwnProperty.call(CLASSES,d.cls)&&d.lvl>0){
  let inv=0;if(Array.isArray(d.inv))for(const it of d.inv)if(it)inv++;
  m={lvl:d.lvl,name:String(d.name||'').slice(0,24),cls:d.cls,inv,t:d._t||0};
 }}catch(e){}
 saveMetaCache10.raw=raw.length<=262144?raw:null;saveMetaCache10.m=saveMetaCache10.raw?m:null;return m;}
function saveBackupTick10(){try{if(MODE!=='play')return;const raw=localStorage.getItem(SAVEK);if(!raw||!saveMeta10(raw))return;
 const k=SAVEK+'_bak10';if(localStorage.getItem(k)!==raw)localStorage.setItem(k,raw);
}catch(e){}}
setInterval(saveBackupTick10,180000);
{const _ls=loadSave;loadSave=function(){const r=_ls.apply(this,arguments);if(r)return r;try{const k=SAVEK,raw=localStorage.getItem(k),bak=localStorage.getItem(k+'_bak10');if(!raw||!bak)return r;
 if(saveMeta10(raw)||!saveMeta10(bak))return r;
 localStorage.setItem(k+'_bozuk10',raw);localStorage.setItem(k,bak);
 let r2;try{r2=_ls.apply(this,arguments);}finally{if(!r2&&SAVEK===k&&localStorage.getItem(k)===bak)localStorage.setItem(k,raw);}
 if(r2)setTimeout(()=>{try{msg('<b style="color:#ffb060">Kayıt okunamadı · son sağlam yedekten yüklendi</b>');}catch(e){}},1500);return r2||r;}catch(e){return r;}};}
