#!/usr/bin/env python3
"""Validate game payload before the Android release step; standard library only."""
import argparse
from collections import Counter
from pathlib import Path
import struct
import subprocess
import sys
import tempfile
import warnings
from zipfile import BadZipFile, ZIP_DEFLATED, ZipFile
from zlib import error as DeflateError


def verify(package_path: Path, root: Path, *, aab: bool = False, index: Path | None = None) -> int:
    label, prefix = ("AAB", "base/assets/") if aab else ("APK", "assets/")
    files = {prefix + "index.html": index or root / "index.html"}
    for path in sorted((root / "assets").rglob("*")):
        if path.is_file():
            files[prefix + path.relative_to(root).as_posix()] = path
    if len(files) < 2 or not files[prefix + "index.html"].is_file():
        raise ValueError("Beklenen index.html veya oyun varlıkları eksik.")

    with ZipFile(package_path) as package:
        entries = Counter(
            item.filename for item in package.infolist()
            if not item.is_dir() and (
                item.filename == prefix + "index.html" or item.filename.startswith(prefix + "assets/")
            )
        )
        missing = sorted(files.keys() - entries.keys())
        extra = sorted(entries.keys() - files.keys())
        duplicates = sorted(name for name, count in entries.items() if count > 1)
        if missing or extra or duplicates:
            raise ValueError(
                f"{label} içerik listesi farklı: eksik {len(missing)} {missing[:4]}; "
                f"fazla {len(extra)} {extra[:4]}; yinelenen {len(duplicates)} {duplicates[:4]}."
            )
        for name, expected in files.items():
            if package.getinfo(name).file_size != expected.stat().st_size:
                raise ValueError(f"{label} dosya boyutu farklı: {name}")
            with package.open(name) as packed, expected.open("rb") as source:
                while True:
                    block = source.read(1024 * 1024)
                    if packed.read(1024 * 1024) != block:
                        raise ValueError(f"{label} dosya içeriği farklı: {name}")
                    if not block:
                        break
    return len(files)


def self_test() -> None:
    if not __debug__:
        raise SystemExit('APK/AAB self-test requires assertions; unset PYTHONOPTIMIZE and omit -O/-OO.')
    with tempfile.TemporaryDirectory() as temp:
        base = Path(temp)
        (base / "assets").mkdir()
        game = [("assets/index.html", b"<main>new</main>"), ("assets/assets/cue.wav", b"old?no")]
        (base / "index.html").write_bytes(game[0][1])
        (base / "assets" / "cue.wav").write_bytes(game[1][1])
        apk = base / "sample.apk"
        cases = [
            (game, None),
            (game[:1], "eksik 1"),
            (game + [("assets/assets/obsolete.wav", b"old")], "fazla 1"),
            (game + [game[1]], "yinelenen 1"),
            ([game[0], ("assets/assets/Cue.wav", game[1][1])], "eksik 1"),
            ([game[0], (game[1][0], b"OLD?NO")], "içeriği farklı"),
            ([game[0], (game[1][0], b"short")], "boyutu farklı"),
            (None, "File is not a zip file"),
        ]
        for is_aab in (False, True):
            for entries, expected in cases:
                if entries is None:
                    apk.write_bytes(b"not an APK")
                else:
                    with warnings.catch_warnings():
                        warnings.filterwarnings("ignore", message="Duplicate name:.*", category=UserWarning)
                        with ZipFile(apk, "w") as archive:
                            archive.writestr("classes.dex", b"ignored")
                            for name, value in entries:
                                archive.writestr(("base/" if is_aab else "") + name, value)
                try:
                    result = verify(apk, base, aab=is_aab)
                except (ValueError, BadZipFile) as error:
                    assert expected and expected in str(error), (expected, str(error))
                else:
                    assert expected is None and result == 2, (expected, result)
        # The previous fixtures all fit in the first comparison block. Exercise
        # a nested path and a same-size mutation after two complete blocks.
        nested = base / "assets" / "sahne" / "ışık.bin"
        nested.parent.mkdir()
        payload = b"0123456789abcdef" * (128 * 1024) + b"son!"
        nested.write_bytes(payload)
        nested_member = "assets/assets/sahne/ışık.bin"
        for is_aab in (False, True):
            prefix = "base/" if is_aab else ""
            for mode in ("match", "tail", "wrong_prefix"):
                with ZipFile(apk, "w") as archive:
                    for name, value in game:
                        archive.writestr(prefix + name, value)
                    if mode != "wrong_prefix":
                        name = prefix + nested_member
                    else:
                        name = nested_member if is_aab else "base/" + nested_member
                    archive.writestr(name, payload[:-1] + b"?" if mode == "tail" else payload)
                try:
                    result = verify(apk, base, aab=is_aab)
                except ValueError as error:
                    if mode == "match":
                        raise
                    expected = "içeriği farklı" if mode == "tail" else "eksik 1"
                    assert expected in str(error) and nested_member in str(error), str(error)
                else:
                    assert mode == "match" and result == 3, (mode, result)
        # A ZIP may have a readable directory and still contain broken DEFLATE
        # data. Exercise the CLI error path without requiring a real build.
        for is_aab in (False, True):
            prefix = "base/" if is_aab else ""
            nested.unlink(missing_ok=True)
            corrupted = prefix + game[1][0]
            with ZipFile(apk, "w", compression=ZIP_DEFLATED) as archive:
                for name, value in game:
                    archive.writestr(prefix + name, value)
                offset = archive.getinfo(corrupted).header_offset
            content = bytearray(apk.read_bytes())
            name_len, extra_len = struct.unpack_from("<HH", content, offset + 26)
            start = offset + 30 + name_len + extra_len
            # The reserved block type makes this synthetic stream undecodable.
            content[start] = (content[start] & 0xf8) | 0x07
            apk.write_bytes(content)
            args = [sys.executable, __file__, str(apk), "--root", str(base)]
            if is_aab:
                args.append("--aab")
            run = subprocess.run(args, capture_output=True, text=True, check=False)
            label = "AAB" if is_aab else "APK"
            assert run.returncode == 1 and run.stderr.startswith(f"{label} yayın kontrolü:"), run.stderr
            assert "Traceback" not in run.stderr and not run.stdout, run.stderr
        print(f"{len(cases)*2 + 8} APK/AAB içerik testi geçti.")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("package", type=Path, nargs="?")
    parser.add_argument("--aab", action="store_true", help="Play paketindeki base/assets/ dizinini doğrula.")
    parser.add_argument("--root", type=Path, default=Path("."))
    parser.add_argument("--index", type=Path, help="Beklenen index.html (android/denge.mjs uygulanmış kopya).")
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args()
    if args.self_test:
        self_test()
    if args.package is None:
        if not args.self_test:
            parser.error("APK/AAB yolu veya --self-test gerekli.")
        return
    label = "AAB" if args.aab else "APK"
    try:
        count = verify(args.package, args.root, aab=args.aab, index=args.index)
    except (ValueError, OSError, BadZipFile, RuntimeError, DeflateError) as error:
        parser.exit(1, f"{label} yayın kontrolü: {error}\n")
    print(f"{label} yayın kontrolü: {count} oyun dosyası kaynakla birebir.")


if __name__ == "__main__":
    main()
