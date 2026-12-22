'use strict';
// Test-only raw GLB contract. No Blender, network, or game state writes.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { runInNewContext } = require('node:vm');
const root = process.argv.slice(2).find(a=>!a.startsWith('--')) || path.resolve(__dirname, '../..');
const get = file => fs.readFileSync(path.resolve(root, file));
const THREE = require(path.resolve(root, 'vendor/three-r147/build/three.min.js'));
assert.equal(THREE.REVISION, '147');

function unpack(file) {
    const buf = get(file);
    assert.equal(buf.toString('ascii',0,4), 'glTF');
    assert.equal(buf.readUInt32LE(4), 2);
    assert.equal(buf.readUInt32LE(8), buf.length);
    const size = buf.readUInt32LE(12);
    assert.equal(buf.toString('ascii',16,20), 'JSON');
    const doc = JSON.parse(buf.toString('utf8',20,20+size));
    assert.equal(buf.toString('ascii',24+size,28+size), 'BIN\0');
    const binSize = buf.readUInt32LE(20+size), start = 28+size;
    assert.ok(binSize % 4 === 0 && start + binSize <= buf.length, 'GLB BIN chunk out of bounds or unaligned');
    const bin = buf.subarray(start,start+binSize);
    return {doc, bin};
}

function makeRig(file) {
    const {doc,bin} = unpack(file);
    const {Matrix4, Skeleton, Object3D, Group, Bone, SkinnedMesh, BufferGeometry, BufferAttribute} = THREE;
    assert.equal(doc.skins.length, 1);
    const skin = doc.skins[0];
    const ji = new Set(skin.joints);
    assert.equal(ji.size, skin.joints.length);
    const accessor = (id,width) => {
        const a = doc.accessors[id], v = doc.bufferViews[a.bufferView];
        assert.ok(v && !a.sparse && !v.extensions?.EXT_meshopt_compression && v.buffer===0);
        const type = {5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array}[a.componentType];
        assert.ok(type && !a.normalized);
        assert.equal(a.type,{3:'VEC3',4:'VEC4',16:'MAT4'}[width]);
        const out = new type(a.count*width), stride = v.byteStride || width*type.BYTES_PER_ELEMENT;
        const offset = (v.byteOffset||0) + (a.byteOffset||0);
        assert.ok(offset >= 0 && offset+(a.count-1)*stride+width*type.BYTES_PER_ELEMENT <= bin.length);
        const read = a.componentType===5126 ? 'readFloatLE' : a.componentType===5125 ? 'readUInt32LE' : a.componentType===5123 ? 'readUInt16LE' : 'readUInt8';
        for(let i=0;i<a.count;i++) for(let k=0;k<width;k++)
            out[i*width+k]=bin[read](offset+i*stride+k*type.BYTES_PER_ELEMENT);
        return out;
    };
    const meshes = {};
    const nodes = doc.nodes.map((n,i)=>{
        let o;
        if (n.skin===0 && ['kg_base','kg_boots','kg_start_boots'].includes(n.name)) {
            assert.equal(doc.meshes[n.mesh].primitives.length,1);
            const at = doc.meshes[n.mesh].primitives[0].attributes;
            const geo = new BufferGeometry();
            for(const [dst,src,width] of [['position','POSITION',3],['skinIndex','JOINTS_0',4],['skinWeight','WEIGHTS_0',4]]) {
                geo.setAttribute(dst,new BufferAttribute(accessor(at[src],width),width));
            }
            o=meshes[n.name]=new SkinnedMesh(geo);
            // GLTFLoader r147 normalizes skin weights when creating a skin.
            o.normalizeSkinWeights();
        } else o = ji.has(i) ? new Bone() : new Object3D();
        o.name=n.name || '';
        if(n.matrix) o.matrix.fromArray(n.matrix).decompose(o.position,o.quaternion,o.scale);
        else {
            if(n.translation)o.position.fromArray(n.translation);
            if(n.rotation)o.quaternion.fromArray(n.rotation);
            if(n.scale)o.scale.fromArray(n.scale);
        }
        return o;
    });
    doc.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>nodes[i].add(nodes[c])));
    const s = new Group();
    doc.scenes[doc.scene||0].nodes.forEach(i=>s.add(nodes[i]));
    const bones = skin.joints.map(j=>nodes[j]);
    const ib = accessor(skin.inverseBindMatrices,16);
    assert.equal(ib.length,bones.length*16);
    assert.equal(new Set(bones.map(b=>b.name)).size,bones.length);
    const skeleton = new Skeleton(bones,bones.map((_,i)=>new Matrix4().fromArray(ib,i*16)));
    s.updateMatrixWorld(true);
    Object.values(meshes).forEach(o=>o.bind(skeleton,o.matrixWorld));
    return {s,meshes,bones};
}

function snapshot(mesh, full=false) {
    const n=mesh.geometry.getAttribute('position').count;
    const v=new THREE.Vector3(), out=[];
    const stride=full?1:Math.max(1,Math.floor(n/1024));
    for(let i=0;i<n;i+=stride) {
        v.fromBufferAttribute(mesh.geometry.getAttribute('position'),i);
        mesh.boneTransform(i,v).applyMatrix4(mesh.matrixWorld);
        assert.ok([v.x,v.y,v.z].every(Number.isFinite));
        out.push(v.x,v.y,v.z);
    }
    return out;
}

