#!/usr/bin/env node
const fs=require('node:fs'), path=require('node:path');
const get=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const out=process.argv[2];
if(!out)throw new Error('Kullanım: node tools/ash-brief/build.cjs dosya.html');
const html=get('app.html');
const modules=JSON.stringify(get('modules.txt')).replace(/</g,'\\u003c');
const body=html.replace('/* ASH_BRIEF_ENGINE */',()=>get('core.cjs')+'\nconst ASH_MODULES='+modules+';')
 .replace('/* ASH_BRIEF_UI */',()=>get('ui.js'));
fs.writeFileSync(out,body,{flag:'wx'});
