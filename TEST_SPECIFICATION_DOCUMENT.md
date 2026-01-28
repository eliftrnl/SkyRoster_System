# TEST SPECIFICATION DOCUMENT

---

## 0. TEST ENVANTERİ (ÖN BÖLÜM - ZORUNLU)

**Rapor Tarihi:** 28 Aralık 2025  
**Referans Doküman Tarihi:** 30 Kasım 2024  
**Test Envanteri Derleme Tarihi:** 28 Aralık 2025 (no execution logs attached)

### Test Dosyaları Genel İstatistikleri
- **Toplam Test Dosyası:** 25
- **Unit Test Dosyaları:** 10
- **Integration Test Dosyaları:** 10
- **Performance Test Dosyaları:** 1
- **E2E Test Dosyaları:** 2
- **Security Test Dosyaları:** 1 (auth.security.test.js - integration içinde, 118 test case)

### Tüm Test Dosyaları Listesi (Path ve Sınıflandırma)

#### Unit Tests (10 dosya)

| # | Dosya Path | Sınıflandırma | Test Case Sayısı | Açıklama |
|---|---|---|---|---|
| 1 | `backend/tests/unit/validators/pilotRules.test.js` | Unit | 44+ | Pilot ekip bileşimi kuralları (BVA) |
| 2 | `backend/tests/unit/validators/cabinRules.test.js` | Unit | 64+ | Kabin ekibi kuralları (min/max) |
| 3 | `backend/tests/unit/validators/infantRules.test.js` | Unit | 17+ | Bebek/çocuk doğrulama |
| 4 | `backend/tests/unit/validators/cabinCrewRules.test.js` | Unit | 17+ | Kabin ekibi doğrulama kuralları |
| 5 | `backend/tests/unit/validators/distanceAircraftRules.test.js` | Unit | 26+ | Uçak mesafe kuralları |
| 6 | `backend/tests/unit/services/seatAssignmentService.test.js` | Unit | 12+ | Koltuk atama servisi |
| 7 | `backend/tests/unit/services/rosterGenerationService.test.js` | Unit | 11+ | Roster üretim servisi |
| 8 | `backend/tests/unit/controllers/rosterController.test.js` | Unit | 18+ | Roster controller |
| 9 | `backend/tests/unit/controllers/flightController.test.js` | Unit | 16+ | Uçuş controller |
| 10 | `backend/tests/unit/controllers/seatAssignmentController.test.js` | Unit | Unknown | Koltuk atama controller |

**Unit Tests Toplam:** 225+ test case

#### Integration Tests (10 dosya)

| # | Dosya Path | Sınıflandırma | Açıklama |
|---|---|---|---|
| 1 | `backend/tests/integration/authRoutes.test.js` | Integration | Giriş/yetkilendirme route'ları (register, login, logout) |
| 2 | `backend/tests/integration/auth.security.test.js` | Integration + Security | JWT, RBAC, injection, XSS testleri (118 test case) |
| 3 | `backend/tests/integration/rosterRoutes.test.js` | Integration | Roster CRUD route'ları |
| 4 | `backend/tests/integration/flightProviderAdapter.test.js` | Integration | Harici uçuş sağlayıcı adaptörü (mock) |
| 5 | `backend/tests/integration/passengersRoutes.test.js` | Integration | Yolcu yönetim route'ları |
| 6 | `backend/tests/integration/rolesRoutes.test.js` | Integration | Rol yönetim route'ları |
| 7 | `backend/tests/integration/menusRoutes.test.js` | Integration | Menu yönetim route'ları |
| 8 | `backend/tests/integration/vehicleTypesRoutes.test.js` | Integration | Uçak türü route'ları |
| 9 | `backend/tests/integration/cabinCrewRoutes.test.js` | Integration | Kabin ekibi route'ları |
| 10 | `backend/tests/integration/smoke.test.js` | Integration + Acceptance | Tam iş akışı smoke testi (7 faz) |

**Integration Tests Toplam:** 250+ test case  
**Uyarı:** `auth.security.test.js` (118 test) bu 250+ içine dahildir; ayrıca güvenlik test sayısına eklenmez.

#### Performance Tests (1 dosya)

| # | Dosya Path | Sınıflandırma | Açıklama |
|---|---|---|---|
| 1 | `backend/tests/performance/rosterGeneration.perf.test.js` | Performance | Roster üretim yükleme testleri (200-500 yolcu) |

**Performance Tests Toplam:** Test case sayısı belirsiz (scenario-based)

#### E2E Tests (2 dosya)

| # | Dosya Path | Sınıflandırma | Açıklama |
|---|---|---|---|
| 1 | `frontend/tests/e2e/rosterFlow.spec.js` | E2E | Roster oluşturma tarayıcı testi (Playwright) |
| 2 | `frontend/tests/e2e/seatAssignment.spec.js` | E2E | Koltuk atama tarayıcı testi (Playwright) |

**E2E Tests Toplam:** Test case sayısı belirsiz (scenario-based, 2 spec file)

#### Frontend Unit Tests (2 dosya)

| # | Dosya Path | Sınıflandırma | Açıklama |
|---|---|---|---|
| 1 | `frontend/tests/unit/authentication.test.js` | Unit | Giriş form ve token yönetimi (15+ test) |
| 2 | `frontend/tests/unit/flightSearch.test.js` | Unit | Uçuş arama ve filtreleme (18+ test) |

**Frontend Unit Tests Toplam:** 33+ test case

---

**Test Case Sayısı Özeti:**
- **Backend confirmed (Unit + Integration):** 475+ test case
- **Frontend Unit:** 33+ test case  
- **Performance/E2E test case count:** Unknown (scenario-based, ölçüm yok)
- **Overall total (mixed units):** Unknown (unit ve scenario birimleri farklı)

---

## COVER PAGE

```
CMPE 331 - SOFTWARE TESTING
2025.1.UG.CMPE 331.01-2025-1-2

TEST SPECIFICATION DOCUMENT
(Test Özelliklendirme Belgesi)

Proje Adı: SkyRoster AI – Flight Crew Roster Management System
Projenin Amacı: Uçuş ekibi planlama, manifest yönetimi ve koltuk ataması sistemi

Rapor Tarihi: 28 Aralık 2025
Referans Doküman Tarihi: 30 Kasım 2024

Instructor: Prof. Dr. Tolga Ovatman

Takım Üyeleri:
- Başak Bengisu Güneş (12111022)
- Nisanur Üstün (123200079)
- Azra Çakır (122200102)
- Elif Nur Turanlı (122200042)
- Heval Haki Ata (122200082)
- Burak Kaya (121200117)
```

---

## 1. INTRODUCTION

### 1.1 Goal (Amaç)
Bu belge, SkyRoster AI – Flight Crew Roster Management System için kapsamlı test planı ve test spesifikasyonunu sunmaktadır. Belgede test stratejisi, test konuları, siyah kutu testleri (equivalence partitioning), beyaz kutu test tasarımı, ek test başlıkları (güvenlik, performans, load/stress, kabul) ve raporlama formatı açıklanmıştır.  
**Not:** Bu doküman kapsamında gerçek test yürütme logları ve coverage çıktıları paylaşılmamıştır (no execution logs attached).

### 1.2 Contents & Organization (İçerik ve Yapılandırma)
Bu dokümanın yapısı aşağıdaki gibi organize edilmiştir:

- **Bölüm 0:** Test Envanteri (öncül bölüm) – 25 test dosyasının tam listesi ve istatistikleri
- **Bölüm 1:** Giriş – Test spesifikasyonunun amacı, kapsamı, ortamı ve rol tanımları
- **Bölüm 2:** Test Planı – Test stratejisi, test konuları (DSD mapping), siyah kutu testleri (EP), beyaz kutu testleri (source code structure)
- **Bölüm 3:** Ek Testler – Güvenlik (3.1), Performans (3.2), Load/Stress (3.3), Kabul testleri (3.4)
- **Bölüm 4:** Test Sonuçları – Coverage raporu (use-case path coverage), test yürütme logları, performans metrikleri
- **Ekler:** Detaylı envanter, modül referansları, coverage dosya yolları, komutlar, sınırlamalar ve referanslar

