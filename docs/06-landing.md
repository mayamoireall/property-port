# 06 — LANDING PAGE

> Halka açık tanıtım sayfası (giriş yapmamış ziyaretçi için). Amaç: ürünü anlatmak ve **üyelik başvurusu / demo talebi** almak.
> İlk dönemde açık kayıt yok — **başvuru + admin onayı** premium hissi verir.

İki çıktı bu sette var:
- Bu doküman → yapı, bölümler, copy ve component planı.
- `landing/index.html` → çalışan statik prototip (Cursor'da `app/(marketing)/page.tsx`'e taşınabilir).

---

## 1. Konumlandırma

- **Ana iddia:** "Biz açık ilan sitesi değiliz. Doğrulanmış luxury emlak profesyonellerinin kapalı portföy ağıyız."
- **Marka dili:** Private, Verified, Off-market, Confidential, Network, Access, Portfolio, Approved, Trusted.
- **Kaçınılan dil:** ucuz, herkes için, açık/seri ilan, bedava, "sahibinden alternatifi".
- **His:** luxury real estate + private banking + modern SaaS. Az ama güçlü kelime.

---

## 2. Tasarım dili (web app ile aynı token seti)

`docs/03-frontend.md` §1 ile birebir aynı: koyu zemin (`#0B0E11`), altın aksan (`#D4A24E`/`#E5B968`), serif logo (Cormorant/Playfair) + Inter gövde. Landing, app'in koyu/altın diline sadık kalır ki başvurudan girişe geçiş kopuk hissettirmesin.

**Landing'e özgü imza öğesi:** hero'daki "kilitli portföy kartı" — açık alanlar net, gizli alanlar (tam adres / malik / belgeler) **buzlu/kilitli** gösterilir ve "Detay Talep Et" ile açılır. Ürünün tek cümlelik vaadini görselle anlatır.

---

## 3. Bölüm bölüm yapı (yukarıdan aşağıya)

### 3.1 Üst navigasyon (sticky)
- Sol: **VAULT** logo + "PRIVATE REAL ESTATE NETWORK" alt yazı.
- Orta: Nasıl Çalışır · Özellikler · Güven · Fiyatlandırma.
- Sağ: **Giriş Yap** (ikincil) + **Üyelik Başvurusu** (birincil, altın).
- Mobilde hamburger menü.

### 3.2 Hero
- **Eyebrow:** "Davetle Üyelik · Doğrulanmış Profesyoneller"
- **H1:** "Kapalı portföyleriniz, doğru kişide kalsın."
- **Alt metin:** "Luxury emlak profesyonelleri için kapalı portföy ağı. Tam adres, malik bilgisi ve belgeler sizin onayınız olmadan görünmez."
- **CTA:** "Üyelik Başvurusu" (birincil) + "Nasıl Çalıştığını Gör" (ikincil).
- **Sağ görsel:** kilitli portföy kartı mockup'ı (açık alanlar + kilitli bilgiler + yaklaşık konum dairesi).
- **Güven şeridi:** "256-bit SSL · KVKK uyumlu · Sadece doğrulanmış üyeler".

### 3.3 Problem → Çözüm
Başlık: "WhatsApp gruplarındaki karmaşayı kapalı bir ağa taşıyın."

| Problem | VAULT çözümü |
|---------|--------------|
| Dağınık paylaşım, kaybolan portföyler | Tek yerde, aranabilir kapalı ağ |
| Kontrol kaybı (ilanım çalınır korkusu) | Katmanlı bilgi + erişim talebi onayı |
| Düşük verim, yanlış kişiye ulaşma | Doğrulanmış üyeler + niyetli talepler |

### 3.4 Nasıl Çalışır (4 adım — gerçek sıra olduğu için numaralı)
1. **İlanını ekle** — açık ve gizli alanları ayır.
2. **Bölge ve haritada yayınla** — tam pin değil, yaklaşık konum.
3. **Talep al** — niyetli alıcı bilgisiyle erişim talebi gelir.
4. **Onayla ve eşleş** — onayda gizli detaylar yalnızca o kişiye açılır.

### 3.5 Özellikler (kart grid)
- Kapalı İlan Sistemi (açık/gizli alan)
- Harita Bazlı Keşif (yaklaşık konum dairesi)
- Talep Onay Mekanizması (request access)
- Belge & Fotoğraf Yönetimi (kilitli PDF/tapu)
- AI Concierge ile Hızlı İlan *(yakında)*
- PDF Portföy Oluşturucu *(yakında)*

### 3.6 Güven & Gizlilik
- Doğrulanmış üyelik (yetki belgesi/vergi levhası ile onay).
- Katmanlı bilgi — gizli alanlar onaysız asla görünmez.
- Erişim logları, watermark, mükerrer talep engeli.
- "Davetle giriş + admin onayı" → kapalı kulüp kalitesi.

### 3.7 Fiyatlandırma teaser
3 plan özeti (Basic 2.500₺ · Pro 5.000₺ · Elite 10.000₺) + "14 Gün Ücretsiz Dene" → tam pricing sayfasına link. (Detay: `docs/03-frontend.md` §6.)

### 3.8 Başvuru / Demo (CTA bölümü)
- Form alanları: ad soyad, telefon, e-posta, firma, uzmanlık bölgesi, mesaj.
- Buton: **"Başvuruyu Gönder"** → toast: "Başvurunuz alındı. Ekibimiz doğrulama için sizinle iletişime geçecek."
- Not: açık kayıt yerine başvuru olduğu net belirtilir.

### 3.9 Footer
Logo + kısa açıklama · bağlantılar (Ürün, Şirket, Yasal: KVKK, Kullanım Şartları, Gizlilik) · iletişim · © VAULT.

---

## 4. Component planı (Next.js'e taşırken)

`app/(marketing)/page.tsx` + `components/marketing/`:
`Nav`, `Hero`, `LockedPortfolioCard`, `ProblemSolution`, `HowItWorks`, `FeatureGrid`, `TrustSection`, `PricingTeaser`, `ApplyForm`, `Footer`.

- Form → React Hook Form + Zod; submit → `applications` tablosuna yazar (admin onay kuyruğu) veya basit e-posta/Edge Function.
- Tüm renkler token'dan; copy yukarıdaki gibi (active voice, sade).
- Erişilebilirlik: görünür focus, reduced-motion'a saygı, mobil uyum.

---

## 5. Prototip
`landing/index.html` — bağımsız çalışan tek dosya (CDN Tailwind yok; saf CSS, kendi token'ları). Tarayıcıda aç → tüm bölümler + başvuru formu (statik) çalışır. Cursor'da referans/marka kalibrasyonu için kullan, sonra React bileşenlerine böl.
