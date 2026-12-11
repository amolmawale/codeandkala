import path from "path";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "@/generated/prisma/client";

/**
 * Shared Prisma client for the app.
 *
 * Prisma 7 requires a driver adapter. For SQLite we use the libSQL adapter,
 * which opens the same local file configured by DATABASE_PATH.
 *
 * The client is cached on globalThis so Next.js dev hot-reloading does not
 * open a new connection on every change.
 */

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

function resolveDatabaseUrl(): string {
  const remoteUrl = process.env.DATABASE_URL?.trim();
  if (remoteUrl && (remoteUrl.startsWith("libsql://") || remoteUrl.startsWith("https://"))) {
    return remoteUrl;
  }
  const configured = process.env.DATABASE_PATH || "./data/codeandkala.db";
  const absolutePath = path.isAbsolute(configured)
    ? configured
    : path.join(process.cwd(), configured);
  // libSQL expects forward slashes in file: URLs on Windows as well.
  return `file:${absolutePath.replace(/\\/g, "/")}`;
}

function createPrismaClient(): PrismaClient {
  const url = resolveDatabaseUrl();
  const authToken = process.env.DATABASE_AUTH_TOKEN?.trim() || undefined;
  const adapter = new PrismaLibSql(authToken ? { url, authToken } : { url });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
