#!/usr/bin/env python3
"""Blender background import/export reproducibility probe; only an existing supplied GLB."""
import argparse,hashlib,json,sys
from pathlib import Path
import bpy

def main():
    args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--input',type=Path,required=True);p.add_argument('--output',type=Path,required=True);p.add_argument('--root',type=Path,required=True)
    a=p.parse_args(args);src=a.input.resolve();out=a.output.resolve();root=a.root.resolve()
    if not src.is_relative_to(root/'assets') or src.suffix!='.glb' or not src.is_file() or out.is_relative_to(root) or out.exists() or out.suffix!='.glb':
        raise ValueError('input must be existing local asset; output new independent GLB')
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(src))
    meshes=[o for o in bpy.context.scene.objects if o.type=='MESH'];arms=[o for o in bpy.context.scene.objects if o.type=='ARMATURE']
    if not meshes:raise ValueError('no original mesh imported')
    bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB',export_apply=False,export_normals=True,export_skins=True,export_animations=True)
    result={'source':src.relative_to(root).as_posix(),'output':str(out),'blender':bpy.app.version_string,'meshes':len(meshes),
            'armatures':len(arms),'bones':sum(len(o.data.bones) for o in arms),'vertices':sum(len(o.data.vertices) for o in meshes),
            'bytes':out.stat().st_size,'sha256':hashlib.sha256(out.read_bytes()).hexdigest(),
            'scope':'Two independent exports may match each other; candidate still must match original rig and same-pose pixels.'}
    print('ASH_EXPORT_EVIDENCE '+json.dumps(result),flush=True)
if __name__=='__main__':main()
