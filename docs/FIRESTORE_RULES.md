# Firestore güvenlik kuralları

Firebase konsolu → Firestore Database → Rules sekmesine aşağıdaki bloğu olduğu gibi yapıştırıp **Publish**'e bas.

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Kayıtlar: herkes yalnız kendi belgelerine erişir
    match /users/{uid}/{doc=**} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
    // Yankı Ruhları: giriş yapan okur; kendi adıyla, kısa mesajla oluşturur
    match /echoes/{id} {
      allow read: if request.auth != null;
      allow create: if request.auth != null
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.m is string
        && request.resource.data.m.size() <= 80;
    }
    // Açık odalar: giriş yapan okur; sahibi oluşturur, günceller, siler
    match /rooms/{code} {
      allow read: if request.auth != null;
      allow create, update: if request.auth != null && request.resource.data.uid == request.auth.uid;
      allow delete: if request.auth != null && resource.data.uid == request.auth.uid;
    }
  }
}
```