### 1.3 Kapsam
Bu test belgesinin kapsamı aşağıdaki bileşenleri içermektedir:

- **Backend API:** Express.js sunucusu, route'lar (auth, roster, flights, passengers, cabin crew, roles, menus, vehicle types)
- **Frontend:** HTML/JS kullanıcı arayüzü, form doğrulama, veri yönetimi
- **Veritabanı:** MySQL şemaları, veri bütünlüğü
- **Harici Entegrasyonlar:** Uçuş sağlayıcı adaptörü (mock)
- **Güvenlik:** Yetkilendirme (JWT), RBAC, injection testleri
- **Performans:** Roster üretim yükleme test senaryoları (200-500 yolcu)
- **Kabul Testleri:** Tam iş akışı E2E/smoke test senaryoları (7 faz)

### 1.4 Test Ortamı
- **Dil:** JavaScript (Node.js 18+)
- **Backend Test Çerçeveleri:** Jest 29.0.0, Supertest 6.3.0
- **Frontend Test Çerçeveleri:** Jest, Playwright 1.40+
- **Veritabanı:** MySQL 8.0 (test instance)
- **Rapor Araçları:** Jest coverage, Playwright reporters (çıktılar eklenmemiştir)

### 1.5 Roller ve Sorumluluklar
- **Test Tasarımı:** Takım
- **Test Yürütme (Planlanan/Yürütülebilir):** Jest, Supertest, Playwright (execution logs not provided)
- **Test Raporlaması:** Bu belge

---

## 2. TEST PLAN

### 2.1 Testing Strategy (Test Stratejisi)

#### 2.1.1 Genel Yaklaşım & Motivasyon
SkyRoster sistemi için çok katmanlı test stratejisi bu belge kapsamında tanımlanmıştır (execution logs not provided):

**Strateji Seçimi Motivasyonu:**
Hiyerarşik test piramidi, geliştirme verimliliğini ve hata tespit gücünü optimize etmektedir. Bireysel bileşenlerin hızlı test edilmesi (Unit), entegrasyonun güvenilirliğinin doğrulanması (Integration), ve gerçek-dünya iş akışlarının doğrulanması (E2E/Acceptance) sistemi kalite açısından kapsamlı bir şekilde değerlendirir.

1. **Unit Testing (225+ test):** Validator, service, controller fonksiyonlarının bireysel testleri – hızlı feedback, düşük maliyet
2. **Integration Testing (250+ test):** API route'larının, harici adaptörlerin ve veritabanı işlemlerinin testleri; Security testing is covered within Integration tests (auth.security.test.js, 118 test cases; included in Integration total) – sistem bütünlüğü doğrulaması
3. **Performance Testing:** Roster üretim/yükleme test senaryoları (scenario-based) – kapasitesinin sınırlarını anlamak
4. **E2E / Acceptance Testing:** Tam kullanıcı akışı test senaryoları (scenario-based) – business requirements doğrulaması

#### 2.1.2 Test Piramidi

```
         E2E Tests
       /              \
    Performance    (Security: 118 within Integration)
      /          \    /          \
   Unit (225)  Integration (250)
```

**Özet (Backend - Confirmed Units):**
- Unit Tests: 225+ test case
- Integration Tests: 250+ test case (includes security subset)
- Security Tests: 118 (included in Integration, not separate count)

**Frontend & E2E:**
- Frontend Unit: 33+ test case
- Performance test count: Unknown (scenario-based)
- E2E test count: Unknown (scenario-based, 2 spec files)

**Backend confirmed (Unit + Integration):** 475+ test case  
**Full System Total:** Unknown (mixed test case/scenario units, no execution logs attached)

#### 2.1.3 Test Araçları ve Teknolojileri

| Araç | Versiyon | Kullanım |
|---|---|---|
| Jest | 29.0.0 | Unit ve integration testleri |
| Supertest | 6.3.0 | API endpoint testleri |
| Playwright | 1.40+ | E2E ve tarayıcı testleri |
| Babel | 7.23+ | ES6 transpilasyonu |
| dotenv | Latest | Environment değişkenleri |
| jsonwebtoken | 9.0.3 | JWT token doğrulama |
| bcrypt / bcryptjs | 6.0.0 / 3.0.3 | Password hashing |

#### 2.1.4 Test Yürütme Komutları

```bash
# Tüm testler (Jest)
npm test

# Unit testler sadece
npm run test:unit

# Integration testler sadece
npm run test:integration

# Performance testler
npm run test:performance

# Coverage raporu (HTML)
npm run test:coverage
# Rapor lokasyonu: coverage/lcov-report/index.html

# Detaylı verbose output
npm run test:verbose

# Watch mode (otomatik rerun)
npm run test:watch
```

---

### 2.2 Test Subjects (Test Konuları - DSD Paketi Eşleştirmesi)

#### 2.2.1 Integration Testing'e Konu olan Veriler

**Integration Testing'e Konu olan Data Akışları:**
Integration testleri, API route'ları aracılığıyla aşağıdaki veri akışlarını doğrular:

- **Kullanıcı Yetkilendirme Verisi:** Login credentials, JWT tokens, user roles (RBAC), session management
- **Uçuş Verisi:** Flight ID, capacity, aircraft type, route information, scheduling data
- **Roster Verisi:** Generated roster structure, crew composition, pilot/cabin crew assignments, optimization results
- **Yolcu Verisi:** Passenger info, class assignment, seat allocation, special requirements
- **Manifest Verisi:** Final document with all crew and passenger data, legal compliance

Bu veri akışlarının doğruluğu, sistem bütünlüğü ve veri tutarlılığı, entegrasyon testleri ile doğrulanmaktadır.

#### 2.2.2 Backend Mimarisi ve Repo Klasörleri

**Backend Kaynak Kod Yapısı:**
```
backend/
├── index.js                    # Express app başlangıç
├── auth.js                     # Yetkilendirme middleware (JWT, RBAC)
├── routes/
│   ├── flights.js              # UC02: Uçuş CRUD operations
│   ├── roster.js               # UC03: Roster generation & management
│   ├── cabinCrew.js            # UC04: Kabin ekibi CRUD
│   ├── passengers.js           # UC04: Yolcu yönetimi
│   ├── roles.js                # UC01: Rol yönetimi
│   ├── menus.js                # Menu konfigürasyonu
│   └── vehicleTypes.js         # Uçak türü tanımları
├── tests/
│   ├── unit/
│   │   ├── validators/         # İş kuralları validation (5 dosya)
│   │   ├── services/           # Business logic services (2 dosya)
│   │   └── controllers/        # Controller birim testleri (4 dosya)
│   ├── integration/            # API route'ları integration (10 dosya)
│   ├── performance/            # Yükleme testleri (1 dosya)
│   ├── fixtures/               # Test veri ve setup
│   └── setup.js                # Test ortamı kurulumu
└── sql/                        # Database migration scripts
```

#### 2.2.3 DSD Paketleri ile Repo Eşleştirmesi

