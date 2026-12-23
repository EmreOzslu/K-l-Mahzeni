export const resourcesBefore="function resOf12(root,S){root.traverse(o=>{if(o.geometry)S.g.add(o.geometry);const ms=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(const m of ms){S.m.add(m);for(const k in m){const v=m[k];if(v&&v.isTexture)S.t.add(v);}}});return S;}";
export const resourcesAfter="function resOf12(root,S){\n // Each ownership set is local to one synchronous zone disposal pass.\n function scan(m){\n  if(S.m.has(m))return;S.m.add(m);\n  for(const k in m){const v=m[k];if(v&&v.isTexture)S.t.add(v);}\n }\n root.traverse(o=>{\n  const g=o.geometry,m=o.material;if(g)S.g.add(g);\n  if(Array.isArray(m)){for(const x of m)scan(x);}else if(m)scan(m);\n });\n return S;\n}";
export const resourcesNative="function resOf12(root,S){if(!root?.traverse)return S;const seen=S.roots12||(S.roots12=new Set());\n for(let p=root;p;p=p.parent)if(seen.has(p))return S;seen.add(root);\n function scan(m){if(!m||S.m.has(m))return;S.m.add(m);for(const k in m){const v=m[k];if(v&&v.isTexture)S.t.add(v);}}\n root.traverse(o=>{if(o.geometry)S.g.add(o.geometry);const m=o.material;if(Array.isArray(m)){for(const v of m)scan(v);}else scan(m);});return S;}";
export function patchZoneResources(html){
 const n=html.split(resourcesNative).length-1;
 if(n===1&&!html.includes(resourcesBefore))return html;
 if(n)throw new Error('Expected exactly one native zone resource scan');
 const pos=html.indexOf(resourcesBefore);
 if(pos<0||html.indexOf(resourcesBefore,pos+resourcesBefore.length)!==-1)throw new Error('Expected exactly one zone resource scan');
 return html.slice(0,pos)+resourcesAfter+html.slice(pos+resourcesBefore.length);
}
