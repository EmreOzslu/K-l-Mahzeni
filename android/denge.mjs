// Android = web beta dengesi. Aynı yama dosyaları (ops/cloudflare/account) APK içindeki index.html'e uygulanır; sayı burada tutulmaz.
// Kullanım: node android/denge.mjs GIRDI [CIKTI]. Bağlantı noktası kayarsa hata verir ve derleme durur: APK eski dengeyle çıkmaz.
import fs from 'node:fs';
import vm from 'node:vm';
import {pathToFileURL} from 'node:url';
import {patchEarlyBalance} from '../ops/cloudflare/account/early-balance.mjs';
import {patchCombatBalance642} from '../ops/cloudflare/account/combat-balance.mjs';

const MARK='<!-- km-android-denge -->';
function once(s,a,b){if(s.split(a).length!==2)throw Error('android denge: bağlantı noktası '+a);return s.replace(a,()=>b);}
export function androidDenge(html){
 if(html.includes(MARK))return html; // APK ve AAB aynı dosyayı art arda kullanır
 // Üç düzenleme yalnız betaya özgü kodu (witch-weapon, steady-render) değiştirir. Android'de o kod yok; karşılıkları yorumda boşa düşer.
 const beta=["if(base==='Fırtına Asası'){",'s.proj===1&&o.pierce===1&&!o.expl','try{return spawnZone(zone);}finally{ashPopulating--;}'];
 for(const a of beta)if(html.includes(a))throw Error('android denge: beta kodu artık kaynakta, listeden çıkar: '+a);
 let s=once(html,'const SKILLS={','/* '+beta.join(' | ')+' */\nconst SKILLS={');
 s=patchCombatBalance642(patchEarlyBalance(s));
 // betadaki gibi: en zayıf %10 kat dolunca belirlenir, ilk vuruşta değil
 const spawn='seeded(seed+2,()=>spawnZone(z));z.netReady=1;';
 if(!s.includes(spawn))throw Error('android denge: bağlantı noktası '+spawn);
 s=s.replaceAll(spawn,'seeded(seed+2,()=>spawnZone(z));ashBasicPool642(z);z.netReady=1;');
 for(const m of s.matchAll(/<script(?![^>]*\b(?:src|type)=)[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(m[1]);
 return s+'\n'+MARK+'\n';
}
if(process.argv[1]&&import.meta.url===pathToFileURL(fs.realpathSync(process.argv[1])).href){
 const [,,input,output=input]=process.argv;
 const html=fs.readFileSync(input,'utf8'),out=androidDenge(html);
 fs.writeFileSync(output,out);
 console.log(out===html?'android denge: zaten uygulanmış':'android denge: web beta dengesi uygulandı');
}
