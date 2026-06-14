import { ApplyForm } from "@/components/marketing/ApplyForm";

export function ApplySection() {
  return (
    <section className="border-t border-border py-16 md:py-[74px]" id="basvuru">
      <div className="marketing-wrap">
        <div className="grid items-center gap-10 rounded-[20px] border border-border bg-gradient-to-b from-surface to-bg p-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:p-12">
          <div>
            <span className="eyebrow">Üyelik Başvurusu</span>
            <h2 className="font-serif-logo mt-3 text-3xl font-semibold leading-tight text-text md:text-[34px]">
              Ağa katılmak için başvurun.
            </h2>
            <p className="mt-3.5 text-[15px] text-text-muted">
              VAULT açık kayıt değildir. Başvurunuzu inceleyip doğrulama için
              sizinle iletişime geçiyoruz. Doğrulanmış profesyoneller, kapalı
              portföy ağına erişim kazanır.
            </p>
          </div>
          <ApplyForm />
        </div>
      </div>
    </section>
  );
}
