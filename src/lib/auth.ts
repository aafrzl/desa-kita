import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { drizzle } from "drizzle-orm/node-postgres"
import { Pool } from "pg"
import { tanstackStartCookies } from "better-auth/tanstack-start"
import * as schema from "./auth-schema"

const db = drizzle(new Pool({ connectionString: process.env.DATABASE_URL }), {
  schema,
})

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema, usePlural: false }),
  baseURL: process.env.BETTER_AUTH_URL!,
  secret: process.env.BETTER_AUTH_SECRET!,
  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: true,
        defaultValue: "kk",
        input: true,
      },
    },
  },
  plugins: [tanstackStartCookies()],
  experimental: {
    joins: true,
  },
})

export type Session = typeof auth.$Infer.Session
export type User = typeof auth.$Infer.Session.user
