const steps = [
  {
    num: "1",
    title: "İlanını ekle",
    description:
      "Açık ve gizli alanları ayır; ne görüneceğine sen karar ver.",
  },
  {
    num: "2",
    title: "Haritada yayınla",
    description: "Tam pin değil, yaklaşık konum dairesiyle bölgeni göster.",
  },
  {
    num: "3",
    title: "Talep al",
    description: "Niyetli alıcı bilgisiyle birlikte erişim talebi sana gelir.",
  },
  {
    num: "4",
    title: "Onayla ve eşleş",
    description: "Onayda gizli detaylar yalnızca o kişiye açılır.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-t border-border py-16 md:py-[74px]" id="nasil">
      <div className="marketing-wrap">
        <div className="mb-10 max-w-[640px]">
          <span className="eyebrow">Nasıl Çalışır</span>
          <h2 className="font-serif-logo mt-3 text-3xl font-semibold leading-tight tracking-tight text-text md:text-[38px]">
            Dört adımda kontrollü paylaşım.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rounded-xl border border-border bg-surface p-6"
            >
              <div className="font-serif-logo text-[40px] leading-none text-gold opacity-85">
                {step.num}
              </div>
              <h4 className="mt-3.5 text-[17px] font-semibold text-text">
                {step.title}
              </h4>
              <p className="mt-2 text-sm text-text-muted">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
