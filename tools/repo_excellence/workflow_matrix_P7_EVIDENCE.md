# P7 — CI matrisinin Bash sınırı

Kaynak `0ed1ae5d7efcff079acd849c21847587ae6caa42`. Dört workflow üzerinde yedi shell expression doğrudan interpolasyon yerine adlandırılmış environment binding ile taşındı; izin verilen iki değer açıkça kontrol edildi. `saglik1015` için `mob 5` / `pc 8` ayrı iki argüman olarak korunur. Eski matris değerleri zaten statik idi; bu bir savunma katmanı, sömürü kanıtı değildir. Tetik, permission, artifact adı, action pini, job yapısı ve oyun koduna dokunulmadı.

- `gorsel744.yml`: 1; `panel626.yml`: 2; `perf101.yml`: 3; `saglik1015.yml`: 1.
- 14 geçerli Bash fixture; önce/sonra 14 birebir argv/exit/stdout izi. 42 bozuk değer komut çalıştırmadan exit 2; 1 bilinmeyen shell fingerprint reddi. Mock fonksiyonları network, git, Python/Node oyun testi ve dosya kopyalama yapmaz. Fixture sadece gözden geçirilmiş SHA-256 script gövdelerini Bash'e verir. GitHub Actions gerçek runner çalıştırılmadı.
- Resmi actionlint 1.7.7 sürümü checksum doğrulanarak çalıştırıldı: önceki 4 ve aday 4 dosya geçti (shellcheck/pyflakes entegrasyonu yok).
- 16 workflow / 23 job statik güvenlik taraması: review 8→1, önceki 5 block aynı, yeni block 0. Kalan Android contents:write ayrıcalığı halen aynı job içinde GitHub Release silme/oluşturma/yükleme için gereklidir; APK/AAB aktarım tasarımını değiştirmeden kaldırılması güvenli değildir. Başka claim'lerdeki 5 mutable ref korunur.

```sh
python3 tools/repo_excellence/workflow_matrix_shell_test.py --root .
# Ayrı bir doğrulanmış eski dört dosya diziniyle isteğe bağlı argv A/B:
python3 tools/repo_excellence/workflow_matrix_shell_test.py --root . --before /path/to/baseline-workflows
python3 tools/repo_excellence/workflow_security.py --root . --base 0ed1ae5 --gate --out /tmp/workflow-security.json
```
