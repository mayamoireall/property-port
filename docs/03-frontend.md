# 03 — FRONTEND (Arayüz Yapısı)

> Next.js 14 (App Router) + TypeScript + Tailwind + shadcn/ui.
> Tüm ekranlar **koyu tema + altın aksan**, sol sabit navigasyon + üst topbar layout'u kullanır.

---

## 1. Tasarım sistemi (design tokens)

```css
/* tailwind.config + globals.css değişkenleri */
--bg:            #0B0E11;   /* ana arka plan (near-black) */
--surface:       #14181D;   /* kart yüzeyi */
--surface-2:     #1B2026;   /* iç kart / input */
--border:        #262C33;
--text:          #E8EAED;   /* ana metin */
--text-muted:    #8A929C;   /* ikincil metin */
--gold:          #D4A24E;   /* birincil aksan */
--gold-bright:   #E5B968;   /* hover / vurgulu */
--gold-soft:     rgba(212,162,78,0.12); /* aktif nav arka plan */
--success:       #3FB87A;
--warning:       #E0A23B;
--danger:        #D9534F;
--radius:        12px;
```

- **Fontlar:** `Cormorant`/`Playfair` → logo "VAULT"; `Inter` → tüm gövde.
- **Kart stili:** `bg-surface`, `border border-border`, `rounded-xl`, hafif iç gölge.
- **Birincil buton:** altın dolgu, koyu metin (`bg-gold text-[#0B0E11]`).
- **İkincil buton:** çizgili, şeffaf zemin, altın metin.
- **Rozetler:** Elite Member → altın çerçeve; durum etiketleri (Aktif/Pasif/Onay Bekliyor/Satıldı) renk kodlu.

---

## 2. Ortak layout

### `components/layout/Sidebar.tsx`
Sol sabit dikey nav. Bölümler:
- **Üst:** logo (VAULT / PRIVATE REAL ESTATE NETWORK)
- **Menü:** Ana Sayfa, İlanlarım (badge: sayı), Portföylerim, Arama / Portföy Ara, Arama Talepleri (badge), Alıcı Müşteriler, Mesajlar (badge), Takip Ettiklerim, Favoriler, İstatistikler, AI Concierge
- **HESABIM:** Profilim, Şirketim, Ayarlar
- **Alt:** kullanıcı kartı (avatar, ad, "Elite Member", Trust Score bar 92/100, "Profilimi Görüntüle"), ve "VAULT PRO — Planları İncele" promo kutusu.

### `components/layout/Topbar.tsx`
- Sol: breadcrumb veya sayfa başlığı
- Orta/sağ: arama input ("İlan, lokasyon veya ID ara…")
- Sağ: "İlan Oluştur" birincil buton, bildirim zili (badge), kullanıcı menüsü (avatar + ad + rol)

> Aktif menü öğesi: altın metin + `--gold-soft` arka plan + sol altın çizgi.

---

## 3. EKRAN 1 — Dashboard (Ana Sayfa) `app/(dashboard)/page.tsx`

**Üstten alta düzen:**

