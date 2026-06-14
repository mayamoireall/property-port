import { Lock, MapPin } from "lucide-react";
import { MarketingButton } from "@/components/marketing/MarketingButton";

export function LockedPortfolioCard() {
  return (
    <div
      className="overflow-hidden rounded-[18px] border border-border bg-gradient-to-b from-[color-mix(in_srgb,var(--surface)_90%,white_4%)] to-bg shadow-[0_30px_70px_-30px_rgba(0,0,0,0.8)]"
      aria-label="Örnek kapalı portföy kartı"
    >
      <div className="relative h-[190px] bg-[radial-gradient(120%_120%_at_70%_20%,var(--gold-soft),transparent_55%),linear-gradient(160deg,color-mix(in_srgb,var(--surface-2)_80%,white_8%),var(--bg))]">
        <span className="absolute left-3.5 top-3.5 rounded-md border border-border bg-bg/70 px-2.5 py-1 text-xs text-text">
          Satılık · Villa
        </span>
        <span className="absolute bottom-3.5 left-3.5 flex items-center gap-1.5 rounded-md border border-border bg-bg/70 px-2.5 py-1 text-[11px] text-text-muted">
          <MapPin className="size-3" aria-hidden />
          Yaklaşık konum · 2.5 km
        </span>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-text">
          Yalıkavak&apos;ta Deniz Manzaralı Özel Tasarım Villa
        </h3>
        <p className="mt-1 text-sm text-text-muted">Yalıkavak, Bodrum · Muğla</p>

        <div className="mt-3 flex flex-wrap gap-4 text-xs text-text-muted">
          <span>⌂ 5+1</span>
          <span>▢ 620 m²</span>
          <span>◇ Arsa 900 m²</span>
          <span>⚲ 4 araç</span>
        </div>

        <p className="mt-3 font-serif-logo text-[22px] font-bold tracking-wide text-gold">
          64.500.000 TL
        </p>

        <div className="mt-4 border-t border-border pt-3.5">
          <p className="mb-2.5 flex items-center gap-2 text-xs text-text-muted">
            <Lock className="size-3.5 text-gold" aria-hidden />
            Kilitli bilgiler — erişim talebi ile açılır
          </p>
          <ul className="grid gap-2">
            {["Tam Adres", "Malik & Telefon", "Tapu / Belgeler (PDF)"].map(
              (item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-[13px] text-text-muted"
                >
                  <span className="opacity-80 blur-[0.3px]" aria-hidden>
                    ⊟
                  </span>
                  {item}
                  <div className="relative h-[11px] flex-1 overflow-hidden rounded-md border border-border bg-surface-2">
                    <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_6px,rgba(255,255,255,0.04)_6px_12px)]" />
                  </div>
                </li>
              ),
            )}
          </ul>
          <MarketingButton href="#basvuru" className="mt-3.5 w-full">
            Detay Talep Et
          </MarketingButton>
        </div>
      </div>
    </div>
  );
}
