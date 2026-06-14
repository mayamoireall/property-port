"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { MarketingButton } from "@/components/marketing/MarketingButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  applyFormSchema,
  type ApplyFormValues,
} from "@/lib/validations/apply";

export function ApplyForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ApplyFormValues>({
    resolver: zodResolver(applyFormSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      company: "",
      region: "",
      message: "",
    },
  });

  const onSubmit = async () => {
    // MVP-thin: DB yazımı placeholder — Faz 1'de applications tablosu yok.
    await new Promise((resolve) => setTimeout(resolve, 400));

    toast.success(
      "Başvurunuz alındı. Ekibimiz doğrulama için sizinle iletişime geçecek.",
    );
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-3.5 sm:grid-cols-2">
      <Field label="Ad Soyad" error={errors.fullName?.message}>
        <Input
          id="fullName"
          placeholder="Adınız Soyadınız"
          className="border-border bg-surface-2 text-text placeholder:text-text-muted"
          {...register("fullName")}
        />
      </Field>

      <Field label="Telefon" error={errors.phone?.message}>
        <Input
          id="phone"
          type="tel"
          placeholder="+90 5xx xxx xx xx"
          className="border-border bg-surface-2 text-text placeholder:text-text-muted"
          {...register("phone")}
        />
      </Field>

      <Field label="E-posta" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          placeholder="ornek@firma.com"
          className="border-border bg-surface-2 text-text placeholder:text-text-muted"
          {...register("email")}
        />
      </Field>

      <Field label="Firma" error={errors.company?.message}>
        <Input
          id="company"
          placeholder="Firma / Ofis adı"
          className="border-border bg-surface-2 text-text placeholder:text-text-muted"
          {...register("company")}
        />
      </Field>

      <Field
        label="Uzmanlık Bölgesi"
        error={errors.region?.message}
        className="sm:col-span-2"
      >
        <Input
          id="region"
          placeholder="Örn. Bodrum, Çeşme, Bebek"
          className="border-border bg-surface-2 text-text placeholder:text-text-muted"
          {...register("region")}
        />
      </Field>

      <Field
        label="Mesaj (opsiyonel)"
        error={errors.message?.message}
        className="sm:col-span-2"
      >
        <Textarea
          id="message"
          rows={3}
          placeholder="Portföyünüz ve beklentileriniz hakkında kısa not"
          className="border-border bg-surface-2 text-text placeholder:text-text-muted"
          {...register("message")}
        />
      </Field>

      <div className="sm:col-span-2">
        <MarketingButton type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Gönderiliyor..." : "Başvuruyu Gönder"}
        </MarketingButton>
        <p className="mt-2 text-xs text-text-muted">
          Göndererek Kullanım Şartları ve KVKK Aydınlatma Metni&apos;ni kabul
          etmiş olursunuz.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <Label className="mb-1.5 block text-[13px] text-text-muted">
        {label}
      </Label>
      {children}
      {error ? <p className="mt-1 text-xs text-danger">{error}</p> : null}
    </div>
  );
}
