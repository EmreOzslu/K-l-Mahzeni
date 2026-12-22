/* Zincir Bekçisi · Orta nokta gürzün; ağırlık hazırlık ve toparlanışta okunur. */
REF800.adjust('bekci',[
 // Hook: unload back, let the head resist the recoil.
 ['z_cek',[8,5,-3,-5],[-12,7,8,8]],
 // Long cast: coil away, then torso follows the anchor.
 ['z_kanca',[-10,9,6,2],[7,-10,-5,-4]],
 // Wrapped cut: compress inside and uncross after the chain passes.
 ['z_dolama',[6,12,9,-7],[-2,-13,-6,3]],
 // Low draw: lift only after the drag, not during the visual pull.
 ['z_ceken',[13,-4,-5,-6],[-10,1,3,8]],
 // Storm: less lean on the load, opposite sway after the circle.
 ['z_firtina',[-8,-7,8,1],[6,9,-10,-2]],
 // Armor: a bracing inhale followed by a deliberate shoulder set.
 ['z_zirh',[6,-6,-5,4],[9,3,3,-6]],
 // Wall: vertical load and a short controlled bounce after the strike.
 ['z_duvar',[-11,2,4,-2],[10,-2,-4,-7]],
 // Cage: two stages, draw in first, then let the stance stay low.
 ['z_kafes',[5,-8,-8,6],[11,1,5,-3]],
 // Rust: broad spiral in, abbreviated outward return.
 ['z_pas',[-5,10,11,3],[8,-8,-10,-5]],
 // Charge: chest drives over the lead leg, then checks back.
 ['z_hamle',[11,-3,4,-7],[-10,5,-3,8]]
]);
