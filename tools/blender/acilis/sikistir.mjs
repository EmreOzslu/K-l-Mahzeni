/* Kişi, gemi ve şehir GLB'lerini meshopt ile küçültür (EXT_meshopt_compression + KHR_mesh_quantization).
   node sikistir.mjs <girdi klasörü> <çıktı klasörü> ; bağımlılık: @gltf-transform/{core,extensions,functions}@4, meshoptimizer (geçici klasöre kurulur, repoya girmez) */
import {createRequire} from 'node:module';import fs from 'node:fs';import path from 'node:path';
const rq=createRequire(path.join(process.cwd(),'x.js'));
const {NodeIO}=rq('@gltf-transform/core'),{ALL_EXTENSIONS,EXTMeshoptCompression}=rq('@gltf-transform/extensions'),{dedup,prune,weld,reorder,quantize}=rq('@gltf-transform/functions'),{MeshoptEncoder,MeshoptDecoder}=rq('meshoptimizer');
const [,,G,C]=process.argv;await MeshoptEncoder.ready;await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).setLogger({debug(){},info(){},warn(){},error:console.error}).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
for(const f of fs.readdirSync(G).filter(f=>f.endsWith('.glb'))){const d=await io.read(path.join(G,f));if(d.getRoot().listExtensionsUsed().some(e=>e.extensionName==='EXT_meshopt_compression')){console.log(f,'zaten sıkışık');continue;}
 const yapi=/^(gemi|kasaba|saray)\./.test(f);
 d.setLogger(io.getLogger?.()||{debug(){},info(){},warn(){},error:console.error});await d.transform(dedup({propertyTypes:["Accessor","Texture"]}),weld(),reorder({encoder:MeshoptEncoder}),/* gemi parçaları mil noktasıyla döner: yapıların konumu ve düğümü olduğu gibi kalır */quantize({pattern:yapi?/^(NORMAL|COLOR)/:/.*/,quantizePosition:14,quantizeNormal:10,quantizeTexcoord:12,quantizeColor:8,quantizeWeight:8}),prune({keepLeaves:true,keepAttributes:true}));
 d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({method:EXTMeshoptCompression.EncoderMethod.FILTER});
 const o=path.join(C,f);await io.write(o,d);console.log(f,fs.statSync(path.join(G,f)).size>>10,'->',fs.statSync(o).size>>10,'KB');}
