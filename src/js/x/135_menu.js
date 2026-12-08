/* ===== 135 · V7-16 · dokunmatik: mini harita yanı simge sütunu tek 44 px "Menü" düğmesine katlanır (levha, her satır 44 px) ===== */
const MN135={open:0,fb:{bInv9:()=>openPanel('inv'),bSk2:()=>openPanel('skills'),bPas2:()=>openPanel('pas'),bSet:()=>openPanel('set')},ids:[['bInv9','Çanta','Bag'],['bSk2','Beceriler','Skills'],['bPas2','Gelişim','Growth'],['bSet','Ayarlar','Settings'],['bNet','Parti','Party'],['bMnt','Binek','Mount'],['s1btn','Sezon','Season'],['bFs','Tam ekran','Fullscreen'],['bAuto9','Otomasyon','Automation'],['oh10','Tek el modu','One-hand']]};
function tch135(){const c=document.body.classList;return c.contains('mob')||c.contains('tch68');}
function pos135(){const t=document.getElementById('mnb135');if(!t)return;const a=document.getElementById('bSet');let r=a&&a.getBoundingClientRect();
 let x=innerWidth-52,y=8;if(r&&r.width>2){x=r.left;y=r.top-4;}
 x=Math.max(8,Math.min(innerWidth-52,x));y=Math.max(8,Math.min(innerHeight-52,y));t.style.left=x+'px';t.style.top=y+'px';
 const s=document.getElementById('mns135');if(s){s.style.top=(y+48)+'px';s.style.left='auto';s.style.right=Math.max(8,innerWidth-x-44)+'px';}}
function close135(){const s=document.getElementById('mns135'),t=document.getElementById('mnb135'),k=document.getElementById('mnk135');MN135.open=0;if(s)s.classList.remove('on');if(k)k.classList.remove('on');if(t){t.setAttribute('aria-expanded','false');}if(typeof odak127==='function')odak127();}
function open135(){const s=document.getElementById('mns135');if(!s)return;s.innerHTML='';
 const h=document.createElement('button');h.type='button';h.className='mr135 cl135';h.innerHTML='<i>✕</i><span>'+T16('Kapat','Close')+'</span>';h.onclick=close135;s.appendChild(h);
 for(const [id,tr,en] of MN135.ids){const o=document.getElementById(id);const fb=MN135.fb[id];if(!o&&!fb)continue;const b=document.createElement('button');b.type='button';b.className='mr135';
  const sv=o&&o.querySelector('svg,img');b.innerHTML='<i>'+(sv?sv.outerHTML:(o?(o.textContent||'').trim().slice(0,3):'\u25C6'))+'</i><span>'+T16(tr,en)+'</span>';
  b.onclick=()=>{close135();if(o)o.click();else fb();};s.appendChild(b);}
 pos135();MN135.open=1;s.classList.add('on');document.getElementById('mnk135').classList.add('on');document.getElementById('mnb135').setAttribute('aria-expanded','true');
 document.body.classList.add('km-odak');if(typeof OD127!=='undefined')OD127.on=1;const f=s.querySelector('.mr135:nth-child(2)')||s.firstChild;try{f.focus({preventScroll:true})}catch(e){}}
{const h=document.getElementById('hud')||document.body;
 const t=document.createElement('button');t.id='mnb135';t.type='button';t.setAttribute('aria-label',T16('Menü','Menu'));t.setAttribute('aria-expanded','false');t.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20"><path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>';
 const k=document.createElement('div');k.id='mnk135';const s=document.createElement('div');s.id='mns135';s.setAttribute('role','menu');
 t.onclick=()=>{if(typeof DLG!=='undefined'&&DLG.on&&!MN135.open)return;MN135.open?close135():open135();};k.onpointerdown=e=>{e.preventDefault();close135();};
 s.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();close135();try{t.focus()}catch(x){}}});
 h.appendChild(k);h.appendChild(s);h.appendChild(t);
 addEventListener('resize',()=>{pos135();});addEventListener('orientationchange',()=>setTimeout(pos135,400));
 [800,2500,6000].forEach(ms=>setTimeout(pos135,ms));
 {const _o=odak127;odak127=function(){const r=_o.apply(this,arguments);if(MN135.open&&typeof DLG!=='undefined'&&DLG.on){close135();return r;}if(MN135.open){if(!document.body.classList.contains('km-odak'))document.body.classList.add('km-odak');OD127.on=1;}return r;};}
 {const _c=ctx131;ctx131=function(){const m=document.getElementById('mns135');if(m&&MN135.open)return m;return _c.apply(this,arguments);};}
 {const _op=openPanel;openPanel=function(){if(MN135.open)close135();return _op.apply(this,arguments);};}
 XTICK.push(dt=>{MN135.t=(MN135.t||0)-dt;if(MN135.t>0)return;MN135.t=1.5;if(!MN135.open&&tch135()){const a=document.getElementById('bSet');if(a&&a.getBoundingClientRect().width>2)pos135();}});}