// Pilot only: keep the two highest source influences, renormalize, and restore
// the original attributes after measurement. No GLB write or GPU patch.
function twoWeightPilot(mesh){
    const w=mesh.geometry.getAttribute('skinWeight');
    const source=w.array.slice(), active=new Float32Array(source.length), order=[0,1,2,3];
    let affected=0;
    for(let i=0;i<source.length;i+=4){
        order.sort((x,y)=>source[i+y]-source[i+x]||x-y);
        const [a,b]=order, sum=source[i+a]+source[i+b];
        assert.ok(sum>0);
        active[i+a]=source[i+a]/sum;active[i+b]=source[i+b]/sum;
        if(source[i+order[2]]>0)affected++;
    }
    return {affected, apply(){w.array.set(active);},restore(){w.array.set(source);}};
}
// Represent the same positive influence set as normalized integers. Exact
// per-vertex integer sums model normalized glTF UBYTE/USHORT accessors.
function quantizePilot(mesh,bits){
    const w=mesh.geometry.getAttribute('skinWeight'), source=w.array.slice();
    const max=2**bits-1, packed=new (bits===8?Uint8Array:Uint16Array)(source.length), row=[];
    for(let i=0;i<source.length;i+=4){
        row.length=0;
        let sum=0;for(let j=0;j<4;j++)sum+=source[i+j];
        assert.ok(sum>0);
        let used=0;
        for(let j=0;j<4;j++){
            const v=source[i+j]/sum*max;
            const minimum=v>0?1:0;
            const n=Math.max(minimum,Math.floor(v));
            row.push({j,v,minimum,n});used+=n;
        }
        while(used<max){
            const x=row.reduce((a,b)=>b.v-b.n>a.v-a.n?b:a);x.n++;used++;
        }
        while(used>max){
            const x=row.filter(v=>v.n>v.minimum).reduce((a,b)=>b.n-b.v>a.n-a.v?b:a);
            x.n--;used--;
        }
        for(const x of row){
            assert.equal(x.n>0,source[i+x.j]>0);
            packed[i+x.j]=x.n;
        }
        assert.equal(row.reduce((t,x)=>t+x.n,0),max);
    }
    const normalized=Float32Array.from(packed,v=>v/max);
    return {bits,packedData:packed,raw:source.byteLength,packed:packed.byteLength,samples:0,worst:0,worstClip:'',
       apply(){w.array.set(normalized);},restore(){w.array.set(source);}};
}
function maxDrift(a,b) {
    assert.equal(a.length,b.length);
    let max=0;
    for(let i=0;i<a.length;i+=3) max=Math.max(max,Math.hypot(a[i]-b[i],a[i+1]-b[i+1],a[i+2]-b[i+2]));
    return max;
}

const ctx = {THREE,atob:s=>Buffer.from(s,'base64').toString('latin1'),BECERI435:{cast(){}},applyStance180(){}};
const {m,d,skills} = runInNewContext(get('src/js/x/455_mocap_beceri.js').toString('utf8')+
    '\n;({m:MOCAP455,d:MOCAP455_DATA,skills:MOCAP455_SKILL})',ctx);
const pilot=process.argv.includes('--two-weight-pilot'),quant=process.argv.includes('--quantize-weights-pilot');
const cold=process.argv.includes('--browser-weight-cold'),tex=process.argv.includes('--browser-texture-inventory'),emissive=process.argv.includes('--browser-emissive-no-mip')?'no-mip':process.argv.includes('--browser-emissive-1k');
if(emissive||tex||cold||process.argv.includes('--browser-weight-pilot')) browserWeightPilot(cold,tex,emissive).catch(e=>{console.error(e);process.exitCode=1;});
else for(const cls of ['sovalye','cadi']) {
    const K=makeRig('assets/hero/'+cls+'.glb');
    const {s,meshes,bones}=K;
    const trial=pilot?twoWeightPilot(meshes.kg_base):null;
    let worst=0, worstClip='', samples=0;
    const cases=quant?[8,16].map(n=>quantizePilot(meshes.kg_base,n)):[];
    assert.equal(bones.length,53);
    assert.equal(m.bones(K).length,d.bones.length);
    const raw= Object.values(meshes).map(x=>x.name);
    assert.ok(raw.includes('kg_base') && raw.includes('kg_boots'));
    const rest=bones.map(x=>x.quaternion.clone());
    const reset=()=>{bones.forEach((x,i)=>x.quaternion.copy(rest[i]));s.updateMatrixWorld(true);};
    const rootMat=s.matrixWorld.clone();
    const leg=bones.filter(b=>/^(pelvis|(?:thigh|calf|foot|ball)_[lr])$/.test(b.name));
    assert.equal(leg.length,9);
    const legMat=leg.map(b=>b.matrixWorld.clone());
    const original=Object.fromEntries(Object.entries(meshes).map(([n,o])=>[n,snapshot(o,n!=='kg_base')]));
    const usedSkills=Object.keys(skills[cls]);
    const representatives=Array.from(new Map(usedSkills.map(id=>[skills[cls][id],id])).values());
    const Q={cls,rig:{shield:{visible:false}}};ctx.P=Q;
    let maxBoot=0,maxBody=0,maxEnd=0,active=0;
    for (const id of representatives) {
        m.cur=m.move(cls,id);
        assert.ok(m.cur,id);
        let seen=0;
        for(const phase of [0,.10,.25,.50,.75,.90,1]) {
            reset();
            m.draw(K,phase);
            assert.ok(s.matrixWorld.equals(rootMat),id+' changed world root');
            assert.ok(leg.every((b,j)=>b.matrixWorld.equals(legMat[j])),id+' changed leg motion');
            if(cases.length){
                const expected=snapshot(meshes.kg_base,true);
                for(const c of cases){
                    c.apply();
                    try{const d=maxDrift(expected,snapshot(meshes.kg_base,true));
                        if(d>c.worst){c.worst=d;c.worstClip=id+':'+phase;}
                        c.samples+=expected.length/3;
                    }finally{c.restore();}
                }
            }
            if(trial){
                const expected=snapshot(meshes.kg_base,true);
                trial.apply();
                try{
                    const d=maxDrift(expected,snapshot(meshes.kg_base,true));
                    if(d>worst){worst=d;worstClip=id+':'+phase;}
                    samples+=expected.length/3;
                }finally{trial.restore();}
            }
            for(const [n,x] of Object.entries(meshes)) {
                const delta=maxDrift(original[n],snapshot(x,n!=='kg_base'));
                if (phase===0||phase===1)maxEnd=Math.max(maxEnd,delta);
                if (n==='kg_base')seen=Math.max(seen,delta);
                else maxBoot=Math.max(maxBoot,delta);
            }
        }
        assert.ok(seen>1e-3,id+' stationary body');
        maxBody=Math.max(maxBody,seen);
        active++;
        m.clear();
    }
    assert.ok(maxEnd<1e-6,cls+' non-neutral ends');
    // Knight's legacy kg_boots cuff has a small spine_01 influence; it is not a foot bone.
    const cuffTolerance = cls==='sovalye' ? 1e-3 : 1e-6;
    assert.ok(maxBoot<cuffTolerance,cls+' boot mesh moved '+maxBoot);
    console.log(JSON.stringify({cls,joints:bones.length,mapped:d.bones.length,
        skills:usedSkills.length,clips:active,sampledPoses:active*7,
        sampledBodyVertices:original.kg_base.length/3,
        checkedBootVertices:Object.keys(meshes).filter(n=>n.includes('boots')).reduce((a,n)=>a+original[n].length/3,0),
        maxBody,maxBoot,maxEnd,...(quant?{normalizedIntegerWeightPilot:cases.map(({bits,raw,packed,samples,worst,worstClip})=>({bits,raw,packed,samples,worst,worstClip,tolerance:.001,parity:worst<.001}))}:{}),...(trial?{twoWeightPilot:{affectedVertices:trial.affected,samples,worst,worstClip,tolerance:.001,parity:worst<.001}}:{})}));
}

