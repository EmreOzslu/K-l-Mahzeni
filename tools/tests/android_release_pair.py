#!/usr/bin/env python3
"""Offline paired APK/AAB preflight, independent of GitHub release or credentials."""
import argparse
import hashlib
import json
import re
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import BadZipFile, ZipFile
from android_apk_assets import verify


def preflight(apk, aab, root, commit):
    if not re.fullmatch(r"[0-9a-f]{40}", commit):
        raise ValueError("Tam kaynak commit kimliği gerekli.")
    if apk.samefile(aab):
        raise ValueError("APK ve AAB ayrı dosya olmalı.")
    before = [p.stat() for p in (apk, aab)]
    count_a = verify(apk, root)
    count_b = verify(aab, root, aab=True)
    if count_a != count_b:
        raise ValueError("Paketler aynı oyun dosyası sayısını taşımıyor.")
    result = {"source_commit": commit, "game_files": count_a, "artifacts": {}}
    for kind, file, prior in zip(("apk", "aab"), (apk, aab), before):
        with ZipFile(file) as archive:
            corrupt = archive.testzip()
            if corrupt is not None:
                raise ValueError(f"{kind.upper()} arşiv üyesi okunamadı: {corrupt}")
        with file.open("rb") as src:
            digest = hashlib.file_digest(src, "sha256").hexdigest()
        after = file.stat()
        if (prior.st_ino, prior.st_size, prior.st_mtime_ns) != (after.st_ino, after.st_size, after.st_mtime_ns):
            raise ValueError(f"Doğrulama sırasında {kind} değişti.")
        result["artifacts"][kind] = {"bytes": after.st_size, "sha256": digest}
    return result


def self_test():
    with TemporaryDirectory(prefix="km-android-pair-") as folder:
        d = Path(folder)
        (d / "assets").mkdir()
        (d / "index.html").write_bytes(b"current")
        (d / "assets" / "cue.wav").write_bytes(b"sound")
        apk, aab = d / "demo.apk", d / "demo.aab"

        def packed(path, prefix, body=b"current"):
            with ZipFile(path, "w") as z:
                z.writestr(prefix+"index.html", body)
                z.writestr(prefix+"assets/cue.wav", b"sound")
                z.writestr("classes.dex" if prefix == "assets/" else "base/dex/classes.dex",
                           b"non_game_payload_marker")

        passed = 0
        for mode in ("valid", "stale_aab", "stale_apk", "missing_aab", "same_file", "bad_commit", "broken_aab", "broken_apk_entry", "broken_aab_entry"):
            packed(apk, "assets/", b"stale!!" if mode == "stale_apk" else b"current")
            packed(aab, "base/assets/", b"stale!!" if mode == "stale_aab" else b"current")
            if mode == "missing_aab":
                aab.unlink()
            if mode == "broken_aab":
                aab.write_bytes(b"not an archive")
            if mode in ("broken_apk_entry", "broken_aab_entry"):
                victim = apk if mode == "broken_apk_entry" else aab
                packed_bytes = victim.read_bytes()
                assert packed_bytes.count(b"non_game_payload_marker") == 1
                victim.write_bytes(packed_bytes.replace(b"non_game_payload_marker", b"mon_game_payload_marker"))
            try:
                result = preflight(apk, apk if mode == "same_file" else aab,
                                   d, "short" if mode == "bad_commit" else "a"*40)
            except (ValueError, OSError, BadZipFile) as error:
                assert mode != "valid", mode
                if mode in ("broken_apk_entry", "broken_aab_entry"):
                    assert "arşiv üyesi okunamadı" in str(error), (mode, str(error))
            else:
                assert mode == "valid" and result["game_files"] == 2
                for kind, p in (("apk", apk), ("aab", aab)):
                    assert result["artifacts"][kind]["sha256"] == hashlib.sha256(p.read_bytes()).hexdigest()
            passed += 1
        # Simulate a concurrent builder replacing either output after its
        # game payload has passed validation. A matching payload is not
        # enough if the ZIP reported in the manifest was not the ZIP tested.
        from unittest.mock import patch

        real_verify = verify
        for victim in (apk, aab):
            packed(apk, "assets/")
            packed(aab, "base/assets/")

            def validate_then_replace(path, root, **kw):
                count = real_verify(path, root, **kw)
                if path == victim:
                    replacement = path.with_suffix(".new")
                    packed(replacement, "base/assets/" if kw.get("aab") else "assets/")
                    replacement.replace(path)
                return count

            with patch(__name__ + ".verify", side_effect=validate_then_replace):
                try:
                    preflight(apk, aab, d, "a"*40)
                except ValueError as error:
                    assert "Doğrulama sırasında" in str(error), str(error)
                else:
                    raise AssertionError(f"Replacement was accepted: {victim.name}")
            passed += 1
        print(f"{passed} APK + AAB hazırlık testi geçti.")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--apk", type=Path)
    cli.add_argument("--aab", type=Path)
    cli.add_argument("--root", type=Path, default=Path("."))
    cli.add_argument("--commit")
    cli.add_argument("--self-test", action="store_true")
    args = cli.parse_args()
    if args.self_test:
        self_test()
    elif not (args.apk and args.aab and args.commit):
        cli.error("--apk, --aab ve --commit birlikte gerekli.")
    else:
        try:
            print(json.dumps(preflight(args.apk, args.aab, args.root, args.commit), sort_keys=True))
        except (ValueError, OSError, BadZipFile, RuntimeError) as error:
            cli.exit(1, f"Yayın öncesi: {error}\n")
