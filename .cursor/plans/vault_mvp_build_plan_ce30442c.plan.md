---
name: VAULT MVP Build Plan
overview: VAULT MVP'sini (kapalı luxury emlak portföy ağı) dokümanlara birebir sadık, 9 fazlı ve test edilebilir adımlarla inşa etme planı. Sonraki onayda bu içerik repo köküne PLAN.md olarak yazılacak ve canlı checklist olarak kullanılacak.
todos:
  - id: phase-0
    content: "Faz 0: Next.js init (repo kökü) + tema token + shadcn + (dashboard) Sidebar/Topbar layout"
    status: pending
  - id: phase-1
    content: "Faz 1: Supabase migrations (init + RLS default-deny + negatif testler + listing_detail_secure/dashboard_stats RPC) + plans seed + proje baglama/gen types + demo seed script"
    status: pending
  - id: phase-2
    content: "Faz 2: Auth (login/register/pending) + middleware + React Query provider + DAL iskeleti"
    status: pending
  - id: phase-3
    content: "Faz 3: Landing page bileşenleri + MVP-thin ApplyForm (toast, DB placeholder)"
    status: pending
  - id: phase-4
    content: "Faz 4: Dashboard KPI/hero/hizli islemler + aktivite feed + Recharts grafigi (dogrudan canli veri, mock yok)"
    status: pending
  - id: phase-5
    content: "Faz 5: 6 adimli ilan yayinlama wizard + canli onizleme + medya (private docs bucket) + gizlilik/limit"
    status: pending
  - id: phase-6
    content: "Faz 6: Ilan arama+filtre + request access modal"
    status: pending
  - id: phase-6b
    content: "Faz 6B (KRITIK milestone): gizli alan korumasi - listing_detail_secure + signed-doc-url + onayli/onaysiz iki kullanici manuel dogrulama"
    status: pending
  - id: phase-7
    content: "Faz 7: Pricing (planlar + dopingler + 14 gun trial)"
    status: pending
  - id: phase-8
    content: "Faz 8: Ilanlarim tablosu + gelen/giden talepler + basit admin onay"
    status: pending
isProject: false
---

# VAULT MVP — Yapım Planı (PLAN.md)

Tek doğru kaynak: `README.md`, `docs/00..06`, `landing/index.html`. Bu plan onaylanınca repo köküne `PLAN.md` olarak yazılır ve adım adım işaretlenir.

## Onaylanan kararlar
- Next.js uygulaması **repo kökünde** (`property-port/`) kurulacak; `docs/` ve `landing/` yanında kalır.
- Supabase: **gerçek proje Faz 1'de bağlanır** (mümkünse). Migration'lar `db push` ile uygulanır ve `gen types` baştan çalıştırılır; `types/database.ts` üretilmiş gerçek tiplerden gelir (el-yazımı tip riski yok). Kimlik bilgileri o an verilemezse: migration'lar yine yazılır, fakat `db push` + `gen types` kimlik bilgisi gelene kadar ertelenir (geçici el-yazımı tip yalnızca bu zorunlu durumda).
- Landing başvuru formu: **MVP-thin** — statik form + başarı toast'ı, DB yazımı placeholder (şimdilik `applications` tablosu yok).
- Renkler ASLA hard-code edilmez; hep CSS değişkeni/token. Arayüz metinleri Türkçe.

## Genel mimari (akış)

```mermaid
flowchart LR
  guest[Guest] --> landing[Landing - basvuru]
  guest --> auth[Register/Login]
  auth --> pending[Pending ekrani]
  pending --> admin[Admin approve]
  admin --> app[Dashboard layout]
  app --> search[Ilan Arama]
  search --> detail[Ilan Detay]
  detail -->|"RPC listing_detail_secure"| secure[has_access kontrolu]
  detail --> request[Request Access modal]
```

---

