/* ROL266 · V8-07 · Düşman rolleri ve grup kompozisyonu
 Roller (YZ türünden): ön saf = melee, flank, slammer, charger, leaper, blink · arka = ranged · destek = summoner · kamikaze = exploder.
 Önce: oda paketi %65 ana tür + %35 perde havuzundan rastgele; havuz çoğunlukla ön saf olduğundan odalar tek rolden oluşuyordu
 ("hepsine vur geç"). Şimdi %35'lik ek pay %70 olasılıkla ana türün rolünden FARKLI bir rolden seçilir (havuzda varsa).
 Böylece paketlerin çoğunda ön saf + arka/destek karışımı olur: oyuncuya "önce okçuyu/şamanı indir" kararı düşer.
 Toplam düşman sayısı, nadirlik, ödül ve tohum davranışı değişmez (yalnız Math.random çekiliş sırası). Kapatma: SET.rol266=false. */
const ROL266={on:['melee','flank','slammer','charger','leaper','blink'],arka:['ranged'],destek:['summoner'],kamikaze:['exploder']};
function role266(t){const d=ENEMY[t];const ai=d&&d.ai;for(const k in ROL266)if(ROL266[k].includes(ai))return k;return 'on';}
function packPick266(mobs,mainT){if(typeof SET!=='undefined'&&SET.rol266===false)return pick(mobs);
 if(!chance(.7))return pick(mobs);const r=role266(mainT),alt=mobs.filter(t=>role266(t)!==r);return alt.length?pick(alt):pick(mobs);}
