import {readFileSync} from 'node:fs';
export function patchLandscapeBag(s) {
 const end='</head>';
 if(s.split(end).length!==2||s.includes('ashTouchBagGrid')||!s.includes('grid-template-areas:"srch arm bar" "doll bag bag"'))throw Error('Expected native landscape bag layout');
 const read=name=>readFileSync(new URL(name,import.meta.url),"utf8");
 const insert=(key,code)=>{const i=s.indexOf(key);if(i<0||s.indexOf(key,i+1)>=0)throw Error("inventory stage anchor: "+key);s=s.slice(0,i+key.length)+code+s.slice(i+key.length);};
 // The document capture listener runs before the inventory portrait's pointer handler.
 insert("if(e.target&&e.target.tagName==='CANVAS'&&!document.querySelector('.modal')", "&&!document.getElementById('panel')?.contains(e.target)");
 insert("if(c==='Escape'&&PANEL&&!e.defaultPrevented){e.preventDefault();", "if(PANEL==='inv'&&ashPack.dismiss())return;");
 insert("const renderer=renderBoot03;", "\n"+read("./inventory-stage.js")+"\n"+read("./inventory-pack.js")+"\n");
 insert("if(compare&&acts)acts.after(compare);","\n  ashWardrobe.mount(doll);ashPack.mount(root,doll,bag,tip,list,bar,menu);");
 insert("TRACE271.frame(r,last);","if(PANEL==='inv'&&cam===camera)ashWardrobe.frame(r);");

 const css=read('./inventory-stage.css').replaceAll('@PACK@','html body.duz593 #panel#panel:has(#pBody>.ashPack)');
 return s.replace(end,'<style id="ashTouchBagGrid">'+css+'</style>'+end);
}