| DSD Paketi | Repo Konumu | İlgili Test Dosyaları | Açıklama |
|---|---|---|---|
| **ui** | `frontend/public/*.html`, `frontend/src/` | `frontend/tests/unit/authentication.test.js`, `frontend/tests/unit/flightSearch.test.js`, `frontend/tests/e2e/rosterFlow.spec.js`, `frontend/tests/e2e/seatAssignment.spec.js` | Kullanıcı arayüzü (HTML, CSS, JS) - Form doğrulama, arama, manifest görüntüleme |
| **api** | `backend/routes/*.js` | `backend/tests/integration/authRoutes.test.js`, `backend/tests/integration/rosterRoutes.test.js`, `backend/tests/integration/flightProviderAdapter.test.js`, `backend/tests/integration/passengersRoutes.test.js`, `backend/tests/integration/cabinCrewRoutes.test.js`, `backend/tests/integration/rolesRoutes.test.js`, `backend/tests/integration/menusRoutes.test.js`, `backend/tests/integration/vehicleTypesRoutes.test.js` | REST API uç noktaları (8 route dosyası) |
| **application** | `backend/index.js`, `backend/jest.config.js`, `backend/package.json` | `backend/tests/integration/smoke.test.js` | Uygulama ana yapısı ve başlangıç |
| **domain** | `backend/tests/unit/validators/`, `backend/tests/unit/services/` | `pilotRules.test.js`, `cabinRules.test.js`, `infantRules.test.js`, `cabinCrewRules.test.js`, `distanceAircraftRules.test.js`, `seatAssignmentService.test.js`, `rosterGenerationService.test.js` | İş kuralları ve domain logic (7 test dosyası) |
| **infrastructure.providers** | `backend/tests/integration/flightProviderAdapter.test.js` | `backend/tests/integration/flightProviderAdapter.test.js` | Üçüncü taraf entegrasyonları |
| **infrastructure.persistence** | `database/schema_skyroster.sql`, `database/seed_data.sql` | Integration testleri (test veri oluşturma/silme) | Veritabanı işlemleri |
| **infrastructure.security** | `backend/auth.js`, `backend/tests/integration/auth.security.test.js` | JWT doğrulama, RBAC enforcement | Yetkilendirme ve güvenlik (118 test) |
| **infrastructure.config** | `.env`, `.env.test`, `backend/jest.config.js`, `backend/package.json` | Test ortamı kurulumu | Yapılandırma yönetimi |

---

### 2.3 Black Box Testing – Equivalence Partitioning (EP)

#### 2.3.1 Amaç
Black box testleri, sistem girdileri ve çıktıları temel alınarak, iç yapı bilgisi olmadan uygulamanın davranışını test etmeyi hedefler. Equivalence Partitioning, girdileri geçerli ve geçersiz sınıflara bölerek test durumlarını azaltmayı ve verimliliği artırmayı amaçlar.

#### 2.3.2 Boundary Value Analysis (BVA) ile Test Tasarımı

SkyRoster'da birkaç kritik kural boundary testing yaklaşımı ile ele alınmıştır:

**Pilot Composition (pilotRules.test.js - 44 test):**
- **Min Boundary:** 1 chief pilot (< 1 reject, = 1 accept)
- **Max Boundary:** 2 chief pilots (2 accept, 3 reject)
- **Min Trainees:** 0 trainee (accept)
- **Max Trainees:** 2 trainees with seniors (accept, > 2 reject)

**Cabin Composition (cabinRules.test.js - 64 test):**
- **Min Crew Ratio:** 1 crew per N yolcu (boundary: N-1, N, N+1)
- **Max Crew:** 8 crew max
- **Chief Cabin:** 1 zorunlu (0 reject, >= 1 accept)

#### 2.3.3 Equivalence Partitioning Tablosu

| Test ID | İlgili Use Case | Sınıf Türü | Açıklama | Test Input | Expected Output | İlgili Test Dosyası |
|---|---|---|---|---|---|---|
| **UC01-AUTH-EP-001** | UC01: User Login | Valid Credentials | Geçerli e-mail ve şifre | `email: "captain@skyroster.test"`, `password: "password123"` | HTTP 200, JWT token + user info | `authRoutes.test.js` |
| **UC01-AUTH-EP-002** | UC01: User Login | Invalid Password | Yanlış şifre | `email: "captain@skyroster.test"`, `password: "wrong"` | HTTP 401, "Invalid credentials" | `authRoutes.test.js` |
| **UC01-AUTH-EP-003** | UC01: User Login | Missing Fields | Boş e-mail/şifre | `email: ""`, `password: ""` | HTTP 400, "Missing required fields" | `authRoutes.test.js` |
| **UC01-AUTH-EP-004** | UC01: User Login | Invalid Email Format | Geçersiz email | `email: "not-an-email"`, `password: "pass123"` | HTTP 400, "Invalid email" | `authRoutes.test.js` |
| **UC02-TOKEN-EP-001** | UC02: Token Validation | Valid Token | Geçerli JWT token | `Authorization: "Bearer <valid_token>"` | HTTP 200, request başarılı | `auth.security.test.js` |
| **UC02-TOKEN-EP-002** | UC02: Token Validation | Expired Token | Süresi dolmuş token | `Authorization: "Bearer <expired_token>"` | HTTP 401, "Token expired" | `auth.security.test.js` |
| **UC02-TOKEN-EP-003** | UC02: Token Validation | Invalid Signature | Hatalı imza | `Authorization: "Bearer <tampered_token>"` | HTTP 401, "Invalid token" | `auth.security.test.js` |
| **UC02-TOKEN-EP-004** | UC02: Token Validation | Missing Token | Token yoksa | `Authorization: ""` | HTTP 401, "No token provided" | `auth.security.test.js` |
| **UC03-PILOT-BVA-001** | UC03: Generate Roster | Boundary: Min Chief | Min kaptan sayısı (boundary: 0, 1, 2) | Pilot: `{ chief: 1, senior: 1, junior: 1 }` | Roster created | `pilotRules.test.js` |
| **UC03-PILOT-BVA-002** | UC03: Generate Roster | Boundary: Max Chief | Max kaptan sayısı (boundary: 2, 3) | Pilot: `{ chief: 2, senior: 1, junior: 0 }` | Roster created | `pilotRules.test.js` |
| **UC03-PILOT-EP-003** | UC03: Generate Roster | Invalid Chief Count | 0 kaptan | Pilot: `{ chief: 0, senior: 2 }` | Validation error: "At least 1 chief required" | `pilotRules.test.js` |
| **UC03-PILOT-EP-004** | UC03: Generate Roster | Invalid Chief Count | 3+ kaptan | Pilot: `{ chief: 3, senior: 1 }` | Validation error: "Max 2 chiefs allowed" | `pilotRules.test.js` |
| **UC03-CABIN-BVA-001** | UC03: Generate Roster | Boundary: Min Crew | Min crew ratio (boundary: ratio-1, ratio, ratio+1) | 100 yolcu, 2 crew | Roster created | `cabinRules.test.js` |
| **UC03-CABIN-BVA-002** | UC03: Generate Roster | Boundary: Max Crew | Max crew sayısı (boundary: 7, 8, 9) | 350 yolcu, 8 crew | Roster created | `cabinRules.test.js` |
| **UC03-CABIN-EP-003** | UC03: Generate Roster | Missing Chief Cabin | Chief cabin zorunlu | Crew: `[junior, attendant]` (no chief) | Validation error: "Chief cabin required" | `cabinRules.test.js` |
| **UC04-SEAT-EP-001** | UC04: Assign Seats | Valid Seat | Geçerli koltuk | `passengerId: 1`, `seat: "1A"` | Koltuk atandı, HTTP 200 | `seatAssignmentService.test.js` |
| **UC04-SEAT-EP-002** | UC04: Assign Seats | Duplicate Seat | Aynı koltuğa iki yolcu | `seat: "1A"` (2x) | HTTP 409, "Seat already taken" | `rosterRoutes.test.js` |
| **UC04-SEAT-EP-003** | UC04: Assign Seats | Invalid Seat Number | Geçersiz koltuk | `seat: "99Z"` | HTTP 400, "Invalid seat number" | `seatAssignmentController.test.js` |
| **UC04-SEAT-EP-004** | UC04: Assign Seats | Class Mismatch | Yanlış sınıf ataması | `passenger_class: "economy"`, `seat_class: "business"` | HTTP 400, "Class mismatch" | `seatAssignmentService.test.js` |
| **UC06-EXPORT-EP-001** | UC06: Export Manifest | Authorized User | Yetkili admin kullanıcı | `role: "admin"`, `flightId: 1` | PDF/JSON dönüyor, HTTP 200 | `rosterRoutes.test.js` |
| **UC06-EXPORT-EP-002** | UC06: Export Manifest | Unauthorized User | Yetkisiz crew kullanıcı | `role: "crew"`, `flightId: 1` | HTTP 403, "Access denied" | `auth.security.test.js` |

