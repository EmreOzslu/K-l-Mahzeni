/* ================= Atölye bağımsız sayfa (editor/index.html) için oyun yerine geçen ince katman =================
 Editör kodu (73_atolye) ve varlık kayıt defteri (72_varlik) oyunla aynı dosyalardır; burada oyunun yalnız gereken globalleri durur.
 Sınıf ve bölüm adları derlemede oyun kaynağından çekilir. ================= */
const KM_EDITOR=1;var SET={};let MODE='atolye';let P=null;const ASSET_BASE='../assets/';const BASES={weapon:[]};
const ACTS=/*ACTS*/;const CLASSES=/*CLASSES*/;
function setWeapon(){}function weaponMesh(){return new THREE.Group();}function decorate(){}function propMesh(){return new THREE.Group();}function spawnEnemy(){}function buildRig(){return null;}function hash2(){return 0;}function cellAt(){return 1;}function hstr(){return 0;}
function render(){}function setHTML(){return '';}function msg(){}function closePanel(){}

window.__ev=function(s){return eval(s);};
