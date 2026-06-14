# 00 — Ürün Genel Bakış

## 1. Tek cümle

VAULT, doğrulanmış luxury emlak profesyonellerinin **kapalı portföylerini** güvenli şekilde paylaştığı, ararken **katmanlı bilgi** (açık/gizli alan) ve **erişim talebi (request access)** mekanizmasıyla çalışan üyelik temelli bir ağdır.

## 2. Çekirdek değer akışı

> **İlan gir → ara → haritada/listede gör → detay talep et → onayla → gizli detay açılır**

Bu akış ürünün kalbidir. MVP'nin başarısı "kaç kayıt" değil; kaç kaliteli ilan, kaç haftalık aktif danışman, kaç erişim talebi (request) ve kaç onay olduğuyla ölçülür.

## 3. Kullanıcı rolleri

| Rol | Açıklama | MVP yetkileri |
|-----|----------|---------------|
| **Guest** | Giriş yapmamış ziyaretçi | Sadece landing + pricing görür |
| **Member (Agent)** | Onaylanmış emlak danışmanı | İlan ekler, arar, request gönderir/yanıtlar, dashboard |
| **Admin** | Platform yöneticisi | Üye onayı, ilan moderasyonu, plan yönetimi |

> Üyelik **admin onaylı**. Kayıt → "onay bekliyor" → admin onaylar → aktif.

## 4. Katmanlı bilgi modeli (kritik)

Her ilanın iki bilgi katmanı vardır:

**Herkese açık (onay öncesi):**
- Başlık, mülk tipi, satılık/kiralık
- Şehir / ilçe / yaklaşık mahalle
- Yaklaşık lokasyon (2.5 km yarıçaplı daire — tam pin gizli)
- Fiyat, para birimi, brüt/net m², oda sayısı
- 1–3 seçili fotoğraf, genel açıklama
- Komisyon paylaşımı var/yok, ilan sahibi firma adı (opsiyonel)

**Yalnızca onay sonrası:**
- Tam adres + tam harita pini
- Malik bilgisi, telefon
- Tapu / parsel bilgileri, PDF/belgeler
- Video / drone linki, özel notlar, pazarlık bilgisi

## 5. Request Access akışı

Talep gönderirken "boş detay istiyorum" olmamalı. Talep eden şunları girer:
- Müşteri tipi (yatırımcı / oturum / yabancı / aile / proje)
- Bütçe uygun mu, ciddi alıcı mı
- Görüşme tarihi (opsiyonel)
- Portföy paylaşım amacı
- Komisyon paylaşımı kabulü
- Not

İlan sahibi → onayla / reddet → onayda gizli alanlar açılır → erişim logu tutulur.

## 6. MVP ekranları ve durumları

1. **Dashboard (Ana Sayfa):** hoş geldin, hızlı işlemler, KPI kartları (görüntülenme, talep, onay oranı, kayıtlı portföy, gelen talep), son eklenen ilanlar, son aktiviteler, performans grafiği.
2. **İlan Arama (Portföy Ara):** liste/grid görünüm, filtre paneli, ilan kartları, ilan detay (açık alanlar + kilitli bilgiler + benzer portföyler + request access butonu).
3. **İlan Yayınlama (Yeni İlan Ekle):** 6 adım — Temel Bilgiler → Konum & Fiyat → Detaylar → Medya → Gizlilik & Paylaşım → Önizleme. Sağ tarafta canlı önizleme kartı.
4. **Pricing (Planınızı Seçin):** Basic 2.500₺, Pro 5.000₺, Elite 10.000₺ + ek haklar + dopingler (öne çıkarma) yan paneli.

## 7. Başarı metrikleri (ilk hedef)

30 kullanıcı + 200 kaliteli ilan + 100 request + 10 ödeme niyeti → sonra 100 kullanıcı + 1000 ilan + 500 aylık request + 50 ödeyen müşteri.