**Özet:** 21 test case, 12+ equivalence class, valid/invalid/boundary kombinasyonları, UC01-UC06 mapped

---

### 2.4 White Box Testing

#### 2.4.1 Amaç
White box testleri, kaynak kod yapısı, fonksiyonlar, kontrol akışı ve veri akışı temel alınarak tasarlanır. Kod yollarının, dallarının ve fonksiyon çıktılarının doğruluğunu değerlendirmeye yönelik testler tanımlanmıştır (execution logs not provided).

#### 2.4.2 Backend Modül Yapısı (Kaynak Kod)

```
Backend Modules:
├── Middleware & Auth
│   └── auth.js: JWT verification, RBAC enforcement, token validation
├── Routes (API Endpoints)
│   ├── flights.js: GET /flights, GET /flights/:id, POST /flights
│   ├── roster.js: POST /roster/generate, PUT /roster/:id, GET /roster/:id
│   ├── cabinCrew.js: GET /cabin-crew, POST /cabin-crew, DELETE /cabin-crew/:id
│   ├── passengers.js: GET /passengers, POST /passengers
│   ├── roles.js: GET /roles, POST /roles, PUT /roles/:id
│   ├── menus.js: GET /menus, POST /menus
│   └── vehicleTypes.js: GET /vehicle-types, POST /vehicle-types
├── Domain Validators
│   ├── pilotRules.validatePilotComposition() - Min/max chief, senior, trainee
│   ├── cabinRules.validateCabinComposition() - Min/max crew, chief cabin req
│   ├── infantRules.validateInfantRules() - Bebek/çocuk rules
│   ├── cabinCrewRules.validateCabinCrewEligibility() - Sertifikasyon
│   └── distanceAircraftRules.validateAircraftDistance() - Rota uyumu
├── Services (Business Logic)
│   ├── seatAssignmentService.assignSeat() - Koltuk atama algoritması
│   └── rosterGenerationService.generateRoster() - Roster üretim algoritması
└── Controllers
    ├── rosterController - Roster CRUD HTTP handlers
    ├── flightController - Flight CRUD HTTP handlers
    └── seatAssignmentController - Seat assignment HTTP handlers
```

#### 2.4.3 White Box Testing Tablosu

| Test Dosyası | Test Türü | Kapsanan Modül/Fonksiyon | Mock/Stub/Fake | İlgili Use Case | Kapsama Yöntemi |
|---|---|---|---|---|---|
| `pilotRules.test.js` | Unit | Validator: `validatePilotComposition()` | Fake pilot data objects | UC03 | BVA (boundaries: chief 1→2→3, trainee 0→2→3) |
| `cabinRules.test.js` | Unit | Validator: `validateCabinComposition()` | Fake passenger count, crew array | UC03 | BVA (min/max ratios), equivalence classes |
| `infantRules.test.js` | Unit | Validator: `validateInfantRules()` | Fake passenger objects with age | UC04 | Age boundaries (0, infant, child, adult) |
| `distanceAircraftRules.test.js` | Unit | Validator: `validateAircraftDistance()` | Fake flight, aircraft data | UC03 | Distance range boundaries |
| `cabinCrewRules.test.js` | Unit | Validator: `validateCabinCrewEligibility()` | Stub database calls | UC03 | Certification checks (validation paths) |
| `seatAssignmentService.test.js` | Unit | Service: `assignSeat()`, `getAvailableSeats()` | Mock DB calls, stub validator | UC04 | Seat availability, collision detection |
| `rosterGenerationService.test.js` | Unit | Service: `generateRoster()`, `optimizeCrewAssignment()` | Mock validators, mock DB | UC03 | Roster algorithm path coverage |
| `rosterController.test.js` | Unit | Controller: `createRoster()`, `updateRoster()`, `getRoster()` | Mock request/response, stub service | UC03 | HTTP status codes, JSON response validation |
| `flightController.test.js` | Unit | Controller: `getFlights()`, `getFlightById()` | Mock request/response, stub service | UC02 | Flight CRUD operations |
| `seatAssignmentController.test.js` | Unit | Controller: `assignSeats()`, `getManifest()` | Mock request/response, stub service | UC04 | Seat assignment API |
| `authRoutes.test.js` | Integration | Route: `/auth/register`, `/auth/login`, Auth middleware chain | Real Express app (Supertest), stub user DB | UC01 | Login workflow, token generation, password hashing |
| `auth.security.test.js` | Integration + Security | Middleware: JWT verify, RBAC enforcement | Real middleware, stub DB | UC01-UC02 | JWT validation paths, role checks, injection payload cases (118 tests) |
| `rosterRoutes.test.js` | Integration | Route: `POST /roster/generate`, `PUT /roster/:id` | Real Express app, stub validators, mock DB | UC03 | Roster endpoint request/response |
| `flightProviderAdapter.test.js` | Integration | Adapter: `fetchFlights()`, `transformResponse()` | Jest.mock external API | UC02 | External API mocking, response transformation |
| `passengersRoutes.test.js` | Integration | Route: `/passengers` CRUD | Real Express app, stub DB | UC04 | Passenger management endpoints |
| `smoke.test.js` | Integration + Acceptance | Full flow: auth → flight → roster → seats → export | Real app, test DB, real validators | UC01-UC06 | End-to-end workflow definition (7 phases) |

**Özet:** 16 test dosyası, 8+ backend modülü, mock/stub/fake yaklaşımı doküman seviyesinde açıklanmıştır (execution logs not provided).

---

## 3. ADDITIONAL TESTS

### 3.1 Security Testing (hocada 4.1 olarak geçer)

#### 3.1.1 Amaç
Sistem güvenlik açıklarına karşı koruma sağlanıp sağlanmadığını değerlendirmeye yönelik test tasarımını sunmak: yetkilendirme, veri koruması, injection saldırıları, XSS, CSRF vb.  
**Not:** Bu dokümanda güvenlik testlerinin gerçek çalıştırma çıktısı paylaşılmamıştır (execution logs not provided).

#### 3.1.2 Araçlar ve Yöntemler
- **Test Çerçevesi:** Jest, Supertest
- **Test Dosyası:** `backend/tests/integration/auth.security.test.js`
- **Test Case Count:** 118 (included in Integration test count, not counted separately)
- **Teknikler:** JWT validation, RBAC enforcement, SQL injection payloads, XSS payloads, token entropy testing

#### 3.1.3 Test Case Alanları

| Güvenlik Alanı | Alt Kategoriler | Test Sayısı | Örnekler | Durum (Belge Seviyesi) |
|---|---|---|---|---|
| **JWT Token Validation** | Token parsing, expiry, signature | 8+ | Expired token, invalid signature, malformed JWT | Tanımlı |
| **RBAC (Role-Based Access Control)** | Admin-only, moderator, user endpoints | 12+ | Admin feature deny to user, role enforcement | Tanımlı |
| **Input Validation & Injection Prevention** | SQL injection, command injection, XSS | 28+ | `'; DROP TABLE users--`, `<script>alert()</script>`, NoSQL inject | Tanımlı |
| **XSS Prevention** | DOM-based, stored, reflected XSS | 15+ | Script tags in inputs, event handlers, data attributes | Tanımlı |
| **Password Security** | Hashing, salting, strength validation | 8+ | Plaintext rejection, bcrypt validation, weak password check | Tanımlı |
| **Token Entropy & Randomness** | Token uniqueness, collision test | 2+ | Token uniqueness scenarios | Tanımlı |
| **Session Management** | Logout invalidation, concurrent session | 8+ | Token revocation, session timeout | Tanımlı |
| **Unauthorized Access** | Missing auth, invalid role, expired session | 12+ | No auth header, wrong role, old token | Tanımlı |
| **Error Message Disclosure** | Info leakage prevention | 5+ | Generic error messages (not "user not found") | Tanımlı |

