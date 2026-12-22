"""tools/meshy.py isle'nin Blender (bpy) tarafı: Meshy GLB → oyuna hazır kahraman GLB. Doğrudan çağrılmaz."""
import bpy, bmesh, math, os
import numpy as np
from mathutils import Vector

def _sel(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
def _tris(objs): return sum(sum(len(p.vertices) - 2 for p in o.data.polygons) for o in objs)
def _wverts(objs):
    out = []
    dg = bpy.context.evaluated_depsgraph_get()
    for o in objs:
        e = o.evaluated_get(dg); me = e.to_mesh(); n = len(me.vertices); a = np.empty(n * 3, 'f'); me.vertices.foreach_get('co', a)
        a = a.reshape(-1, 3); M = np.array(o.matrix_world); a = a @ M[:3, :3].T + M[:3, 3]; out.append(a); e.to_mesh_clear()
    return np.concatenate(out) if out else np.zeros((0, 3))

def _joints(V, H):
    """A/T-pozlu insansı ağdan eklem tahmini (Blender: Z yukarı, -Y ön)."""
    J = {'pelvis': (0, 0, .53 * H), 'spine': (0, 0, .62 * H), 'chest': (0, 0, .72 * H), 'neck': (0, 0, .835 * H), 'head': (0, 0, .87 * H), 'top': (0, 0, H)}
    for s, sg in (('L', 1), ('R', -1)):
        sh = np.array((sg * .105 * H, 0, .815 * H))
        arm = V[(sg * V[:, 0] > .15 * H) & (V[:, 2] > .3 * H) & (V[:, 2] < .86 * H)]
        if len(arm):
            tip = arm[np.argmax(sg * arm[:, 0])] if np.ptp(arm[:, 0]) > .1 * H else arm[np.argmin(arm[:, 2])]
            tip = np.array(tip); wr = sh + (tip - sh) * .86; fi = tip
        else:
            wr = np.array((sg * .19 * H, 0, .52 * H)); fi = wr + np.array((0, 0, -.06 * H))
        el = (sh + wr) / 2 + np.array((0, .02 * H, 0))
        foot = V[(sg * V[:, 0] > .005 * H) & (V[:, 2] < .07 * H)]
        fx = float(np.median(foot[:, 0])) if len(foot) else sg * .06 * H
        toe_y = float(foot[:, 1].min()) if len(foot) else -.07 * H
        an = np.array((fx, .0, .05 * H)); hip = np.array((sg * .056 * H, 0, .51 * H)); kn = (hip + an) / 2 + np.array((0, -.012 * H, 0))
        J.update({'sh.' + s: sh, 'el.' + s: el, 'wr.' + s: wr, 'fi.' + s: fi, 'hip.' + s: hip, 'kn.' + s: kn, 'an.' + s: an, 'to.' + s: np.array((fx, toe_y * .9, .015 * H))})
    return {k: Vector(tuple(float(x) for x in v)) for k, v in J.items()}

BONES = lambda: [('hips', 'pelvis', 'spine', None), ('spine', 'spine', 'chest', 'hips'), ('chest', 'chest', 'neck', 'spine'), ('neck', 'neck', 'head', 'chest'), ('head', 'head', 'top', 'neck')] + \
    [b for s in 'LR' for b in (('upper_arm.' + s, 'sh.' + s, 'el.' + s, 'chest'), ('forearm.' + s, 'el.' + s, 'wr.' + s, 'upper_arm.' + s), ('hand.' + s, 'wr.' + s, 'fi.' + s, 'forearm.' + s),
                               ('thigh.' + s, 'hip.' + s, 'kn.' + s, 'hips'), ('shin.' + s, 'kn.' + s, 'an.' + s, 'thigh.' + s), ('foot.' + s, 'an.' + s, 'to.' + s, 'shin.' + s))]

def _rig(mesh, H):
    V = _wverts([mesh]); J = _joints(V, H)
    ad = bpy.data.armatures.new('Rig'); arm = bpy.data.objects.new('Rig', ad); bpy.context.collection.objects.link(arm)
    _sel(arm); bpy.ops.object.mode_set(mode='EDIT')
    for n, a, b, p in BONES():
        e = ad.edit_bones.new(n); e.head = J[a]; e.tail = J[b]
        if p: e.parent = ad.edit_bones[p]
    bpy.ops.object.mode_set(mode='OBJECT')
    # ağırlık: kemik parçasına uzaklık^-4, en yakın 3, karşı taraf uzuvları cezalı (kol-bacak/sol-sağ sızması yok)
    segs = [(n, np.array(J[a]), np.array(J[b])) for n, a, b, p in BONES()]
    me = mesh.data; n = len(me.vertices); P = np.empty(n * 3, 'f'); me.vertices.foreach_get('co', P); P = P.reshape(-1, 3)
    D = np.zeros((n, len(segs)), 'f')
    for i, (nm, A, B) in enumerate(segs):
        ab = B - A; t = np.clip(((P - A) @ ab) / max(1e-9, ab @ ab), 0, 1); q = A + t[:, None] * ab; d = np.linalg.norm(P - q, axis=1)
        if nm.endswith('.L'): d = d + (P[:, 0] < -.01 * H) * 1.0
        if nm.endswith('.R'): d = d + (P[:, 0] > .01 * H) * 1.0
        if nm.startswith(('thigh', 'shin', 'foot')): d = d + (P[:, 2] > J['pelvis'].z + .03 * H) * .5
        if nm.startswith(('upper_arm', 'forearm', 'hand')): d = d + (P[:, 2] < J['pelvis'].z - .05 * H) * .3 * (abs(P[:, 0]) < .14 * H)
        D[:, i] = d
    W = 1.0 / np.maximum(D, .004 * H) ** 4; idx = np.argsort(-W, axis=1)[:, :3]
    top = np.take_along_axis(W, idx, 1); top /= top.sum(1, keepdims=True)
    vgs = [mesh.vertex_groups.new(name=nm) for nm, _, _ in segs]
    for v in range(n):
        for k in range(3):
            if top[v, k] > .02: vgs[idx[v, k]].add([v], float(top[v, k]), 'REPLACE')
    mesh.parent = arm; md = mesh.modifiers.new('arm', 'ARMATURE'); md.object = arm
    return arm

def _idle(arm):
    _sel(arm); bpy.ops.object.mode_set(mode='POSE'); PB = arm.pose.bones
    act = bpy.data.actions.new('Idle'); arm.animation_data_create(); arm.animation_data.action = act
    for pb in PB: pb.rotation_mode = 'XYZ'
    for f in (1, 31, 61):
        br = math.sin((f - 1) / 60 * 2 * math.pi)
        for bn, r in (('chest', (1.2 * br, 0, 0)), ('spine', (.6 * br, 0, 0)), ('head', (-1.5 * br, 2 * br, 0)),
                      ('upper_arm.L', (1.2 * br, 0, 1.5 * br)), ('upper_arm.R', (1.2 * br, 0, -1.5 * br))):
            PB[bn].rotation_euler = tuple(math.radians(x) for x in r); PB[bn].keyframe_insert('rotation_euler', frame=f)
    bpy.ops.object.mode_set(mode='OBJECT')

def isle(src, sinif, tri, doku, boy, dondur, out, rigsiz=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.abspath(src))
    arms = [o for o in bpy.data.objects if o.type == 'ARMATURE']
    if rigsiz:
        for a in arms: bpy.data.objects.remove(a)
        arms = []
        for o in bpy.data.objects:
            if o.type == 'MESH':
                for m in list(o.modifiers):
                    if m.type == 'ARMATURE': o.modifiers.remove(m)
                o.vertex_groups.clear()
    meshes = [o for o in bpy.data.objects if o.type == 'MESH']
    if not meshes: raise SystemExit('ağ yok')
    t0 = _tris(meshes)
    if not arms:  # tek ağa birleştir, dönüşümleri uygula
        bpy.ops.object.select_all(action='DESELECT')
        for o in meshes:
            if o.parent: mw = o.matrix_world.copy(); o.parent = None; o.matrix_world = mw
            o.select_set(True)
        bpy.context.view_layer.objects.active = meshes[0]
        if len(meshes) > 1: bpy.ops.object.join()
        mesh = bpy.context.object; _sel(mesh); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        for o in [o for o in bpy.data.objects if o.type == 'EMPTY']: bpy.data.objects.remove(o)
        meshes = [mesh]
        V = _wverts(meshes); lo, hi = V.min(0), V.max(0); k = boy / max(1e-6, hi[2] - lo[2]); c = (lo + hi) / 2
        mesh.data.transform(__import__('mathutils').Matrix.Diagonal((k, k, k, 1)) @ __import__('mathutils').Matrix.Translation((-c[0], -c[1], -lo[2])))
        if dondur: mesh.data.transform(__import__('mathutils').Matrix.Rotation(math.radians(dondur), 4, 'Z'))
        mesh.data.update()
    # üçgen bütçesi
    tt = _tris(meshes)
    if tt > tri:
        r = tri / tt
        for o in meshes:
            _sel(o); d = o.modifiers.new('dc', 'DECIMATE'); d.ratio = r; d.use_collapse_triangulate = True
            bpy.ops.object.modifier_move_to_index(modifier='dc', index=0); bpy.ops.object.modifier_apply(modifier='dc')
    # rig
    rigged = bool(arms)
    if not rigged: arms = [_rig(meshes[0], boy)]; _idle(arms[0])
    else:  # ölçek/konum kök boş nesneyle (iskelet ve klipler bozulmaz)
        V = _wverts(meshes); lo, hi = V.min(0), V.max(0); k = boy / max(1e-6, hi[2] - lo[2]); c = (lo + hi) / 2
        root = bpy.data.objects.new('hero_' + sinif, None); bpy.context.collection.objects.link(root)
        for o in bpy.data.objects:
            if o.parent is None and o is not root: o.parent = root
        root.scale = (k, k, k); root.location = (-c[0] * k, -c[1] * k, -lo[2] * k); root.rotation_euler = (0, 0, math.radians(dondur))
    # doku
    for im in bpy.data.images:
        if im.size[0] > doku or im.size[1] > doku:
            s = doku / max(im.size); im.scale(max(1, int(im.size[0] * s)), max(1, int(im.size[1] * s)))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=out, export_format='GLB', export_apply=True, export_animations=True, export_yup=True,
                              export_image_format='WEBP', export_image_quality=82)
    clips = [a.name for a in bpy.data.actions]
    print('İŞLENDİ %s: üçgen %d→%d · köşe %d · malzeme %d · doku %s · rig %s · klip %d %s · %d KB' % (
        os.path.relpath(out), t0, _tris(meshes), sum(len(o.data.vertices) for o in meshes), len({m for o in meshes for m in o.data.materials}),
        ','.join('%dx%d' % tuple(i.size) for i in bpy.data.images if i.size[0]), 'Meshy/özgün' if rigged else 'bizim (otomatik ağırlık)', len(clips), clips[:8], os.path.getsize(out) // 1024))
