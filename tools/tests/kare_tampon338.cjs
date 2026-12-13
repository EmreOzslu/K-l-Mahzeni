const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const cv={width:320,height:200,style:{width:'320px',height:'200px'},l:{},addEventListener(n,f){this.l[n]=f;}};
const g={xr:{isPresenting:false},target:null,ratio:1,w:320,h:200,v:{x:0,y:0,z:320,w:200},domElement:cv,sizes:0,ratios:0,lost:false,
 getSize(t){t.x=this.w;t.y=this.h;return t;},getViewport(t){return Object.assign(t,this.v);},getPixelRatio(){return this.ratio;},getRenderTarget(){return this.target;},getContext(){return {isContextLost:()=>this.lost};},
 setSize(w,h,s=true){this.sizes++;this.w=w;this.h=h;cv.width=Math.floor(w*this.ratio);cv.height=Math.floor(h*this.ratio);this.v={x:0,y:0,z:w,w:h};if(s)cv.style={width:w+'px',height:h+'px'};},
 setPixelRatio(r){this.ratios++;this.ratio=r;this.setSize(this.w,this.h,false);}};
const c=vm.createContext({renderer:g,THREE:{Vector2:class{},Vector4:class{}},prfStart25:()=>true,prfFrame25:()=>{},prfText25:()=>'Base',PRF25:{on:true},performance:{now:()=>10}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/338_kare_tampon.js'),'utf8')+';globalThis.F=FRAME338;',c);
for(let i=0;i<20;i++){g.setSize(320,200);g.setPixelRatio(1);}
assert.equal(g.sizes,0);assert.equal(g.ratios,0);
g.setPixelRatio(1.2);assert.equal(g.sizes,1);assert.equal(cv.width,384);assert.equal(cv.style.width,'320px');
g.setSize(321,201,false);assert.equal(g.sizes,2);assert.equal(cv.width,385);assert.equal(cv.style.width,'320px');
g.setSize(321,201,true);assert.equal(g.sizes,3);assert.equal(cv.style.width,'321px');
g.v.x=1;g.setSize(321,201,false);assert.equal(g.sizes,4);
g.target={};g.setSize(321,201,false);assert.equal(g.sizes,5);g.target=null;
cv.l.webglcontextlost();g.lost=true;g.setSize(321,201,false);assert.equal(g.sizes,6);
cv.l.webglcontextrestored();g.lost=false;g.setSize(321,201,false);assert.equal(g.sizes,7);
g.setSize(321,201,false);assert.equal(g.sizes,7);
const m=c.F.summary([10,11,14,40]);assert.deepEqual({...m},{n:4,p95:40,low:25,long:1});
console.log('338: identical size/DPR low-cost; real drawing/CSS/XR/restore branches and accurate p95/1%-low');
