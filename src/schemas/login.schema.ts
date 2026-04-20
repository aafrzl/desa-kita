import { z } from "zod"

export const loginSchema = z.object({
  email: z
    .email({
      error: "Email tidak valid",
    })
    .min(1, "Email tidak boleh kosong"),
  password: z.string({
    error: "Password tidak boleh kosong",
  }),
})

export type LoginFormValues = z.infer<typeof loginSchema>
