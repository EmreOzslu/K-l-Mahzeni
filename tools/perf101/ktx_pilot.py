#!/usr/bin/env python3
"""Compare selected tracked WebP textures to KTX2 without changing the game."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import subprocess

import numpy as np
from PIL import Image

CASES = {
    "floor": ("tex/monastery_stone_floor_diff.webp", "srgb"),
    "normal": ("tex/monastery_stone_floor_nor.webp", "linear"),
    "rough": ("tex/monastery_stone_floor_rough.webp", "linear"),
    "leather": ("tex/brown_leather_diff.webp", "srgb"),
    "alpha": ("fx13/blood_0.webp", "srgb"),
}
OPTIONS = {
    "etc1s": ["--qlevel", "255", "--clevel", "2"],
    "uastc": ["--uastc_quality", "2", "--zcmp", "18"],
}


def run(*command):
    try:
        subprocess.run(command, check=True, capture_output=True, text=True)
    except subprocess.CalledProcessError as err:
        raise RuntimeError(err.stderr.strip() or str(err)) from err


def read_rgba(p):
    with Image.open(p) as image:
        return np.asarray(image.convert("RGBA"), dtype=np.float32)


def compare(original, candidate, is_normal):
    if original.shape != candidate.shape:
        raise ValueError(f"image dimensions differ: {original.shape} vs {candidate.shape}")
    diff = candidate - original
    visible = original[:, :, 3] >= 16
    rgb = diff[:, :, :3][visible]
    result = dict(rgb_rms=float(np.sqrt(np.mean(rgb**2))),
                  rgb_p95_abs=float(np.percentile(np.abs(rgb), 95)),
                  alpha_rms=float(np.sqrt(np.mean(diff[:, :, 3]**2))))
    if is_normal:
        x, y = original[:, :, :3]/127.5-1, candidate[:, :, :3]/127.5-1
        den = np.maximum(1e-9, np.linalg.norm(x, axis=-1)*np.linalg.norm(y, axis=-1))
        dots = np.clip(np.sum(x*y, axis=-1)/den, -1, 1)
        result["normal_p95_degrees"] = float(np.percentile(np.degrees(np.arccos(dots)), 95))
    return result


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[2])
    ap.add_argument("--toktx", type=Path, required=True)
    ap.add_argument("--ktx", type=Path, required=True)
    ap.add_argument("--out", type=Path, required=True, help="new local directory outside repo")
    a = ap.parse_args()
    root, out = a.root.resolve(), a.out.resolve()
    if out.is_relative_to(root):
        ap.error("--out must be outside the game checkout")
    out.mkdir()
    src = {}
    for key, (rel, _) in CASES.items():
        webp = root/"assets"/rel
        src[key] = (webp.stat().st_size, read_rgba(webp))
        with Image.open(webp) as img:
            img.save(out/f"{key}.png")

    def test(item):
        key, codec, mip = item
        base, space = CASES[key]
        ktx = out/f"{key}-{codec}{'-mips' if mip else ''}.ktx2"
        png = ktx.with_suffix(".png")
        run(a.toktx.resolve(), "--threads", "2", "--assign_oetf", space, "--encode", codec,
            *OPTIONS[codec], *(["--genmipmap"] if mip else []), ktx, out/f"{key}.png")
        run(a.ktx.resolve(), "validate", ktx)
        run(a.ktx.resolve(), "extract", "--transcode", "rgba8", ktx, png)
        size, rgba = src[key]
        metrics = compare(rgba, read_rgba(png), key == "normal")
        return dict(asset=base, encoding=codec, mipmaps=mip, webp=size, ktx2=ktx.stat().st_size, **metrics)

    jobs = [(key, codec, mip) for key in CASES for codec in OPTIONS for mip in (False, True)]
    with ThreadPoolExecutor(3) as pool:
        for row in pool.map(test, jobs):
            print(json.dumps(row), flush=True)


if __name__ == "__main__":
    main()
