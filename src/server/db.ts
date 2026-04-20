import { neon } from "@neondatabase/serverless"
import { drizzle } from "drizzle-orm/neon-http"
import * as authSchema from "@/lib/auth-schema"
import * as appSchema from "@/lib/schema"

const sql = neon(process.env.DATABASE_URL!)

export const db = drizzle({
  client: sql,
  schema: { ...authSchema, ...appSchema },
})
