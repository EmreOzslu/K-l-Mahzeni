/* 441 · Beceri hareketleri, özgün: Kül Şövalyesi ve Fırtına Cadısı için elle yazılmış üst gövde eğrileri.
   Emre: "telif olmayacak şekilde özgün yorumlar istiyorum ... esinlenme seviyesinde her noktada".
   Hiçbir hareket yakalama kaydından veri, eğri ya da türev yok; anahtarlar burada, elle tasarlandı.
   Esin yalnız tür sezgisi: ağır silahta kurulma, boşalma ve ağırlığın ardından gelişi; büyüde toplanma,
   salma ve çağrı. Her hareket dört evreli: kurulma, tutuş, boşalma (taşma), yerine oturma.
   Bacak, kalça ve kök değişmez: atölyenin ACCAD (CC BY 3.0) ve 100STYLE (CC BY 4.0) kayıtlarında ve oyunun
   saldırı yayında kalır. 435'in beceri anındaki genel gövde toplanmasının yerine beceri türüne göre hareket seçer.
   Satır: [u, gövde[eğil,dön,yana], sağ kol[eğil,dön,aç,dirsek], sol kol[...], baş[...]] derece, 434'ün actStudy ölçekleri.
   Cadıda element karakteri: ateş hızlı ve geniş, buz yavaş kurulup keskin biter, şimşek kısa ve sert.
   Yeni ışık yok, kare başına ayırma yok. Kapatma: SET.ozgun441=false */
const OZGUN441={
 rows:{
  // Kül Şövalyesi
  savurus:[ // ağır yarma: göğüs geriye kurulur, bir an asılı kalır, karşıya boşalır, ağırlık öne düşer
   [.16,[-5,18,5],[-10,6,0,22],[4,8,-6,12],[3,-9,0]],
   [.3,[-7,24,6],[-14,9,-4,30],[6,10,-8,16],[4,-13,1]],
   [.42,[9,2,-2],[6,-6,-10,10],[-6,-2,4,8],[-2,-4,-2]],
   [.54,[18,-30,-7],[16,-16,-14,-6],[-10,-12,10,4],[-7,12,-3]],
   [.7,[14,-24,-5],[11,-12,-10,0],[-7,-9,7,6],[-5,10,-2]],
   [.86,[5,-8,-2],[4,-4,-3,4],[-2,-3,2,3],[-2,3,0]]
  ],
  itis:[ // omuz hücumu: alçalır, kalkan omzu öne kilitlenir, baş yukarıda kalır
   [.18,[8,-10,0],[0,0,0,10],[-8,-6,4,24],[-6,6,0]],
   [.36,[20,-16,-3],[6,4,-2,16],[-22,-10,8,38],[-14,10,0]],
   [.55,[24,-12,-4],[8,4,-3,18],[-26,-8,10,40],[-16,8,0]],
   [.78,[10,-4,-1],[3,1,0,8],[-10,-3,4,16],[-7,3,0]]
  ],
  nara:[ // göğüs açılır, kollar dışa ve yukarı, sonra tüm gövde öne çöker
   [.15,[6,0,0],[4,0,6,14],[4,0,-6,14],[6,0,0]],
   [.34,[-14,0,0],[-22,4,-30,-6],[-22,-4,30,-6],[-16,0,0]],
   [.52,[-16,3,2],[-26,6,-36,-8],[-26,-6,36,-8],[-20,2,1]],
   [.68,[14,0,0],[8,0,-12,20],[8,0,12,20],[10,0,0]],
   [.84,[6,0,0],[3,0,-4,8],[3,0,4,8],[4,0,0]]
  ],
  // Fırtına Cadısı
  firlatma:[ // sağ omuz geriye kurulur, el ileri savrulur, sol el dengeye çekilir
   [.2,[-4,-16,3],[12,-8,4,38],[-6,6,-4,10],[2,10,0]],
   [.36,[-6,-22,4],[16,-10,6,46],[-8,8,-6,14],[3,14,1]],
   [.5,[8,14,-3],[-26,10,-6,-8],[10,-4,4,22],[-3,-8,0]],
   [.66,[10,20,-4],[-30,12,-8,-12],[12,-6,6,24],[-4,-12,-1]],
   [.84,[3,6,-1],[-8,3,-2,-2],[4,-2,2,8],[-1,-4,0]]
  ],
  cagri:[ // önce içe toplanır (eller göğse), sonra gövde kavislenip kollar göğe açılır, sonunda aşağı salar
   [.18,[10,0,0],[-6,-10,8,48],[-6,10,-8,48],[8,0,0]],
   [.34,[12,0,0],[-8,-12,10,58],[-8,12,-10,58],[10,0,0]],
   [.52,[-15,0,2],[-30,6,-34,12],[-30,-6,34,12],[-18,0,0]],
   [.66,[-17,0,2],[-34,8,-38,10],[-34,-8,38,10],[-20,0,0]],
   [.8,[9,0,0],[6,0,-10,18],[6,0,10,18],[6,0,0]]
  ],
  muhur:[ // sol el göğüste mühür tutar, sağ el yatay bir yay çizer, baş yaya eğilir
   [.18,[-3,10,0],[-8,18,-6,26],[-10,-6,6,62],[0,6,4]],
   [.38,[-5,14,2],[-14,24,-10,20],[-12,-8,8,70],[-2,10,6]],
   [.6,[2,-14,-2],[-14,-22,-12,14],[-12,-6,8,68],[1,-10,-5]],
   [.82,[1,-5,-1],[-5,-8,-4,8],[-5,-2,3,30],[0,-4,-2]]
  ]
 },
 dur:{savurus:.62,itis:.48,nara:.85,firlatma:.5,cagri:.8,muhur:.65},
 // cadı elementi: [süre çarpanı, genlik]
 el:{fire:[.9,1.1],cold:[1.15,.92],light:[.8,1.05]},
 scaled:{},
 on(){return SET.ozgun441!==false;},
 pick(cls,sk){
  const a=sk?.a;
  if(cls==='sovalye')return a==='dash'?'itis':(a==='buff'||a==='totem'||a==='circle')?'nara':(a==='leap'||a==='whirl')?null:'savurus';
  return (a==='proj'||a==='chain'||a==='cone')?'firlatma':(a==='circle'||a==='rain'||a==='ground'||a==='orbit'||a==='totem')?'cagri':(a==='buff'||a==='wall')?'muhur':null;
 },
 row(k,g){
  const id=k+'_'+g;if(this.scaled[id])return this.scaled[id];
  const m=v=>v*g;
  return this.scaled[id]=this.rows[k].map(r=>[r[0],r[1].map(m),r[2].map(m),r[3].map(m),r[4].map(m)]);
 }
};
{const before441=BECERI435.cast;BECERI435.cast=function(idx){
 const t=this.t0,out=before441.apply(this,arguments);
 try{
  if(this.t0!==t&&this.row&&OZGUN441.on()&&!LOW){
   const O=OZGUN441,cls=P.cls,sk=SKILLS[P.load?.[idx]],k=O.pick(cls,sk);
   if(k){
    const e=cls==='cadi'&&O.el[sk.el]||[1,1];
    this.row=O.row(k,e[1]);this.dur=O.dur[k]*e[0];O.last=k;
   }
  }
 }catch(e){}
 return out;
};}
