import Link from "next/link";
import { Menu, X } from "lucide-react";
import { MarketingButton } from "@/components/marketing/MarketingButton";

const navLinks = [
  { href: "#nasil", label: "Nasıl Çalışır" },
  { href: "#ozellikler", label: "Özellikler" },
  { href: "#guven", label: "Güven" },
  { href: "#fiyat", label: "Fiyatlandırma" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="marketing-wrap flex h-[70px] items-center justify-between">
        <Link href="/" className="block">
          <div className="font-serif-logo text-2xl font-bold tracking-[0.22em] text-text">
            VAULT
          </div>
          <div className="text-[9px] uppercase tracking-[0.28em] text-text-muted">
            Private Real Estate Network
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-text-muted md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-text"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <MarketingButton href="/login" variant="ghost">
            Giriş Yap
          </MarketingButton>
          <MarketingButton href="#basvuru">Üyelik Başvurusu</MarketingButton>
        </div>

        <details className="relative md:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-center text-text [&::-webkit-details-marker]:hidden">
            <Menu className="size-6" aria-hidden />
            <span className="sr-only">Menü</span>
          </summary>
          <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-border bg-surface p-4 shadow-xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-medium text-text">Menü</span>
              <X className="size-4 text-text-muted" aria-hidden />
            </div>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg px-2 py-2 text-sm text-text-muted hover:bg-surface-2 hover:text-text"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
              <MarketingButton href="/login" variant="ghost" className="w-full">
                Giriş Yap
              </MarketingButton>
              <MarketingButton href="#basvuru" className="w-full">
                Üyelik Başvurusu
              </MarketingButton>
            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
