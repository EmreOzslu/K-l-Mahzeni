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
    const bin = buf.subarray(28+size);
    assert.equal(buf.toString('ascii',24+size,28+size), 'BIN\0');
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
    return {bits,raw:source.byteLength,packed:packed.byteLength,samples:0,worst:0,worstClip:'',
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
for(const cls of ['sovalye','cadi']) {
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
