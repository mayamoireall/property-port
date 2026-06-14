# 05 — Kurulum (Cursor + Lokal)

## 1. Ön koşullar
- Node.js 18+ (öneri 20 LTS)
- Supabase hesabı (ücretsiz proje)
- Mapbox hesabı (token)
- Vercel hesabı (deploy için, opsiyonel)

## 2. Proje başlatma

```bash
npx create-next-app@latest vault-mvp --typescript --tailwind --app --eslint
cd vault-mvp

# Temel paketler
npm install @supabase/supabase-js @supabase/ssr
npm install @tanstack/react-query zustand
npm install react-hook-form zod @hookform/resolvers
npm install recharts mapbox-gl
npm install lucide-react class-variance-authority clsx tailwind-merge

# shadcn/ui
npx shadcn@latest init
npx shadcn@latest add button input select tabs badge dialog checkbox switch card toast
```

## 3. Ortam değişkenleri — `.env.local`

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...        # YALNIZCA server tarafı
NEXT_PUBLIC_MAPBOX_TOKEN=...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

> `.env.example` olarak commit et; gerçek değerleri `.env.local`'da tut (gitignore).

## 4. Supabase şema kurulumu

1. `supabase/migrations/0001_init.sql` içine `docs/02-database.md`'deki enum + tablo + index'leri yaz.
2. `0002_rls.sql` → RLS politikaları.
3. `0003_functions.sql` → `listing_detail_secure`, `dashboard_stats` vb.
4. Supabase SQL Editor'da sırayla çalıştır (veya `supabase db push`).
5. `npx supabase gen types typescript --project-id <id> > types/database.ts`

## 5. Tema kurulumu
`docs/03-frontend.md` §1'deki CSS değişkenlerini `app/globals.css`'e, renkleri `tailwind.config.ts`'e `extend.colors` olarak ekle.

## 6. Çalıştırma
```bash
npm run dev    # http://localhost:3000
```

## 7. Cursor için öneri
- Bu `docs/` klasörünün tamamını Cursor context'ine ekle.
- Geliştirme sırasına öneri:
  1. Layout (Sidebar + Topbar + tema)
  2. Auth + middleware (pending akışı)
  3. DB şema + types
  4. Dashboard (statik → canlı veri)
  5. İlan Yayınlama wizard
  6. İlan Arama + detay + request access
  7. Pricing
- Her ekran için ilgili dokümandaki bölümü prompt'a referans ver:
  > "docs/03-frontend.md §4'teki İlan Arama ekranını oluştur; ListingCard ve FilterPanel bileşenlerini kur."

## 8. Deploy
- Frontend → Vercel (env değişkenlerini panelde gir).
- Backend → Supabase (zaten yönetilen).
