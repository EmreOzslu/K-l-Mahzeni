#!/usr/bin/env python3
"""Content-addressed, isolated generated-build cache; never deploys or edits checkout."""
from pathlib import Path
import argparse, hashlib, json, os, shutil, subprocess, sys, tempfile

ROOT = Path(__file__).resolve().parents[2]
SCHEMA = 1
DIRS = ("src", "vendor", "assets")
FILES = ("tools/build.py", "tools/srcmap.py", "tools/jet/build_once.py")
OUTPUT_FILES = ("index.html", "editor/index.html", "editor/manifest.webmanifest",
                "docs/oto/CHANGELOG.md", "docs/oto/MODULES.md", "assets/varlik/katalog.json")
OUTPUT_DIRS = ("assets/snd", "assets/ui/gomulu")

def sha(path):
    with path.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()

def manifest(root, dirs=(), files=()):
    result = {}
    def record(path):
        if path.is_symlink() or not path.is_file():
            raise ValueError(f"Not a regular file: {path}")
        result[path.relative_to(root).as_posix()] = sha(path)
    for rel in dirs:
        folder = root / rel
        if folder.is_symlink():
            raise ValueError(f"Symlink: {folder}")
        if not folder.is_dir():
            continue
        for d, children, names in os.walk(folder):
            p = Path(d)
            if any((p / child).is_symlink() for child in children):
                raise ValueError(f"Symlink directory: {p}")
            for name in names:
                record(p / name)
    for rel in files:
        record(root / rel)
    return dict(sorted(result.items()))

def input_manifest(root):
    for d in DIRS:
        if not (root / d).is_dir():
            raise ValueError(f"Missing input: {d}")
    return manifest(root, DIRS, FILES)

def key(inputs):
    node = subprocess.check_output(["node", "--version"], text=True).strip()
    data = [SCHEMA, sys.version, node, inputs]
    return hashlib.sha256(json.dumps(data, sort_keys=True).encode()).hexdigest()

def copy_paths(src, dst, paths):
    for rel in paths:
        a, b = src / rel, dst / rel
        b.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(a, b)

def receipt(entry, fingerprint):
    if entry.is_symlink() or not entry.is_dir() or set(p.name for p in entry.iterdir()) != {"receipt.json", "artifact"}:
        raise ValueError("Unexpected cache entry structure")
    if (entry / "receipt.json").is_symlink() or (entry / "artifact").is_symlink():
        raise ValueError("Symlink cache entry")
    receipt = json.loads((entry / "receipt.json").read_text())
    if receipt.get("schema") != SCHEMA or receipt.get("key") != fingerprint:
        raise ValueError("Receipt does not match current inputs")
    actual = manifest(entry, ("artifact",))
    expected = {"artifact/" + k: v for k, v in receipt["files"].items()}
    if actual != expected or not set(OUTPUT_FILES).issubset(receipt["files"]):
        raise ValueError("Artifact hash/list mismatch; refusing reuse")
    return receipt

def build_once(root, cache):
    inputs = input_manifest(root)
    fingerprint = key(inputs)
    entry = cache / fingerprint
    if entry.exists() or entry.is_symlink():
        verified = receipt(entry, fingerprint)
        if input_manifest(root) != inputs:
            raise ValueError("Inputs changed while verifying cache")
        print(f"HIT {fingerprint}", file=sys.stderr)
        return entry, verified
    cache.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".building-", dir=cache) as t:
        work = Path(t) / "work"
        copy_paths(root, work, inputs)
        if input_manifest(work) != inputs or input_manifest(root) != inputs:
            raise ValueError("Inputs changed while snapshotting")
        (work / "docs/oto").mkdir(parents=True)
        subprocess.run([sys.executable, "tools/build.py", "--check"], cwd=work, check=True, stdout=sys.stderr)
        outputs = manifest(work, OUTPUT_DIRS, OUTPUT_FILES)
        if input_manifest(root) != inputs:
            raise ValueError("Inputs changed during build")
        staged = Path(t) / "entry"
        copy_paths(work, staged / "artifact", outputs)
        data = {"schema": SCHEMA, "key": fingerprint, "files": outputs}
        (staged / "receipt.json").write_text(json.dumps(data, sort_keys=True, indent=2) + "\n")
        receipt(staged, fingerprint)
        try:
            staged.rename(entry)
        except OSError:
            if not entry.exists():
                raise
        verified = receipt(entry, fingerprint)
        print(f"MISS {fingerprint}", file=sys.stderr)
        return entry, verified

def promote(root, cache, destination):
    inputs = input_manifest(root)
    fingerprint = key(inputs)
    entry = cache / fingerprint
    data = receipt(entry, fingerprint)  # never builds on promotion
    if destination.exists() or destination.is_symlink():
        raise ValueError("Promotion destination must not exist")
    destination.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix=".promoting-", dir=destination.parent) as t:
        stage = Path(t) / "artifact"
        copy_paths(entry / "artifact", stage, data["files"])
        if manifest(Path(t), ("artifact",)) != {"artifact/" + k: v for k, v in data["files"].items()}:
            raise ValueError("Promoted copy mismatch")
        if input_manifest(root) != inputs:
            raise ValueError("Inputs changed before promotion")
        if destination.exists() or destination.is_symlink():
            raise ValueError("Promotion destination appeared")
        stage.rename(destination)
    print(f"PROMOTED {fingerprint}: {destination}")

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--cache", type=Path, required=True, help="external cache directory")
    sub = p.add_subparsers(dest="command", required=True)
    sub.add_parser("build")
    sub.add_parser("verify")
    promote_p = sub.add_parser("promote")
    promote_p.add_argument("destination", type=Path)
    a = p.parse_args()
    cache = a.cache.resolve()
    if cache.is_relative_to(ROOT):
        p.error("Cache must be outside checkout")
    if a.command == "build":
        entry, _ = build_once(ROOT, cache)
        print(entry)
    elif a.command == "verify":
        initial = input_manifest(ROOT)
        fingerprint = key(initial)
        data = receipt(cache / fingerprint, fingerprint)
        if input_manifest(ROOT) != initial:
            raise ValueError("Inputs changed while verifying")
        print(f"VERIFIED {fingerprint}: {len(data['files'])} files")
    else:
        dest = a.destination.absolute()
        if dest.resolve().is_relative_to(ROOT):
            p.error("Promotion must be outside checkout")
        promote(ROOT, cache, dest)

if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError, subprocess.SubprocessError) as exc:
        sys.exit(f"ERROR: {exc}")
