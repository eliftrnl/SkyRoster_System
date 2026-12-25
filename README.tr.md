# SkyRoster - Uçuş Ekibi Planlama Sistemi

[English](README.md)

[![CI](https://github.com/eliftrnl/SkyRoster_System/actions/workflows/ci.yml/badge.svg)](https://github.com/eliftrnl/SkyRoster_System/actions/workflows/ci.yml)

Bir uçuş için pilot, kabin ekibi ve yolcu listesini oluşturan, planlama kurallarını kontrol eden ve son manifesti hazırlayan web uygulaması.

> İstanbul Bilgi Üniversitesi CMPE 331 dersi grup projesidir. Ekibin ortak reposu: [basakbgunes/CMPE-331](https://github.com/basakbgunes/CMPE-331)

## Ekran görüntüleri

![Roster oluşturma ve kural kontrolü](docs/images/roster.png)

![Koltuk ataması](docs/images/seats.png)

## Ekip

- Elif Nur Turanlı ([@eliftrnl](https://github.com/eliftrnl)): S1-S6 ekranlarının ilk sürümü ve ortak frontend mantığı
- [@basakbgunes](https://github.com/basakbgunes)
- Burak Kaya
- [@azracakir](https://github.com/azracakir)
- [@1nisaustun](https://github.com/1nisaustun)

## Özellikler

- JWT ile giriş ve korumalı API
- Uçuş arama ve uçuşa göre roster oluşturma
- Planlama kuralları: pilot sayısı, kabin ekibi sayısı, mesafe/süre sınırı, koltuk kapasitesi
- Koltuk ataması (bebek yolcular kapasiteye sayılmaz)
- Onaylanan roster'ı MySQL'e veya JSON belge olarak kaydetme
- Yazdırılabilir manifest

## Ekran akışı

| Ekran | Dosya | Görev |
|---|---|---|
| S1 | `index.html` | Giriş |
| S2 | `flight-search.html` | Uçuş seçimi |
| S3 | `roster-builder.html` | Roster oluşturma |
| S4 | `seat-assignment.html` | Koltuk ataması |
| S5 | `extended-roster.html` | Onay |
| S6 | `final-manifest.html` | Manifest |

## Teknolojiler

| Katman | Teknoloji |
|---|---|
| Frontend | HTML, JavaScript, SCSS (framework yok) |
| Backend | Node.js, Express 5, JWT |
| Veritabanı | MySQL 8 |
| Test | Jest, Supertest |
| Çalıştırma | Docker Compose, GitHub Actions |

## Çalıştırma

Docker ile:

```bash
git clone https://github.com/eliftrnl/SkyRoster_System.git
cd SkyRoster_System
docker compose up --build
```

- Uygulama: http://localhost:5501
- API: http://localhost:3000/health
- Demo giriş: `admin` / `admin123`

Docker olmadan kurulum için [SETUP_GUIDE.md](SETUP_GUIDE.md) dosyasına bak.

## Testler

```bash
cd backend
npm install
npm test
```

Testler gerçek Express uygulamasını çalıştırır, veritabanı yerine sahte bir bağlantı kullanır. Giriş, token kontrolü, uçuş işlemleri ve roster kuralları kapsanır.

## Sınırlamalar

- Kullanıcılar demo amaçlı `mockUsers.json` dosyasındadır ve şifreler açık metindir. Gerçek kullanım için uygun değildir.
- Roller token içinde taşınır, ama API'de rol bazlı yetki kontrolü henüz yoktur.

## Belgeler

[API](API_DOCUMENTATION.md) · [Backend](backend/README.md) · [Frontend](frontend/README.md) · [Veritabanı](database/README.md)

## Lisans

[MIT](LICENSE)
