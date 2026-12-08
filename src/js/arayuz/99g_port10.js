/* ================= 1.0.7+ · Dikey mobil: büyük can/kaynak küreleri yerine profil kartı ile harita arasında ince şerit; harita küçülür → üst HUD ekranın ~%10'u ================= */
const PST10={el:null,t:0,sig:''};
function pstEl10(){if(PST10.el)return PST10.el;const d=document.createElement('div');d.id='pst10';d.innerHTML='<div class="hp"><i></i><s></s><b></b></div><div class="mp"><i></i><b></b></div>';document.body.appendChild(d);PST10.el=d;return d;}
XTICK.push(dt=>{if(!P||MODE!=='play'||typeof ST==='undefined')return;PST10.t-=dt;if(PST10.t>0)return;PST10.t=.1;const on=document.body.classList.contains('port')&&document.body.classList.contains('mob');const d=pstEl10();
 if(!on){if(d.style.display!=='none')d.style.display='none';return;}if(d.style.display!=='flex')d.style.display='flex';
 const hp=clamp(P.hp/Math.max(1,ST.maxHp),0,1),es=ST.maxEs?clamp((P.es||0)/ST.maxEs,0,1):0,mp=clamp(P.mp/Math.max(1,ST.maxMp||1),0,1);const sig=[Math.round(hp*200),Math.round(es*100),Math.round(mp*200),Math.round(P.hp),Math.round(P.mp)].join(',');if(sig===PST10.sig)return;PST10.sig=sig;
 const q=s=>d.querySelector(s);q('.hp i').style.width=(hp*100).toFixed(1)+'%';q('.hp s').style.width=(es*100).toFixed(1)+'%';q('.hp b').textContent=Math.round(P.hp)+(es>0?' +'+Math.round(P.es):'');
 q('.mp i').style.width=(mp*100).toFixed(1)+'%';q('.mp b').textContent=Math.round(P.mp)+' '+((CLASSES[P.cls]||{}).res||'');d.classList.toggle('low',hp<.3);d.style.setProperty('--rc',(CLASSES[P.cls]||{}).rc||'#4a8aff');});
