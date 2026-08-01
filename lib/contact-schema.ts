import { z } from "zod"

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Digite seu nome completo")
    .max(100, "Nome muito longo"),
  email: z
    .string()
    .trim()
    .min(1, "Digite seu email")
    .email("Digite um email válido"),
  message: z
    .string()
    .trim()
    .min(10, "Escreva uma mensagem com pelo menos 10 caracteres")
    .max(2000, "Mensagem muito longa (máx. 2000 caracteres)"),
})

export type ContactFormValues = z.infer<typeof contactFormSchema>
