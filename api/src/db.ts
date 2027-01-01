import pg from "pg";

// One shared pool of connections to PostgreSQL.
// DATABASE_URL comes from docker-compose.yml (or your shell when running without Docker).
export const pool = new pg.Pool({
  connectionString:
    process.env.DATABASE_URL ?? "postgres://site:site@localhost:5432/site",
});