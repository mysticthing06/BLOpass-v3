# BLOpass — AES-256-GCM Şifre Yöneticisi

Tüm dosyalar **GitHub Actions** ile otomatik olarak **Windows (`.exe` portable)**, **macOS (`.dmg` / `.zip`)**, **Android (`.apk`)** ve **iOS (imzasız `.ipa`)** olarak derlenmeye hazır şekilde yapılandırılmıştır.

## GitHub'da Otomatik Derleme Adımları

1. GitHub'da yeni bir **Repository** oluşturun (ör. `BLOpass`).
2. Bu zip dosyasının **içindeki tüm dosya ve klasörleri** (gizli `.github/` klasörü dahil!) repository'ye yükleyin ve `main` dalına push edin.
3. Repository'nizdeki **Actions** sekmesine girin. Aşağıdaki iş akışları otomatik çalışır (isterseniz sağdaki **Run workflow** butonuyla elle de başlatabilirsiniz):
   - **Build Desktop (Windows EXE & macOS DMG)** → `BLOpass-Windows-Portable` (`.exe`) ve `BLOpass-macOS` (`.dmg` / `.zip`)
   - **Build Android APK** → `BLOpass-Android-APK` (`app-debug.apk`)
   - **Build iOS (Unsigned IPA)** → `BLOpass-iOS-Unsigned-IPA` (`BLOpass-unsigned.ipa`)
4. Çalışma bitince (yeşil tik) ilgili run'ın içine girip alt kısımdaki **Artifacts** bölümünden derlenmiş dosyaları indirin.

> **Apple / iOS Notu:** GitHub'daki ücretsiz macOS runner'larında Apple Developer sertifikası olmadığı için üretilen `.ipa` dosyası **imzasızdır (unsigned)**. iPhone/iPad'e kurmak için AltStore / Sideloadly ile kendi Apple ID'nizle imzalayabilir veya kendi Mac'inizde Xcode ile imzalayabilirsiniz. Alternatif olarak **Settings > Pages > Source: GitHub Actions** açarak **PWA** olarak Safari'den *"Ana Ekrana Ekle"* ile de kullanabilirsiniz.

## Kurulumsuz Yerel Kullanım

- **Windows:** `BASLAT_WINDOWS.bat` veya `BLOpass.html` dosyasına çift tıklayın.
- **macOS:** `BASLAT_MACOS.command` veya `BLOpass.html` dosyasına çift tıklayın.

## Klasör Yapısı

- `www/` — Tek kaynak kod (`index.html`, `manifest.json`, `sw.js`, `icon.svg`). Hem Electron hem Capacitor hem GitHub Pages burayı kullanır.
- `desktop/` — Windows portable `.exe` ve macOS `.dmg` için Electron yapılandırması.
- `mobile/` — Android `.apk` ve iOS `.ipa` için Capacitor yapılandırması.
- `.github/workflows/` — GitHub Actions otomatik derleme dosyaları.
