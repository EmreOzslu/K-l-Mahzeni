#!/usr/bin/env python3
"""Meshy → Kül Mahzeni kahraman boru hattı (tarif ve akış: docs/fikir/MESHY.md).
  python3 tools/meshy.py uret sovalye [--resim konsept.png] [--ucgen 30000]   Meshy API: (resimden ya da tariften) model → PBR doku → GLB indir
  python3 tools/meshy.py rig GOREV_ID [--boy 1.8]                             Meshy otomatik insansı rig + temel animasyonlar (yürü/koş)
  python3 tools/meshy.py kutuphane [--ara slash]                              animasyon kütüphanesi (action_id listesi)
  python3 tools/meshy.py anim RIG_GOREV_ID 12[,34,56]                         kütüphaneden klip(ler); birden çoksa tek dosyada
  python3 tools/meshy.py durum GOREV_ID [--tur text|image|rig|anim]          görev durumu (ham JSON)
  python3 tools/meshy.py isle GIRDI.glb --sinif sovalye [--ucgen 15000] [--doku 1024] [--boy 1.8] [--dondur 0]
      Blender (bpy): temizle, ölçekle (ayak y=0, yüz +Z), üçgen bütçesi, doku küçült + webp; rig yoksa bizim iskelet + ağırlık,
      animasyon yoksa rölanti → assets/hero/<sinif>.glb . Çıktı: üçgen, köşe, malzeme, boyut, klip listesi.
Anahtar: MESHY_API_KEY ortam değişkeni; yoksa ağ vekili (oturum ayarlarındaki gizli anahtar) Authorization başlığını kendisi ekler.
Ağ: api.meshy.ai ve assets.meshy.ai izinli olmalı. bpy: KM_BPY=python yolu (varsayılan ~/.kmbpy/bin/python; kurulum MESHY.md).
Not: alanlar docs.meshy.ai ile doğrulandı (2026-12-11): text-to-3d v2 tek çağrı (prompt ≤ 800, texture_model, pose_mode), image-to-3d v1
(data URI olur), rigging v1 (result.rigged_character_glb_url, basic_animations.walking_glb_url…), animations v1 (action_id / action_ids,
result.animation_glb_url). URL'ler yine de yanıtta özyinelemeli aranır. API ücretsiz planda 402 döner: ücretli plan gerekir."""
import os, sys, json, time, base64, subprocess, urllib.request, urllib.error
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = os.environ.get('MESHY_API', 'https://api.meshy.ai')
OUT = os.path.join(ROOT, 'qa_out', 'meshy')
EP = {  # tür: (oluştur, durum) yolları
    'text': ('/openapi/v2/text-to-3d', '/openapi/v2/text-to-3d/{id}'),
    'image': ('/openapi/v1/image-to-3d', '/openapi/v1/image-to-3d/{id}'),
    'rig': ('/openapi/v1/rigging', '/openapi/v1/rigging/{id}'),
    'anim': ('/openapi/v1/animations', '/openapi/v1/animations/{id}'),
}
# ------------------------------------------------------------ tarifler (MESHY.md ile aynı) ------------------------------------------------------------
NEG = ('cartoon, chibi, stylized, toy, cute, big head, low detail, blurry texture, weapon in hands, shield, cape covering arms, '
       'merged fingers, fused legs, floating parts, base, pedestal, text, logo')
TARIF = {
    'sovalye': {
        'prompt': ('Grim dark-fantasy ash knight, realistic proportions, full body A-pose, empty open hands. Blackened battle-worn plate armor '
                   'with ash-grey patina, dents and soot; faint ember-orange glow inside cracks of the breastplate. Riveted chainmail at joints, '
                   'layered pauldrons, brass rim trims, leather straps. Tattered deep blood-red tabard to the knees. Closed great helm, narrow eye '
                   'slit, short red horsehair crest. Diablo IV, Path of Exile style.'),
        'texture': ('blackened steel with ash grey patina, soot, scratches, worn brass trims, dark oiled leather, deep blood red wool tabard '
                    'with frayed hem, faint ember orange glow in breastplate cracks'),
    },
}
def tarif(sinif):
    if sinif not in TARIF: sys.exit('tarif yok: ' + sinif + ' (MESHY.md ve TARIF tablosu)')
    return TARIF[sinif]