function ushortCandidate(source,cls){
    const {doc,bin}=unpack('assets/hero/'+cls+'.glb');
    const node=doc.nodes.find(n=>n.name==='kg_base');
    const a=doc.accessors[doc.meshes[node.mesh].primitives[0].attributes.WEIGHTS_0], view=doc.bufferViews[a.bufferView];
    const begin=view.byteOffset||0,end=begin+view.byteLength;
    assert.equal(a.componentType,5126);assert.equal(a.type,'VEC4');
    assert.equal(a.byteOffset||0,0);assert.equal(view.byteLength,a.count*16);
    assert.ok(!view.byteStride&&!view.extensions&&!a.sparse&&view.buffer===0&&doc.buffers.length===1);
    assert.equal(doc.accessors.filter(x=>x.bufferView===a.bufferView).length,1);
    assert.ok(!doc.bufferViews.some(x=>x.extensions));
    const packed=quantizePilot(makeRig('assets/hero/'+cls+'.glb').meshes.kg_base,16).packedData;
    const weights=Buffer.alloc(packed.length*2);for(let i=0;i<packed.length;i++)weights.writeUInt16LE(packed[i],i*2);
    const delta=view.byteLength-weights.length;
    assert.equal(delta%4,0);
    for(const x of doc.bufferViews){
        if(x===view)continue;
        const at=x.byteOffset||0;
        assert.ok(at+x.byteLength<=begin||at>=end,'A view aliases WEIGHTS_0');
        if(at>=end)x.byteOffset=at-delta;
    }
    view.byteLength=weights.length;a.componentType=5123;a.normalized=true;
    if(a.min||a.max)throw Error('Weight bounds are unexpected');
    doc.buffers[0].byteLength-=delta;
    const outBin=Buffer.concat([bin.subarray(0,begin),weights,bin.subarray(end)]);
    assert.ok(bin.subarray(0,begin).equals(outBin.subarray(0,begin)));
    assert.ok(bin.subarray(end).equals(outBin.subarray(begin+weights.length)));
    const j=Buffer.from(JSON.stringify(doc)),pj=Buffer.alloc((j.length+3)&~3,32);j.copy(pj);
    const h=Buffer.alloc(20),bh=Buffer.alloc(8);
    h.write('glTF');h.writeUInt32LE(2,4);h.writeUInt32LE(28+pj.length+outBin.length,8);
    h.writeUInt32LE(pj.length,12);h.write('JSON',16);bh.writeUInt32LE(outBin.length);bh.write('BIN\0',4);
    assert.equal(source.length,bin.length+28+source.readUInt32LE(12));
    return Buffer.concat([h,pj,bh,outBin]);
}
async function browserWeightPilot(cold,tex,emissive){
    const {chromium}=require(process.env.PLAYWRIGHT_PATH||'playwright');
    const {gzipSync}=require('node:zlib');
    const paths=['vendor/three-r147/build/three.min.js','vendor/three-r147/examples/js/loaders/GLTFLoader.min.js','src/js/x/455_mocap_beceri.js'];
    const names=['sovalye','cadi'],models=Object.fromEntries(names.map(cls=>{
        const raw=get('assets/hero/'+cls+'.glb'),pilot=tex||emissive?null:ushortCandidate(raw,cls);
        return [cls,{raw,pilot,gz:cold?{raw:gzipSync(raw,{level:6}),pilot:gzipSync(pilot,{level:6})}:null}];
    }));
    const files=paths.map(get);
    const page='<!doctype html><canvas></canvas><script src="/lib/0"></script><script src="/lib/1"></script><script src="/lib/2"></script>';
    const server=require('node:http').createServer((req,res)=>{
        if(req.url==='/'){res.setHeader('Content-Type','text/html');res.end(page);return;}
        const l=/^\/lib\/([012])$/.exec(req.url);
        if(l){res.setHeader('Content-Type','application/javascript');const x=files[+l[1]];
            res.end(+l[1]===2?'let P;const BECERI435={cast(){}};function applyStance180(){};\n'+x.toString('utf8')+'\nwindow.qaMocap=({m:MOCAP455,set(p){P=p;}});':x);return;}
        const m=/^\/(sovalye|cadi)\/(raw|pilot)$/.exec(req.url);
        if(m){res.setHeader('Content-Type','model/gltf-binary');res.end(models[m[1]][m[2]]);return;}
        const g=/^\/(sovalye|cadi)\/(raw|pilot)\.gz$/.exec(req.url);
        if(g&&cold){const data=models[g[1]].gz[g[2]];res.setHeader('Content-Type','application/gzip');res.setHeader('Content-Length',data.length);
            res.setHeader('Cache-Control','no-store');res.end(data);return;}
        res.writeHead(204).end();
    });
    let browser;
    try{
        await new Promise((done,bad)=>{server.on('error',bad);server.listen(0,'127.0.0.1',done);});
        browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,
            args:['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader','--use-gl=angle']});
        const origin='http://127.0.0.1:'+server.address().port;
        if(cold){await coldWeights(browser,origin,models);return;}
        if(tex){await textureInventory(browser,origin,names);return;}
        if(emissive){await (emissive==='no-mip'?emissiveNoMipPilot:emissivePilot)(browser,origin);return;}
        for(const name of names){
            const p=await browser.newPage(), errors=[];
            p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
            await p.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
            await p.goto(origin);
            const r=await p.evaluate(async cls=>{
                const W=256,H=256,loader=new THREE.GLTFLoader();
                const load=async k=>{
                    const buf=await (await fetch('/'+cls+'/'+k)).arrayBuffer();
                    return (await new Promise((ok,no)=>loader.parse(buf,'',ok,no))).scene;
                };
                const a=await load('raw'),b=await load('pilot');
                const find=s=>s.getObjectByName('kg_base'),boneCount=s=>{let n=0;s.traverse(o=>{if(o.isBone)n++;});return n;};
                const A=find(a),B=find(b),wa=A.geometry.getAttribute('skinWeight'),wb=B.geometry.getAttribute('skinWeight');
                const joints=A.geometry.getAttribute('skinIndex'),jointsB=B.geometry.getAttribute('skinIndex');
                const boundsA=A.geometry.getAttribute('position'),boundsB=B.geometry.getAttribute('position');
                const pose=K=>K.s.updateMatrixWorld(true);
                if(THREE.REVISION!=='147'||wa.array.constructor!==Float32Array||wb.array.constructor!==Uint16Array||!wb.normalized||
                   boneCount(a)!==53||boneCount(b)!==53||joints.array.some((x,i)=>x!==jointsB.array[i])||
                   boundsA.array.some((x,i)=>x!==boundsB.array[i])||wa.count!==wb.count)throw Error('loader/rig contract');
                let active=0;for(let i=0;i<wb.count;i++){let sum=0;for(let j=0;j<4;j++){
                    const k=i*4+j;
                    if((wb.array[k]>0)!==(wa.array[k]>0))throw Error('changed influence '+k);
                    if(wb.array[k]>0)active++;sum+=wb.array[k];
                }if(sum!==65535)throw Error('invalid weight sum '+i);}
                const groups=[a,b].map(s=>new THREE.Group().add(s));
                const re=new THREE.WebGLRenderer({canvas:document.querySelector('canvas'),antialias:false,preserveDrawingBuffer:true});
                re.setSize(W,H,false);
                const sc=new THREE.Scene();sc.background=new THREE.Color('#343339');sc.add(...groups,new THREE.AmbientLight(0xffffff,.8));
                const li=new THREE.DirectionalLight(0xffedda,1.5);li.position.set(2,3,3);sc.add(li);
                const C=new THREE.PerspectiveCamera(34,1,.01,100),gl=re.getContext(),frames=[],K=[{s:a},{s:b}];
                const bones=[A,B].map(x=>x.skeleton.bones),rest=bones.map(bb=>bb.map(x=>x.quaternion.clone()));
                const kList=cls==='sovalye'?['s_kanli','s_kilic']:['c_alevduvar','c_buzmizrak'];
                const render=index=>{
                    groups[0].visible=index===0;groups[1].visible=index===1;
                    re.render(sc,C);const rgba=new Uint8Array(W*H*4);
                    gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
                    const calls=re.info.render.calls,triangles=re.info.render.triangles;
                    if(!calls||!triangles||gl.getError())throw Error('render failed');
                    return {rgba,calls,triangles};
                };
                for(const xyz of [[2.5,1.55,3],[-2.6,1.35,3]]){
                    C.position.set(...xyz);C.lookAt(0,.91,0);
                    for(const id of kList)for(const phase of [0,.25,.5,.75,1]){
                        window.qaMocap.set({cls,rig:{shield:{visible:false}}});
                        const mo=window.qaMocap.m;mo.cur=mo.move(cls,id);
                        for(let j=0;j<2;j++){bones[j].forEach((x,i)=>x.quaternion.copy(rest[j][i]));pose(K[j]);mo.draw(K[j],phase);}
                        const x=render(0),y=render(1);
                        if(x.calls!==y.calls||x.triangles!==y.triangles)throw Error('draw count or bounds changed');
                        let sq=0,changed=0,bad=0,above=0,nonbg=0;
                        for(let i=0;i<x.rgba.length;i+=4){
                            const d=Math.max(Math.abs(x.rgba[i]-y.rgba[i]),Math.abs(x.rgba[i+1]-y.rgba[i+1]),Math.abs(x.rgba[i+2]-y.rgba[i+2]));
                            const bg=Math.abs(x.rgba[i]-x.rgba[0])+Math.abs(x.rgba[i+1]-x.rgba[1])+Math.abs(x.rgba[i+2]-x.rgba[2]);
                            sq+=d*d;if(d)changed++;if(d>3)above++;if(d>32)bad++;if(bg>8)nonbg++;
                        }
                        if(nonbg<200)throw Error('empty render');
                        frames.push({id,phase,xyz,rms:Math.sqrt(sq/(W*H)),changed,above,bad,nonbg,calls:x.calls,triangles:x.triangles});
                    }
                }
                re.dispose();
                const max=k=>Math.max(...frames.map(f=>f[k]));
                return {revision:THREE.REVISION,pairs:frames.length,baseVertices:wa.count,active,maxRms:max('rms'),
                    maxChanged:max('changed'),maxAbove3:max('above'),maxAbove32:max('bad'),maxPixels:max('nonbg'),
                    calls:frames[0].calls,triangles:frames[0].triangles};
            },name);
            await p.close();
            assert.deepEqual(errors,[]);
            assert.equal(r.pairs,20);
            assert.ok(r.maxRms<2&&r.maxAbove32<65,'Pixel tolerance exceeded: '+JSON.stringify(r));
            const {raw,pilot}=models[name];
            const zipped=b=>gzipSync(b,{level:6}).length;
            console.log(JSON.stringify({cls:name,...r,raw:raw.length,pilot:pilot.length,gzipRaw:zipped(raw),gzipPilot:zipped(pilot)}));
        }
    }finally{await browser?.close();server.close();}
}

