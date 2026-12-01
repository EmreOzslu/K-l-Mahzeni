/* ================= 1.0.7+ · Güvenlik ağı: cihazdaki hataları yakala (Ayarlar → "Hata kaydını kopyala"), kayıt bozulursa son sağlam yedekten yükle ================= */
const ERR10=[];
function errPush10(kind,m){try{const s=String(m&&m.stack||m&&m.message||m).slice(0,400);if(ERR10.length&&ERR10[ERR10.length-1].m===s){ERR10[ERR10.length-1].n++;return;}ERR10.push({t:new Date().toISOString().slice(11,19),k:kind,m:s,n:1,z:Z?(Z.kind+':'+(Z.floor||0)):'-'});if(ERR10.length>40)ERR10.shift();}catch(e){}}
addEventListener('error',e=>errPush10('hata',e.error||e.message));
addEventListener('unhandledrejection',e=>errPush10('söz',e.reason));
{const _w=console.warn,_e=console.error;console.warn=function(){errPush10('uyarı',[...arguments].map(String).join(' '));return _w.apply(console,arguments);};console.error=function(){errPush10('hata',[...arguments].map(x=>x&&x.stack||String(x)).join(' '));return _e.apply(console,arguments);};}
function errReport10(){return['Kül Mahzeni v'+KMVER+' · '+navigator.userAgent,'profil '+QL+' · FGOV '+(typeof FGOV!=='undefined'?FGOV.lv:'-')+' · DPR '+renderer.getPixelRatio().toFixed(2)+' · ekran '+innerWidth+'×'+innerHeight+' · online '+(NET.on?(NET.host?'ev sahibi':'konuk'):'kapalı'),
 ...ERR10.map(e=>`[${e.t}] ${e.k}${e.n>1?' ×'+e.n:''} (${e.z}) ${e.m}`)].join('\n');}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Hata kaydı <button class="btn sm" data-err10="1">Kopyala (${ERR10.length})</button></div><small style="opacity:.7">Bir sorun yaşarsan bunu kopyalayıp geliştiriciye gönder.</small></div>`;};}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-err10]');if(!a)return;const t=errReport10();const ok=()=>msg('Hata kaydı panoya kopyalandı');
 try{navigator.clipboard.writeText(t).then(ok,()=>{prompt('Kopyala:',t);});}catch(x){try{prompt('Kopyala:',t);}catch(y){}}});
/* kayıt yedeği: 3 dk'da bir sağlam kaydın kopyası; ana kayıt okunamazsa yedekten yükle */
setInterval(()=>{try{if(MODE!=='play')return;const raw=localStorage.getItem(SAVEK);if(!raw)return;const d=JSON.parse(raw);if(d&&CLASSES[d.cls]&&d.lvl>0)localStorage.setItem(SAVEK+'_bak10',raw);}catch(e){}},180000);
{const _ls=loadSave;loadSave=function(){const r=_ls.apply(this,arguments);if(r)return r;try{const raw=localStorage.getItem(SAVEK),bak=localStorage.getItem(SAVEK+'_bak10');if(!raw||!bak)return r;
  let bad=false;try{const d=JSON.parse(raw);bad=!d||!CLASSES[d.cls];}catch(e){bad=true;}if(!bad)return r;const b=JSON.parse(bak);if(!b||!CLASSES[b.cls])return r;
  localStorage.setItem(SAVEK+'_bozuk10',raw);localStorage.setItem(SAVEK,bak);const r2=_ls.apply(this,arguments);if(r2)setTimeout(()=>{try{msg('<b style="color:#ffb060">Kayıt okunamadı · son sağlam yedekten yüklendi</b>');}catch(e){}},1500);return r2;}catch(e){return r;}};}
