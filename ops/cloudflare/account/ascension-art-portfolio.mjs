export function patchAscensionArt(s){
 const once=(from,to)=>{const i=s.indexOf(from);if(i<0||s.indexOf(from,i+from.length)>=0)throw Error('Ascension portrait anchor '+from.slice(0,100));s=s.slice(0,i)+to+s.slice(i+from.length);};
 // Keep both source editions strict: exactly one variant may occur and it must occur once.
 const slotLegacy='src="assets/intro/class-${m.cls}.webp?v=${/^(arbalet|dansci)$/.test(m.cls)?\'folio2\':\'folio1\'}" alt=""',slotDeck='src="assets/intro/class-${m.cls}.webp?v=${/^(arbalet|dansci)$/.test(m.cls)?\'folio2\':/^(sovalye|cadi)$/.test(m.cls)?\'guverte1\':\'folio1\'}" alt=""';
 const slots=[slotLegacy,slotDeck].filter(mark=>s.includes(mark));
 if(slots.length!==1)throw Error('Ascension portrait slot edition');
 const deck=slots[0]===slotDeck;
 const old="function yolS18(){";
 const data=[
 "const ASCART631_CLASSES=new Set(['sovalye','cadi','avci','rahip','rahibe','dansci','arbalet','bekci']);",
 "let ascArt631LastClass,ascArt631LastA,ascArt631LastG,ascArt631LastMarkup;",
 "function ascArt631Base(cls){return ASCART631_CLASSES.has(cls)?'assets/intro/class-'+cls+'.webp?v='+(/^(arbalet|dansci)$/.test(cls)?'folio2':"+(deck?"/^(sovalye|cadi)$/.test(cls)?'guverte1':":'')+"'folio1'):'';}",
 "function ascArt631Path(cls,y){if(!ASCART631_CLASSES.has(cls)||!y)return null;const a=y.a,g=y.g;if(a!==0&&a!==1)return null;if(Number.isInteger(g)&&g>=2&&g<=5&&((g<4?0:1)===a))return yolP18(cls,g);return yolP18(cls,a);}",
 "function ascArt631Name(p){return p?(ascArt631Path(p.cls,p.yol18)?.n||CLASSES[p.cls]?.n||''):'';}",
 "function ascArt631Hud(p){const cls=p.cls,y=p.yol18,a=y?.a,g=y?.g;if(cls===ascArt631LastClass&&a===ascArt631LastA&&g===ascArt631LastG)return ascArt631LastMarkup;ascArt631LastClass=cls;ascArt631LastA=a;ascArt631LastG=g;const base=ascArt631Base(cls),d=ascArt631Path(cls,y);const art=(href)=>'<image href=\"'+href+'\" x=\"0\" y=\"0\" width=\"48\" height=\"48\" preserveAspectRatio=\"xMidYMin slice\"/>';return ascArt631LastMarkup=(EMBLEM[cls]||'')+(base?art(base):'')+(d?art(d.img):'');}"
 ].join('\n');
 once(old,data+'\n'+old);
 once("img:YOL18.img+cls+'_'+(i+1)+'.webp'}","img:YOL18.img+cls+'_'+(i+1)+'.webp?v=ascfolio1'}");
 once("cards.push({m,C,asc,path,ok,reached:", "cards.push({m,C,asc,path,ok,chosen:ascArt631Path(m.cls,raw?.yol18),reached:");
 once("const {m,C,asc,path,ok,reached,createdAt,createdSeason}=entry;","const {m,C,asc,path,ok,chosen,reached,createdAt,createdSeason}=entry;");
 once("const specialization=path||asc;", "const specialization=chosen?.n||path||asc;");
 once(slots[0], 'src="${chosen?.img||ascArt631Base(m.cls)}" data-slot-base="${ascArt631Base(m.cls)}" alt=""');
 once("const fallback=()=>{img.hidden=true;img.nextElementSibling.hidden=false;};\n  img.addEventListener('error',fallback,{once:true});","const fallback=()=>{const base=img.dataset.slotBase;if(base&&!img.getAttribute('src').includes(base)){img.setAttribute('src',base);return;}img.removeEventListener('error',fallback);img.hidden=true;img.nextElementSibling.hidden=false;};\n  img.addEventListener('error',fallback);");
 once("hudHTML09b(ic,EMBLEM[P.cls]||'');","hudHTML09b(ic,ascArt631Hud(P));");
 once("setT('#lvC',CLASSES[P.cls]?CLASSES[P.cls].n:'');","setT('#lvC',ascArt631Name(P));");
 once("const want=CLASSES[P.cls].n+' · «'+P.cos.title+'»';","const want=ascArt631Name(P)+' · «'+P.cos.title+'»';");
 once("label.textContent=CLASSES[P.cls].n+'  ·  '+T16('Sv. ','Lv. ')+P.lvl;","label.textContent=ascArt631Name(P)+'  ·  '+T16('Sv. ','Lv. ')+P.lvl;");
 once("name.append(el('small','',CLASSES[P.cls].n));","name.append(el('small','',ascArt631Name(P)));");
 once("<div class=\"y18root\"><b>${esc(YOL18.cn[cls])}</b>","<div class=\"y18root\"><img class=\"ascArt631-root\" src=\"${ascArt631Base(cls)}\" alt=\"\" decoding=\"async\" loading=\"lazy\"><b>${esc(CLASSES[cls]?.n||YOL18.cn[cls])}</b>");
 once("${YOL18.cn[c]}${c===P.cls?' ★':''}","${esc(CLASSES[c]?.n||YOL18.cn[c])}${c===P.cls?' ★':''}");
 once('</head>','<style>.ascArt631-root{display:block;width:44px;height:44px;margin:0 auto 5px;border:1px solid #9f7953;border-radius:50%;object-fit:cover;object-position:center 20%}#pIco{overflow:hidden;border-radius:50%}</style></head>');
 return s;
}
