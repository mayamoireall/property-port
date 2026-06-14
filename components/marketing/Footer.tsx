import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border py-12 md:py-14">
      <div className="marketing-wrap">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="font-serif-logo text-[22px] font-bold tracking-[0.22em] text-text">
              VAULT
            </div>
            <div className="text-[9px] uppercase tracking-[0.28em] text-text-muted">
              Private Real Estate Network
            </div>
            <p className="mt-3.5 max-w-[280px] text-sm text-text-muted">
              Doğrulanmış luxury emlak profesyonellerinin kapalı portföy ağı.
            </p>
          </div>

          <div>
            <h5 className="mb-3.5 text-[13px] uppercase tracking-[0.08em] text-text-muted">
              Ürün
            </h5>
            <FooterLink href="#nasil">Nasıl Çalışır</FooterLink>
            <FooterLink href="#ozellikler">Özellikler</FooterLink>
            <FooterLink href="#fiyat">Fiyatlandırma</FooterLink>
          </div>

          <div>
            <h5 className="mb-3.5 text-[13px] uppercase tracking-[0.08em] text-text-muted">
              Şirket
            </h5>
            <FooterLink href="#">Hakkımızda</FooterLink>
            <FooterLink href="#basvuru">Üyelik Başvurusu</FooterLink>
            <FooterLink href="#">İletişim</FooterLink>
          </div>

          <div>
            <h5 className="mb-3.5 text-[13px] uppercase tracking-[0.08em] text-text-muted">
              Yasal
            </h5>
            <FooterLink href="#">KVKK Aydınlatma</FooterLink>
            <FooterLink href="#">Kullanım Şartları</FooterLink>
            <FooterLink href="#">Gizlilik Politikası</FooterLink>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-[13px] text-text-muted">
          <span>© 2026 VAULT. Tüm hakları saklıdır.</span>
          <span>256-bit SSL · KVKK uyumlu</span>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="block py-1 text-sm text-text-muted transition-colors hover:text-text"
    >
      {children}
    </Link>
  );
}
