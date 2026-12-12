/* ================= GÖMÜLÜ SES: ek darbe ve arayüz efektleri (base64 mp3; web derlemesinde assets/snd/) ================= */
const ELSFX2={"el2_bossin":"@assets/snd/802cfce16f9ce826.mp3","el2_bwipe":"@assets/snd/bd6f9b58b679d459.mp3","el2_craftfail":"@assets/snd/b8dbf22996cda49e.mp3","el2_craftok":"@assets/snd/39f63c858238fc62.mp3","el2_crystal":"@assets/snd/4e543074ccfe2a65.mp3","el2_detonate":"@assets/snd/bf96987199043bed.mp3","el2_seal":"@assets/snd/de576d9d09c1c415.mp3","el2_storm":"@assets/snd/44e57ea99ba3d483.mp3"};
for(const k in ELSFX2)SMPB64[k]=[ELSFX2[k]];
/* yeni ses anahtarları: boss odası, fırtına, kristal, tezgâh, patlatma */
{const S=(key,n,v)=>{LAYER[key]=[[n,v]];if(typeof REPL!=='undefined'&&REPL.add)REPL.add(key);};
 S('b_seal','el2_seal',1);S('b_in','el2_bossin',1);S('b_wipe','el2_bwipe',.7);S('s1_storm','el2_storm',.8);S('crystal','el2_crystal',.6);S('craft_ok','el2_craftok',.8);S('craft_fail','el2_craftfail',.75);S('detonate','el2_detonate',.85);}
