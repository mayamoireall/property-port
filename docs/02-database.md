# 02 — DATABASE (Veritabanı Yapısı)

> PostgreSQL (Supabase). Tüm erişim kuralları **Row Level Security (RLS)** ile DB seviyesinde uygulanır.
> Katmanlı bilgi modeli (açık/gizli alan) ve request access akışı şemanın merkezindedir.

---

## 1. Genel ilişki haritası

```
profiles (1) ──< listings (N)
profiles (1) ──< listing_media (N)        (listings üzerinden)
profiles (1) ──< access_requests (N)      (talep eden = requester)
listings (1) ──< access_requests (N)
profiles (1) ──< favorites (N) >── listings (1)
profiles (1) ──< saved_searches (N)
profiles (1) ──< activities (N)
plans (1) ──< subscriptions (N) >── profiles (1)
profiles (1) ──< boosts (N) >── listings (1)
```

---

## 2. Tablolar

### `profiles` — kullanıcı / danışman profili
`auth.users` ile 1-1 (Supabase Auth uzantısı).

| Kolon | Tip | Not |
|-------|-----|-----|
| `id` | uuid (PK, FK → auth.users.id) | |
| `full_name` | text | |
| `phone` | text | |
| `company_name` | text | firma/ofis |
| `avatar_url` | text | |
| `role` | enum `user_role` | `member` \| `admin` |
| `status` | enum `account_status` | `pending` \| `active` \| `suspended` — kayıt sonrası `pending` |
| `trust_score` | int | 0–100, varsayılan 0 |
| `member_tier` | enum `member_tier` | `basic` \| `pro` \| `elite` (görsel rozet) |
| `license_doc_url` | text | yetki belgesi/vergi levhası (onay için) |
| `city` | text | |
| `created_at` / `updated_at` | timestamptz | |

### `listings` — ilanlar (katmanlı)

| Kolon | Tip | Katman | Not |
|-------|-----|--------|-----|
| `id` | uuid (PK) | | |
| `owner_id` | uuid (FK → profiles) | | |
| `title` | text | açık | |
| `category` | enum `listing_category` | açık | konut/ticari/arsa/turizm/işletme/özel varlık |
| `property_type` | enum `property_type` | açık | villa/daire/arsa/yalı/otel… |
| `purpose` | enum `listing_purpose` | açık | `sale` \| `rent` |
| `status` | enum `listing_status` | | `draft` \| `pending` \| `active` \| `passive` \| `sold` |
| `price` | numeric | açık | |
| `currency` | enum `currency` | açık | `TRY` \| `USD` \| `EUR` |
| `gross_area` | numeric | açık | brüt m² |
| `net_area` | numeric | açık | net m² |
| `land_area` | numeric | açık | arsa m² |
| `rooms` | text | açık | "5+1" |
| `bathrooms` | int | açık | |
| `building_age` | int | açık | |
| `floor_info` | text | açık | |
| `city` / `district` / `neighborhood` | text | açık | yaklaşık mahalle |
| `approx_lat` / `approx_lng` | numeric | açık | yaklaşık merkez |
| `approx_radius_m` | int | açık | varsayılan 2500 |
| `exact_address` | text | **gizli** | onay sonrası |
| `exact_lat` / `exact_lng` | numeric | **gizli** | tam pin |
| `owner_contact` | text | **gizli** | malik/telefon |
| `deed_info` | text | **gizli** | tapu/parsel |
| `public_description` | text | açık | |
| `private_description` | text | **gizli** | |
| `features` | jsonb | açık | `["deniz_manzarasi","havuz",...]` |
| `commission_share` | bool | açık | komisyon paylaşımı var/yok |
| `commission_detail` | text | **gizli** | |
| `visibility` | enum `listing_visibility` | | `network` (tüm ağ) \| `regional` \| `private` (sadece onaylı) |
| `view_count` | int | | |
| `quality_score` | int | | moderasyon/AI ileride |
| `created_at` / `updated_at` | timestamptz | | |

