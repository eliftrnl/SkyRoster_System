# Güvenlik Politikası

## Desteklenen Sürümler

| Sürüm | Desteklenir |
| --- | --- |
| 1.x | ✅ |

## Güvenlik Açığı Raporlama

**Güvenlik açığını herkese açık şekilde açıklamayınız!**

Güvenlik açığı bulursanız, lütfen GitHub Security Advisory'si aracılığıyla özel olarak bildirin:

1. GitHub repo sayfasına gidin
2. "Security" sekmesini tıklayın
3. "Advisories" → "New draft security advisory" seçin
4. Açığı detaylı şekilde açıklayın

**Lütfen şunları eklemeyi unutmayın:**
- Açığın türü (XSS, SQL Injection, Authentication bypass vb.)
- Etkilenen sürüm(ler)
- Yeniden üretme adımları
- Olası çözümler (eğer var ise)

## Güvenlik Kontrol Lisesi

Bu proje şu güvenlik uygulamalarını takip eder:

- ✅ Input validation ve sanitization
- ✅ SQL injection koruması (parameterized queries)
- ✅ CORS güvenliği
- ✅ Rate limiting
- ✅ Authentication ve Authorization kontrolleri
- ✅ Şifreli password storage (bcrypt)
- ✅ HTTPS desteği
- ✅ Security headers (HSTS, X-Frame-Options vb.)
- ✅ Bağımlılık güvenliği kontrolleri (npm audit)
- ✅ Güvenlik testleri

## Bağımlılık Güncellemeleri

Kritik güvenlik açıkları için bağımlılıklar otomatik olarak kontrol edilir.

Yüksek riskli açıklar için patch sürümleri hemen yayınlanır.

## İletişim

Güvenlik ile ilgili sorular veya endişeler için:
- Security advisory'si açın (gizli kalır)
- Email: security@skyroster.dev (uygunsa)

Raporunuzda ayrıntılı bilgi sağladığınız için teşekkür ederiz!