## Faz 0 — Proje init + tema/token + layout
- [x] **0.1 Next.js init (repo kökünde)**: `create-next-app` (TS, Tailwind, App Router, ESLint) ve `05-setup.md §2` paketleri (`@supabase/supabase-js`, `@supabase/ssr`, `@tanstack/react-query`, `zustand`, `react-hook-form`, `zod`, `@hookform/resolvers`, `recharts`, `mapbox-gl`, `lucide-react`, cva/clsx/tailwind-merge). Dosyalar: `package.json`, `tsconfig.json` (strict), `next.config.mjs`, `app/`, `.gitignore`, `.env.example`. Dayanak: `01-tech-stack.md`, `05-setup.md`. Bitti: `npm run dev` açılıyor (Next.js 14.2.35).
- [ ] **0.2 Tema token'ları**: `03-frontend.md §1` değişkenlerini `app/globals.css` `:root`'a; `tailwind.config.ts` `extend.colors`/`borderRadius`/`fontFamily`'e map. Fontlar: Inter (gövde) + Cormorant/Playfair (logo). Dayanak: `03-frontend.md §1`. Bitti: token util sınıfları (`bg-surface`, `text-gold`...) çalışıyor, hiçbir hex hard-code yok.
- [ ] **0.3 shadcn/ui kurulumu**: `npx shadcn init` + `button input select tabs badge dialog checkbox switch card toast` ekle; koyu/altın varyantları token'a bağla (primary = altın dolgu koyu metin, secondary = çizgili altın). Dayanak: `03-frontend.md §1, §8`. Bitti: Button/Card örneği temada doğru render.
- [ ] **0.4 (dashboard) layout iskeleti**: `components/layout/Sidebar.tsx` (menü + HESABIM + alt UserCard + ProBanner), `components/layout/Topbar.tsx` (başlık + arama + İlan Oluştur + bildirim + kullanıcı menüsü), `app/(dashboard)/layout.tsx` (sol sabit nav + topbar). Aktif öğe: altın metin + `--gold-soft` zemin + sol altın çizgi. Statik/placeholder veri. Dayanak: `03-frontend.md §2`. Bitti: boş bir `(dashboard)/page.tsx` layout içinde görünüyor.

## Faz 1 — Supabase şema + enum + RLS + RPC + tipler
- [ ] **1.1 `supabase/migrations/0001_init.sql`**: tüm enum'lar (`02-database.md §3`) + tablolar (`profiles, listings, listing_media, access_requests, favorites, saved_searches, activities, plans, subscriptions, boosts`) + check constraint'ler + index'ler (`§5`). Açık/gizli kolon ayrımı kolon adlarıyla net. Bitti: SQL söz dizimi geçerli (lokal lint).
- [ ] **1.2 `supabase/migrations/0002_rls.sql`**: her tabloda `enable row level security`, **default-deny**, politikalar `02-database.md §4`'e göre (profiles self+admin, listings active+owner, access_requests requester/owner, favorites/saved/activities self, plans public read, subscriptions/boosts self+admin). Bitti: her tablo için en az SELECT/INSERT/UPDATE politikaları tanımlı **ve negatif testler geçiyor**:
  - Onaysız (access_request'i `approved` olmayan) kullanıcı, `listings` üzerinden gizli kolonları (`exact_address`, `exact_lat/lng`, `owner_contact`, `deed_info`, `private_description`, `commission_detail`) çekemiyor (yalnızca açık alanlar; gizli alana erişim tek yol = `listing_detail_secure`).
  - Bir kullanıcı **başkasının** `access_requests` satırını `UPDATE` edemiyor (approve/reject yalnızca `owner_id = auth.uid()`); requester veya üçüncü kişi UPDATE denediğinde 0 satır etkilenir/policy reddeder.
  - RLS testleri SQL bloğu (`set local role` / farklı `auth.uid()` ile) repo'da `supabase/tests/rls.sql` olarak tutulur.
- [ ] **1.3 `supabase/migrations/0003_functions.sql`**: `listing_detail_secure(uuid)` RPC (`04-backend.md §4` birebir; gizli alan maskeleme + `has_access`), `dashboard_stats()` (`§7`), `on-signup` profil trigger (`§2/§10`), plan/limit yardımcıları (`§8`). `security definer` dikkatli. Bitti: fonksiyon imzaları doküman ile aynı.
- [ ] **1.4 `plans` seed**: Basic/Pro/Elite satırları (`02-database.md §2`, `03-frontend.md §6` fiyat/limit/features). Bitti: 3 plan seed SQL hazır.
- [ ] **1.5 Proje bağlama + tipler**: gerçek Supabase projesini bağla, `db push` ile 0001–0003 migration'larını uygula, `npx supabase gen types typescript ... > types/database.ts` ile tipleri **baştan üret** (`05-setup.md §4`). `lib/supabase/client.ts`, `server.ts`, `middleware.ts` (`@supabase/ssr`). `.env.example`'a `05-setup.md §3` değişkenleri; bana hangi değerleri `.env.local`'a gireceğim söylenir. Bitti: `gen types` çıktısı derleniyor, el-yazımı tip yok. (Kimlik bilgisi yoksa: migration'lar hazır, bu adım kimlik bilgisi gelince tamamlanır.)
- [ ] **1.6 Seed script** (`supabase/seed.sql` + `npm run db:seed`): plan satırlarına ek olarak demo veri — 1 admin + 2-3 `active` member profili, her birine örnek `listings` (açık + gizli alanlar dolu), 1-2 `access_requests` (biri `approved`, biri `pending`), örnek `activities` ve bir `subscription(trial)`. Dashboard/arama/detay/talep ekranlarını gerçek veriyle çalıştırmak için. Bitti: seed çalıştıktan sonra arama listesinde ilan, detayda onaylı/onaysız senaryolar görünüyor.

