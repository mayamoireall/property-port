const items = [
  {
    icon: "◈",
    title: "Doğrulanmış üyelik",
    description: "Yetki belgesi ve firma doğrulamasıyla admin onayı.",
  },
  {
    icon: "🔒",
    title: "Katmanlı bilgi",
    description: "Gizli alanlar onaysız hiçbir koşulda görüntülenemez.",
  },
  {
    icon: "◷",
    title: "Erişim logları",
    description: "Her talep ve onay kaydedilir; portföyün üzerinde kontrol sende.",
  },
  {
    icon: "✕",
    title: "Mükerrer talep engeli",
    description: "Aynı ilana tekrar talep ve kendi ilanına talep engellenir.",
  },
];

export function TrustSection() {
  return (
    <section className="border-t border-border py-16 md:py-[74px]" id="guven">
      <div className="marketing-wrap">
        <div className="mb-10 max-w-[640px]">
          <span className="eyebrow">Güven & Gizlilik</span>
          <h2 className="font-serif-logo mt-3 text-3xl font-semibold leading-tight tracking-tight text-text md:text-[38px]">
            Kapalı kulüp kalitesi.
          </h2>
          <p className="mt-3 text-base text-text-muted">
            Herkesi almıyoruz. Üyelik başvuru ve doğrulamayla açılır.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 rounded-xl border border-border bg-surface p-6"
            >
              <div className="shrink-0 text-[22px] text-gold">{item.icon}</div>
              <div>
                <h4 className="text-base font-semibold text-text">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-sm text-text-muted">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
