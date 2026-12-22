import {readFileSync} from 'node:fs';
import {patchAshRigKnightK01} from './ashrig-knight-k01.mjs';

const modules=['ashrig-cadi.js','ashrig-kopekler.js','ashrig-kethra.js']
 .map(name=>readFileSync(new URL(name,import.meta.url),'utf8'));

// Protected beta only. Install after the existing combat visual layers.
export function patchAshRigBeta(s){
 s=patchAshRigKnightK01(s);
 const at=s.lastIndexOf('\n})();\n</script>');
 if(at<0||modules.some(src=>s.includes(src.trim())))throw Error('AshRig beta: unexpected or duplicate entry point');
 return s.slice(0,at)+'\n'+modules.join('\n')+s.slice(at);
}
