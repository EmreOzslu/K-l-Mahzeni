import {readFileSync} from 'node:fs';
const bundle=readFileSync(new URL('./ashcatalog-runtime.js',import.meta.url),'utf8');
const css=`
#panel .ashAWDock{min-width:0;max-width:100%;padding:4px 5px;margin:0 0 4px;border:1px solid #725433;border-radius:4px;background:#201b16;color:#ecd9bd}
#panel .ashAWDock>summary,#panel .ashAWDock :is(button,select){min-height:44px}
#panel .ashAWDock>summary{line-height:1.1;align-content:center;cursor:pointer}
#panel .ashAWDock select,#panel .ashAWDock button{display:block;max-width:100%;width:100%;margin-bottom:4px}
#panel .ashAWStatus{display:block;font-size:12px;white-space:normal}`;
export function patchAshCatalogLooks1200(s){
 if(s.includes('AshLootCombinedKits'))return s; // account assembler may compose more than once
 if(s.includes('ashAWDock')||s.split('</head>').length!==2)throw Error('incompatible Ash Atelier footer');
 const i=s.lastIndexOf('\n})();\n</script>');
 if(i<0||!s.includes('const LOADCARD297=')||!s.includes('function eq170('))throw Error('Ash loadout anchor changed');
 const out=s.slice(0,i)+"\nif(new URLSearchParams(location.search).get('ash-atelier')==='1'){\n"+bundle+'\n}\n'+s.slice(i);
 return out.replace('</head>',()=>'<style>'+css+'</style>\n</head>');
}