async function coldWeights(browser,origin,models){
    const metric=['transfer','read','decode','parse','bytes','weights','geometry'],round=x=>Math.round(x*100)/100;
    const summary=(v,select)=>{const a=v.map(x=>x[select]).sort((a,b)=>a-b);
        return [round(a[0]),round((a[2]+a[3])*.5),round(a[5])];};
    for(const cls of Object.keys(models)){
        const out={raw:[],pilot:[]};let pair=[];
        const seen=[];
        for(const k of ['raw','pilot','pilot','raw','raw','pilot','pilot','raw','raw','pilot','pilot','raw']){
            const p=await browser.newPage({serviceWorkers:'block'}),errors=[];
            p.on('pageerror',e=>errors.push(e.message));
            p.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
            try{
                await p.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
                await p.goto(origin);
                const v=await p.evaluate(async({cls,k})=>{
                    if(THREE.REVISION!=='147')throw Error('Unexpected loader version');
                    const url=new URL('/'+cls+'/'+k+'.gz',location.href).href;
                    const start=performance.now(),res=await fetch(url,{cache:'no-store'}),zipped=await res.arrayBuffer(),read=performance.now()-start;
                    const measure=performance.getEntriesByName(url).at(-1);
                    if(!res.ok||!measure||measure.encodedBodySize!==zipped.byteLength)throw Error('Missing transfer timing');
                    const t=performance.now(),stream=new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip'));
                    const data=await new Response(stream).arrayBuffer(),decode=performance.now()-t;
                    const loader=new THREE.GLTFLoader(),t1=performance.now();
                    const scene=(await new Promise((ok,no)=>loader.parse(data,'',ok,no))).scene,parse=performance.now()-t1;
                    const body=scene.getObjectByName('kg_base'),w=body.geometry.getAttribute('skinWeight'),buffers=new Set();
                    scene.traverse(o=>{
                        if(!o.isMesh)return;
                        for(const a of [...Object.values(o.geometry.attributes),o.geometry.index]){
                            const array=a?.isInterleavedBufferAttribute?a.data.array:a?.array;
                            if(array)buffers.add(array.buffer);
                        }
                    });
                    return {transfer:measure.responseEnd-measure.responseStart,read,decode,parse,unpacked:data.byteLength,bytes:zipped.byteLength,
                        weights:w.array.byteLength,geometry:[...buffers].reduce((n,b)=>n+b.byteLength,0),normalized:w.normalized,
                        type:w.array.constructor.name};
                },{cls,k});
                assert.deepEqual(errors,[]);
                assert.equal(v.unpacked,models[cls][k].length);
                assert.equal(v.bytes,models[cls].gz[k].length);
                assert.equal(v.type,k==='raw'?'Float32Array':'Uint16Array');
                if(k==='pilot')assert.equal(v.normalized,true);
                for(const m of metric)assert.ok(Number.isFinite(v[m])&&v[m]>=0,m);
                out[k].push(v);pair.push([k,v]);if(pair.length===2){seen.push(pair);pair=[];}
            }finally{await p.close();}
        }
        assert.equal(out.raw.length,6);assert.equal(out.pilot.length,6);
        assert.equal(out.pilot[0].weights*2,out.raw[0].weights);
        const metrics=Object.fromEntries(Object.entries(out).map(([k,v])=>[k,Object.fromEntries(metric.map(m=>[m,summary(v,m)]))]));
        const delta=Object.fromEntries(['transfer','read','decode','parse'].map(m=>[m,seen.map(rows=>{
            const a=Object.fromEntries(rows);return round(a.pilot[m]-a.raw[m]);
        })]));
        console.log(JSON.stringify({cls,modelVersions:'raw vs normalized16',instancesPerVersion:6,minMedianMax:metrics,pairDeltasMs:delta}));
    }
}

