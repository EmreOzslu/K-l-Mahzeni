export function patchBridgeWater4(s){
 const replace=(a,b)=>{if(s.split(a).length!==2)throw Error('M2 bridge exact anchor changed: '+a);s=s.replace(a,()=>b);};
 const pit='function pit557(z,x,q,w,h,round){const M=mats557(),m=new THREE.Mesh(round?geo557().disc:FXG.plane,M.pit);';
 replace(pit,`let bridgeWater4;
function bridgeWaterMat4(){
 if(bridgeWater4)return bridgeWater4;
 // A single 8KB painted surface shared by the two existing recessed pit planes.
 // Rim deposits and broken silver reflections are static, with no time uniform.
 const W=64,H=32,data=new Uint8Array(W*H*4);
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const x=(i+.5)/W,y=(j+.5)/H,bank=Math.min(x,1-x,y,1-y);
  const mid=Math.max(0,1-Math.abs(y-.54)*2.15);
  const mineral=bank<.085?(.085-bank)*66:0;
  const warp=.10*Math.sin(x*13+y*18)+.055*Math.sin(x*28-y*11);
  const line=Math.pow(Math.max(0,Math.cos((y*13.5+warp)*Math.PI)),20);
  const broken=(Math.sin(x*17+y*21)+Math.sin(x*29-y*11))*.30+.20;
  const breakUp=Math.min(1,Math.max(0,broken));
  const sheen=line*breakUp*mid*25, ripple=(.5+.5*Math.sin(x*41+y*25))*.8;
  const n=(j*W+i)*4;
  data[n]=9+mid*7+mineral+sheen*.7+ripple;
  data[n+1]=20+mid*18+mineral+sheen+ripple;
  data[n+2]=23+mid*24+mineral+sheen+ripple;data[n+3]=255;
 }
 const tex=new THREE.DataTexture(data,W,H);tex.magFilter=tex.minFilter=THREE.LinearFilter;
 tex.encoding=THREE.sRGBEncoding;tex.needsUpdate=true;
 bridgeWater4=new THREE.MeshBasicMaterial({map:tex});return bridgeWater4;
}
function pit557(z,x,q,w,h,round,look){const M=mats557(),m=new THREE.Mesh(round?geo557().disc:FXG.plane,look||M.pit);`);
 const p=' pit557(z,55,54.5,14,7);pit557(z,55,63,14,4);';
 replace(p,' const water4=bridgeWaterMat4();pit557(z,55,54.5,14,7,false,water4);pit557(z,55,63,14,4,false,water4);');
 return s;
}