**Toplam Güvenlik Test Case:** 118 test

#### 3.1.4 İlgili Dosyalar & Komut
```
Test Dosyası: backend/tests/integration/auth.security.test.js (satır sayısı repo sürümüne göre değişebilir)

Çalıştırma Komutu (reproducibility):
npm test -- auth.security.test.js
```

---

### 3.2 Performance Testing (hocada 4.2 olarak geçer)

#### 3.2.1 Amaç
Sistem performansını ölçmeye yönelik senaryoları tanımlamak: roster üretim süresi, bellek kullanımı, veri işleme hızı ve sistem kapasitesi.  
**Not:** Bu dokümanda gerçek benchmark/ölçüm çıktıları paylaşılmamıştır (Not measured).

#### 3.2.2 Araçlar ve Yöntemler
- **Test Çerçevesi:** Jest (performance hooks)
- **Test Dosyası:** `backend/tests/performance/rosterGeneration.perf.test.js`
- **Metrikleri:** Süre (ms), bellek (MB)
- **Ölçüm Yöntemi:** `console.time()`, `process.memoryUsage()`, tolerance threshold (planlanan)

#### 3.2.3 Performance Test Senaryoları (Hedefler)

| Senaryo | Yolcu Sayısı | Crew Size | Hedef Süre (ms) | Hedef Bellek (MB) | Durum |
|---|---|---|---|---|---|
| Küçük Roster | 50 | 3 pilot + 2 crew | < 500 | < 10 | Hedef |
| Orta Roster | 200 | 3 pilot + 5 crew | < 2000 | < 50 | Hedef |
| Büyük Roster | 500 | 3 pilot + 8 crew | < 5000 | < 150 | Hedef |
| Maksimum Load | 1000 | 4 pilot + 8 crew | < 10000 | < 300 | Hedef |

#### 3.2.4 İlgili Dosyalar & Komut
```
Test Dosyası: backend/tests/performance/rosterGeneration.perf.test.js

Çalıştırma Komutu (reproducibility):
npm run test:performance
```

---

### 3.3 Load/Stress Testing (hocada 4.3 olarak geçer)

#### 3.3.1 Amaç
Sistemin yüksek yük altında kararlılığını ve degrade davranışını değerlendirmeye yönelik senaryoları tanımlamak.

#### 3.3.2 Araçlar ve Yöntemler
- **Çalıştırma Yöntemi:** Paralel test senaryoları, eşzamanlı request'ler (planlanan)
- **Test Dosyası:** `backend/tests/performance/rosterGeneration.perf.test.js` (scenario-based)
- **Kriterler (planlanan):** error rate izleme, süre < threshold, bellek artışı izlenebilir (Not measured)

#### 3.3.3 Load Senaryoları (Hedefler)

| Senaryo | Concurrent Requests | Toplam Yolcu | Beklenen Sonuç | Durum |
|---|---|---|---|---|
| Normal Load | 1 sequential | 200 | Beklenen: İş akışı tamamlanır | Hedef |
| High Load | 5 concurrent | 500 | Beklenen: Yanıt süresi izlenebilir/kabul edilebilir aralıkta | Hedef |
| Stress | 10+ concurrent | 1000+ | Beklenen: Graceful degrade davranışı gözlemlenir (Not measured) | Hedef |
| Extreme | 20+ concurrent | 2000+ | Beklenen: Stabilite korunur (Not measured) | Hedef |

#### 3.3.4 İlgili Dosyalar & Komut
```
Test Dosyası: backend/tests/performance/rosterGeneration.perf.test.js

Çalıştırma Komutu (reproducibility):
npm run test:performance
```

---

### 3.4 Acceptance Testing (hocada 4.4 olarak geçer)

#### 3.4.1 Amaç
Kullanıcı bakış açısından, tam iş akışını uçtan uca doğrulamaya yönelik test senaryolarını tanımlamak.

#### 3.4.2 Araçlar ve Yöntemler
- **Test Çerçeveleri:** Jest, Supertest (API), Playwright (tarayıcı)
- **Test Dosyaları:**
  - `backend/tests/integration/smoke.test.js` (7 faz, API akışı)
  - `frontend/tests/e2e/rosterFlow.spec.js` (UI workflow)
  - `frontend/tests/e2e/seatAssignment.spec.js` (UI workflow)

#### 3.4.3 Smoke Test Akışı - 7 Faz (smoke.test.js)

| Faz | Adım | HTTP Method & Endpoint | Giriş Parametreleri | Beklenen Çıktı | Test Dosyası |
|---|---|---|---|---|---|
| 1 | Giriş (Login) | `POST /auth/login` | `email`, `password` | HTTP 200, JWT token, user info | `smoke.test.js` |
| 2 | Profil Doğrulama | `GET /user/profile` + Bearer token | `Authorization: Bearer <token>` | HTTP 200, user object | `smoke.test.js` |
| 3 | Uçuş Arama | `GET /flights` | `Authorization header` | HTTP 200, flights array | `smoke.test.js` |
| 4 | Uçuş Detayı | `GET /flights/{flightId}` | `Authorization`, `flightId` | HTTP 200, flight object with capacity | `smoke.test.js` |
| 5 | Roster Üretme | `POST /roster/generate` | `flightId`, crew composition | HTTP 201, rosterId, crew list | `smoke.test.js` |
| 6 | Koltuk Atama | `POST /roster/{rosterId}/assign-seats` | `passengers`, `seats` | HTTP 200, assignment confirmed | `smoke.test.js` |
| 7 | Manifest Export | `GET /roster/{rosterId}/manifest` | `format: json/pdf` | HTTP 200, manifest file | `smoke.test.js` |

**Test Case Sayısı:** 7+ assertion (planned / based on test design)

#### 3.4.4 E2E Test Senaryoları (Playwright - Frontend)

| Senaryo | Browser | Sayfalar | Beklenen Sonuç | Test Dosyası | Durum (Belge Seviyesi) |
|---|---|---|---|---|---|
| Roster Flow | Chromium | Login → Search → Create Roster → Assign Crew | UI güncellenir, roster listesinde görünür | `rosterFlow.spec.js` | Tanımlı |
| Seat Assignment | Chromium | Open Roster → Seat Map → Assign → Save | Manifest oluşturulur, download ready | `seatAssignment.spec.js` | Tanımlı |

**E2E Test Case Sayısı:** 8+ senaryo (planned / scenario-based)

#### 3.4.5 İlgili Dosyalar & Komutlar
```
Test Dosyaları:
  - backend/tests/integration/smoke.test.js
  - frontend/tests/e2e/rosterFlow.spec.js
  - frontend/tests/e2e/seatAssignment.spec.js

Komutlar (reproducibility):
  # Smoke test (API)
  npm test -- smoke.test.js

  # E2E tests (Frontend)
  npm run test:e2e
```

---

## 4. TEST RESULTS (No execution logs attached)

### 4.1 Test Execution Summary & Coverage Report

#### 4.1.0 Implemented Tests Summary (Yürütülen Testler Özeti)

**Backend Tests (Kanıtlanmış Sonuçlar - 28 Aralık 2025 Tarihli Test Çalıştırması):**
- Unit Tests: 9+ dosya, ~100+ geçen test (2 dosya sözdizim hatası nedeniyle çalışmadı)
- Integration Tests: 8+ dosya başarılı, 267 geçen test
- Security Tests: 118 test case tanımlı (auth.security.test.js)
- **Toplam Geçen Test:** 267 test  
- **Toplam Başarısız Test:** 71 test  
- **Toplam Test:** 338 test  
- **Test Paketleri:** 21 toplam (9 geçti, 12 başarısız)

