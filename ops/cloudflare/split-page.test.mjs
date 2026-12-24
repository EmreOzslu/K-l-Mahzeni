import assert from 'node:assert/strict';
import {splitPage} from './split-page.mjs';
import {cacheControl} from './account/cache-policy.mjs';
const big='/*'+'x'.repeat(90)+'*/',src='<head><style>a{}'+big+'</style><style id="k">b</style></head><body><script>s1</script><script>'+big+'"<style>"</script><p>$&</p><script defer src="/v.js"></script></body>';
const a=splitPage(src,80),names=[...a.files.keys()];
assert.equal(names.length,2);
for(const n of names)assert.equal(cacheControl('/'+n,200),'private, max-age=31536000, immutable',n);
// Order and all untouched text survive; putting the files back restores the page byte for byte.
let back=a.html;for(const [n,t] of a.files){const css=n.endsWith('.css');
 back=back.replace(css?/<link rel="stylesheet"[^>]*>/:new RegExp('<script src="/'+n+'"[^>]*></script>'),()=>css?'<style>'+t+'</style>':'<script>'+t+'</script>');}
assert.equal(back,src);
assert.deepEqual([...splitPage(src,80).files.keys()],names,'same content, same name');
assert.notDeepEqual([...splitPage(src.replace('a{}','c{}'),80).files.keys()],names);
assert.throws(()=>splitPage('<script>'+big,80));
console.log('split-page: ok');
