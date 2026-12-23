#!/usr/bin/env python3
"""994 · Ferah ekran sahneleri (gece800_web.py için ferah994.json üretir). Kullanım: python3 tools/tests/ferah994_uret.py"""
import json,os
SAVAS="const TUR=['zombie','ghoul',ENEMY.archer?'archer':'zombie',ENEMY.skel?'skel':'ghoul'];bos();tam();P.hp=ST.maxHp*.55;P.ifr=1e9;window.D=[[2.4,1],[1,2.6],[-2.6,1.4],[-1.4,-2.6],[3.4,-2],[0,-3.8],[-4,0]].map((q,i)=>dogur(TUR[i%TUR.length],q[0],q[1],{ag:1,can:60,rar:i==4?2:i==1?1:0}))"
def savas(ekran,sinif='sovalye',dil='tr'):
    return dict(ekran=ekran,sinif=sinif,dil=dil,adimlar=[['basla'],['kat',3,7],['sanal'],
     ['ev',"P.pot&&0;const r=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0];git(r.x+r.w/2,r.y+r.h/2);bos()"],['adim',20],['ust','sakin'],['kare','sakin'],
     ['ev',SAVAS+";return D.map(e=>e&&e.type||e&&e.t)"],['adim',45],['ust','savas'],['kare','savas'],
     ['ev',"for(const e of D.slice(0,3))if(e&&!e.dead)killEnemy(e);P.cds={a:3};P.hp=ST.maxHp*.2"],['adim',14],['ust','oldurme'],['kare','oldurme'],['adim',40],['kare','az_can'],
     ['canli'],['kat',5,9],['sanal'],['ev',"const b=Z.bossE||Z.enemies.find(e=>e.boss)||Z.enemies.find(e=>e.rar>=3);if(b){git(b.x+3.5,b.z+3);b.aggro=true;P.ifr=1e9;P.hp=ST.maxHp*.6;}return b&&b.name"],['adim',70],['ust','patron'],['kare','patron']])
# İlk on dakika: seviye 1, hiçbir ipucu önceden görülmemiş. Zaman sanal; yazılar oyun saniyesiyle günlüğe geçer.
KANCA=r"""window.I={ph:'kale',t:0,ev:[],mo:null,s:0};const tx=h=>{const d=document.createElement('div');d.innerHTML=String(h==null?'':h);return(d.textContent||'').replace(/\s+/g,' ').trim()};
window.rec=(k,t)=>{t=tx(t);if(t)I.ev.push([Math.round(I.t),I.ph,k,t.slice(0,150),t.length])};
{const f=modal;modal=function(h){rec('PENCERE',h);return f.apply(this,arguments)}}{const f=banner;banner=function(a,b){rec('baslik',(a||'')+' · '+(b||''));return f.apply(this,arguments)}}
{const f=say;say=function(n,l){rec('konusma',(n||'')+': '+[].concat(l||[]).join(' / '));return f.apply(this,arguments)}}
if(typeof tip==='function'){const f=tip;tip=function(k,t){if(!(P&&P.tips&&P.tips[k]))rec('ipucu',t);return f.apply(this,arguments)}}
if(typeof ntfMid10==='function'){const f=ntfMid10;ntfMid10=function(t){rec('orta',t);return f.apply(this,arguments)}}
new MutationObserver(L=>{for(const m of L)for(const n of m.addedNodes){if(n.nodeType!==1)continue;const p=n.parentNode;if(p&&(p.id==='lootlog'||p.id==='msgs'))rec('satir',n.innerHTML);else if(p===document.body&&n.id!=='rcO'&&n.textContent.trim())rec('kutu#'+(n.id||n.className),n.textContent)}}).observe(document.body,{childList:true,subtree:true});
window.reh='';window.pen=0;window.ilkAdim=()=>{I.t+=.033;const r=document.querySelector('#reh96');const q=r&&!r.hidden&&r.textContent.replace(/\s+/g,' ').trim()||'';if(q&&q!==reh){reh=q;rec('rehber',q)}
 const o=document.querySelector('#rcO');if(o&&o.children.length&&getComputedStyle(o).display!=='none'){if(!pen)pen=I.t;else if(I.t-pen>2.5){const b=[...o.querySelectorAll('button')].filter(b=>b.offsetParent)[0];rec('kapat',b?b.textContent:'-');pen=0;b?b.click():modalClose();}}else pen=0;P.ifr=1e9;if(P.hp<ST.maxHp*.5)P.hp=ST.maxHp*.8;};"""