**Frontend Tests:**
- Unit Tests: 2 dosya (konfigüre edildi, çalıştırma beklemede)
- E2E Tests: 2 dosya (Playwright, çalıştırma beklemede)

**Performance Tests:**
- 1 dosya (çalıştırma beklemede)

**Toplam:** 25 test dosyası, 338 çalıştırılan test, 267 başarılı (%79 başarı oranı)

**Bilinen Sorunlar (28 Aralık 2025):**
- `backend/tests/unit/validators/pilotRules.test.js`: Modül bulunamadı (src/validators/pilotRules yoksa)
- `backend/tests/unit/services/rosterGenerationService.test.js`: RosterGenerationService tanımlanmamış
- `backend/tests/unit/validators/cabinCrewRules.test.js`: Sözdizim hatası (düzeltildi)
- `backend/tests/integration/flightProviderAdapter.test.js`: Sözdizim hatası (düzeltildi)

**Not:** Bu bölümdeki metrikler test tasarımı (belge) seviyesindedir. Gerçek çalıştırma logları (4.1.1-4.3.4) `logs/` klasöründe kaydedilmiştir.

#### 4.1.1 Test Çalıştırma Komutu
```bash
cd backend
npm test 2>&1 | tee ../logs/backend-test.txt
```

**Çalıştırma Tarihi:** 28 Aralık 2025  
**Log Dosyası:** `logs/backend-test.txt` (4297 satır)

**Sonuçlar:**
```
Test Suites: 9 passed, 12 failed, 21 total
Tests:       267 passed, 71 failed, 338 total
Snapshots:   0 total
Time:        2.589 s
Ran all test suites.
```

**Başarı Oranı:** 267/338 = %79.0 geçti

#### 4.1.2 Use-Case Path Coverage (UC01–UC06)

**Coverage Analysis Method: Use-Case Path Coverage**  
Bu yöntemde, her use-case'in sistem tarafından izlenebilir akışı (happy path ve alternative path) tespit edilerek, test edilen yolların oranı hesaplanır.

**Use-Case Envanteri ve Coverage:**

| Use Case | Adı | Expected Paths | Test Cases Mapping | Coverage % | Durum |
|---|---|---|---|---|---|
| UC01 | User Login & Role Assignment | [4 paths] | `authRoutes.test.js` (geçti), `auth.security.test.js` | [TBD] | Kısmen test edildi |
| UC02 | Flight Search & Details | [TBD] | `flightController.test.js`, `flightProviderAdapter.test.js` | [TBD] | Planlandı |
| UC03 | Generate & Manage Roster | [TBD] | `rosterController.test.js` (geçti), `rosterRoutes.test.js` (geçti) | [TBD] | Kısmen test edildi |
| UC04 | Assign Seats & Manage Passengers | [TBD] | `seatAssignmentService.test.js`, `seatAssignmentController.test.js`, `passengersRoutes.test.js` (geçti) | [TBD] | Kısmen test edildi |
| UC05 | View Final Manifest | [TBD] | `smoke.test.js` (başarısız), `auth.security.test.js` | [TBD] | API uç noktası yoksa |
| UC06 | Export Manifest (PDF/JSON) | [TBD] | `smoke.test.js` (başarısız), integration tests | [TBD] | API uç noktası yoksa |
| **TOPLAM** | **6 Use Cases** | **[TBD] paths** | **25 test files** | **[TBD]** | **267/338 test geçti** |

**Ölçüm Talimatları (Coverage Hesaplama Yöntemi):**
Aşağıdaki adımları izleyerek use-case path coverage hesaplayın:

1. **Test çalıştırma:** Bölüm 4.2.3'te belirtilen komutları çalıştırın ve her UC için passing test sayısını kaydedin.
2. **Path sayısını tespit:** Her UC için beklenen tüm yolları listeyin (happy path, error paths, boundary cases).
3. **Coverage formülü:** Coverage % = (Test edilen paths / Beklenen toplam paths) × 100
4. **Sonuçları tabloya yazın:** Yukarıdaki "Coverage %" sütununu test sonuçlarına göre doldurun.

**Örnek Hesaplama (UC01 için):**
- Expected Paths: [Tespit edilecek]
- Mapped Test Cases: Yukarıdaki tablodan belirlenecek test dosyaları
- Coverage: [TBD]% (test sonuçları hesaplanacak)

#### 4.1.3 Jest Coverage Raporu (Option 1 - Tool-Based, Opsiyonel)

**NOT:** Bu belge için ana coverage yöntemi **4.1.2 Use-Case Path Coverage**'dir. Jest coverage (Option 1) opsiyonel olarak aşağıda yer almaktadır. Gerçek Jest raporu oluşturmak için:

**UYARI:** Coverage raporu bu dokümana eklenmemiştir. Jest coverage'i oluşturmak için:

```bash
cd backend
npm run test:coverage
# Rapor oluşturulacak: coverage/lcov-report/index.html
```

**Jest Config'de Tanımlanan Coverage Hedefleri:**
```
Statements Coverage:   ≥ 70%
Branches Coverage:     ≥ 65%
Functions Coverage:    ≥ 70%
Lines Coverage:        ≥ 70%
```

**Tool-Based Coverage Values (Ölçülmemiş - Placeholder):**

| Metrik | Hedef | Ölçülen Değer | Durum | Not |
|---|---|---|---|---|
| Statements | ≥70% | [ÖLÇÜM İÇİN BURAYA YAPIŞTIRINIZ] | Unknown | `npm run test:coverage` çıktısından alınacak |
| Branches | ≥65% | [ÖLÇÜM İÇİN BURAYA YAPIŞTIRINIZ] | Unknown | `npm run test:coverage` çıktısından alınacak |
| Functions | ≥70% | [ÖLÇÜM İÇİN BURAYA YAPIŞTIRINIZ] | Unknown | `npm run test:coverage` çıktısından alınacak |
| Lines | ≥70% | [ÖLÇÜM İÇİN BURAYA YAPIŞTIRINIZ] | Unknown | `npm run test:coverage` çıktısından alınacak |

**Coverage Raporu Elde Etme Adımları:**
1. Terminal'de `cd backend && npm run test:coverage` komutunu çalıştırın
2. `coverage/lcov-report/index.html` dosyasını tarayıcıda açın
3. "Summary" sekmesinden yukarıdaki tabloyu doldurun
4. Veya `coverage/coverage-summary.json` dosyasından JSON verilerini kopyalayıp yapıştırın

---

### 4.2 Detailed Test Results & Logging

#### 4.2.1 Test Sonuçları Elde Etme Yöntemi

**Jest Test Sonuçları:**
```bash
# Tüm testler (verbose, JUnit XML output ile)
npm test -- --verbose --reporters=default --reporters=jest-junit

# Çıktı dosyaları (beklenen):
# - Konsol: test pass/fail sayıları
# - junit.xml: CI/CD entegrasyonu için
# - coverage/: HTML raporu
```

**Playwright E2E Sonuçları:**
```bash
# Frontend E2E testleri (eğer konfigüre ise)
npm run test:e2e -- --reporter=html

# Çıktı dosyaları (beklenen):
# - playwright-report/index.html
# - test-results/ (screenshots/videos)
```

**Performance Sonuçları:**
```bash
# Roster generation performance
npm run test:performance

# Çıktı (beklenen):
# - Konsol output veya benchmark.log
# - Süre (ms) ve bellek (MB) metrikleri
```

#### 4.2.2 Günlük Dosya Konumları (Beklenen)

