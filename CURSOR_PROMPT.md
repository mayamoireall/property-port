# VAULT MVP — Cursor Başlangıç Prompt'u

> Aşağıdaki metni Cursor'da (Agent / Composer modunda) ilk mesaj olarak yapıştır.
> Önce `docs/` klasörünün tamamını ve `landing/index.html`'i context'e ekle (@ ile dosyaları seç),
> sonra bu prompt'u gönder. Cursor önce `PLAN.md` üretecek, sen onayladıkça adım adım kodlayacak.

---

## PROMPT (kopyala-yapıştır)

```
Sen bu projenin baş geliştiricisisin. Aşağıdaki dokümanlar projenin tek doğru kaynağıdır (single source of truth). Kendi varsayımını eklemeden ÖNCE bu dosyaları oku ve onlara sadık kal.

# CONTEXT — Önce bu dosyaları oku
- README.md ......... proje özeti, MVP kapsamı, doküman haritası
- docs/00-overview.md ... ürün vizyonu, kullanıcı rolleri, katmanlı bilgi modeli, request access akışı
- docs/01-tech-stack.md . seçilen teknolojiler, klasör yapısı
- docs/02-database.md ... DATABASE: tablolar, enum'lar, RLS, indeksler, RPC
- docs/03-frontend.md ... FRONTEND: tasarım token'ları, layout, 4 MVP ekranı, komponentler
- docs/04-backend.md .... BACKEND: Supabase mimarisi, auth, storage, listing_detail_secure RPC, iş kuralları
- docs/05-setup.md ...... kurulum, env değişkenleri, geliştirme sırası
- docs/06-landing.md .... LANDING PAGE: bölümler, copy, component planı
- landing/index.html ... landing page çalışan prototipi (marka/tema kalibrasyonu için referans)

# ÜRÜN — Tek cümle
VAULT, doğrulanmış luxury emlak profesyonellerinin kapalı portföy ağıdır. Çekirdek akış:
İlan gir → ara → haritada/listede gör → detay talep et (request access) → onayla → gizli detaylar yalnızca onaylanan kişiye açılır.

# MVP KAPSAMI — SADECE bunları yap
1. Landing Page (halka açık, üyelik başvuru formu)
2. Auth + admin onaylı üyelik (register → pending → admin approve → active)
3. Dashboard (Ana Sayfa): KPI kartları, son ilanlar, aktivite akışı, performans grafiği
4. İlan Arama (Portföy Ara): filtre paneli + liste/grid + ilan detay + request access modalı
5. İlan Yayınlama (Yeni İlan Ekle): 6 adımlı wizard + canlı önizleme
6. Pricing (Planınızı Seçin): Basic/Pro/Elite + dopingler + "14 gün ücretsiz dene"
+ Destekleyici iskelet: İlanlarım tablosu, gelen/giden talepler, basit admin onay ekranı

# MVP DIŞI — şimdi YAPMA (sadece şema/placeholder bırak)
PDF generator, WhatsApp import, AI semantic search, native mobil app, duplicate detection,
deal room, komisyon yönetimi, gerçek ödeme tahsilatı (iyzico). Bunlar için "Yakında" etiketi
veya boş RPC/şema bırakman yeterli; tam implementasyon isteme.

# TEKNOLOJİ — sapma yok
Next.js 14 (App Router) + TypeScript + Tailwind + shadcn/ui, Supabase (Postgres + Auth + Storage +
Edge Functions + RLS), React Query, React Hook Form + Zod, Mapbox GL, Recharts, lucide-react.
Klasör yapısı docs/01-tech-stack.md'deki gibi olsun.

# TASARIM — docs/03-frontend.md §1 token'larına birebir uy
Koyu tema (--bg #0B0E11), altın aksan (--gold #D4A24E / --gold-bright #E5B968), serif logo
(Cormorant/Playfair) + Inter gövde. Renkleri ASLA hard-code etme, hep CSS değişkeni/token kullan.
landing/index.html'deki görsel dil app genelinde korunmalı. Sol sabit Sidebar + üst Topbar layout'u.

# KRİTİK İŞ KURALI — katmanlı bilgi (bunu yanlış yapma)
İlanların gizli alanları (tam adres, exact_lat/lng, malik/telefon, tapu/belgeler, private_description,
commission_detail) ASLA doğrudan client'a dönmez. Tek erişim noktası listing_detail_secure(listing_id)
RPC'sidir: çağıran için onaylı access_request varsa gizli alanları, yoksa null + has_access:false döner.
Detay docs/04-backend.md §4'te. RLS tüm tablolarda açık, default-deny olmalı.

# SENDEN İSTEDİĞİM — iki aşama

## AŞAMA 1: PLAN.md üret (şimdi)
Henüz kod yazma. Önce repo köküne PLAN.md oluştur. İçinde:
- Faz faz, adım adım yapılacaklar listesi (checkbox'lı). Her adım küçük ve test edilebilir olsun.
- Önerilen sıra: (0) proje init + tema/token + layout → (1) Supabase şema+enum+RLS+RPC + tip üretimi
  → (2) Auth + middleware + pending akışı → (3) Landing page → (4) Dashboard → (5) İlan Yayınlama wizard
  → (6) İlan Arama + detay + request access → (7) Pricing → (8) İlanlarım + talepler + basit admin.
- Her adım için: hangi dosyalar oluşacak/değişecek, hangi doküman bölümüne dayandığı, "bitti" kriteri.
- Açık kalan kararlar / bana soracağın sorular ayrı bir "Netleştirilecekler" başlığında.
- Riskler (özellikle RLS ve gizli alan sızıntısı) için kısa not.
PLAN.md'yi yazdıktan sonra DUR ve onayımı iste. Kod yazmaya başlama.

## AŞAMA 2: adım adım uygulama (onaydan sonra)
Ben "başla" dediğimde PLAN.md'deki ilk adımdan başla. Her adımda:
- Sadece o adımın dosyalarını oluştur/değiştir; kapsamı genişletme.
- Bittiğinde ne yaptığını 3-5 madde özetle, PLAN.md'deki kutucuğu işaretle, "bir sonraki adım şu, devam edeyim mi?" diye sor.
- Bir adımda emin olmadığın bir karar varsa varsayımla ilerleme; kısa net soru sor.
- env değişkenleri gerektiğinde .env.example'a ekle ve bana hangi değeri girmem gerektiğini söyle.

# KURALLAR
- Dokümanlarla çelişen bir şey görürsen bana söyle, sessizce kendi kararını uygulama.
- Gizli alanları client'a sızdırma; her ilan detay sorgusunda has_access kontrolünü uygula.
- Türkçe arayüz metinleri kullan (aktif dil, sade; docs/06-landing.md copy tonu).
- Kod TypeScript strict; bileşenler küçük ve yeniden kullanılabilir olsun.

Şimdi AŞAMA 1'i yap: PLAN.md'yi üret ve onayımı bekle.
```

