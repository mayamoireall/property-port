# 01 — Teknoloji Stack

En hızlı çıkış için **tek ekosistem** üzerinde duruldu: Next.js + Supabase + Vercel.
Bu, ayrı bir backend sunucusu yazmadan auth, database, storage ve API'yi tek yerden yönetmeni sağlar — MVP için ideal.

## Seçilen stack

| Katman | Teknoloji | Gerekçe |
|--------|-----------|---------|
| **Frontend** | Next.js 14 (App Router) + React + TypeScript | SSR/SSG, dosya bazlı routing, Vercel ile sıfır-config deploy |
| **UI / Stil** | Tailwind CSS + shadcn/ui | Hızlı, tutarlı, koyu tema + altın aksan kolay özelleştirilir |
| **State / Data** | TanStack Query (React Query) + Zustand | Server state cache + hafif client state |
| **Form** | React Hook Form + Zod | 6 adımlı wizard ve filtre formları için tip-güvenli validasyon |
| **Backend** | Supabase (Postgres + PostgREST + Edge Functions) | Auth + DB + RLS + storage tek pakette; ayrı API sunucusu gerekmez |
| **Database** | PostgreSQL (Supabase) | İlişkisel veri + Row Level Security + ileride `pgvector` (AI search) |
| **Auth** | Supabase Auth | E-posta/şifre + magic link; admin onay akışı ile birleşir |
| **Storage** | Supabase Storage | Fotoğraf + PDF/belge; public ve private bucket ayrımı |
| **Maps** | Mapbox GL JS | Yaklaşık daire (radius circle) çizimi ve özel koyu tema stilizasyonu kolay |
| **Charts** | Recharts | Dashboard performans grafikleri |
| **Ödeme** | iyzico (V1.5'te) | TR pazarı; MVP'de planlar manuel/placeholder, gerçek tahsilat sonraya |
| **Deploy** | Vercel (frontend) + Supabase (backend) | Hızlı, ücretsiz başlangıç |
| **Icons** | lucide-react | shadcn ile uyumlu |
| **Fonts** | Inter (gövde) + Cormorant/Playfair (logo) | Premium serif + okunabilir sans |

## Neden ayrı NestJS backend değil?

MVP'de iş mantığının çoğu CRUD + erişim kuralı. Supabase'in **Row Level Security**'si bu kuralları DB seviyesinde çözer, böylece ayrı bir API katmanı bakım yükü oluşturmaz. Karmaşık iş mantığı (örn. request onayında gizli alan açma, bildirim) **Edge Functions / RPC** ile yazılır. Ölçeklendikçe NestJS'e geçiş seçenek olarak kalır.

## Klasör yapısı (önerilen)

```
vault-mvp/
├─ app/                      # Next.js App Router
│  ├─ (auth)/                # login, register, onay-bekliyor
│  ├─ (dashboard)/           # giriş sonrası layout (sol nav + topbar)
│  │  ├─ page.tsx            # Dashboard (Ana Sayfa)
│  │  ├─ search/             # İlan Arama (Portföy Ara)
│  │  │  ├─ page.tsx         # liste/grid + filtre
│  │  │  └─ [id]/page.tsx    # ilan detay
│  │  ├─ listings/
│  │  │  ├─ page.tsx         # İlanlarım (tablo)
│  │  │  └─ new/page.tsx     # İlan Yayınlama (wizard)
│  │  └─ pricing/page.tsx    # Pricing
│  └─ layout.tsx
├─ components/
│  ├─ ui/                    # shadcn bileşenleri
│  ├─ layout/                # Sidebar, Topbar
│  ├─ listing/               # ListingCard, ListingForm steps, DetailView
│  ├─ search/                # FilterPanel, ResultsGrid
│  ├─ dashboard/             # KpiCard, ActivityFeed, PerfChart
│  └─ pricing/               # PlanCard, BoostCard
├─ lib/
│  ├─ supabase/              # client, server, middleware
│  ├─ validations/           # Zod şemaları
│  └─ utils.ts
├─ hooks/
├─ types/                    # DB tip tanımları (supabase gen types)
├─ supabase/
│  ├─ migrations/            # SQL şema dosyaları
│  └─ functions/             # Edge Functions
└─ docs/
```