# ------------------------------------------------------------ HTTP ------------------------------------------------------------
def req(method, path, body=None):
    key = os.environ.get('MESHY_API_KEY', 'vekil-ekler')
    r = urllib.request.Request(API + path, method=method, data=json.dumps(body).encode() if body is not None else None,
                               headers={'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(r, timeout=60) as f: return json.loads(f.read() or b'{}')
    except urllib.error.HTTPError as e:
        sys.exit('Meshy %s %s → %d %s' % (method, path, e.code, e.read()[:400].decode('utf8', 'replace')))
def bekle(tur, gid, adim=10):
    while True:
        j = req('GET', EP[tur][1].format(id=gid)); st = j.get('status'); print('  %s %s %s%%' % (tur, st, j.get('progress', '?')), flush=True)
        if st in ('SUCCEEDED', 'FAILED', 'CANCELED', 'EXPIRED'):
            if st != 'SUCCEEDED': sys.exit(json.dumps(j)[:800])
            return j
        time.sleep(adim)
def urller(j, yol=''):
    """yanıttaki GLB adreslerini bul (alan adından bağımsız)"""
    out = []
    if isinstance(j, dict):
        for k, v in j.items(): out += urller(v, yol + '.' + k)
    elif isinstance(j, list):
        for i, v in enumerate(j): out += urller(v, yol + '[%d]' % i)
    elif isinstance(j, str) and j.startswith('http') and ('.glb' in j.split('?')[0] or yol.lower().endswith('glb') or 'glb' in yol.lower()):
        out.append((yol, j))
    return out
def indir(url, ad):
    os.makedirs(OUT, exist_ok=True); p = os.path.join(OUT, ad)
    with urllib.request.urlopen(url, timeout=300) as f, open(p, 'wb') as o: o.write(f.read())
    print('  indirildi', os.path.relpath(p, ROOT), os.path.getsize(p) // 1024, 'KB'); return p
def cmd_uret(a):
    t = tarif(a.sinif); pc = a.ucgen
    if a.resim:
        mime = 'image/png' if a.resim.lower().endswith('png') else 'image/jpeg'
        uri = 'data:%s;base64,%s' % (mime, base64.b64encode(open(a.resim, 'rb').read()).decode())
        g = req('POST', EP['image'][0], {'image_url': uri, 'ai_model': a.model, 'topology': 'triangle', 'target_polycount': pc, 'should_remesh': True,
                                         'should_texture': True, 'texture_model': 'meshy-7', 'enable_pbr': True, 'pose_mode': 'a-pose', 'texture_prompt': t['texture']})
        gid = g.get('result'); print('resim→3D görevi', gid); j = bekle('image', gid); tur = 'image'
    else:
        g = req('POST', EP['text'][0], {'prompt': (t['prompt'] + ' Avoid: ' + NEG)[:800], 'ai_model': a.model, 'should_texture': True, 'texture_model': 'meshy-7',
                                        'enable_pbr': True, 'texture_prompt': t['texture'], 'topology': 'triangle', 'target_polycount': pc, 'should_remesh': True, 'pose_mode': 'a-pose'})
        gid = g.get('result'); print('tariften 3D görevi (tek çağrı)', gid); j = bekle('text', gid); tur = 'text'
    json.dump(j, open(os.path.join(OUT if os.makedirs(OUT, exist_ok=True) is None else OUT, '%s_%s.json' % (a.sinif, gid)), 'w'), indent=1)
    u = urller(j); print('\n'.join('  %s %s' % (k, v[:90]) for k, v in u))
    if u: indir(u[0][1], '%s_ham.glb' % a.sinif)
    print('sonraki: python3 tools/meshy.py rig %s   (ya da doğrudan: tools/meshy.py isle qa_out/meshy/%s_ham.glb --sinif %s)' % (gid, a.sinif, a.sinif))
def cmd_rig(a):
    body = {'height_meters': a.boy}
    body['model_url' if a.gorev.startswith('http') else 'input_task_id'] = a.gorev
    g = req('POST', EP['rig'][0], body); gid = g.get('result'); print('rig görevi', gid); j = bekle('rig', gid)
    json.dump(j, open(os.path.join(OUT, 'rig_%s.json' % gid), 'w'), indent=1)
    for k, v in urller(j): indir(v, 'rig_%s_%s.glb' % (gid[:8], k.strip('.').replace('.', '_')[-40:]))
def cmd_kutuphane(a):
    j = req('GET', '/openapi/v1/animations/library'); L = j if isinstance(j, list) else j.get('result', j.get('data', j))
    for x in (L if isinstance(L, list) else []):
        if not a.ara or a.ara.lower() in json.dumps(x).lower(): print(x.get('action_id', x.get('id')), x.get('name'), x.get('category', ''), x.get('sub_category', ''))
    if not isinstance(L, list): print(json.dumps(j, indent=1)[:3000])
def cmd_anim(a):
    ids = [int(x) for x in a.eylem.split(',')]
    body = {'rig_task_id': a.rig}; body.update({'action_id': ids[0]} if len(ids) == 1 else {'action_ids': ids})
    g = req('POST', EP['anim'][0], body); gid = g.get('result'); j = bekle('anim', gid)
    for k, v in urller(j): indir(v, 'anim_%s_%s.glb' % (a.eylem, k.strip('.').replace('.', '_')[-30:]))
def cmd_durum(a):
    print(json.dumps(req('GET', EP[a.tur][1].format(id=a.gorev)), indent=1)[:4000])
# ------------------------------------------------------------ Blender işleme ------------------------------------------------------------
def bpy_python():
    try:
        import bpy  # noqa
        return None
    except ImportError:
        p = os.environ.get('KM_BPY') or os.path.expanduser('~/.kmbpy/bin/python')
        if not os.path.exists(p): sys.exit('bpy yok: python3 -m venv ~/.kmbpy && ~/.kmbpy/bin/pip install bpy==5.3.1  (ya da KM_BPY=...)')
        return p
def cmd_isle(a):
    py = bpy_python()
    if py: sys.exit(subprocess.call([py, os.path.abspath(__file__)] + sys.argv[1:]))
    import isle_bpy
    isle_bpy.isle(a.girdi, a.sinif, a.ucgen, a.doku, a.boy, a.dondur, a.cikti or os.path.join(ROOT, 'assets', 'hero', a.sinif + '.glb'), a.rigsiz)
def main():
    import argparse
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); s = ap.add_subparsers(dest='k', required=True)
    p = s.add_parser('uret'); p.add_argument('sinif'); p.add_argument('--resim'); p.add_argument('--ucgen', type=int, default=30000); p.add_argument('--model', default='latest')
    p = s.add_parser('rig'); p.add_argument('gorev'); p.add_argument('--boy', type=float, default=1.8)
    p = s.add_parser('anim'); p.add_argument('rig'); p.add_argument('eylem')
    p = s.add_parser('kutuphane'); p.add_argument('--ara', default='')
    p = s.add_parser('durum'); p.add_argument('gorev'); p.add_argument('--tur', default='text', choices=list(EP))
    p = s.add_parser('isle'); p.add_argument('girdi'); p.add_argument('--sinif', required=True); p.add_argument('--ucgen', type=int, default=15000)
    p.add_argument('--doku', type=int, default=1024); p.add_argument('--boy', type=float, default=1.8); p.add_argument('--dondur', type=float, default=0)
    p.add_argument('--cikti'); p.add_argument('--rigsiz', action='store_true', help='mevcut iskeleti yok say, bizimkini kur')
    a = ap.parse_args(); {'uret': cmd_uret, 'rig': cmd_rig, 'anim': cmd_anim, 'kutuphane': cmd_kutuphane, 'durum': cmd_durum, 'isle': cmd_isle}[a.k](a)
if __name__ == '__main__': main()
