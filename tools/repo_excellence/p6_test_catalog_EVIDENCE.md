# P6 · Test sonuçları ve Git kaynağı eşliği

31 kayıtlı testten 45'e genişletildi: MQTT wire, save ACK, claim/merge
kuyruğu, Android attestation, redacted history, dependency inventory/scan,
KTX, normal audit, doğal rota/gate ve CPU frame attribution. Browser
testleri hâlâ ayrı explicit opt-in; fiziksel cihaz iddiası yok.

Önceki runner, kirli çalışma ağacında sonuçları yalnız HEAD SHA ile
etiketleyebiliyordu. Yeni runner test öncesi/sonrası Git HEAD ve porcelain
status (tracked ve untracked; ignored çalışma çıktıları hariç) ölçer.
Commit aynı ve iki uç temizse worktree_clean=true; aksi halde false/unknown,
başarılı test olsa da exact SHA kanıtı değildir. Devam eden çalışma ağacında
test koşmak yasaklanmaz. test_history ve task_evidence yeni dirty/moved SHA
raporlarını exact kanıt olarak reddeder. Eski schema1 raporları geriye
uyumlu kalır; bu iki uç gözlemi adversarial sandbox değildir.

Yeni gerçek local dirty raporunda 10/10 seçilmiş kalite suite geçti,
worktree_clean=false olarak kaydedildi; history consumer exit2 ile
exact kanıt olarak reddetti. 5 runner fixture ve 11 card/history fixture
yeşil. Tam final temiz adayın kalite suite raporu ayrı kontrol edilir.