async function textureInventory(browser,origin,names){
    const all=[];
    for(const cls of names){
        const {doc,bin}=unpack('assets/hero/'+cls+'.glb');
        const images=doc.images.map((image,i)=>{
            assert.equal(image.mimeType,'image/webp');
            const v=doc.bufferViews[image.bufferView],off=v.byteOffset||0;
            return {i,bytes:bin.subarray(off,off+v.byteLength),slots:new Set()};
        });
        const ref=(tag,tex)=>{
            if(tex?.index==null)return;
            const t=doc.textures[tex.index],i=t.extensions?.EXT_texture_webp?.source??t.source;
            assert.ok(images[i]);images[i].slots.add(tag);
        };
        for(const mat of doc.materials){
            ref('baseColor',mat.pbrMetallicRoughness?.baseColorTexture);
            ref('metallicRoughness',mat.pbrMetallicRoughness?.metallicRoughnessTexture);
            ref('normal',mat.normalTexture);ref('occlusion',mat.occlusionTexture);ref('emissive',mat.emissiveTexture);
        }
        const p=await browser.newPage({serviceWorkers:'block'}),errors=[];
        p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
        await p.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
        await p.goto(origin);
        const result=await p.evaluate(async ({cls,indices})=>{
            if(THREE.REVISION!=='147')throw Error('unexpected loader revision');
            const glb=await(await fetch('/'+cls+'/raw')).arrayBuffer(),l=new THREE.GLTFLoader();
            const m=await new Promise((a,b)=>l.parse(glb,'',a,b));
            const c=document.querySelector('canvas'),gl=c.getContext('webgl2',{antialias:false});
            if(!gl)throw Error('WebGL2 unavailable');
            const uploads=[],store=gl.texStorage2D.bind(gl);
            gl.texStorage2D=function(target,levels,format,w,h){
                if(target===gl.TEXTURE_2D&&w>1&&h>1)uploads.push({levels,format,w,h});
                return store(...arguments);
            };
            try{
                const re=new THREE.WebGLRenderer({canvas:c,context:gl});re.setSize(256,256,false);
                const s=new THREE.Scene().add(m.scene,new THREE.AmbientLight(0xffffff,1));
                const cam=new THREE.PerspectiveCamera(35,1,.01,100);cam.position.set(2.5,1.3,3);cam.lookAt(0,.9,0);re.render(s,cam);
                if(gl.getError()||!re.info.render.calls)throw Error('texture draw failed');
                const textures=await Promise.all(indices.map(i=>m.parser.getDependency('texture',i)));
                const dims=textures.map(t=>{const a=m.parser.associations.get(t);return {texture:a?.textures??null,w:t.image.width,h:t.image.height,mips:t.generateMipmaps};});
                const stats={dims,uploads,textures:re.info.memory.textures,calls:re.info.render.calls};
                re.dispose();return stats;
            }finally{gl.texStorage2D=store;}
        },{cls,indices:doc.textures.map((_,i)=>i)});
        await p.close();assert.deepEqual(errors,[]);
        const rows=result.dims.map((d,i)=>{
            assert.ok(d.w>0&&d.h>0);
            const t=doc.textures[i],k=t.extensions?.EXT_texture_webp?.source??t.source,s=images[k];
            return {image:k,w:d.w,h:d.h,bytes:s.bytes.length,slots:[...s.slots],mips:d.mips};
        });
        assert.ok(result.uploads.length>0,'No actual texture uploads observed');
        const perPixel={32856:4,35907:4,32849:3,35905:3,33321:1,33323:2};
        const uploads=result.uploads.filter(x=>Object.hasOwn(perPixel,x.format));
        const other=result.uploads.filter(x=>!Object.hasOwn(perPixel,x.format));
        const formats=new Set(uploads.map(v=>v.format));
        const estimate=(q,block)=>{
            let bytes=0,w=q.w,h=q.h;
            for(let level=0;level<q.levels;level++){
                bytes+=block?Math.ceil(w/4)*Math.ceil(h/4)*16:w*h*perPixel[q.format];
                w=Math.max(1,w>>1);h=Math.max(1,h>>1);
            }
            return bytes;
        };
        assert.ok(uploads.length>0,'no 8-bit color/data texture allocations: '+JSON.stringify(other));
        all.push(...images.map(o=>({...o,cls})));
        console.log(JSON.stringify({cls,embeddedImages:images.length,embeddedBytes:images.reduce((s,x)=>s+x.bytes.length,0),
            largest:rows.sort((a,b)=>b.bytes-a.bytes).slice(0,4),uploads:uploads.length,formats:[...formats],other,
            rendererTextures:result.textures,calls:result.calls,estimatedColorMipBytes:uploads.reduce((s,x)=>s+estimate(x,false),0),
            modeled16ByteBlockMipBytes:uploads.reduce((s,x)=>s+estimate(x,true),0)}));
    }
    const unique=[];
    for(const im of all){const other=unique.find(j=>j.bytes.equals(im.bytes));if(other)other.copies++;else unique.push({...im,copies:1});}
    console.log(JSON.stringify({images:all.length,unique:unique.length,exactRepeatPayloadBytes:unique.reduce((s,x)=>s+x.bytes.length*(x.copies-1),0)}));
}

