# 04 — BACKEND (Sunucu / API Yapısı)

> Supabase (Postgres + Auth + Storage + Edge Functions). Ayrı bir API sunucusu yoktur;
> CRUD doğrudan Supabase client + RLS ile, karmaşık iş kuralları RPC/Edge Functions ile çözülür.

---

## 1. Mimari özet

```
[Next.js Client]
   │  (supabase-js, RLS korumalı sorgular)
   ▼
[Supabase PostgREST] ──RLS──> [PostgreSQL]
   │                              ▲
   │                              │ RPC (SQL fonksiyonları)
   ├─> [Supabase Auth]            │
   ├─> [Supabase Storage]  (photos public bucket / docs private bucket)
   └─> [Edge Functions]   (bildirim, request onay yan etkileri, AI search ileride)
```

İki tür Supabase client:
- **Browser client** (`lib/supabase/client.ts`) — RLS altında okuma/yazma.
- **Server client** (`lib/supabase/server.ts`) — Server Components & Route Handlers; service-role yalnızca güvenli sunucu tarafında, asla client'a sızmaz.

---

## 2. Auth & üyelik akışı

1. **Register** → Supabase Auth (e-posta/şifre). Trigger ile `profiles` satırı `status='pending'`, `role='member'` oluşur.
2. **Pending** → kullanıcı "onay bekliyor" ekranına yönlenir; ilan ekleyemez, arama yapamaz.
3. **Admin onay** → `profiles.status='active'`. (Admin paneli MVP'de basit tablo + onayla butonu.)
4. **Middleware** (`middleware.ts`): oturum kontrolü; `status != 'active'` ise korumalı sayfalar yerine `/pending`'e yönlendirir; admin rotaları `role='admin'` ister.

> Yetki belgesi / vergi levhası `license_doc_url` ile yüklenir, admin onayda referans alır.

---

## 3. Veri erişim katmanı (DAL)

İstemci doğrudan tabloya değil, **typed helper'lara** çağrı yapar (`lib/api/*`). Hepsi RLS altında çalışır.

| Modül | Fonksiyonlar |
|-------|--------------|
| `api/listings.ts` | `listMine()`, `searchPublic(filters)`, `getCardData(id)`, `create(draft)`, `update(id, patch)`, `setStatus(id, status)` |
| `api/listingDetail.ts` | `getSecureDetail(id)` → **RPC** `listing_detail_secure` (gizli alan kararı DB'de) |
| `api/requests.ts` | `create(payload)`, `listIncoming()`, `listOutgoing()`, `respond(id, 'approved'\|'rejected')` |
| `api/favorites.ts` | `toggle(listingId)`, `listMine()` |
| `api/savedSearches.ts` | `create(name, filters)`, `listMine()`, `remove(id)` |
| `api/dashboard.ts` | `stats()`, `recentListings()`, `activities()`, `performanceSeries(range)` |
| `api/plans.ts` | `listPlans()`, `startTrial(planId)`, `addBoost(payload)` |

---

## 4. Kritik iş kuralı — katmanlı bilgi (RPC)

Gizli alanlar **asla** doğrudan `select *` ile dönmez. Tek giriş noktası:

```sql
-- listing_detail_secure(listing_uuid)
-- Çağıran kullanıcı için onaylı access_request var mı?
-- Varsa gizli alanları, yoksa null/maskeli döner.
create or replace function listing_detail_secure(listing_uuid uuid)
returns jsonb
language plpgsql
security definer
as $$
declare
  has_access boolean;
  row listings%rowtype;
begin
  select * into row from listings where id = listing_uuid and status = 'active';
  if not found then
    raise exception 'not found';
  end if;

  -- ilan sahibi her zaman görür
  if row.owner_id = auth.uid() then
    has_access := true;
  else
    select exists(
      select 1 from access_requests ar
      where ar.listing_id = listing_uuid
        and ar.requester_id = auth.uid()
        and ar.status = 'approved'
    ) into has_access;
  end if;

  return jsonb_build_object(
    'public', to_jsonb(row) - 'exact_address' - 'exact_lat' - 'exact_lng'
              - 'owner_contact' - 'deed_info' - 'private_description' - 'commission_detail',
    'secret', case when has_access then jsonb_build_object(
        'exact_address', row.exact_address,
        'exact_lat', row.exact_lat,
        'exact_lng', row.exact_lng,
        'owner_contact', row.owner_contact,
        'deed_info', row.deed_info,
        'private_description', row.private_description,
        'commission_detail', row.commission_detail
      ) else null end,
    'has_access', has_access
  );
end;
$$;
```

Frontend `has_access=false` ise "Kilitli Bilgiler" + "Detay Talep Et" gösterir.

---

## 5. Request access yan etkileri (Edge Function / trigger)

- **`create_access_request`** sonrası: ilan sahibine `activities` (`request_sent`) + bildirim.
- **`respond`** `approved` olunca:
  - `access_requests.status='approved'`, `responded_at=now()`.
  - Talep edene `activities` (`request_approved`) + bildirim.
  - Bundan sonra `listing_detail_secure` o kullanıcıya gizli alanları açar.
- **`rejected`** → durum güncellenir, bildirim.

Bu yan etkiler basit haliyle DB trigger'ı, gelişmiş haliyle (e-posta/push) Edge Function ile yapılır.

---

## 6. Storage

| Bucket | Erişim | İçerik |
|--------|--------|--------|
| `listing-photos` | public-read | açık ilan fotoğrafları (3 public + diğerleri) |
| `listing-docs` | private | PDF/tapu/belge — yalnızca sahibi + onaylı kullanıcı (signed URL) |
| `avatars` | public-read | profil fotoğrafları |
| `licenses` | private | yetki belgesi/vergi levhası (admin onayı) |

Private dosyalar **signed URL** ile sunulur; signed URL üretimi `has_access` kontrolünden geçer (Edge Function).

---

## 7. Dashboard verisi

`api/dashboard.stats()` — RPC `dashboard_stats()`:
- toplam görüntülenme (`sum(view_count)` aktif ilanlar), toplam talep (`count access_requests`), ortalama onay oranı (`approved/total`), kayıtlı portföy (`favorites` veya kayıtlı), gelen talep (`pending` count).
- 30 günlük trend için `activities`/sayaç tabloları üzerinden seri.

Performans grafiği: günlük görüntülenme/talep/onay sayıları (basit haliyle `activities` agregasyonu).

---

## 8. Plan & limit kontrolü

İlan oluşturmada limit kontrolü Edge Function / RPC:
```
aktif_ilan_sayisi = count(listings where owner=uid and status='active')
plan_limit = plans.active_listing_limit (kullanıcının subscription'ından)
if aktif_ilan_sayisi >= plan_limit → "limit doldu, ek ilan satın al veya yükselt"
```
Aynı mantık aktif arayış (`saved_searches`) için. MVP'de tahsilat yok; "14 Gün Ücretsiz Dene" → `subscriptions(status='trial', trial_ends_at=now()+14d)`.

---

## 9. Güvenlik kuralları (özet)

- RLS **tüm** tablolarda açık; default deny.
- `security definer` fonksiyonlar dikkatle yazılır (yalnızca gerekli alanı döner).
- Service-role anahtarı yalnızca server tarafında; client'a asla gönderilmez.
- Gizli alanlar API yanıtına yalnızca `has_access=true` iken eklenir.
- Private storage → signed URL, kısa ömürlü.
- Mükerrer talep (unique index) ve self-request (kendi ilanına talep) engellenir.
- Girdi doğrulama hem client (Zod) hem DB (check constraint) seviyesinde.

---

## 10. Edge Functions listesi (MVP)

| Fonksiyon | Görev |
|-----------|-------|
| `on-signup` | Auth user → `profiles` (pending) oluştur |
| `respond-access-request` | Onay/red + yan etkiler + bildirim |
| `signed-doc-url` | Onaylı kullanıcıya belge signed URL |
| `start-trial` | Subscription trial başlat |
| (V1.5) `ai-search` | Doğal dil → filtre + semantic (pgvector) |
| (V1.5) `generate-pdf` | Portföy PDF üretimi |

---

## 11. API hata & yanıt standardı

- Başarı: `{ data, error: null }`
- Hata: `{ data: null, error: { code, message } }`
- HTTP status PostgREST/Edge tarafından; client tarafında React Query `onError` ile toast.
