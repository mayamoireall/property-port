# VAULT — Private Real Estate Network (MVP)

> Doğrulanmış luxury emlak profesyonelleri için **kapalı portföy ağı**.
> "Biz açık ilan sitesi değiliz. Doğrulanmış luxury emlak profesyonellerinin kapalı portföy ağıyız."

Bu repo, Cursor ile geliştirilecek MVP için hazırlanmış teknik dokümantasyonu içerir. Aşağıdaki dosyaları **Cursor context'ine** ekleyerek geliştirmeye başlayabilirsin.

---

## MVP Kapsamı (bu sürümde yapılacaklar)

Bu MVP yalnızca **4 ana ekranı** hedefler:

| # | Ekran | Dosya referansı | Amaç |
|---|-------|-----------------|------|
| 1 | **İlan Arama** (Portföy Ara) | `docs/03-frontend.md` | Liste/grid + filtre + ilan detay + request access |
| 2 | **İlan Yayınlama** (Yeni İlan Ekle) | `docs/03-frontend.md` | 6 adımlı wizard ile ilan oluşturma |
| 3 | **Dashboard** (Ana Sayfa) | `docs/03-frontend.md` | İstatistik kartları + son ilanlar + aktivite |
| 4 | **Pricing** (Planınızı Seçin) | `docs/03-frontend.md` | Basic / Pro / Elite planları + dopingler |

MVP **dışında** kalanlar (sonraki sürümler): PDF generator, WhatsApp import, native mobil app, gelişmiş AI matching, duplicate detection, deal room, komisyon yönetimi, ödeme otomasyonu.

---

## Doküman Haritası

| Dosya | İçerik |
|-------|--------|
| `docs/00-overview.md` | Ürün vizyonu, kullanıcı rolleri, çekirdek akış |
| `docs/01-tech-stack.md` | Seçilen teknolojiler ve gerekçeleri |
| `docs/02-database.md` | **Database** — şema, tablolar, RLS, ilişkiler |
| `docs/03-frontend.md` | **Frontend** — sayfa yapısı, komponentler, tasarım sistemi |
| `docs/04-backend.md` | **Backend** — API yapısı, auth, storage, iş kuralları |
| `docs/05-setup.md` | Cursor + lokal kurulum adımları, env değişkenleri |

> İstenen üç ayrı not: **Frontend → `03-frontend.md`**, **Backend → `04-backend.md`**, **Database → `02-database.md`**.

---

## Marka / Tasarım Özeti

- **İsim:** VAULT — Private Real Estate Network
- **Tema:** Koyu (near-black `#0B0E11` arka plan) + altın aksan (`#D4A24E` / `#E5B968`)
- **Hedef his:** Premium, güvenli, kapalı kulüp (members-only)
- **Tipografi:** Serif logo (Playfair/Cormorant tarzı) + sans-serif gövde (Inter)

---

## Hızlı Başlangıç

```bash
# 1. Bağımlılıklar
npm install

# 2. Ortam değişkenleri
cp .env.example .env.local   # docs/05-setup.md'deki değerleri doldur

# 3. Çalıştır
npm run dev
```

Detaylar için `docs/05-setup.md`.