GEZ="window.O=Z.rooms.map(r=>[r.x+r.w/2,r.y+r.h/2]);window.oi=0;window.os=0;window.gez=()=>{ilkAdim();os+=.033;if(MODE!=='play'||document.querySelector('#rcO')?.children.length)return;if(os>1.1){os=0;const e=Z.enemies.filter(e=>!e.dead&&Math.hypot(e.x-P.x,e.z-P.z)<9)[0];if(e){P.x+=(e.x-P.x)*.6;P.z+=(e.z-P.z)*.6;killEnemy(e);}else if(oi<O.length){git(O[oi][0],O[oi][1]);oi++;}}};"
def ilk():
    A=[['basla'],['ev',"P.lvl=1;P.xp=0;P.tips={};P.reh96=0;calcStats()"],['ev',KANCA],['sanal']]
    A+=[['adim',60,'ilkAdim()'],['kare','kale']]+[['adim',150,'ilkAdim()'],['bekle',250]]*5+[['kare','kale2'],['canli'],['ev',"I.ph='kat1'"],['kat',1,101],['sanal'],['ev',GEZ],['adim',50,'ilkAdim()'],['ust','kat1'],['kare','kat1']]
    A+=[['adim',150,'gez()'],['bekle',200]]*3+[['kare','kat1b']]+[['adim',150,'gez()'],['bekle',200]]*6+[['kare','kat1c'],['canli'],['ev',"I.ph='kat2';P.lvl=Math.max(P.lvl,3)"],['kat',2,202],['sanal'],['ev',GEZ],['adim',60,'ilkAdim()'],['kare','kat2']]
    A+=[['adim',150,'gez()'],['bekle',200]]*7+[['kare','kat2b'],['olc','ozet',"const o={};for(const e of I.ev){const k=e[1]+' '+e[2];o[k]=(o[k]||0)+1}return o"]]+[['olc','dokum%d'%i,"return I.ev.slice(%d,%d).map(e=>e.join('|'))"%(i*60,i*60+60)] for i in range(5)]
    return dict(ekran='tel',sv=1,ilk=1,adimlar=A)
def panel(ekran):
    A=[['basla'],['ev',"P.lvl=14;P.treePts=3;P.gold=18450;for(let i=0;i<14;i++)try{const g=makeGear(10+i%5,i%5);if(g){g.unid=false;P.inv.push(g)}}catch(e){}calcStats();temiz=()=>{document.querySelectorAll('.modal,#dly5').forEach(x=>x.remove())}"],['bekle',500]]
    for n,j in [('canta',"openPanel('inv')"),('beceri',"openPanel('skills')"),('demirci',"openNpc('smith')"),('ayar',"openPanel('set')"),('karakter',"openPanel('pas','char')"),('kuyu',"openNpc('tier')")]:
        A+=[['ev',f"try{{closePanel()}}catch(e){{}}{j}"],['bekle',1500],['ust',n],['kare',n]]
    return dict(ekran=ekran,adimlar=A)
def don():
    return dict(ekran='tel',adimlar=[['basla'],['kat',3,7],['sanal'],['ev',SAVAS],['adim',30],['ust','yatay'],['kare','yatay'],['boyut',422,915],['adim',10],['kare','dikey'],['ev',"return [document.body.className.slice(0,400),MODE,!!P.dead,P.hp/ST.maxHp]"],
     ['boyut',915,422],['adim',20],['ust','geri'],['kare','geri'],['ev',"openPanel('inv')"],['bekle',600],['boyut',422,915],['bekle',600],['boyut',915,422],['bekle',600],['ust','panel_geri'],['kare','panel_geri'],['ev',"closePanel()"],['adim',10],['ust','son'],['kare','son'],
     ['ev',"const c=document.querySelector('#c')||document.querySelector('canvas');return [innerWidth,innerHeight,c.clientWidth,c.clientHeight,camera.aspect]"]])
S={'savas_tel':savas('tel'),'savas_kucuk':savas('kucuk','cadi'),'savas_ipad':savas('ipad'),'savas_masa':savas('masa','cadi'),'ilk_tel':ilk(),'panel_tel':panel('tel'),'panel_kucuk':panel('kucuk'),'panel_masa':panel('masa'),'donus_tel':don()}
for q in S.values(): q['ua']=1
json.dump(S,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'ferah994.json'),'w'),ensure_ascii=False,indent=0)
print(len(S),'sahne')