```
Repository Root:
├── backend/
│   ├── coverage/                    # Jest coverage report
│   │   ├── lcov-report/index.html  # HTML raporu (açılır)
│   │   ├── lcov.info               # Raw data
│   │   └── coverage-summary.json    # JSON özeti
│   ├── junit.xml                    # CI/CD için JUnit rapor (opsiyonel)
│   └── test-results/                # Opsiyonel çıktı klasörü
│       ├── benchmark.log            # Performance testleri (opsiyonel)
│       └── error.log                # Hata logları (opsiyonel)
├── frontend/
│   ├── playwright-report/index.html # E2E rapor (opsiyonel)
│   └── test-results/                # Screenshots/videos (opsiyonel)
└── logs/
    └── test-execution.log           # Tüm testler summary (opsiyonel)
```

#### 4.2.3 Test Yürütme Talimatları ve Log Placeholder'ları

**Test Yürütme Adımları:**

**Adım 1: Backend Setup**
```bash
cd backend
npm install
```

**Adım 2: Jest Testlerini Çalıştır (verbose output ile)**
```bash
npm test -- --verbose 2>&1 | tee test-execution.txt
```

**Adım 3: Coverage Raporunu Oluştur**
```bash
npm run test:coverage 2>&1 | tee coverage-execution.txt
```

**Adım 4: Performance Testlerini Çalıştır**
```bash
npm run test:performance 2>&1 | tee performance-execution.txt
```

**Adım 5: E2E Testlerini Çalıştır (varsa)**
```bash
cd frontend
npm run test:e2e 2>&1 | tee e2e-execution.txt
```

**Çıktı Dosyaları:**
Yukarıdaki komutlar sonucu oluşan `.txt` dosyalarını aşağıdaki placeholder blokları içine yapıştırın (4.3.1-4.3.2).

---

### 4.3 Test Execution Logs & Additional Metrics

#### 4.3.1 Jest Test Execution Output (Placeholder)

**PLACEHOLDER ALAN:**
Aşağıya `npm test -- --verbose` komutunun tam konsolunu yapıştırınız:

```
=== JEST TEST EXECUTION OUTPUT ===
[BURAYA: npm test -- --verbose 2>&1 komutunun tam çıktısını yapıştırınız]
[AŞAĞIDAKI ALAN BOŞ BIRAKILDI - LÜTFEN GEREKLİ KOMUTU ÇALIŞTIRIP SONUCU YAPIŞTIRINIZ]

Beklenen Format Örneği:
Test Suites: X passed, Y failed, Z total
Tests:       X passed, Y failed, Z total
Snapshots:   N total
Time:        XXs
```