## Faz 2 — Auth + middleware + pending akışı
- [ ] **2.1 Auth sayfaları**: `app/(auth)/login`, `register`, `pending` (`03-frontend.md §7`). React Hook Form + Zod. Register → Supabase Auth; trigger ile `profiles status='pending'`. Bitti: kayıt sonrası `/pending`'e gidiyor.
- [ ] **2.2 `middleware.ts`**: oturum kontrolü; `status != 'active'` → korumalı rotalardan `/pending`'e; admin rotaları `role='admin'`. Dayanak: `04-backend.md §2`. Bitti: pending kullanıcı dashboard'a giremiyor.
- [ ] **2.3 `lib/api/*` + React Query provider**: `app/providers.tsx` (QueryClient), DAL iskeleti (`04-backend.md §3` modül listesi, önce imzalar). Bitti: provider kök layout'ta, bir örnek hook çalışıyor.

## Faz 3 — Landing page (halka açık)
- [ ] **3.1 `app/(marketing)/page.tsx` + `components/marketing/*`**: `Nav, Hero, LockedPortfolioCard, ProblemSolution, HowItWorks, FeatureGrid, TrustSection, PricingTeaser, ApplyForm, Footer` (`06-landing.md §3, §4`). `landing/index.html` görsel diline sadık, token'larla. Bitti: bölümler + responsive + reduced-motion.
- [ ] **3.2 ApplyForm**: RHF + Zod; submit → başarı toast'ı ("Başvurunuz alındı..."), **DB yazımı placeholder** (TODO not). "Yakında" rozetleri AI/PDF özelliklerinde. Bitti: form valide ediyor, toast çıkıyor.

## Faz 4 — Dashboard (Ana Sayfa)
- [ ] **4.1 KPI + hero + hızlı işlemler**: `components/dashboard/KpiCard.tsx`, `Sparkline`, `QuickActions`, `UpcomingMeetings` (`03-frontend.md §3`). **Doğrudan canlı veri**: `useDashboardStats()` → `dashboard_stats()` RPC (Faz 1.6 seed verisiyle). Mock ara katman yok. Bitti: 5 KPI kartı gerçek RPC verisiyle render.
- [ ] **4.2 Son ilanlar + aktivite + performans grafiği**: `ActivityFeed`, `PerfChart` (Recharts), `useRecentListings()`, `useActivities()`, `usePerformanceSeries()`. **Doğrudan canlı veri** (seed). Bitti: grafik ve feed gerçek `activities`/`listings` verisiyle çalışıyor.

## Faz 5 — İlan Yayınlama wizard
- [ ] **5.1 6 adımlı wizard iskeleti**: `app/(dashboard)/listings/new/page.tsx` + `components/listing/Step1..Step6` + adım göstergesi. Tek RHF + adım başına Zod dilimi (`lib/validations/listing.ts`). Dayanak: `03-frontend.md §5`. Bitti: adımlar arası state korunuyor.
- [ ] **5.2 Canlı önizleme + medya + gizlilik**: `LivePreviewCard`, fotoğraf upload (`listing-photos` public-read, 3 public) + **belge upload `listing-docs` private bucket'a** (PDF/tapu — public-read DEĞİL), görünürlük radio (network/regional/private), gizli alan seçimi. "Taslak" → `status='draft'`, "Yayınla" → `create()`. Plan limit kontrolü (`§8`). Dayanak: `04-backend.md §6`. Bitti: ilan `listings`'e yazılıyor; belgeler private bucket'a düşüyor (anonim URL ile açılmıyor).

## Faz 6 — İlan Arama + detay + request access (KRİTİK)
- [ ] **6.1 Arama + filtre**: `app/(dashboard)/search/page.tsx`, `components/search/FilterPanel` (Zod + URL query), `ResultsGrid`, `ViewToggle`, `SortDropdown`, `components/listing/ListingCard`. `searchPublic(filters)` yalnızca açık alanlar. Dayanak: `03-frontend.md §4`. Bitti: filtre URL'e yazılıyor, kartlar listeleniyor.
- [ ] **6.2 Request Access modalı**: `RequestAccessModal` (müşteri tipi, bütçe, ciddi alıcı, tarih, amaç, komisyon kabulü, not) → `requests.create()`. Mükerrer/self-request engeli. Dayanak: `00-overview.md §5`, `03-frontend.md §4`. Bitti: talep `access_requests`'e yazılıyor, sahibe activity düşüyor.

