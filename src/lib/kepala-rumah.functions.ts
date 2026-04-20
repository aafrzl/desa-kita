import { createServerFn } from "@tanstack/react-start"
import { z } from "zod"
import { hashPassword } from "better-auth/crypto"
import { ensureSession } from "./auth.functions"
import { account, user } from "./auth-schema"
import { db } from "@/server/db"

const createKKSchema = z.object({
  nama: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(8),
})

type createKKInputValidator = z.infer<typeof createKKSchema>

export const createKepalaRumah = createServerFn({ method: "POST" })
  .inputValidator((data: createKKInputValidator) => data)
  .handler(async ({ data }) => {
    const session = await ensureSession()
    if (session.user.role !== "kd") {
      throw new Error("Unauthorized")
    }

    const hashedPassword = await hashPassword(data.password)

    const newUserId = crypto.randomUUID()

    await db.insert(user).values({
      id: newUserId,
      name: data.nama,
      email: data.email,
      emailVerified: false,
      role: "kk",
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    await db.insert(account).values({
      id: crypto.randomUUID(),
      accountId: newUserId,
      providerId: "credential",
      userId: newUserId,
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    return { success: true, userId: newUserId }
  })
