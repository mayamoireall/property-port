import { MarketingButton } from "@/components/marketing/MarketingButton";
import { LockedPortfolioCard } from "@/components/marketing/LockedPortfolioCard";

export function Hero() {
  return (
    <section className="marketing-wrap grid items-center gap-10 py-16 md:grid-cols-[1.05fr_0.95fr] md:gap-14 md:py-20">
      <div>
        <span className="eyebrow">
          Davetle Üyelik · Doğrulanmış Profesyoneller
        </span>
        <h1 className="font-serif-logo mt-4 text-4xl font-semibold leading-[1.04] tracking-tight text-text sm:text-5xl md:text-[60px]">
          Kapalı portföyleriniz,
          <br />
          <span className="text-gold">doğru kişide</span> kalsın.
        </h1>
        <p className="mt-5 max-w-[520px] text-lg text-text-muted">
          Luxury emlak profesyonelleri için kapalı portföy ağı. Tam adres, malik
          bilgisi ve belgeler — sizin onayınız olmadan görünmez.
        </p>
        <div className="mt-7 flex flex-wrap gap-3.5">
          <MarketingButton href="#basvuru">Üyelik Başvurusu →</MarketingButton>
          <MarketingButton href="#nasil" variant="ghost">
            Nasıl Çalıştığını Gör
          </MarketingButton>
        </div>
        <div className="mt-8 flex flex-wrap gap-5 text-[13px] text-text-muted">
          {["256-bit SSL", "KVKK uyumlu", "Sadece doğrulanmış üyeler"].map(
            (item) => (
              <span key={item} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-gold" aria-hidden />
                {item}
              </span>
            ),
          )}
        </div>
      </div>

      <LockedPortfolioCard />
    </section>
  );
}
