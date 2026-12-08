/* ================= BULUT KAYIT · GitHub Gist (oyuncunun kendi hesabı) ================= */
const CL={tok:'',gid:'',auto:true,last:0,busy:0,st:''};
try{const o=JSON.parse(localStorage.getItem('km_cloud')||'{}');Object.assign(CL,o);}catch(e){}
function clSave(){try{localStorage.setItem('km_cloud',JSON.stringify({tok:CL.tok,gid:CL.gid,auto:CL.auto,last:CL.last}));}catch(e){}}
const CL_DESC='Kül Mahzeni · Bulut Kayıt',CL_FILE='kul-mahzeni-kayit.json';
async function clApi(path,opt={}){const r=await fetch('https://api.github.com'+path,Object.assign({},opt,{headers:Object.assign({'Authorization':'Bearer '+CL.tok,'Accept':'application/vnd.github+json'},opt.body?{'Content-Type':'application/json'}:{})}));
 if(!r.ok){const t=await r.text().catch(()=>'');throw new Error(r.status===401?'Anahtar geçersiz ya da süresi dolmuş':r.status===404?'Gist bulunamadı (anahtarda "gist" izni var mı?)':'GitHub '+r.status+' '+t.slice(0,80));}return r.json();}
function clPack(){if(MODE==='play')try{save();}catch(e){}const o={v:1,t:Date.now(),slots:{},set:null};for(let i=0;i<NSLOT;i++){const s=localStorage.getItem(slotKey(i));if(s)o.slots[i]=s;}o.set=localStorage.getItem('km2set');return JSON.stringify(o);}
async function clFind(){if(CL.gid)return CL.gid;for(let p=1;p<=5;p++){const L=await clApi('/gists?per_page=100&page='+p);const g=L.find(x=>x.description===CL_DESC&&x.files&&x.files[CL_FILE]);if(g){CL.gid=g.id;clSave();return g.id;}if(L.length<100)break;}return null;}
async function clUp(quiet){if(!CL.tok||CL.busy)return;CL.busy=1;clSt('Yükleniyor…');try{const content=clPack();const id=await clFind();
 if(id)await clApi('/gists/'+id,{method:'PATCH',body:JSON.stringify({files:{[CL_FILE]:{content}}})});
 else{const g=await clApi('/gists',{method:'POST',body:JSON.stringify({description:CL_DESC,public:false,files:{[CL_FILE]:{content}}})});CL.gid=g.id;}
 CL.last=Date.now();clSave();clSt('Buluta kaydedildi · '+new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'}));if(!quiet)msg('<b style="color:#7fe0ff">☁ Bulut kayıt güncellendi</b>');}
 catch(e){clSt('Hata: '+e.message);if(!quiet)msg('Bulut kayıt hatası: '+esc(e.message));}finally{CL.busy=0;}}
async function clDown(){if(!CL.tok||CL.busy)return;CL.busy=1;clSt('İndiriliyor…');try{const id=await clFind();if(!id)throw new Error('Bulutta kayıt yok, önce yükle');const g=await clApi('/gists/'+id);const f=g.files[CL_FILE];
 let txt=f.content;if(f.truncated){txt=await (await fetch(f.raw_url)).text();}const o=JSON.parse(txt);
 const when=new Date(o.t).toLocaleString('tr-TR');const n=Object.keys(o.slots||{}).length;
 if(!confirm(`Buluttaki kayıt: ${n} karakter · ${when}\nBu cihazdaki kayıtların yerine geçsin mi?`)){clSt('İptal edildi');return;}
 for(let i=0;i<NSLOT;i++){if(o.slots[i])localStorage.setItem(slotKey(i),o.slots[i]);}if(o.set)localStorage.setItem('km2set',o.set);
 CL.last=Date.now();clSave();clSt('Buluttan alındı · yeniden yükleniyor');setTimeout(()=>location.reload(),700);}
 catch(e){clSt('Hata: '+e.message);}finally{CL.busy=0;}}
function clSt(t){CL.st=t;const e=document.getElementById('clst');if(e)e.textContent=t;}
function cloudHTML(){return`<div class="sub">☁ Bulut Kayıt · GitHub</div><div class="clw">
 <small>Kayıtların GitHub hesabındaki <b>gizli bir Gist</b>’te tutulur; iPad, telefon, her cihazda aynı karakter. Bir kez anahtar oluştur: <a href="https://github.com/settings/tokens/new?scopes=gist,public_repo&description=Kul%20Mahzeni" target="_blank" rel="noopener">github.com → yeni anahtar (“gist” ve skor tablosu için “public_repo”)</a>, kopyala, aşağı yapıştır. Anahtar yalnızca bu cihazda saklanır.</small>
 <div class="row"><input id="cltok" type="password" placeholder="ghp_… anahtarını yapıştır" value="${CL.tok?'••••••••••••':''}" autocomplete="off"><button class="btn sm" data-cl="link">${CL.tok?'Değiştir':'Bağla'}</button>${CL.tok?'<button class="btn sm" data-cl="off">Çıkış</button>':''}</div>
 ${CL.tok?`<div class="row"><button class="btn sm pri" data-cl="up">☁↑ Buluta kaydet</button><button class="btn sm" data-cl="down">☁↓ Buluttan al</button><button class="btn sm${CL.auto?' pri':''}" data-cl="auto">Otomatik: ${CL.auto?'açık':'kapalı'}</button></div>`:''}
 <small id="clst">${esc(CL.st||(CL.last?'Son eşitleme: '+new Date(CL.last).toLocaleString('tr-TR'):''))}</small></div>`;}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+cloudHTML();};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-cl]');if(!b)return;const k=b.dataset.cl;
 if(k==='link'){const v=(document.getElementById('cltok').value||'').trim();if(!v||/^•+$/.test(v)){clSt('Önce anahtarı yapıştır');return;}CL.tok=v;CL.gid='';clSave();clSt('Bağlanıyor…');clApi('/user').then(u=>{clSt('Bağlandı: '+u.login);renderPanel();return clFind();}).catch(er=>{clSt('Hata: '+er.message);CL.tok='';clSave();});}
 if(k==='off'){CL.tok='';CL.gid='';clSave();clSt('Bağlantı kesildi');renderPanel();}
 if(k==='up')clUp();if(k==='down')clDown();if(k==='auto'){CL.auto=!CL.auto;clSave();renderPanel();}});
/* otomatik: oyundayken 4 dakikada bir ve uygulamadan çıkarken */
setInterval(()=>{if(CL.tok&&CL.auto&&MODE==='play'&&Date.now()-CL.last>240000)clUp(true);},30000);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&CL.tok&&CL.auto&&MODE==='play'&&Date.now()-CL.last>20000)clUp(true);});
/* başlık ekranında hızlı erişim */
(function(){const r=document.querySelector('#startO .row');if(!r)return;const b=document.createElement('button');b.className='btn';b.textContent='☁ Bulut';b.onclick=()=>{if(!CL.tok){const t=prompt('GitHub anahtarı (yalnızca "gist" izni). Oluşturmak için: github.com/settings/tokens');if(!t)return;CL.tok=t.trim();CL.gid='';clSave();}clDown();};r.appendChild(b);})();
