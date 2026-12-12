import path from "path";
import { config as loadEnv } from "dotenv";
import { defineConfig } from "prisma/config";

// Prisma CLI does not read .env.local automatically, so load it explicitly.
// These files are not present on Cloudflare's build machine.
loadEnv({ path: path.resolve(process.cwd(), ".env.local") });
loadEnv({ path: path.resolve(process.cwd(), ".env") });

// `prisma generate` does not connect to the database. Cloudflare's install
// step has no DATABASE_URL, so fall back to a local file URL.
const databaseUrl =
  process.env.DATABASE_URL?.trim() || "file:./data/codeandkala.db";

export default defineConfig({
  schema: path.join("prisma", "schema.prisma"),
  migrations: {
    path: path.join("prisma", "migrations"),
  },
  datasource: {
    url: databaseUrl,
  },
});
