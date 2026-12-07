/* N02 · Paneller tasarım diline (docs/tasarim: envanter, demirci, ayarlar, ana menü) uyarlandı.
   Başlıkta elmas amblem + turkuaz alt başlık (kim/nerede), ayarlarda geç eklenen satırlar da "etiket solda · seçici sağda"
   düzenine alınır. Yalnız renderPanel sonrası, değer değiştiyse DOM'a yazar (kare başına iş yok). */
const PN02={NPC:{smith:['Ocak ve örs','Forge & anvil','smith'],alch:['Simya tezgâhı','Alchemy bench','alch'],stash:['Mahzen sandığı','Vault chest','inv'],
 tier:['Kademe ve yol','Tiers & paths','wp'],wp:['Kademe ve yol','Tiers & paths','wp'],device:['Kadim düzenek','Ancient device','dev'],occ:['Gizem tezgâhı','Occult bench','alch']},
 PAN:{set:['Oyun içi düzen','In-game setup','set'],skills:['Beceri kitabı','Skill book','skills'],pas:['Yetenek ağacı','Passive tree','pas'],net:['Birlikte iniş','Co-op descent','net']}};
function pn02(){try{if(SET.panel02===false)return;const pn=document.getElementById('panel'),t=document.getElementById('pTitle');if(!pn||!t||!PANEL)return;
 const en=typeof LANG12!=='undefined'&&LANG12==='en';let r=PANEL==='npc'?PN02.NPC[NPCK]:PN02.PAN[PANEL];
 const who=P&&P.name?P.name+(CLASSES[P.cls]?' • '+CLASSES[P.cls].n:''):'';
 const sub=r?(en?r[1]:r[0]):who,k=r?r[2]:(PANEL==='inv'?'inv':'gen');
 if(t.dataset.sub!==sub)t.dataset.sub=sub;if(pn.dataset.k02!==k)pn.dataset.k02=k;
 if(PANEL==='set'){const b=document.getElementById('pBody');if(b)setRows02(b);}}catch(e){}}
/* Ayar satırları: .row sarmalı açılır; "Ad: durum" tek düğmesi etiket + durum düğmesine ayrılır; hazır lb26/bg26 satırları n26 alır. */
function setRows02(b){b.querySelectorAll('.clw:not([data-n26])').forEach(c=>{if(c.querySelector('input,textarea,select,details'))return;
 if(c.querySelector(':scope>.lb26')&&c.querySelector(':scope>.bg26')){c.dataset.n26=1;c.classList.add('n26');return;}
 const k=[...c.children];if(k.length&&k[0].tagName==='DIV'&&k[0].classList.contains('row')&&k.slice(1).every(x=>x.tagName==='SMALL')&&![...c.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim())){const r=k[0];while(r.firstChild)c.insertBefore(r.firstChild,r);r.remove();}
 const bt=[...c.children].filter(x=>x.tagName==='BUTTON');
 if(bt.length===1&&c.children.length===1&&![...c.childNodes].some(n=>n.nodeType===3&&n.nodeValue.trim())){const m=/^([^:]{2,40}):\s*(.{1,24})$/.exec(bt[0].textContent.trim());if(m){bt[0].textContent=m[2];c.insertBefore(document.createTextNode(m[1]),bt[0]);}}});
 if(typeof setNorm26==='function')setNorm26(b);}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);pn02();return r;};}
