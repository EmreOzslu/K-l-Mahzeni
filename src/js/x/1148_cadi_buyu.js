/* 1148 · Fırtına Cadısı'nın tam vücut büyü ve silah hareketleri (Emre, 26 Ara: "her biri epic, çok güçlü hissettirsin").
   Kaynak: tools/cadi_buyu/klipler.js → node tools/sovalye_vurus/pisir.cjs --cadi → assets/hareket/cadi1148.bin. Hareketler elde yazıldı.
   Oynatıcı 997'dir; burada yalnız cadının paketi var. Hasar, menzil, bekleme ve mana değişmez. Kapatma: SET.cadi1148=false */
// <1148-dizin>
const VURUS1148_BIN={"url":"assets/hareket/cadi1148.bin","v":"a4f1b3fa58","bytes":367546};
const VURUS1148_IDX=[["staff_0",1,0.26,43,0,0,1],["staff_1",1.05,0.26,48,4257,0,1],["staff_2",1.45,0.28,63,9009,0,1],["lstaff_0",1.35,0.26,49,15246,0,1],["lstaff_1",1.75,0.26,76,20097,0,1],["wand_0",0.95,0.26,42,27621,0,0],["wand_1",0.95,0.26,52,31779,0,0],["wand_2",1.35,0.27,52,36927,0,0],["twand_0",0.7,0.22,24,42075,1,0],["twand_1",0.7,0.22,26,44619,1,0],["twand_2",1.2,0.27,39,47375,1,0],["orb_0",1.05,0.26,40,51509,0,2],["orb_1",1.1,0.26,42,55469,0,2],["orb_2",1.55,0.3,57,59627,0,2],["tome_0",1.05,0.26,54,65270,0,2],["tome_1",1.05,0.26,32,70616,0,2],["tome_2",1.45,0.28,44,73784,0,2],["scepter_0",1.25,0.32,42,78140,0,0],["scepter_1",1.75,0.34,44,82298,0,0],["athame_0",0.8,0.22,38,86654,0,0],["athame_1",0.8,0.22,41,90416,0,0],["athame_2",0.9,0.23,42,94475,0,0],["athame_3",1.45,0.27,72,98633,0,0],["c_atestopu",1.25,0.27,49,105761,0,0],["c_buzhalka",1.35,0.28,48,110612,0,0],["c_zincir",1.3,0.26,56,115364,0,0],["c_buzmizrak",1.3,0.27,45,120908,0,0],["c_alevduvar",1.45,0.4,50,125363,0,0],["c_isin",1.15,0.14,35,130313,0,0],["c_kar",2,0.5,39,133778,0,0],["c_yorunge",1.55,0.42,74,137639,0,0],["c_goktasi",2.1,0.95,53,144965,0,0],["c_ejder",1.7,0.26,45,150212,0,0],["c_buzkalkan",1.5,0.36,27,154667,0,0],["c_tesla",1.75,0.5,67,157340,0,0],["c_yildirim",2,0.5,66,163973,0,0],["c_atesyag",1.9,0.5,72,170507,0,0],["c_sifir",2.1,0.32,62,177635,0,0]];
// </1148-dizin>
VURUS997.SINIF.cadi=VURUS997.paket(VURUS1148_BIN,VURUS1148_IDX,{
 /* silahın kombo adımı → klip */
 ADIM:{twand:[0,1,0,1,0,2],orb:[0,1,0,2]},
 /* Büyü anında başlayan, etkisi sonra gelen beceriler: hareketin ağırlığı etkinin yere indiği ana biner (göktaşı .9 sn, yıldırım .3 sn) */
 SAAT:{scepter_0:.31,scepter_1:.32,c_alevduvar:.17,c_isin:.06,c_kar:.3,c_yorunge:.22,c_goktasi:.9,c_buzkalkan:.18,c_tesla:.24,c_yildirim:.3,c_atesyag:.3}
});
