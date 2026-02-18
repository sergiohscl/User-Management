import { z } from "zod";

export const registerSchema = z.object({
  username: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8, "Precisa conter pelo menos 8 caracteres."),
  password2: z.string().min(8),
}).refine((d) => d.password === d.password2, {
  message: "As senhas não correspondem.",
  path: ["password2"],
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const logoutSchema = z.object({
  refresh: z.string().min(1),
});

export const googleSchema = z.object({
  token: z.string().min(1),
});
