// 593 düzen: CSS kuralları body.duz593 altında mı, modül yerinde mi.
const fs=require('fs');
const css=fs.readFileSync('src/css/593_duzen.css','utf8').replace(/\/\*[\s\S]*?\*\//g,'');
const js=fs.readFileSync('src/js/x/593_duzen.js','utf8');
const topSplit=s=>{const o=[];let d=0,c='';for(const ch of s){if(ch==='('||ch==='[')d++;if(ch===')'||ch===']')d--;if(ch===','&&!d){o.push(c);c=''}else c+=ch}o.push(c);return o};
let bad=[],depth=0,buf='',stack=[];
for(const ch of css){
  if(ch==='{'){const sel=buf.trim();stack.push(sel);
    if(!sel.startsWith('@')&&!stack.some(s=>s.startsWith('@keyframes'))&&!/^(from|to|\d+%)$/.test(sel))
      for(const part of topSplit(sel))if(!/body\.duz593/.test(part))bad.push(part.trim());
    buf='';}
  else if(ch==='}'){stack.pop();buf='';}
  else if(ch===';'&&stack.length&&!stack[stack.length-1].startsWith('@'))buf='';
  else buf+=ch;
}
const html=fs.existsSync('index.html')?fs.readFileSync('index.html','utf8'):'';
const errs=[];
if(bad.length)errs.push('kapsamsız seçici: '+bad.slice(0,8).join(' | '));
if(!/DUZ593/.test(js))errs.push('DUZ593 yok');
if(html&&!/duz593/.test(html))errs.push('index.html içinde 593 yok (build.py çalıştır)');
if(errs.length){console.error(errs.join('\n'));process.exit(1)}
console.log('duzen593.cjs tamam');
