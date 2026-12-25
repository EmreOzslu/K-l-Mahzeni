"""Canavar çekimindeki kopma işlevi (aynı ad çakışmasın diye dosyadan yüklenir)."""
import importlib.util,pathlib
_s=importlib.util.spec_from_file_location('can_cekim',pathlib.Path(__file__).resolve().parent.parent/'canavar'/'cekim.py');_m=importlib.util.module_from_spec(_s);_s.loader.exec_module(_m);kopma=_m.kopma
