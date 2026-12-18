import {readFileSync} from 'node:fs';

const bundle=['ashatelier-knight.js','ashatelier-witch.js','ashatelier-witch-fit.js','ashatelier-runtime.js'].map(name=>readFileSync(new URL('./'+name,import.meta.url),'utf8')).join('\n');
const css=`
#panel .ashAWDock{min-width:0;max-width:100%;padding:4px 5px;margin:0 0 4px;border:1px solid #725433;border-radius:4px;background:#201b16;color:#ecd9bd}
#panel .ashAWDock>summary,#panel .ashAWDock :is(button,select){min-height:44px}
#panel .ashAWDock>summary{line-height:1.1;align-content:center;cursor:pointer}
#panel .ashAWDock select,#panel .ashAWDock button{display:block;max-width:100%;width:100%;margin-bottom:4px}
#panel .ashAWStatus{display:block;font-size:12px;white-space:normal}
`;
export function patchAshAtelier(s) {
 if(s.includes('ashAWDock'))throw Error('Ash Atelier already mounted');
 const at=s.lastIndexOf('\n})();\n</script>');
 if(at<0||s.split('</head>').length!==2)throw Error('Ash Atelier native shell changed');
 const stage=s.slice(0,at)+"\nif(new URLSearchParams(location.search).get('ash-atelier')==='1'){\n"+bundle+"\n}\n"+s.slice(at);
 return stage.replace('</head>','<style>'+css+'</style>\n</head>');
}
