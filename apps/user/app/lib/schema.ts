"use client";
import { z } from "zod";

export const claimSchema = z.object({
  title: z.string().min(3, "Judul minimal 3 karakter"),
  description: z.string().min(10, "Deskripsi minimal 10 karakter"),
  amount: z.coerce.number().min(1000, "Minimal Rp 1.000"),
});

export type ClaimFormData = z.infer<typeof claimSchema>;