async function emissivePilot(browser,origin){
    const {doc,bin}=unpack('assets/hero/cadi.glb');
    const used=doc.materials.flatMap(o=>o.emissiveTexture?[o.emissiveTexture.index]:[]);
    const ids=[...new Set(used.map(i=>doc.textures[i].extensions?.EXT_texture_webp?.source??doc.textures[i].source))];
    assert.equal(ids.length,1,'Expected exactly one source emissive image');
    const image=doc.images[ids[0]],view=doc.bufferViews[image.bufferView];
    assert.equal(image.mimeType,'image/webp');
    assert.ok(bin.subarray(view.byteOffset,view.byteOffset+view.byteLength).length===view.byteLength);
    const p=await browser.newPage({serviceWorkers:'block'}),errors=[];
    p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
    await p.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
    await p.goto(origin);
    const sample=await p.evaluate(async()=>{
        if(THREE.REVISION!=='147')throw Error('loader');
        const data=await(await fetch('/cadi/raw')).arrayBuffer(),l=new THREE.GLTFLoader();
        const model=(await new Promise((ok,no)=>l.parse(data,'',ok,no))).scene;
        const mats=new Set();model.traverse(x=>{if(x.isMesh)for(const m of [x.material].flat())if(m?.emissiveMap)mats.add(m);});
        const originals=[...new Set([...mats].map(m=>m.emissiveMap))];
        if(originals.length!==1)throw Error('different emissive resources');
        const original=originals[0];if(original.image.width!==2048||original.image.height!==2048)throw Error('not a 2K map');
        const scaled=document.createElement('canvas');scaled.width=scaled.height=1024;
        const ctx=scaled.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(original.image,0,0,1024,1024);
        const payload=await new Promise(ok=>scaled.toBlob(ok,'image/webp',.90));
        if(!payload||payload.type!=='image/webp')throw Error('no WebP encoder');
        const decoded=await createImageBitmap(payload,{premultiplyAlpha:'none',colorSpaceConversion:'none'});
        const candidate=original.clone();candidate.source=new THREE.Source(decoded);candidate.needsUpdate=true;
        const controlCanvas=document.createElement('canvas');controlCanvas.width=controlCanvas.height=2048;
        controlCanvas.getContext('2d').drawImage(original.image,0,0);
        const sameSize=original.clone();sameSize.source=new THREE.Source(controlCanvas);sameSize.needsUpdate=true;
        const scaleOnly=original.clone();scaleOnly.source=new THREE.Source(scaled);scaleOnly.needsUpdate=true;
        if(original.image===decoded||candidate.image.width!==1024||candidate.encoding!==original.encoding||
            candidate.flipY!==original.flipY||candidate.minFilter!==original.minFilter||candidate.generateMipmaps!==original.generateMipmaps||
            candidate.wrapS!==original.wrapS||candidate.wrapT!==original.wrapT||!candidate.matrix.equals(original.matrix))throw Error('texture parity');
        const W=384,H=384,canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl2',{antialias:false}),uploads=[];
        if(!gl)throw Error('WebGL2 absent');
        const store=gl.texStorage2D.bind(gl);
        gl.texStorage2D=function(target,levels,format,w,h){if(target===gl.TEXTURE_2D)uploads.push({levels,format,w,h});return store(...arguments);};
        const re=new THREE.WebGLRenderer({canvas,context:gl,antialias:false,preserveDrawingBuffer:true});re.setSize(W,H,false);
        const sc=new THREE.Scene(),A=new THREE.AmbientLight(0xffffff),D=new THREE.DirectionalLight(0xffe0c2);
        sc.background=new THREE.Color('#1b1b23');D.position.set(2,3,3);sc.add(model,A,D);
        const camera=new THREE.PerspectiveCamera(35,1,.05,70),K={s:model};
        const baseSkin=model.getObjectByName('kg_base'),bones=baseSkin.skeleton.bones,rest=bones.map(x=>x.quaternion.clone());
        const values=[...mats].map(m=>[m,m.emissiveIntensity]);
        const pose=(id,u)=>{const M=window.qaMocap.m;window.qaMocap.set({cls:'cadi',rig:{shield:{visible:false}}});
            bones.forEach((bone,i)=>bone.quaternion.copy(rest[i]));model.updateMatrixWorld(true);M.cur=M.move('cadi',id);M.draw(K,u);};
        const capture=(tex,enabled)=>{
            for(const [m,v] of values){m.emissiveMap=tex;m.emissiveIntensity=enabled?v:0;}
            re.render(sc,camera);if(!re.info.render.calls||gl.getError())throw Error('emissive render error');
            const a=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,a);return a;
        };
        const pixDiff=(a,b,i)=>Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
        const rows=[];
        for(const scene of [{light:'dark',a:.16,d:.22},{light:'warm',a:.74,d:1.2}]){
            A.intensity=scene.a;D.intensity=scene.d;
            for(const view of [{id:'front',eye:[1.6,1.12,2.1],look:.88},{id:'side',eye:[-1.18,1.11,1.66],look:.96}]){
                camera.position.set(...view.eye);camera.lookAt(0,view.look,0);
                for(const action of [{id:'c_alevduvar',u:.25},{id:'c_buzmizrak',u:.50},{id:'c_atesyag',u:.75}]){
                    pose(action.id,action.u);
                    const x=capture(original,true),y=capture(candidate,true),control=capture(sameSize,true),scale=capture(scaleOnly,true),back=capture(original,false);
                    let sum=0,n=0,edge=0,edgeSum=0,edgeAbove3=0,over8=0,max=0,controlSum=0,scaleSum=0,cn=0;
                    for(let j=0;j<x.length;j+=4){
                        const visible=Math.max(pixDiff(x,back,j),pixDiff(y,back,j));
                        const delta=pixDiff(x,y,j);
                        const check=Math.max(visible,pixDiff(control,back,j),pixDiff(scale,back,j));if(check>=2){cn++;controlSum+=pixDiff(control,x,j)**2;scaleSum+=pixDiff(scale,x,j)**2;}
                        if(visible<2)continue;
                        n++;sum+=delta*delta;max=Math.max(max,delta);if(delta>8)over8++;
                        const step=W*4, row=Math.floor(j/step),col=(j%step)/4;
                        const here=pixDiff(x,back,j), dx=col>0?Math.abs(here-pixDiff(x,back,j-4)):0,
                          dy=row>0?Math.abs(here-pixDiff(x,back,j-step)):0;
                        if(Math.max(dx,dy)>3){edge++;edgeSum+=delta*delta;if(delta>3)edgeAbove3++;}
                    }
                    rows.push({light:scene.light,view:view.id,skill:action.id,phase:action.u,n,edge,
                      rms:n?Math.sqrt(sum/n):0,edgeRms:edge?Math.sqrt(edgeSum/edge):0,edgeAbove3,over8,max,controlRms:cn?Math.sqrt(controlSum/cn):0,scaleRms:cn?Math.sqrt(scaleSum/cn):0});
                }
            }
        }
        for(const [m,v] of values){m.emissiveMap=original;m.emissiveIntensity=v;}
        candidate.dispose();sameSize.dispose();scaleOnly.dispose();decoded.close();re.dispose();
        const actualAlloc=uploads.filter(o=>(o.w===1024||o.w===2048)&&o.w===o.h);
        const texCount=r=>actualAlloc.filter(x=>x.w===r);
        if(!texCount(1024).some(x=>x.levels===11&&[35907,32856].includes(x.format)))throw Error('missing real 1K mip storage');
        const max=k=>Math.max(...rows.map(r=>r[k]));
        return {pairs:rows.length,webp1k:payload.size,alloc1k:texCount(1024),alloc2k:texCount(2048),maxRms:max('rms'),
          maxEdgeRms:max('edgeRms'),maxControlRms:max('controlRms'),maxScaleRms:max('scaleRms'),maxEdgeAbove3:max('edgeAbove3'),maxOver8:max('over8'),visible:rows.reduce((s,r)=>s+r.n,0),
          edgeSamples:rows.reduce((s,r)=>s+r.edge,0),rows};
    });
    await p.close();
    assert.deepEqual(errors,[]);assert.equal(sample.pairs,12);assert.ok(sample.visible>100&&sample.edgeSamples>10,'No meaningful visible emissive samples');
    const maxRatio=Math.max(...sample.rows.map(x=>x.edgeAbove3/Math.max(1,x.edge)));
    const pass=sample.maxControlRms<=1.8&&sample.maxRms<=1.8&&sample.maxEdgeRms<=3&&maxRatio<=.13;
    console.log(JSON.stringify({sourceWebp:view.byteLength,...sample,maxEdgeAbove3Ratio:maxRatio,pass}));
}

