export const textureScanBefore="function tex17(o,set){o.traverse(x=>{const ms=x.material?(Array.isArray(x.material)?x.material:[x.material]):null;if(!ms)return;for(const m of ms)for(const k in m){const v=m[k];if(v&&v.isTexture&&v.image)set.add(v);}});}";
export const textureScanAfter="function tex17(o,set){\n // Walk hidden meshes exactly as before. The cache is one synchronous walk:\n // texture changes, gear swaps and restored WebGL contexts are read again.\n const seenMaterials=new Set();\n function scan(m){\n  if(!m||seenMaterials.has(m))return;\n  seenMaterials.add(m);\n  for(const k in m){const v=m[k];if(v&&v.isTexture&&v.image)set.add(v);}\n }\n o.traverse(x=>{\n  const m=x.material;if(Array.isArray(m)){for(const v of m)scan(v);}else scan(m);\n });\n}";

/* P45-03: source already implements dedupe, with optional shared material set for multiple roots. Preserve exactly, rather than replacing with the old single-root version. */
export const textureScanNative="function tex17(o,set,seen=new Set()){if(!o||!o.traverse)return;o.traverse(x=>{const ms=x.material;if(!ms)return;for(const m of Array.isArray(ms)?ms:[ms]){if(!m||seen.has(m))continue;seen.add(m);for(const k in m){const v=m[k];if(v&&v.isTexture&&v.image)set.add(v);}}});}";
export function patchTextureScan(source){
 const count=t=>source.split(t).length-1;
 if(count(textureScanNative)===1&&count(textureScanBefore)===0)return source;
 if(count(textureScanNative)!==0)throw new Error('Expected exactly one original or native warm texture scan');
 const at=source.indexOf(textureScanBefore);
 if(at<0||source.indexOf(textureScanBefore,at+textureScanBefore.length)!==-1)
  throw new Error('Expected exactly one original warm texture scan');
 return source.slice(0,at)+textureScanAfter+source.slice(at+textureScanBefore.length);
}
