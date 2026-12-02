# Firestore güvenlik kuralları

Kaynak dosya: depo kökündeki `firestore.rules` (aşağıdaki blok onun kopyası).

**Alfa 1.2 denetimi (2026-12-02):** kimlik doğrulamasız istekle `users`, `users/*/slots`, `rooms`, `echoes` listelemesi **403 PERMISSION_DENIED** döndü → kurallar konsolda yayında. Düzeltme: eski `rooms` güncelleme kuralı yalnız yeni verideki `uid`'ye bakıyordu (giriş yapan herkes kendi uid'sini yazarak başkasının odasını ele geçirebilirdi); yeni kural mevcut sahibi de doğrular. Yankılara alan sınırı ve sahibine silme eklendi. **Bu bloğu konsola yeniden yapıştırıp Publish et.**

Firebase konsolu → Firestore Database → Rules sekmesine aşağıdaki bloğu olduğu gibi yapıştırıp **Publish**'e bas.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Kayıtlar: herkes yalnız kendi belgelerine erişir (1 MB belge sınırı istemcide gzip ile korunur)
    match /users/{uid}/{doc=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    // Yankı Ruhları: giriş yapan okur; kendi adıyla, kısa mesajla oluşturur; değiştirilemez, yalnız sahibi siler
    match /echoes/{id} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.m is string
        && request.resource.data.m.size() <= 80
        && request.resource.data.keys().size() <= 12;
      allow delete: if request.auth != null && resource.data.uid == request.auth.uid;
    }
    // Açık odalar: giriş yapan okur; yalnız SAHİBİ günceller/siler (eski kuralda başkası uid'sini yazarak odayı ele geçirebiliyordu)
    match /rooms/{code} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.resource.data.uid == request.auth.uid;
      allow update: if request.auth != null && resource.data.uid == request.auth.uid
        && request.resource.data.uid == request.auth.uid;
      allow delete: if request.auth != null && resource.data.uid == request.auth.uid;
    }
  }
}
```
