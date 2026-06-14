import Link from "next/link";
import { cn } from "@/lib/utils";

type MarketingButtonProps = {
  href?: string;
  variant?: "primary" | "ghost";
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

export function MarketingButton({
  href,
  variant = "primary",
  className,
  children,
  type = "button",
  onClick,
  disabled = false,
}: MarketingButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border px-[22px] py-3 text-[15px] font-semibold transition-colors",
    variant === "primary" &&
      "border-transparent bg-gold text-bg hover:bg-gold-bright disabled:opacity-60",
    variant === "ghost" &&
      "border-border bg-transparent text-text hover:border-gold hover:text-gold disabled:opacity-60",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
    </button>
  );
}