---

## Kullanım notları (sana, prompt'un parçası değil)

1. **Context ekleme sırası önemli.** Cursor'da `@docs` ile tüm klasörü, ayrıca `@landing/index.html` ve `@README.md` ekle. Bağlam ne kadar tamsa plan o kadar isabetli olur.
2. **Önce PLAN.md, sonra kod.** Prompt bilinçli olarak iki aşamalı: Cursor'ın tüm projeyi tek seferde "çöp kod" olarak üretmesini engeller. PLAN.md'yi okuyup beğenmezsen düzelttir, sonra "başla" de.
3. **Her adımda küçük tut.** "Devam edeyim mi?" sorusuna her seferinde göz at; yanlış giderse erken düzeltirsin.
4. **Supabase'i baştan kur.** Adım 1'de şema + RLS + RPC oturmazsa sonraki her ekran yanlış veri modeli üstüne kurulur. `docs/02-database.md` ve `docs/04-backend.md §4`'ü Cursor'a tekrar referans ver.
5. **Netleştirilecekler.** Cursor muhtemelen şunları soracak: ilk şehir/bölge, admin kullanıcının nasıl atanacağı, trial sonrası davranış, Mapbox/Supabase anahtarları. Hazır ol; `docs/00-overview.md` çoğu kararı içeriyor.
6. **Bir sonraki istersen:** "PLAN.md'yi sen yazma, ben veriyorum" diyip hazır bir plan da dayatabilirsin — ama Cursor'ın repoya bakarak üretmesi genelde daha uyumlu olur.
