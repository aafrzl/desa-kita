import { drizzle } from "drizzle-orm/node-postgres"
import { Pool } from "pg"
import { hashPassword } from "better-auth/crypto"
import * as dotenv from "dotenv"
import { account, user } from "../lib/auth-schema"

dotenv.config()

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

const db = drizzle(pool)

async function seed() {
  console.log("🌱 Seeding database...")

  // ─── Kepala Desa ──────────────────────────────────────────────────────────
  const kdId = crypto.randomUUID()
  const kdPassword = await hashPassword("admin123456")

  await db
    .insert(user)
    .values({
      id: kdId,
      name: "Admin Kepala Desa",
      email: "admin@desakita.com",
      emailVerified: true,
      role: "kd",
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .onConflictDoNothing() // ← skip kalau email sudah ada

  await db
    .insert(account)
    .values({
      id: crypto.randomUUID(),
      accountId: kdId,
      providerId: "credential",
      userId: kdId,
      password: kdPassword,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .onConflictDoNothing()

  console.log("✅ Kepala Desa created:")
  console.log("   Email    : admin@desakita.com")
  console.log("   Password : admin123456")
  console.log("   Role     : kd")

  // ─── Kepala Rumah (contoh) ─────────────────────────────────────────────────
  const kkId = crypto.randomUUID()
  const kkPassword = await hashPassword("user123456")

  await db
    .insert(user)
    .values({
      id: kkId,
      name: "Budi Santoso",
      email: "budi@desakita.com",
      emailVerified: true,
      role: "kk",
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .onConflictDoNothing()

  await db
    .insert(account)
    .values({
      id: crypto.randomUUID(),
      accountId: kkId,
      providerId: "credential",
      userId: kkId,
      password: kkPassword,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .onConflictDoNothing()

  console.log("✅ Kepala Rumah created:")
  console.log("   Email    : budi@desakita.com")
  console.log("   Password : user123456")
  console.log("   Role     : kk")

  console.log("\n🎉 Seeding complete!")
  await pool.end()
}

seed().catch((err) => {
  console.error("❌ Seeding failed:", err)
  pool.end()
  process.exit(1)
})