/*
 * --browser-emissive-no-mip: isolate mip allocation from the prior 1K re-encode.
 * Existing CC0/project-authored Witch asset: assets/CREDITS.md; pinned Three r147 MIT.
 * 9b61364 control: software WebGL rejected 12→1 levels (36 pairs, max static/edge/
 * shifted RMS 55.91/63.39/64.19). Estimated payload delta 5,592,404 B, zero network delta.
 * Keep production mips; this opt-in test creates no images, models, or production paths.
 */
async function emissiveNoMipPilot(browser,origin){
    const p=await browser.newPage({serviceWorkers:'block'}),errors=[];
    p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
    await p.route('**/*',r=>r.request().url().startsWith(origin+'/')?r.continue():r.abort());
    await p.goto(origin);
    const sample=await p.evaluate(async()=>{
        if(THREE.REVISION!=='147')throw Error('loader');
        const data=await(await fetch('/cadi/raw')).arrayBuffer(),loader=new THREE.GLTFLoader();
        const model=(await new Promise((ok,no)=>loader.parse(data,'',ok,no))).scene;
        const mats=new Set();model.traverse(x=>{if(x.isMesh)for(const m of [x.material].flat())if(m?.emissiveMap)mats.add(m);});
        const maps=[...new Set([...mats].map(m=>m.emissiveMap))];
        if(maps.length!==1)throw Error('Expected one source emissive map');
        const original=maps[0], originalImage=original.image;
        if(originalImage.width!==2048||originalImage.height!==2048||!original.generateMipmaps||
           ![THREE.LinearMipmapLinearFilter,THREE.NearestMipmapLinearFilter,THREE.LinearMipmapNearestFilter,THREE.NearestMipmapNearestFilter].includes(original.minFilter))
            throw Error('Expected mipmapped 2K ingress texture');
        const candidate=original.clone();
        // Deliberately share the decoded pixels, but not Three's storage cache key.
        candidate.source=new THREE.Source(originalImage);candidate.generateMipmaps=false;
        candidate.minFilter=THREE.LinearFilter;candidate.needsUpdate=true;
        const c=document.createElement('canvas');c.width=c.height=2048;const ctx=c.getContext('2d',{willReadFrequently:true});
        ctx.drawImage(originalImage,0,0);const pixels=ctx.getImageData(0,0,2048,2048).data;
        const roi=[];
        for(const threshold of [0,8,32]){
            let l=2048,t=2048,r=0,b=0,n=0;
            for(let y=0;y<2048;y++)for(let x=0;x<2048;x++){const i=(y*2048+x)*4;
                if(Math.max(pixels[i],pixels[i+1],pixels[i+2])<=threshold)continue;
                l=Math.min(l,x);t=Math.min(t,y);r=Math.max(r,x+1);b=Math.max(b,y+1);n++;
            }
            roi.push({threshold,rect:[l,t,r,b],n,area:(r-l)*(b-t)});
        }
        const W=384,H=384,canvas=document.querySelector('canvas'),gl=canvas.getContext('webgl2',{antialias:false});
        if(!gl)throw Error('WebGL2 absent');
        const allocations=[],store=gl.texStorage2D.bind(gl);
        gl.texStorage2D=function(target,levels,format,w,h){if(target===gl.TEXTURE_2D&&w===2048&&h===2048)allocations.push({levels,format});return store(...arguments);};
        const renderer=new THREE.WebGLRenderer({canvas,context:gl,antialias:false,preserveDrawingBuffer:true});
        renderer.setSize(W,H,false);
        const sc=new THREE.Scene(),A=new THREE.AmbientLight(0xffffff),D=new THREE.DirectionalLight(0xffe0c2);
        sc.background=new THREE.Color('#1b1b23');D.position.set(2,3,3);sc.add(model,A,D);
        const camera=new THREE.PerspectiveCamera(35,1,.05,70),K={s:model};
        const bones=model.getObjectByName('kg_base').skeleton.bones,rest=bones.map(x=>x.quaternion.clone());
        const values=[...mats].map(m=>[m,m.emissiveIntensity]);
        const pose=(id,u)=>{const M=window.qaMocap.m;window.qaMocap.set({cls:'cadi',rig:{shield:{visible:false}}});
            bones.forEach((bone,i)=>bone.quaternion.copy(rest[i]));model.updateMatrixWorld(true);M.cur=M.move('cadi',id);M.draw(K,u);};
        const capture=(tex,enabled,sub=0)=>{
            for(const [m,v] of values){m.emissiveMap=tex;m.emissiveIntensity=enabled?v:0;}
            camera.setViewOffset(W,H,sub,0,W,H);
            renderer.render(sc,camera);if(!renderer.info.render.calls||gl.getError())throw Error('render error');
            const a=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,a);return a;
        };
        const diff=(a,b,i)=>Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));
        const rows=[];
        for(const scene of [{light:'dark',a:.16,d:.22},{light:'warm',a:.74,d:1.2}]){
            A.intensity=scene.a;D.intensity=scene.d;
            for(const v of [{id:'front',eye:[1.6,1.12,2.1]},{id:'side',eye:[-1.18,1.11,1.66]}])for(const dist of [1,1.75,2.7]){
                camera.position.set(v.eye[0]*dist,.90+(v.eye[1]-.90)*dist,v.eye[2]*dist);camera.lookAt(0,.90,0);
                for(const action of [{id:'c_alevduvar',u:.25},{id:'c_buzmizrak',u:.50},{id:'c_atesyag',u:.75}]){
                    pose(action.id,action.u);
                    const a=capture(original,true), b=capture(candidate,true), back=capture(original,false);
                    const a1=capture(original,true,.37), b1=capture(candidate,true,.37), back1=capture(original,false,.37);
                    let n=0,sum=0,edge=0,edgeSum=0,above3=0,temporal=0,over8=0;
                    for(let j=0;j<a.length;j+=4){
                        const now=diff(a,back,j),next=diff(a1,back1,j);
                        if(Math.max(now,next,diff(b,back,j),diff(b1,back1,j))<2)continue;
                        const delta=diff(a,b,j);
                        const flicker=Math.max(...[0,1,2].map(k=>Math.abs((b1[j+k]-b[j+k])-(a1[j+k]-a[j+k]))));
                        n++;sum+=delta**2;temporal+=flicker**2;if(flicker>8)over8++;
                        const dx=(j/4)%W?Math.abs(now-diff(a,back,j-4)):0,
                            dy=j>=W*4?Math.abs(now-diff(a,back,j-4*W)):0;
                        if(Math.max(dx,dy)>3){edge++;edgeSum+=delta**2;if(delta>3)above3++;}
                    }
                    rows.push({light:scene.light,view:v.id,dist,skill:action.id,n,edge,
                        rms:Math.sqrt(sum/Math.max(1,n)),edgeRms:Math.sqrt(edgeSum/Math.max(1,edge)),
                        temporalRms:Math.sqrt(temporal/Math.max(1,n)),above3,over8});
                }
            }
        }
        for(const [m,v] of values){m.emissiveMap=original;m.emissiveIntensity=v;}
        candidate.dispose();renderer.dispose();
        const selected=allocations.find(x=>x.levels===1),control=allocations.find(x=>x.levels===12&&x.format===selected?.format);
        if(!control||!selected)throw Error('Missing paired same-format 2048 allocations');
        const max=k=>Math.max(...rows.map(row=>row[k]));
        return {roi,control,candidate:selected,format:control.format,pairs:rows.length,
            maxRms:max('rms'),maxEdgeRms:max('edgeRms'),maxTemporalRms:max('temporalRms'),
            active:rows.reduce((a,b)=>a+b.n,0),edges:rows.reduce((a,b)=>a+b.edge,0),
            maxAbove3:Math.max(...rows.map(r=>r.above3/Math.max(1,r.edge))),rows};
    });
    await p.close();
    assert.deepEqual(errors,[]);
    assert.equal(sample.pairs,36);assert.ok(sample.active>100&&sample.edges>20);
    const nominalBytes=levels=>4*Array.from({length:levels},(_,i)=>(2048>>i)**2).reduce((a,b)=>a+b,0);
    assert.ok([35907,32856].includes(sample.format),'Known 4-byte texture format required');
    const passes=sample.maxRms<=1.8&&sample.maxEdgeRms<=3&&sample.maxAbove3<=.13&&sample.maxTemporalRms<=3;
    console.log(JSON.stringify({mode:'same-resolution-no-mip',unchangedDecodedTexels:true,transferSavings:0,
      estimatedMipPayloadSaved:nominalBytes(12)-nominalBytes(1),pass:passes,...sample}));
}
