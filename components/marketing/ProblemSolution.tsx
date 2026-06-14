const problems = [
  "Portföyler gruplar arasında kayboluyor",
  '"İlanım çalınır" korkusuyla bilgi paylaşılamıyor',
  "Ciddi olmayan taleplerle vakit kaybı",
];

const solutions = [
  "Tek yerde, aranabilir kapalı portföy ağı",
  "Katmanlı bilgi — gizli alanlar onayla açılır",
  "Niyetli alıcı bilgisiyle gelen erişim talepleri",
];

export function ProblemSolution() {
  return (
    <section className="border-t border-border py-16 md:py-[74px]" id="problem">
      <div className="marketing-wrap">
        <div className="mb-10 max-w-[640px]">
          <span className="eyebrow">Problem · Çözüm</span>
          <h2 className="font-serif-logo mt-3 text-3xl font-semibold leading-tight tracking-tight text-text md:text-[38px]">
            WhatsApp gruplarındaki karmaşayı kapalı bir ağa taşıyın.
          </h2>
          <p className="mt-3 text-base text-text-muted">
            Dağınık paylaşım, kontrol kaybı ve yanlış kişiye ulaşma — hepsi tek
            bir kapalı sistemde çözülür.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-surface p-6">
            <h4 className="mb-4 text-sm uppercase tracking-wide text-text-muted">
              Bugün
            </h4>
            {problems.map((item) => (
              <div
                key={item}
                className="flex gap-3 border-b border-border py-3 text-[15px] last:border-b-0"
              >
                <span className="shrink-0 text-text-muted">✕</span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-border bg-surface p-6">
            <h4 className="mb-4 text-sm uppercase tracking-wide text-gold">
              VAULT ile
            </h4>
            {solutions.map((item) => (
              <div
                key={item}
                className="flex gap-3 border-b border-border py-3 text-[15px] last:border-b-0"
              >
                <span className="shrink-0 text-gold">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
