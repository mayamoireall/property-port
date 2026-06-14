import { cn } from "@/lib/utils";
import { MarketingButton } from "@/components/marketing/MarketingButton";

const plans = [
  {
    name: "Basic",
    price: "2.500",
    meta: "1 aktif ilan · 3 aktif arayış",
    popular: false,
  },
  {
    name: "Pro",
    price: "5.000",
    meta: "3 aktif ilan · 15 arayış · AI Concierge",
    popular: true,
  },
  {
    name: "Elite",
    price: "10.000",
    meta: "5+ aktif ilan · sınırsız arayış · Boost",
    popular: false,
  },
];

export function PricingTeaser() {
  return (
    <section className="border-t border-border py-16 md:py-[74px]" id="fiyat">
      <div className="marketing-wrap">
        <div className="mb-10 max-w-[640px]">
          <span className="eyebrow">Fiyatlandırma</span>
          <h2 className="font-serif-logo mt-3 text-3xl font-semibold leading-tight tracking-tight text-text md:text-[38px]">
            İhtiyacına göre bir plan.
          </h2>
          <p className="mt-3 text-base text-text-muted">
            Tüm planlarda 14 gün ücretsiz deneme. Fiyatlara KDV dahildir.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative rounded-xl border border-border bg-surface p-7 text-center",
                plan.popular && "border-gold shadow-[inset_0_0_0_1px_var(--gold)]",
              )}
            >
              {plan.popular ? (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-bg">
                  En Popüler
                </span>
              ) : null}
              <div
                className={cn(
                  "text-[15px] uppercase tracking-[0.08em] text-text-muted",
                  plan.popular && "text-gold",
                )}
              >
                {plan.name}
              </div>
              <div className="font-serif-logo mt-3 text-[46px] font-semibold leading-none text-text">
                {plan.price}
                <small className="ml-1 font-sans text-[15px] text-text-muted">
                  TL/ay
                </small>
              </div>
              <p className="my-2 text-[13px] text-text-muted">{plan.meta}</p>
              <MarketingButton
                href="#basvuru"
                variant={plan.popular ? "primary" : "ghost"}
                className="mt-5 w-full"
              >
                14 Gün Ücretsiz Dene
              </MarketingButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
