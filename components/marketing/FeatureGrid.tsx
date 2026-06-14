import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: "🔒",
    title: "Kapalı İlan Sistemi",
    description:
      "Her ilan iki katman: herkese açık özet ve onaya bağlı gizli detaylar.",
    soon: false,
  },
  {
    icon: "◎",
    title: "Harita Bazlı Keşif",
    description:
      "Yaklaşık konum dairesi; tam adres yalnızca onaydan sonra paylaşılır.",
    soon: false,
  },
  {
    icon: "✓",
    title: "Talep Onay Mekanizması",
    description:
      "Müşteri tipi, bütçe ve niyet bilgisiyle gelen talepleri onayla veya reddet.",
    soon: false,
  },
  {
    icon: "▤",
    title: "Belge & Fotoğraf Yönetimi",
    description:
      "Tapu ve belgeler kilitli kalır; signed link ile yalnızca onaylı kişiye açılır.",
    soon: false,
  },
  {
    icon: "✦",
    title: "AI Concierge ile İlan",
    description: "WhatsApp mesajını yapıştır, alanlar otomatik dolsun.",
    soon: true,
  },
  {
    icon: "▦",
    title: "PDF Portföy Oluşturucu",
    description: "Gizli/açık seçimiyle profesyonel portföy PDF'i üret.",
    soon: true,
  },
];

export function FeatureGrid() {
  return (
    <section
      className="border-t border-border py-16 md:py-[74px]"
      id="ozellikler"
    >
      <div className="marketing-wrap">
        <div className="mb-10 max-w-[640px]">
          <span className="eyebrow">Özellikler</span>
          <h2 className="font-serif-logo mt-3 text-3xl font-semibold leading-tight tracking-tight text-text md:text-[38px]">
            Kapalı ağ için tasarlandı.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-border bg-surface p-6"
            >
              <div className="mb-4 flex size-[42px] items-center justify-center rounded-[10px] bg-gold-soft text-xl">
                {feature.icon}
              </div>
              <h4 className="text-[17px] font-semibold text-text">
                {feature.title}
                {feature.soon ? (
                  <Badge
                    variant="outline"
                    className="ml-2 align-middle border-gold text-[10px] uppercase tracking-wider text-gold"
                  >
                    Yakında
                  </Badge>
                ) : null}
              </h4>
              <p className="mt-2 text-sm text-text-muted">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
