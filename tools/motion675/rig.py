"""blender -b -t 2 -P tools/motion675/rig.py -- /tmp/rig675.json"""
import bpy,sys,json
from pathlib import Path
out={}
for cls in ['sovalye','cadi']:
 bpy.ops.wm.read_factory_settings(use_empty=True)
 bpy.ops.import_scene.gltf(filepath=str(Path(__file__).resolve().parents[2]/'assets/hero'/f'{cls}.glb'))
 rig=max((o for o in bpy.context.scene.objects if o.type=='ARMATURE'),key=lambda o:len(o.data.bones))
 out[cls]={b.name:[b.parent.name if b.parent else None,round(b.length,6)] for b in rig.data.bones}
Path(sys.argv[-1]).write_text(json.dumps(out,indent=1))