## Faz 6B — KRİTİK MILESTONE: Katmanlı bilgi / gizli alan koruması
> Bağımsız milestone. Bu adım geçmeden hiçbir gizli alan UI'ı "bitti" sayılmaz. Tüm gizli erişim tek noktadan: `listing_detail_secure` RPC + signed URL.
- [ ] **6B.1 İlan detay (RPC ile)**: `search/[id]/page.tsx` → **yalnızca** `getSecureDetail(id)` = `listing_detail_secure` RPC. `has_access=false` ise `LockedInfoList` + "Detay Talep Et"; Mapbox yaklaşık daire (radius), tam pin yok. Gizli alan asla `select *`/karttan sızmaz. Dayanak: `04-backend.md §4`, `00-overview.md §4`.
- [ ] **6B.2 Belge erişimi (signed URL + has_access)**: gizli belgeler (`listing-docs` private bucket) yalnızca `signed-doc-url` Edge Function üzerinden, kısa ömürlü signed URL ile sunulur; fonksiyon önce `has_access` (onaylı access_request veya owner) kontrolü yapar, aksi halde reddeder. Dayanak: `04-backend.md §5, §6`. Public anon URL ile belgeye erişim yok.
- [ ] **6B.3 Manuel doğrulama (onaylı/onaysız iki kullanıcı)** — milestone "bitti" kriteri:
  - Onaysız kullanıcı: detayda gizli alanlar null/maskeli, `has_access=false`, belge signed URL talebi reddediliyor, ağ yanıtında (network tab) gizli kolon yok.
  - Onaylı kullanıcı (seed'deki `approved` request): aynı ilanda gizli alanlar dolu, tam pin + belge signed URL açılıyor.
  - Owner: kendi ilanında her zaman tam erişim.
  - Seed'deki iki kullanıcı (Faz 1.6) ile elle test edilir; sonuç PLAN.md'ye not düşülür.

## Faz 7 — Pricing
- [ ] **7.1 Pricing sayfası**: `app/(dashboard)/pricing/page.tsx` + `PlanCard`, `BoostCard`, `FeatureRow` (`03-frontend.md §6`). Plan/doping fiyat ve özellikleri dokümandan. "14 Gün Ücretsiz Dene" → `subscriptions(status='trial', trial_ends_at=now()+14d)` (`startTrial`). Gerçek tahsilat yok. Bitti: 3 plan + dopingler + trial CTA çalışıyor.

## Faz 8 — İlanlarım + talepler + basit admin
- [ ] **8.1 İlanlarım tablosu**: `app/(dashboard)/listings/page.tsx` (sekmeler Tümü/Aktif/Onay Bekleyen/Pasif/Satıldı, satır işlemleri). `listMine()`, `setStatus()`. Dayanak: `03-frontend.md §7`. Bitti: kullanıcının ilanları durumlara göre filtreleniyor.
- [ ] **8.2 Gelen/giden talepler**: `app/(dashboard)/requests/page.tsx` — `listIncoming()/listOutgoing()`, `respond('approved'|'rejected')`; onayda gizli alan açılır. Bitti: onay sonrası ilgili kullanıcı detayda gizli alanları görüyor.
- [ ] **8.3 Basit admin onay ekranı**: `pending` profilleri listele + "Onayla" (`status='active'`). `role='admin'` korumalı. Dayanak: `04-backend.md §2`. Bitti: admin bir üyeyi aktif yapabiliyor.

---

## Netleştirilecekler (ilerledikçe sorulacak)
- Faz 1.5 için Supabase proje kimlik bilgileri (URL + anon + service-role) ve `project-id` lazım; `.env.local`'a girmem gereken değerleri o adımda isteyeceğim.
- Mapbox token (`NEXT_PUBLIC_MAPBOX_TOKEN`) ne zaman verilecek; yokken detay haritası placeholder gösterilsin mi.
- Landing `applications` tablosu MVP-thin bırakıldı; ileride admin başvuru kuyruğu istenirse şema eklenir (doküman boşluğu olarak not edildi).
- Admin kullanıcısı ilk nasıl atanacak (seed'de mi yoksa manuel SQL ile `role='admin'` mı).

## Riskler (kısa)
- **Gizli alan sızıntısı (en kritik)**: detay her zaman `listing_detail_secure` RPC'den; `select *` ile gizli kolon dönen tek bir yol bile olmayacak. Liste/kart sorguları yalnızca açık kolonları seçer. Belgeler yalnızca `has_access` kontrollü signed URL ile. Faz 6B milestone'u bu riski iki kullanıcılı manuel testle kapatır.
- **RLS default-deny**: her tabloda RLS açık; politika yazılmadan tablo erişilebilir kalmaz; service-role yalnızca server'da. Faz 1.2 negatif testleri (gizli kolon + yabancı UPDATE) bunu doğrular.
- **Mükerrer/self talep**: unique index + RPC/check ile garanti.