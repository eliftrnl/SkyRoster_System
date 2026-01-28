# GitHub'a Yükleme Kontrol Listesi ✅

Projeyi GitHub'a yüklemek için aşağıdaki adımları takip edin.

## 1. GitHub Hazırlık (1-2 dakika)

- [ ] GitHub hesabınız var mı?
- [ ] Yeni bir repository oluşturacaksınız
- [ ] Repository adı: `skyroster` (veya tercih ettiğiniz ad)
- [ ] Açık (Public) veya Özel (Private) seçin
- [ ] **README, .gitignore, license EKLEMEYIN** (zaten ekliyiz)

## 2. Yerel Repository Bağlantısı

```bash
# Kurulum dizinine girin
cd "/Users/elifturanli/Desktop/CMPE-331-SkyRoster 2/CMPE-331-frntend-backend-database"

# GitHub'dan aldığınız remote URL'i ekleyin
git remote add origin https://github.com/YOUR_USERNAME/skyroster.git

# Ana branch'i tanımla (GitHub ayarına göre)
git branch -M main
```

## 3. Dosyaları Ekle ve Commit Et

```bash
# Tüm dosyaları ekle
git add .

# İlk commit
git commit -m "Initial commit: SkyRoster Flight Roster Management System"

# GitHub'a push et
git push -u origin main
```

## 4. GitHub Ayarlarını Yapılandır

GitHub Web Arayüzünde:

### Branches (Settings → Branches)
- [ ] Default branch: `main` olarak ayarla
- [ ] Branch Protection Rules ekle (opsiyonel):
  - Main branch için PR review gerekli
  - Status check gerekli (CI/CD testleri)

### Actions/Workflows (Actions sekmesi)
- [ ] CI/CD workflows otomatik çalışıyor mu?
- [ ] Test sonuçları görünüyor mu?

### Security (Settings → Code security)
- [ ] Dependabot enabled
- [ ] Secret scanning enabled (Public repo için)
- [ ] Vulnerability alerts enabled

### Pages (Settings → Pages) [Opsiyonel]
- [ ] GitHub Pages kurgulamak isterseniz
- [ ] Source: GitHub Actions veya /docs folder

## 5. README Özelleştirmesi

GitHub'da repoyu güzelleştirmek için README.md'yi şu şekilde özelleştirin:

- [ ] Proje başlığını kontrol et: "SkyRoster - Flight Crew Roster Management System"
- [ ] Açıklamayı güncelleyin: Proje nedir, ne yapar?
- [ ] Ekran görüntüleri veya GIF ekleyin (opsiyonel)
- [ ] "Getting Started" bölümü kontrol et
- [ ] Links doğru mu kontrol et
- [ ] İletişim bilgilerini güncelleyin
- [ ] Katkıda Bulunma linkini kontrol et: [CONTRIBUTING.md](./CONTRIBUTING.md)

## 6. Ek GitHub Özelikleri (Opsiyonel)

### About/Description Düzenle
GitHub repo sayfasında sağ üstte "About" kısmını düzenleyin:
- Description: "Professional flight crew roster and manifest management system"
- Website: (Varsa demoyu link edin)
- Topics: `flight-management`, `roster-system`, `express-js`, `mysql`, `node-js`
- Licenses: MIT

### Badges Ekle
README.md'nin başına ekleyebilirsiniz:
```markdown
![GitHub license](https://img.shields.io/github/license/YOUR_USERNAME/skyroster)
![Node.js CI](https://github.com/YOUR_USERNAME/skyroster/workflows/Tests/badge.svg)
[![codecov](https://codecov.io/gh/YOUR_USERNAME/skyroster/branch/main/graph/badge.svg)](https://codecov.io/gh/YOUR_USERNAME/skyroster)
```

### Discussions Aktifleştir (Opsiyonel)
Settings → Discussions → Aktif et
- Soru-cevap mekanizması için

### Issues Templates
- [ ] GitHub zaten issue templates'i algıladı mı?
  - Bug Report
  - Feature Request

### Pull Request Templates
- [ ] GitHub zaten PR template'ini algıladı mı?

## 7. İlk Contributors

- [ ] Katkıda bulunanları README'de listeleme (opsiyonel)
- [ ] Contributors tab otomatik dolacak

## 8. Dokümantasyonu Yayınla (Opsiyonel)

GitHub Pages ile dokümantasyon sayfası oluştur:
```bash
# Eğer dokümantasyon sitesi varsa
# Settings → Pages → Source: main branch /docs folder
```

## 9. Releases Oluştur (Opsiyonel)

```bash
# Bir tag oluştur
git tag -a v1.0.0 -m "Version 1.0.0 - Initial Release"

# Push et
git push origin v1.0.0

# GitHub'da Releases sekmesinde otomatik göründecek
```

## Zaten Hazır Olan Dosyalar ✅

✅ `.gitignore` - Node, logs, environment dosyalarını hariç tutar
✅ `LICENSE` - MIT License
✅ `.gitattributes` - Line ending normalization
✅ `CONTRIBUTING.md` - Katkıda Bulunma Rehberi
✅ `CODE_OF_CONDUCT.md` - Davranış Kuralları
✅ `SECURITY.md` - Güvenlik Politikası
✅ `.github/ISSUE_TEMPLATE/bug_report.md` - Bug Report Template
✅ `.github/ISSUE_TEMPLATE/feature_request.md` - Feature Request Template
✅ `.github/pull_request_template.md` - PR Template
✅ `.github/workflows/tests.yml` - Otomatik CI/CD Testleri
✅ `.github/workflows/security.yml` - Güvenlik Taraması
✅ `.github/workflows/ci.yml` - Continuous Integration
✅ `.editorconfig` - Editor Konfigürasyonu
✅ `.npmrc` - npm Konfigürasyonu

## Yüksek Seviyede Kurulumlar (Opsiyonel)

### GitHub Actions Secrets Ekle
`Settings → Secrets and variables → Actions`

Eğer CI/CD sensin gerekli ise:
- `SNYK_TOKEN` (Eğer Snyk kullanırsan)
- Veritabanı Credentials (Test ortamı için)

### Codecov Entegrasyonu
- Codecov.io'ye git
- GitHub repo'yu ekle
- Token'ı GitHub Secrets'e ekle

### Dependabot Yapılandırması
Zaten `.github` klasöründe varsa, bağımlılıklar otomatik kontrol edilir.

## Sonraki Adımlar

1. README.md'i proje özelleştirmelerine göre düzenle
2. İlk release'i oluştur (v1.0.0)
3. Dokümantasyon sayfası kur (istersen)
4. Sosyal medyada paylaş
5. Hacker News, Product Hunt vs'de paylaş (opsiyonel)

---

## Sorun Giderme

### Git Push Hataları
```bash
# Eğer "fatal: refusing to merge unrelated histories" hatası alırsan
git pull --allow-unrelated-histories
git push -u origin main
```

### Authentication Problemi
```bash
# Personal Access Token kullan
# GitHub → Settings → Developer settings → Personal access tokens
git remote set-url origin https://YOUR_TOKEN@github.com/USERNAME/skyroster.git
```

---

**Tebrikler! Projen GitHub'a hazır! 🎉**
