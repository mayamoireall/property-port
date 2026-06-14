import { z } from "zod";

export const applyFormSchema = z.object({
  fullName: z
    .string()
    .min(2, "Ad soyad en az 2 karakter olmalıdır.")
    .max(120, "Ad soyad en fazla 120 karakter olabilir."),
  phone: z
    .string()
    .min(10, "Geçerli bir telefon numarası girin.")
    .max(20, "Telefon numarası çok uzun."),
  email: z.string().email("Geçerli bir e-posta adresi girin."),
  company: z
    .string()
    .min(2, "Firma adı en az 2 karakter olmalıdır.")
    .max(120, "Firma adı en fazla 120 karakter olabilir."),
  region: z
    .string()
    .min(2, "Uzmanlık bölgesi en az 2 karakter olmalıdır.")
    .max(120, "Uzmanlık bölgesi en fazla 120 karakter olabilir."),
  message: z
    .string()
    .max(1000, "Mesaj en fazla 1000 karakter olabilir.")
    .optional()
    .or(z.literal("")),
});

export type ApplyFormValues = z.infer<typeof applyFormSchema>;