> **Gizli alanlar** asla doğrudan client'a açılmaz. Bunlar yalnızca `access_requests.status = 'approved'` olan kullanıcıya, bir **view** veya **RPC** üzerinden döner (bkz. Backend dokümanı).

### `listing_media` — fotoğraf / belge

| Kolon | Tip | Not |
|-------|-----|-----|
| `id` | uuid (PK) | |
| `listing_id` | uuid (FK) | |
| `type` | enum `media_type` | `photo` \| `pdf` \| `video_link` |
| `url` | text | Supabase Storage yolu |
| `is_public` | bool | açık fotoğraf mı (3'e kadar) yoksa gizli belge mi |
| `sort_order` | int | |
| `created_at` | timestamptz | |

### `access_requests` — erişim talepleri (akışın kalbi)

| Kolon | Tip | Not |
|-------|-----|-----|
| `id` | uuid (PK) | |
| `listing_id` | uuid (FK) | |
| `requester_id` | uuid (FK → profiles) | talebi gönderen |
| `owner_id` | uuid (FK → profiles) | ilan sahibi (denormalize, hızlı sorgu) |
| `client_type` | enum `client_type` | yatırımcı/oturum/yabancı/aile/proje |
| `budget_ok` | bool | bütçe uygun mu |
| `serious_buyer` | bool | |
| `meeting_date` | date | opsiyonel |
| `purpose` | text | paylaşım amacı |
| `commission_accepted` | bool | |
| `note` | text | |
| `status` | enum `request_status` | `pending` \| `approved` \| `rejected` |
| `responded_at` | timestamptz | |
| `created_at` | timestamptz | |

> Unique index: `(listing_id, requester_id)` — aynı ilana mükerrer talep engellenir.

### `favorites`

| Kolon | Tip |
|-------|-----|
| `id` | uuid (PK) |
| `user_id` | uuid (FK) |
| `listing_id` | uuid (FK) |
| `created_at` | timestamptz |

Unique: `(user_id, listing_id)`.

### `saved_searches`

| Kolon | Tip | Not |
|-------|-----|-----|
| `id` | uuid (PK) | |
| `user_id` | uuid (FK) | |
| `name` | text | |
| `filters` | jsonb | kriter seti |
| `created_at` | timestamptz | |

### `activities` — aktivite akışı (dashboard)

| Kolon | Tip | Not |
|-------|-----|-----|
| `id` | uuid (PK) | |
| `user_id` | uuid (FK) | aktivitenin sahibi (kime görünecek) |
| `actor_id` | uuid (FK) | eylemi yapan |
| `type` | enum `activity_type` | `view` \| `request_sent` \| `request_approved` \| `favorited` \| `message` |
| `listing_id` | uuid (FK, nullable) | |
| `meta` | jsonb | |
| `created_at` | timestamptz | |

### `plans` — pricing planları (statik referans)

| Kolon | Tip | Not |
|-------|-----|-----|
| `id` | enum `plan_tier` (PK) | `basic` \| `pro` \| `elite` |
| `name` | text | |
| `price_monthly` | numeric | 2500 / 5000 / 10000 |
| `active_listing_limit` | int | 1 / 3 / 7 |
| `active_search_limit` | int | 3 / 15 / null(sınırsız) |
| `extra_listing_price` | numeric | 750 / 500 / 400 |
| `extra_search_price` | numeric | 250 / 150 / 0 |
| `features` | jsonb | özellik listesi (UI'da işaretler) |

### `subscriptions`

| Kolon | Tip | Not |
|-------|-----|-----|
| `id` | uuid (PK) | |
| `user_id` | uuid (FK) | |
| `plan_id` | enum `plan_tier` (FK) | |
| `status` | enum `sub_status` | `trial` \| `active` \| `canceled` \| `past_due` |
| `trial_ends_at` | timestamptz | 14 gün |
| `current_period_end` | timestamptz | |
| `created_at` | timestamptz | |

### `boosts` — dopingler (öne çıkarma)

| Kolon | Tip | Not |
|-------|-----|-----|
| `id` | uuid (PK) | |
| `user_id` | uuid (FK) | |
| `listing_id` | uuid (FK, nullable) | profil boost'ta null |
| `type` | enum `boost_type` | `homepage` \| `city` \| `region` \| `profile` \| `urgent` \| `ai_match` \| `pdf_showcase` \| `announcement` |
| `price` | numeric | |
| `starts_at` / `ends_at` | timestamptz | süreli |
| `created_at` | timestamptz | |

---

## 3. Enum tipleri (özet)

```sql
create type user_role as enum ('member','admin');
create type account_status as enum ('pending','active','suspended');
create type member_tier as enum ('basic','pro','elite');
create type listing_category as enum ('konut','ticari','arsa','turizm','isletme','ozel_varlik');
create type property_type as enum ('villa','daire','arsa','yali','otel','isyeri','bina');
create type listing_purpose as enum ('sale','rent');
create type listing_status as enum ('draft','pending','active','passive','sold');
create type listing_visibility as enum ('network','regional','private');
create type currency as enum ('TRY','USD','EUR');
create type media_type as enum ('photo','pdf','video_link');
create type client_type as enum ('yatirimci','oturum','yabanci','aile','proje');
create type request_status as enum ('pending','approved','rejected');
create type activity_type as enum ('view','request_sent','request_approved','favorited','message');
create type plan_tier as enum ('basic','pro','elite');
create type sub_status as enum ('trial','active','canceled','past_due');
create type boost_type as enum ('homepage','city','region','profile','urgent','ai_match','pdf_showcase','announcement');
```

---

## 4. Row Level Security (RLS) — kuralların özeti

RLS her tabloda **açık** olmalı. Ana ilkeler:

**profiles**
- Herkes kendi profilini okur/günceller.
- `active` üyeler diğer `active` profillerin **public** alanlarını görebilir (view ile).
- Admin hepsini görür/günceller.

**listings**
- `SELECT`: `status = 'active'` ve istek atan `active` member ise → **sadece açık alanlar** (gizli kolonlar view'da maskelenir).
- İlan sahibi kendi ilanını her statüde görür.
- `INSERT/UPDATE/DELETE`: yalnızca `owner_id = auth.uid()` ve `status = 'active'` olan member.

**access_requests**
- `INSERT`: aktif member, kendi `requester_id`'si ile.
- `SELECT`: talebi gönderen **veya** ilan sahibi.
- `UPDATE` (approve/reject): yalnızca `owner_id = auth.uid()`.

**Gizli alan erişimi:** doğrudan tablo yerine `listing_detail_secure(listing_id)` RPC kullanılır — bu fonksiyon, çağıran kullanıcı için onaylı bir `access_request` var mı kontrol eder; varsa gizli alanları, yoksa sadece açık alanları döner. (Detay: `04-backend.md`)

**favorites / saved_searches / activities**
- Kullanıcı yalnızca `user_id = auth.uid()` olan satırları görür/yazar.

**plans**
- Herkes okuyabilir (public referans).

**subscriptions / boosts**
- Kullanıcı kendininkini görür; admin hepsini.

---

## 5. İndeksler (performans)

```sql
create index on listings (status, city, district);
create index on listings (owner_id);
create index on listings using gin (features);
create index on access_requests (owner_id, status);
create index on access_requests (requester_id);
create index on activities (user_id, created_at desc);
create unique index on favorites (user_id, listing_id);
create unique index on access_requests (listing_id, requester_id);
```

---

## 6. İleriye dönük (MVP dışı, şema hazır olsun)

- `pgvector` eklentisi + `listings.embedding vector(1536)` → AI semantic search.
- `messages` tablosu → onay sonrası ilan içi mesajlaşma.
- `audit_logs` → erişim/görüntüleme logları (güven mekanizması).
