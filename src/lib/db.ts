import { neon } from "@neondatabase/serverless";

export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConfigError";
  }
}

export function getSql() {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) {
    throw new ConfigError(
      "Neon database is not configured yet. Add DATABASE_URL to your .env.local file."
    );
  }
  return neon(url);
}

let tablesReadyPromise: Promise<void> | null = null;

/**
 * Ensures the Neon Postgres tables exist on first write so the app works
 * immediately once DATABASE_URL is configured.
 */
export async function ensureTables() {
  if (!tablesReadyPromise) {
    const sql = getSql();
    tablesReadyPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS contact_messages (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          email TEXT NOT NULL,
          topic TEXT,
          message TEXT NOT NULL,
          dpdp_consent BOOLEAN NOT NULL DEFAULT TRUE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      await sql`
        CREATE TABLE IF NOT EXISTS data_requests (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          reference_id TEXT NOT NULL UNIQUE,
          request_type TEXT NOT NULL,
          request_label TEXT NOT NULL,
          email TEXT NOT NULL,
          details TEXT NOT NULL,
          confirmed BOOLEAN NOT NULL DEFAULT TRUE,
          status TEXT NOT NULL DEFAULT 'pending',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
    })().catch((err) => {
      tablesReadyPromise = null;
      throw err;
    });
  }
  return tablesReadyPromise;
}
