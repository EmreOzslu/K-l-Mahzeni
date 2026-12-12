/* MMIC16 · Tek atlas: Hud, kasaba etiketleri ve mini haritada yazı tipinden bağımsız çizgi simgeleri. */
const MARK16={
 hammer:'M4 19l8-8m-3-5 6-3 5 5-3 6z',
 flask:'M9 3h6m-5 0v6L5 18q-1 2 2 2h10q3 0 2-2l-5-9V3M8 15h8',
 chest:'M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8H4zm0 2h16m-10 0v3h4v-3',
 gate:'M4 21h16M7 21V8a5 5 0 0 1 10 0v13m-7-7 2 2 2-2m-2 2v-5',
 dice:'M6 4h12l2 2v12l-2 2H6l-2-2V6zm3 5h.01m3 3h.01m3 3h.01',
 rune:'M12 2 21 12 12 22 3 12zM12 6v12m0-10 4 3-4 3',
 horse:'M5 20h14m-12-2 2-4-3-3 3-4 2-4 2 3 3 1 3 4-2 2-4-2 1 7',
 skull:'M7 16v-2a7 7 0 1 1 10 0v2l-2 1v3H9v-3zm3 1v3m4-3v3M9 10h.01m6 0h.01',
 map:'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14m6-12v14',
 cup:'M4 7h12v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3zm12 2h2a2 2 0 1 1 0 4h-2M3 22h15',
 scales:'M12 4v16m-7 0h14M4 8h16M7 8l-4 6h8zm10 0-4 6h8z',
 sword:'M5 19l12-12m-9 8 4 4m-2-7 7-8 5-1-1 5-8 7M4 20l-1 1',
 board:'M5 4h14v16H5zm4 4h6M9 12h6m-6 4h4',
 well:'M5 6h14M7 6v13m10-13v13M5 19h14M12 6v8m-2 0h4v3h-4z',
 wheel:'M21 12a9 9 0 1 0-18 0 9 9 0 0 0 18 0zM12 3v18M3 12h18',
 cave:'M5 20V8l3-4h8l3 4v12zm4 0V8m6 12V8m-10 4h14',
 grave:'M12 4v15m-5-10h10M7 20h10',
 cache:'M12 3 21 12 12 21 3 12zM8 12h8m-4-4v8',
 coin:'M20 12a8 8 0 1 0-16 0 8 8 0 0 0 16 0zM15 9H9v6h6',
 down:'M12 4v15m-5-5 5 5 5-5',
 fire:'M12 21q-7-1-6-8 1 2 3 2-2-5 5-11 0 6 3 9 3 6-5 8z',
 moon:'M16 4a8.5 8.5 0 1 0 4 12 8 8 0 0 1-4-12z',
 cloud:'M6 17a4 4 0 0 1-1-8 6 6 0 0 1 11 0 4 4 0 1 1 2 8z',
 note:'M8 18V6l10-2v12M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm10-2a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
 banner:'M5 21V4h14l-3 4 3 4H5',
 clock:'M20 12a8 8 0 1 0-16 0 8 8 0 0 0 16 0zM12 7v5l3 2',
 person:'M16 8a4 4 0 1 0-8 0 4 4 0 0 0 8 0zM5 20v-2c0-5 14-5 14 0v2',
 warn:'M12 4 21 20H3zm0 6v4m0 3h.01'
};
const MARKLABEL16=[
 ['hammer',/Demirci|Demirhane|Döküm|Smith|Forge|Foundry/i],['flask',/Simyac|Simya|Alchem/i],
 ['chest',/Sandık|Stash/i],['gate',/Geçit|Işınlan|Waypoint|Gate Stone/i],
 ['dice',/Kumar|Gambler/i],['rune',/Okült|Occult|Mühürhane|Sealhouse|Rün Sunağı/i],
 ['horse',/Seyis|Ahır|Stable/i],['skull',/Kademe|World Tier|Singvar|Bekçisi Hask|Bölüm Muhafızı/i],
 ['map',/Harita|Atlas|Cartogra/i],['cup',/Taverna|Hancı|Inn|Tavern|Brann/i],
 ['scales',/Çarşı|Bazaar/i],['sword',/Talim|Barracks|Training/i],['board',/Pano|Board/i],
 ['well',/Kuyu|Well/i],['wheel',/Çark|Wheel/i],['warn',/Boss Mahzeni|Boss Chamber/i],
 ['grave',/Mezarın|Your Grave/i],['fire',/Güvenli Köşe|Safe Corner/i],
];
const markPrefix16=/^(?:[\p{Extended_Pictographic}♁ᚱ≈⌖❡☸♛⛬]+\uFE0F?\s*)/u;
function markLabel16(L){
 const raw=String(L.t||'');
 if(L._mark16?.raw===raw)return L._mark16;
 const name=raw.replace(markPrefix16,'').trimStart();
 const key=MARKLABEL16.find(row=>row[1].test(name))?.[0]||(raw!==name?'person':null);
 return L._mark16={raw,name,key};
}
function markSVG16(key){
 const d=MARK16[key];return d?'<svg class="kg" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"><path d="'+d+'" style="fill:none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/></svg>':'';
}
const MARKPATH16=Object.create(null);
function markCanvas16(g,key,x,y,size,ink){
 g.save();g.translate(x-size*.5,y-size*.5);g.scale(size/24,size/24);
 g.lineJoin='round';g.lineCap='round';g.strokeStyle='#16100c';g.lineWidth=4.1;
 const d=MARK16[key],p=d&&typeof Path2D==='function'&&(MARKPATH16[key]||(MARKPATH16[key]=new Path2D(d)));
 if(p)g.stroke(p);else{g.beginPath();g.moveTo(12,4);g.lineTo(20,12);g.lineTo(12,20);g.lineTo(4,12);g.closePath();g.stroke();}
 g.strokeStyle=ink;g.lineWidth=2.15;if(p)g.stroke(p);else g.stroke();g.restore();
}
const MMIC16={c:Object.create(null),R:10,ink:'#f3d9a8',bg:'rgba(20,14,8,.88)',rim:'#8a6a3a'};
function mmIco16(key){
 let cv=MMIC16.c[key];if(cv)return cv;
 const R=MMIC16.R,S=R*2+2;cv=document.createElement('canvas');cv.width=cv.height=S*2;
 const g=cv.getContext('2d');g.scale(2,2);g.beginPath();g.arc(S/2,S/2,R,0,Math.PI*2);
 g.fillStyle=MMIC16.bg;g.fill();g.lineWidth=1.4;g.strokeStyle=MMIC16.rim;g.stroke();
 markCanvas16(g,key,S/2,S/2,16,MMIC16.ink);
 return MMIC16.c[key]=cv;
}
{const _dm=drawMap;drawMap=function(){const r=_dm.apply(this,arguments);
 try{if(!Z||Z!==TOWN||!Z.labels||!P)return r;
  const s=Math.min(200/30,4.2)*(cam.zoom>1.1?.8:1),S=MMIC16.R*2+2;
  for(const L of Z.labels){
   const dx=(L.x-P.x)*s,dy=(L.z-P.z)*s,d2=dx*dx+dy*dy;
   if(d2>88*88||d2<9*9)continue;
   const key=markLabel16(L).key;if(!key)continue;
   mmc.drawImage(mmIco16(key),100+dx-S/2,100+dy-S/2,S,S);
  }
 }catch(e){}return r;};}
