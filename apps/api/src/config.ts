/** Runtime configuration, read from the environment with sane local defaults. */
export const config = {
  port: Number(process.env.PORT ?? 4000),
  host: process.env.HOST ?? "0.0.0.0",
  /** Postgres connection string. When unset, the API runs on an in-memory store. */
  databaseUrl: process.env.DATABASE_URL,
  corsOrigin: process.env.CORS_ORIGIN ?? "*",
} as const;
