# Katkıda Bulunma Rehberi

Öncelikle SkyRoster projesine katkıda bulunmak istediğiniz için teşekkür ederiz! Aşağıdaki yönergeleri takip ederek projeye katkıda bulunabilirsiniz.

## Başlangıç

1. Projeyi fork edin
2. Yerel ortamınızda klonlayın:
   ```bash
   git clone https://github.com/YOUR_USERNAME/skyroster.git
   cd skyroster
   ```

3. Yeni bir branch oluşturun:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Geliştirme Ortamı

Geliştirme ortamını kurmak için [INSTALLATION.md](./INSTALLATION.md) ve [SETUP_GUIDE.md](./SETUP_GUIDE.md) dosyalarına bakınız.

### Hızlı Başlangıç

```bash
# Tüm bağımlılıkları kurun
npm install

# Backend başlatın
cd backend
npm install
npm start

# Yeni terminalden frontend başlatın
cd frontend
npm install
npm start

# Database migrasyonları çalıştırın
# Detaylar için database/README.md'ye bakınız
```

## Kodlama Standartları

### JavaScript/Node.js
- ES6+ söz dizimini kullanınız
- const/let tercih edin, var'dan kaçının
- Anlamlı değişken ve fonksiyon adları kullanınız
- JSDoc yorumları ekleyiniz kritik fonksiyonlar için

### Stil
- 2 boşluk indentasyon
- Semicolon kullanınız
- Trailing comma'dan kaçının (eski Node sürümleri için)

### Naming Conventions
- Dosyalar: kebab-case (example-file.js)
- Fonksiyonlar/Değişkenler: camelCase (myFunction)
- Sabitler: UPPER_SNAKE_CASE (API_KEY)
- Sınıflar: PascalCase (MyClass)

## Git Commit Mesajları

Açık ve anlaşılır commit mesajları yazınız:

```
[TYPE] Brief description

Optional longer description explaining the changes
if they are complex or need context.

Fixes #123 (if applicable)
```

**TYPE türleri:**
- `feat:` Yeni özellik
- `fix:` Hata düzeltmesi
- `docs:` Dokümantasyon güncellemesi
- `style:` Kodlama stili değişiklikleri (boşluk, format vb.)
- `refactor:` Kod yeniden yapılandırması
- `test:` Test ekleme/güncelleme
- `chore:` Build, dependency güncellemeleri

Örnek:
```
feat: Add flight roster generation endpoint

Implements the POST /api/rosters endpoint that generates
a flight roster based on crew availability and flight schedules.

Fixes #42
```

## Pull Request Süreci

1. Kodunuzu test edin:
   ```bash
   npm test
   ```

2. Değişiklikleri Push edin:
   ```bash
   git push origin feature/your-feature-name
   ```

3. GitHub'da Pull Request oluşturun
4. PR açıklamasında:
   - Değişiklikler hakkında netadata sağlayın
   - Çözülen sorunlara referans verin
   - Test adımlarını belirtin

## Pull Request Kontrol Listesi

- [ ] Kodunuz linting kontrolünü geçti
- [ ] Yeni testler eklemiş ya da mevcutları güncellemişsiniz
- [ ] Test senaryolarından geçti (npm test)
- [ ] Dokümantasyon güncellenmiş
- [ ] Commit mesajları açık ve anlamlı
- [ ] Tabandaki branch'ten güncellemişsiniz

## Testing

Test yazmanız gerekir:

```bash
# Tüm testleri çalıştırın
npm test

# Belirli bir dosya için testleri çalıştırın
npm test -- path/to/file.test.js

# Coverage raporu al
npm test -- --coverage
```

## Dokümantasyon

Kodunuzda önemli işlevler ve modüller için dokümantasyon sağlayın:

```javascript
/**
 * Bir uçuş rostesi oluşturur
 * @param {Array} crews - Müsait gemi ekipleri
 * @param {Array} flights - Planlanan uçuşlar
 * @returns {Object} Oluşturulan roster
 * @throws {Error} Geçersiz gemi ekibi verisi
 */
function generateRoster(crews, flights) {
  // Implementation
}
```

## Sorunları Bildirme

Hata bulursanız, lütfen GitHub Issues'de bildirin:

1. Sorun için açık bir başlık verin
2. Hata açıklamasını detaylı yapın
3. Yeniden üretme adımlarını sağlayın
4. Beklenen vs gerçek davranışı açıklayın
5. Ekran görüntüleri/loglar ekleyin (uygunsa)

## Sorular?

- Issues bölümüne soru sorun
- Discussions sekmesini kullanın

Tekrar teşekkür ederiz!