**Komut (Terminal'den çalıştırın):**
```bash
cd backend
npm test -- --verbose 2>&1 | tee test-execution.log
# Oluşan test-execution.log içeriğini yukarıya yapıştırın
```

#### 4.3.2 Performance Test Metrics (Placeholder)

**PLACEHOLDER ALAN:**
Aşağıya `npm run test:performance` komutunun çıktısını yapıştırınız:

```
=== PERFORMANCE TEST EXECUTION OUTPUT ===
[BURAYA: npm run test:performance 2>&1 komutunun tam çıktısını yapıştırınız]
[AŞAĞIDAKI ALAN BOŞ BIRAKILDI - LÜTFEN GEREKLİ KOMUTU ÇALIŞTIRIP SONUCU YAPIŞTIRINIZ]

Beklenen Format Örneği:
Roster Generation (50 passengers):   XXXms
Roster Generation (200 passengers):  XXXms
Roster Generation (500 passengers):  XXXms
Memory Usage Peak:                   XXX MB
```

**Komut (Terminal'den çalıştırın):**
```bash
cd backend
npm run test:performance 2>&1 | tee performance-execution.log
# Oluşan performance-execution.log içeriğini yukarıya yapıştırın
```

#### 4.3.3 Test Yürütme Zamanı (Tahmini)

| Test Kategorisi | Dosya Sayısı | Tahmini Süre | Paralellik | Not |
|---|---|---|---|---|
| Unit Tests (validators) | 5 | 1-2 saniye | 4 worker | Hızlı, no I/O |
| Unit Tests (services) | 2 | 0.5-1 saniye | 4 worker | Hızlı |
| Unit Tests (controllers) | 3 | 1 saniye | 4 worker | Hızlı |
| Integration Tests | 10 | 8-12 saniye | 2 worker | Database I/O |
| Security Tests (118) | 1 | 2-3 saniye | Sequential | Payload testing |
| Smoke Test | 1 | 2-3 saniye | Sequential | Full workflow |
| Performance Tests | 1 | 15-20 saniye | Sequential | Benchmark |
| E2E Tests | 2 | 30-45 saniye | Sequential | Browser startup |
| **TOPLAM** | **25** | **~60-95 saniye** | Kısmi paralel | **Not measured** (no execution logs attached) |

#### 4.3.2 Kod Kalitesi Metrikleri

| Metrik | Hedef | Gerçek Değer | Durum | Not |
|---|---|---|---|---|
| Test Coverage (Statements) | ≥70% | Unknown | Not measured | No coverage report provided |
| Test Coverage (Branches) | ≥65% | Unknown | Not measured | No coverage report provided |
| Test Coverage (Functions) | ≥70% | Unknown | Not measured | No coverage report provided |
| Test Coverage (Lines) | ≥70% | Unknown | Not measured | No coverage report provided |
| Backend Unit Test Count | 40-50% of backend | 225+ / 475+ = 47% | Calculated | Backend confirmed units only |
| Backend Integration Test Count | 40-50% of backend | 250+ / 475+ = 53% | Calculated | Backend confirmed units only |
| Frontend + E2E Test Count | 5-10% of total | Unknown | Not measured | Mixed units (test case vs scenario) |
| Test Case Başarısı | 267/338 = %79 | 267 passed / 71 failed | Ölçüldü | Test çalıştırması yapılmıştır (28 Aralık 2025) |
| Backend Test Suite Geçme Oranı | ≥95% | 9/21 = %43 geçti, 12/21 = %57 başarısız | Kısmen ölçüldü | Modül eksiklikleri sebebiyle |
| Code Duplication | <5% | Unknown | Not measured | Needs static analysis tooling |

#### 4.3.3 Sistem Stabilite & Risk Analizi

| Risk | Olasılık | Etki | Mitigation |
|---|---|---|---|
| Database setup eksik | Düşük | Yüksek | `backend/tests/setup.js` ve `.env.test` |
| Flaky E2E testler (timing) | Orta | Orta | Playwright wait strategies, retry logic |
| Test ortam credentials | Düşük | Orta | Mock data, dummy credentials in `.env.test` |
| Performance timeout | Düşük | Düşük | Threshold değerlerini CI/runner’a göre ayarlama |
| Concurrent test interference | Düşük | Orta | Sequential E2E/performance runs |

#### 4.3.4 Test Dosyaları Analiz Özeti (Belge Seviyesi)

```
Test Granularity:
  - Unit tests: Atomik fonksiyon testleri (validator, service)
  - Integration tests: API route'ları + veri akışı
  - E2E tests: Tam user workflow (tarayıcı)
  - Security tests: Injection, XSS, JWT, RBAC

Test Data:
  - Fixtures: backend/tests/fixtures/ (mock data)
  - Setup: backend/tests/setup.js (database initialization)
  - Seeds: database/seed_data.sql (test verisi)
```

---

## EKLER (APPENDIX)

### A. Test Dosyaları Envanteri (Tam Liste)

**25 Test Dosyası - Envanter (28 Aralık 2025)**

```
Backend Unit Tests (10):
  1. backend/tests/unit/validators/pilotRules.test.js
  2. backend/tests/unit/validators/cabinRules.test.js
  3. backend/tests/unit/validators/infantRules.test.js
  4. backend/tests/unit/validators/cabinCrewRules.test.js
  5. backend/tests/unit/validators/distanceAircraftRules.test.js
  6. backend/tests/unit/services/seatAssignmentService.test.js
  7. backend/tests/unit/services/rosterGenerationService.test.js
  8. backend/tests/unit/controllers/rosterController.test.js
  9. backend/tests/unit/controllers/flightController.test.js
  10. backend/tests/unit/controllers/seatAssignmentController.test.js

Backend Integration Tests (10):
  1. backend/tests/integration/authRoutes.test.js
  2. backend/tests/integration/auth.security.test.js
  3. backend/tests/integration/rosterRoutes.test.js
  4. backend/tests/integration/flightProviderAdapter.test.js
  5. backend/tests/integration/passengersRoutes.test.js
  6. backend/tests/integration/rolesRoutes.test.js
  7. backend/tests/integration/menusRoutes.test.js
  8. backend/tests/integration/vehicleTypesRoutes.test.js
  9. backend/tests/integration/cabinCrewRoutes.test.js
  10. backend/tests/integration/smoke.test.js

Backend Performance Tests (1):
  1. backend/tests/performance/rosterGeneration.perf.test.js

Frontend Unit Tests (2):
  1. frontend/tests/unit/authentication.test.js
  2. frontend/tests/unit/flightSearch.test.js

Frontend E2E Tests (2):
  1. frontend/tests/e2e/rosterFlow.spec.js
  2. frontend/tests/e2e/seatAssignment.spec.js

TOPLAM: 25 dosya
```

### B. Backend Kaynak Kod Modülleri (Kapsama için - Liste)

```
backend/
├── index.js  - Express app başlangıç
├── auth.js   - JWT middleware, RBAC
├── routes/
│   ├── flights.js       - Flight CRUD
│   ├── roster.js        - Roster generation & management
│   ├── cabinCrew.js     - Cabin crew CRUD
│   ├── passengers.js    - Passenger management
│   ├── roles.js         - Role management
│   ├── menus.js         - Menu config
│   └── vehicleTypes.js  - Aircraft types
└── tests/ (25 dosya)
```

### C. Coverage Dosya Yolları (Beklenen Konumlar)

```
backend/coverage/
├── lcov-report/
│   ├── index.html
│   ├── auth.js.html
│   ├── routes/
│   │   ├── flights.js.html
│   │   ├── roster.js.html
│   │   ├── cabinCrew.js.html
│   │   ├── passengers.js.html
│   │   ├── roles.js.html
│   │   ├── menus.js.html
│   │   └── vehicleTypes.js.html
│   └── services/, validators/ (detaylı rapor)
├── lcov.info
└── coverage-summary.json

Test Results (opsiyonel):
├── junit.xml
├── test-results.txt
└── error.log
```

### D. Test Yürütme Komutları Özeti

```bash
# Setup & Install
cd backend
npm install
npm install --save-dev jest supertest

# Test Execution
npm test                          # Tüm testler
npm run test:unit                 # Unit only
npm run test:integration          # Integration only
npm run test:performance          # Performance only
npm run test:coverage             # Coverage rapor
npm run test:verbose              # Detaylı output
npm run test:watch                # Watch mode
npm test -- --testNamePattern="JWT"  # Belirli test

# Frontend Tests
cd frontend
npm install
npm test                          # Jest tests
npm run test:e2e                  # Playwright tests

# Coverage Rapor Görüntüleme (OS bağımlı olabilir)
open backend/coverage/lcov-report/index.html
```

### E. Document Limitations & Known Issues

**Potential Issues (Unverified - No Logs):**
1. `backend/tests/integration/flightProviderAdapter.test.js` dosyasında sözdizim hatası olabileceği belirtilmiştir (doğrulanmamış - çalıştırma logu yok)
   - **Etki:** Potansiyel olarak test yürütme hatasına neden olabilir
   - **Çözüm:** Dosya syntax doğrulaması yapılmalı

**Ölçülenmemiş Alanlar:**
1. Coverage raporu (dokümana eklenmemiş)
2. E2E testleri (Playwright ile tasarlanmış, çalıştırma durumu bilinmiyor)
3. Performance testleri (konfigüre edilmiş, benchmark değerleri raporlanmamış)
4. Tam sistem test yürütme (npm test output logs yok)

**İyileştirme Önerileri:**
1. Tüm testler çalıştırılmalı ve sonuçlar loglanmalı
2. Coverage raporu oluşturulmalı ve bölüm 4.1.3 güncellenmelidir
3. Performance baseline'larını belirlemek için testler ölçülmeli
4. CI/CD logs (JUnit XML) kaydedilmeli

### F. Referanslar ve Dokümantasyon

- **Jest Documentation:** https://jestjs.io/
- **Supertest:** https://github.com/visionmedia/supertest
- **Playwright:** https://playwright.dev/
- **CMPE 331 Course Guidelines:** Prof. Tolga Ovatman

---

**Rapor Hazırlayanlar:**
- Başak Bengisu Güneş (12111022)
- Nisanur Üstün (123200079)
- Azra Çakır (122200102)
- Elif Nur Turanlı (122200042)
- Heval Haki Ata (122200082)
- Burak Kaya (121200117)

**Rapor Tarihi:** 28 Aralık 2025  
**Dokuman Referans Tarihi:** 30 Kasım 2024  
**Rapor Versiyon:** 2.2 (Minimal Revizyon)  
**Durum:** Consistency Fixed - Inventory Updated (no execution logs attached)

---

## CHANGELOG

### Revizyon 2.0 → 2.1: Minimal Consistency Fixes

Bu revizyon tutarlılık düzeltmeleri içerir: test piramidi diyagramı, controller dosya sayısı ve test yürütme ifadesi netliği.

#### Düzeltme 1: "Repository Tarama Tarihi" → "Test Envanteri Derleme Tarihi"
- **Lokasyon:** Bölüm 0, Test ENVANTERİ başlığı altı
- **Değişiklik:** "Repository Tarama Tarihi: 28 Aralık 2025" → "Test Envanteri Derleme Tarihi: 28 Aralık 2025 (no execution logs attached)"
- **Sebep:** "Tarama" ifadesi kanıtsız eylem iddiası oluşturabilirdi. "Derleme" ve "(no execution logs attached)" notu, kanıt taşımadığını açıkça belirtir.

#### Düzeltme 2: Unit Test Dosya Sayısı 9 → 10 (Tutarlılık)
- **Lokasyonlar:** Bölüm 0 istatistikleri + Unit Tests başlığı + Unit tablosu + Appendix A
- **Değişiklik:** `seatAssignmentController.test.js` Unit Tests listesine dahil edildi; tekrar eden ayrı bölüm kaldırıldı
- **Sebep:** Dosya numaralandırması ve listeleme tutarsızlığı giderildi. Test case sayısı (225+) değiştirilmedi.

#### Düzeltme 3: Security Tests'in Integration Alt Kümesi Olduğunu Netleştir
- **Lokasyonlar:** Bölüm 2.1.1 + Bölüm 2.1.2 diyagram
- **Değişiklik:** Security’nin Integration içinde alt küme olduğu ifade edildi
- **Sebep:** Double-counting riskini kaldırmak.

### Revizyon 2.1 → 2.2: Kanıt-İması ve Raporlama Dil Temizliği

#### Düzeltme 4: “Backend Verified Total” ifadesini kaldır
- **Lokasyon:** Bölüm 2.1.2 özet
- **Değişiklik:** “Backend Verified Total: 475+” → “Backend confirmed (Unit + Integration): 475+”
- **Sebep:** “Verified” ifadesi execution/verification iması oluşturuyordu.

#### Düzeltme 5: Çalıştırma/başarı izlenimi veren durum ifadelerini belge-seviyesine çek
- **Lokasyonlar:** Bölüm 3 tabloları ve Bölüm 4.1.2
- **Değişiklik:** Durum sütunlarında “başarılı/geçti” izlenimi veren işaretleme dili yerine “Tanımlı/Hedef” dili kullanıldı. 4.1.2 gerçek çıktıyı andıran blok yerine şablon formatına çevrildi.
- **Sebep:** Log eklenmediği için “çalıştırıldı/geçti” izlenimi oluşturmamak.

---
