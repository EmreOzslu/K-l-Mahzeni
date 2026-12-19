import {readFileSync} from 'node:fs';
const css=readFileSync(new URL('./ashlayout-common.css',import.meta.url),'utf8');
const js=readFileSync(new URL('./ashlayout-common.js',import.meta.url),'utf8');
export function patchAshLayoutCommon(s){
 if(s.includes('data-ashlayout-common'))throw Error('AshLayout: duplicate common module');
 const at=s.lastIndexOf('\n})();\n</script>');
 if(at<0||s.split('</head>').length!==2)throw Error('AshLayout: expected native shell not found');
 return (s.slice(0,at)+'\n'+js+s.slice(at)).replace('</head>','<style>'+css+'</style>\n</head>');
}