1. **Karşılama:** "Hoş geldiniz, {ad} 👋" + alt başlık. Sağda arama + "İlan Oluştur".
2. **Hero banner:** büyük görsel + başlık + 3 hızlı buton (İlan Oluştur, Portföylerim {sayı}, Aktif İlanlarım {sayı}).
3. **KPI kartları (5'li satır)** — `components/dashboard/KpiCard.tsx`
   - Toplam Görüntülenme (24.560, ↑%18,6) + mini sparkline
   - Toplam Talep (37, ↑%12,4)
   - Ortalama Onay Oranı (%87, ↑%7,3)
   - Kaydedilen Portföy (124)
   - Gelen Talep (14, "Yanıtlama bekliyor")
4. **Son Eklenen İlanlarım:** 4'lü yatay `ListingCard` + "Tümünü Gör".
5. **Performans Özeti:** sol legend (Görüntülenme/Talep/Onaylanan) + sağda `Recharts` çizgi grafik + zaman filtresi.
6. **Sağ kolon (sticky):**
   - Hızlı İşlemler (İlan Oluştur, Portföy Ekle, Randevu Planla, Mesaj Gönder)
   - Yaklaşan Görüşmeler (avatar + ilan + tarih + durum noktası)
   - Son Aktiviteler — `components/dashboard/ActivityFeed.tsx`
   - "AI Concierge ile tanışın" promo kartı

**Veri:** `useDashboardStats()` (KPI), `useRecentListings()`, `useActivities()`, `usePerformanceSeries()` — hepsi React Query.

---

## 4. EKRAN 2 — İlan Arama / Portföy Ara `app/(dashboard)/search/`

### `search/page.tsx` — liste
- **Üst sekmeler / görünüm:** grid ⇄ liste toggle.
- **Sol filtre paneli** — `components/search/FilterPanel.tsx`:
  - Lokasyon (şehir/ilçe), mülk tipi (chip grubu: Villa/Daire/Arsa/Yalı/Otel), fiyat aralığı (min/maks), satılık/kiralık, oda/banyo min, alan (kapalı/açık/arsa min), öne çıkan özellikler (Deniz Manzaralı, Havuzlu, Bahçeli, Güvenlikli Site, Akıllı Ev, Asansör…).
  - Filtreler `Zod` ile doğrulanır, URL query string'e yazılır (paylaşılabilir arama).
- **Sonuç alanı** — `components/search/ResultsGrid.tsx`: `ListingCard` grid'i + sayfalama + sıralama. "Kaydet" → `saved_searches`.

### `components/listing/ListingCard.tsx`
- Görsel + sol üst durum/tür etiketi (Villa/Arsa/Daire) + sağ üst kalp (favori)
- "Approx. Location" etiketi (yaklaşık konum vurgusu)
- Başlık, lokasyon (ilçe, şehir), hızlı ikonlar (oda, m², arsa, banyo), fiyat (altın).

### `search/[id]/page.tsx` — İlan Detay
- **Galeri:** büyük görsel + 4 küçük + "24 Fotoğraf" / "Video" rozeti.
- **Özet şeridi:** Oda, Kapalı Alan, Banyo, Arsa, Otopark ikon kartları.
- **Açıklama** (public), **Genel Bakış** tablosu, **Öne Çıkan Özellikler** chip'leri, **Konum** (yaklaşık daire haritası + "Tam adres onaydan sonra paylaşılır").
- **Belgeler:** kilitli PDF kartları (onaysız erişilemez).
- **Sağ kolon (sticky):**
  - Fiyat (büyük altın) + **"Detay Talep Et"** birincil buton + Kaydet / Paylaş
  - İlan Sahibi kartı (firma, Elite Üye rozeti, yanıt oranı %98, ort. yanıt süresi, "Profili Görüntüle")
  - **Kilitli Bilgiler** listesi: Tam Adres, PDF Portföy, Telefon, Tapu/Belgeler (kilit ikonlu)
  - **Benzer Portföyler** (mini kartlar)

### Request Access modalı — `components/listing/RequestAccessModal.tsx`
Form alanları: müşteri tipi (select), bütçe uygun (toggle), ciddi alıcı (toggle), görüşme tarihi (opsiyonel), paylaşım amacı (textarea), komisyon paylaşımı kabulü (checkbox), not. → submit `createAccessRequest`.

---

## 5. EKRAN 3 — İlan Yayınlama (Yeni İlan Ekle) `app/(dashboard)/listings/new/page.tsx`

**6 adımlı wizard** — üstte adım göstergesi (numaralı, tamamlananlar ✓ yeşil):

1. **Temel Bilgiler:** mülk tipi (select), ilan başlığı (sayaç 0/80), kısa açıklama (0/200), ilan kategorisi (chip: Konut/Ticari/Arsa/Turizm/İşletme/Özel Varlık), alt kategori, kullanım amacı (Satılık/Kiralık), mülkiyet tipi, tapu durumu, öne çıkan özellikler (checkbox grid: Deniz Manzarası/Havuzlu/Müstakil/Site İçerisinde/Akıllı Ev/Güvenlik/Otopark/Bahçe/Teras/Asansör/Şömine + "Özellik Ekle").
2. **Konum & Fiyat:** şehir/ilçe/mahalle, yaklaşık bölge (radius), fiyat + para birimi.
3. **Detaylar:** brüt/net/arsa alanı (birim seçimli), oda/banyo/kat sayısı, bulunduğu kat, yapım yılı, ısıtma tipi, eşyalı (Evet/Hayır/Kısmen), krediye uygun, öne çıkan özellikler (tekrar), açıklama (0/2000), etiketler (maks 10).
4. **Medya:** fotoğraf upload (sürükle-bırak, public/gizli ayrımı), PDF/belge upload, video linki.
5. **Gizlilik & Paylaşım:** **Görünürlük seviyesi** radio:
   - Genel Ağ (tüm doğrulanmış üyeler)
   - Sınırlı Ağ (sadece seçili bölgeler)
   - Özel Paylaşım (sadece onayladığın kişiler)
   - + hangi alanların gizli kalacağı (tam adres, malik, telefon, tapu, belgeler).
6. **Önizleme:** son kontrol + Yayınla.

**Sağ kolon (tüm adımlarda sticky):**
- "İlan İlerlemeniz" yüzde + adım checklist
- **Hızlı Önizleme:** canlı güncellenen `ListingCard`
- İlan durumu (Taslak), gizlilik ipucu, "Taslak Olarak Kaydet" butonu, "AI ile İlan Oluştur" butonu (V1.5 placeholder).

Form: tek bir `react-hook-form` + her adım için `Zod` şema dilimi; adımlar arası state korunur; "Taslak" → `status='draft'`.

---

## 6. EKRAN 4 — Pricing (Planınızı Seçin) `app/(dashboard)/pricing/page.tsx`

- **Üst başlık:** "Planınızı Seçin" + "14 Gün Ücretsiz Deneme" bilgi kutusu.
- **Avantaj şeridi (4 ikon):** hızlı eşleşme, kapalı portföy ağı, daha fazla danışman, profili öne çıkar.
- **3 plan kartı** — `components/pricing/PlanCard.tsx`:
  - **Basic — 2.500 ₺/ay:** 1 aktif ilan, 3 aktif arayış. Dahil: profil & görünürlük, tüm ilanlara erişim, request access, mesajlaşma, favoriler, arayış oluşturma, temel filtreler, e-posta desteği. Ek ilan 750₺, ek arayış 250₺.
  - **Pro — 5.000 ₺/ay (EN POPÜLER, altın çerçeve):** 3 aktif ilan, 15 arayış. + AI Concierge Search, yeni uygun ilan bildirimleri, eşleşme bildirimleri, PDF portföy oluşturucu, performans analizleri, gelişmiş filtreler, komisyon yönetimi, öncelikli destek. Ek ilan 500₺, ek arayış 150₺.
  - **Elite — 10.000 ₺/ay (EN ÇOK FAYDA):** 5–7 aktif ilan, sınırsız arayış. + Profil/Arayış/Request Boost, AI Concierge Pro, Premium Analytics, profil ziyaretçi raporları, bölgesel görünürlük avantajı, erken erişim, Concierge Support, Elite rozeti. Ek ilan 400₺.
- Her kartta **"14 Gün Ücretsiz Dene"** CTA.
- **Sağ panel — Dopingler (Öne Çıkarma):** `components/pricing/BoostCard.tsx` listesi:
  - Ana Sayfa Vitrini (7 gün, 2.000₺), Şehir Vitrini (1.250₺), Bölge/İlçe Vitrini (750₺), Profil Boost (1.000₺), Aciliyet Rozeti (500₺), AI Match Boost (1.500₺), Premium PDF Showcase (750₺).
- **Alt şerit:** Güvenli & Kapalı Ağ, Güvenli Altyapı (256-bit SSL), Uzman Destek, Her Yerde Erişim, Sürekli Gelişim. "Tüm fiyatlara KDV dahildir."

> MVP'de "14 Gün Ücretsiz Dene" → `subscriptions` satırı `status='trial'` oluşturur (gerçek tahsilat V1.5/iyzico).

---

## 7. Diğer (destekleyici) sayfalar — MVP iskeleti

- `(auth)/login`, `(auth)/register`, `(auth)/pending` (onay bekliyor ekranı).
- `listings/page.tsx` — "İlanlarım" tablosu (sekmeler: Tümü/Aktif/Onay Bekleyen/Pasif/Satıldı, KPI satırı, satır işlemleri).
- `requests/page.tsx` — gelen/giden talepler, onayla/reddet.

---

## 8. Komponent envanteri (özet)

| Klasör | Komponentler |
|--------|--------------|
| `layout/` | Sidebar, Topbar, UserCard, ProBanner |
| `dashboard/` | KpiCard, Sparkline, ActivityFeed, PerfChart, QuickActions, UpcomingMeetings |
| `search/` | FilterPanel, ResultsGrid, ViewToggle, SortDropdown |
| `listing/` | ListingCard, ListingTableRow, DetailGallery, DetailSidebar, LockedInfoList, RequestAccessModal, wizard adım bileşenleri (Step1…Step6), LivePreviewCard |
| `pricing/` | PlanCard, BoostCard, FeatureRow |
| `ui/` | shadcn: Button, Input, Select, Tabs, Badge, Dialog, Checkbox, Switch, Toast, Card |

## 9. State & data kuralları

- Server state → **React Query** (`hooks/useListings`, `useListing`, `useRequests`, `useDashboardStats`).
- Filtre durumu → **URL query** (deep-link & paylaşım).
- Wizard ara durumu → form state + opsiyonel localStorage taslak.
- Tema değişkenleri global; renk asla hard-code edilmez, hep token.
