// x159 · Efsanevi mucevherler (V2-07): oyun sonu hedefi, her biri bir beceriyi degistirir
const LEG159=[
['lg_skarn',"Skarn'ın Közü",'s_yarma','Yarma kor yayına döner: alan ×1.6, +%40 ateş, +%30 tutuşma, hasar ×0.85',s=>{s.area*=1.6;s.extra.fire+=.4;s.ign+=.3;s.more*=.85;}],
['lg_arngrim',"Arngrim'in Gözyaşı",'c_buzmizrak','Buz mızrağı delip geçer: +4 delme, +1 mermi, donma ×2',s=>{s.pierce+=4;s.proj+=1;s.frz*=2;}],
['lg_halvar',"Halvar'ın Zinciri",'c_zincir','Zincir uzar: +4 zincir, hasar ×1.1, bedel ×1.2',s=>{s.chains+=4;s.more*=1.1;s.cost*=1.2;}],
['lg_sigvat',"Sigvat'ın Mührü",'r_iskelet','Orduyu büyütür: +3 azami iskelet, hasar ×0.9',s=>{s.minMax+=3;s.more*=.9;}],
['lg_ulfr',"Ulfr'un Dişi",'a_coklu','Ok yağmuru: +3 mermi, +1 sekme, hasar ×0.85',s=>{s.proj+=3;s.bounce+=1;s.more*=.85;}],
['lg_torvi',"Torvi'nin Çanı",'s_nara','Nara çan gibi çalar: süre ×2, sersemletme ×2, zayıflatır',s=>{s.dur*=2;s.stun*=2;s.vuln=1;}],
['lg_eydis',"Eydis'in Külü",'c_atestopu','Ateş topu iki kez patlar: alan ×1.5, yankı, bedel ×1.25',s=>{s.area*=1.5;s.echo=1;s.cost*=1.25;}],
['lg_grimr',"Grimr'ın Örsü",'s_ezici','Ezici ağır iner: hasar ×1.5, hız ×0.8, sersemletme ×2',s=>{s.more*=1.5;s.speed*=.8;s.stun*=2;}],
['lg_asvald',"Asvald'ın Kanı",'r_kanmizrak','Kan mızrağı emer: +%4 can çalma, +2 mermi, bedel ×1.2',s=>{s.leech+=.04;s.proj+=2;s.cost*=1.2;}],
['lg_solvar',"Solvar'ın Kıskacı",'b_tuzak','Tuzak geniş ve kalıcı: alan ×1.6, süre ×1.5, zayıflatır',s=>{s.area*=1.6;s.dur*=1.5;s.vuln=1;}],
['lg_hrafn',"Hrafn'ın Fırtınası",'c_yildirim','Yıldırım çarpar: +%50 sersemlik, +%30 şimşek, alan ×1.25',s=>{s.shk+=.5;s.extra.light+=.3;s.area*=1.25;}],
['lg_bersi',"Bersi'nin Zıpkını",'b_harpun','Zıpkın uzağa uçar: +5 delme, menzil ×1.5, hasar ×1.2, hız ×0.85',s=>{s.pierce+=5;s.range*=1.5;s.more*=1.2;s.speed*=.85;}]
];
const LEGBY159={},LEGSET159={};
for(const r of LEG159){LEGBY159[r[0]]={n:r[1],sk:r[2],d:r[3],f:r[4]};GEMT[r[0]]={n:r[1],c:'#D4BA8A',st:'lifeP',v:0,d:r[3],leg:1};}
function legRecalc159(){for(const k in LEGSET159)delete LEGSET159[k];if(!P||!P.eq)return;const seen={};for(const sl in P.eq){const it=P.eq[sl];if(!it||!it.sock)continue;for(const g of it.sock){if(!g||!LEGBY159[g.t]||seen[g.t])continue;seen[g.t]=1;const L=LEGBY159[g.t];(LEGSET159[L.sk]||(LEGSET159[L.sk]=[])).push(L);}}}
function legGive159(t){if(!P)return;if(!t){const all=Object.keys(LEGBY159),nw=all.filter(k=>!P.gems[k+1]&&!legOwn159(k));const pool=nw.length&&Math.random()<.8?nw:all;t=pool[Math.floor(Math.random()*pool.length)];}if(!LEGBY159[t])return;gemGive(t,1);}
function legOwn159(t){if(!P||!P.eq)return false;for(const sl in P.eq){const it=P.eq[sl];if(it&&it.sock&&it.sock.some(g=>g&&g.t===t))return true;}return false;}
{const _cs=calcStats;calcStats=function(){const r=_cs.apply(this,arguments);try{legRecalc159();}catch(e){}return r;};}
{const _sp=skPre;skPre=function(s,sk){_sp.apply(this,arguments);const a=LEGSET159[sk.key||s.key];if(a)for(const L of a)L.f(s);};}
{const _gg=gemGive;gemGive=function(t,l){if(!t){const ks=Object.keys(GEMT).filter(k=>!GEMT[k].leg);t=ks[Math.floor(Math.random()*ks.length)];}return _gg.call(this,t,l);};}
{const _gg2=gemGive;gemGive=function(t,l){const r=_gg2.call(this,t,l);try{if(t&&LEGBY159[t]){const L=LEGBY159[t];msg(`<b style="color:#D4BA8A">◆ Efsanevi: ${L.n}</b> · ${L.d}`);sfx('lvl');}}catch(e){}return r;};}
ON.add('kill',e=>{if(e&&e.boss&&!e.summon&&!e.ally&&P&&P.lvl>=50&&Math.random()<.08)legGive159();});
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{
document.querySelectorAll('[data-gup^="lg_"]').forEach(b=>{b.disabled=true;b.style.display='none';});
document.querySelectorAll('.skd').forEach(d=>{if(d.querySelector('.leg159'))return;const b=d.querySelector('b');if(!b)return;const nm=b.textContent;for(const k in LEGSET159){const sk=SKILLS[k];if(sk&&sk.n===nm){for(const L of LEGSET159[k]){const p=document.createElement('p');p.className='leg159';p.style.color='#D4BA8A';p.textContent=L.n+': '+L.d;b.parentNode.appendChild(p);}}}});
}catch(e){}return r;};}
