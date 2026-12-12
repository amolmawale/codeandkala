import fs from "fs";
import path from "path";
import { config as loadEnv } from "dotenv";

interface CliOptions {
  envFile?: string;
  email?: string;
  password?: string;
  name?: string;
  role?: "owner" | "admin";
  list: boolean;
  help: boolean;
}

function parseArgs(argv: string[]): CliOptions {
  const opts: CliOptions = { list: false, help: false };
  for (const arg of argv) {
    if (arg === "--list") {
      opts.list = true;
    } else if (arg === "--help" || arg === "-h") {
      opts.help = true;
    } else if (arg.startsWith("--env=")) {
      opts.envFile = arg.slice("--env=".length);
    } else if (arg.startsWith("--email=")) {
      opts.email = arg.slice("--email=".length);
    } else if (arg.startsWith("--password=")) {
      opts.password = arg.slice("--password=".length);
    } else if (arg.startsWith("--name=")) {
      opts.name = arg.slice("--name=".length);
    } else if (arg.startsWith("--role=")) {
      const role = arg.slice("--role=".length).trim().toLowerCase();
      if (role !== "owner" && role !== "admin") {
        throw new Error(`Invalid --role "${role}". Expected "owner" or "admin".`);
      }
      opts.role = role;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  return opts;
}

function loadEnvironment(envFile?: string) {
  if (envFile) {
    const resolved = path.resolve(process.cwd(), envFile);
    if (!fs.existsSync(resolved)) {
      throw new Error(`Environment file not found: ${resolved}`);
    }
    loadEnv({ path: resolved, override: true });
    return resolved;
  }

  for (const candidate of [".env.local", ".env"]) {
    const resolved = path.resolve(process.cwd(), candidate);
    if (fs.existsSync(resolved)) {
      loadEnv({ path: resolved, override: false });
      return resolved;
    }
  }
  return undefined;
}

function printUsage() {
  console.log(`Usage:
  npm run admin:upsert -- --env=.env.production
  npm run admin:upsert -- --env=.env.production --email=you@domain.com --password=YourPassword --name="Admin Name" --role=owner
  npm run admin:upsert -- --env=.env.production --list

Options:
  --env=<file>        Env file to load (defaults to .env.local or .env)
  --email=<email>     Admin email (defaults to ADMIN_EMAIL from env)
  --password=<pass>   Admin password, min 6 chars (defaults to ADMIN_PASSWORD from env)
  --name=<name>       Display name (defaults to ADMIN_NAME or "Code & Kala Admin")
  --role=owner|admin  Admin role (defaults to "owner")
  --list              List existing admin accounts without modifying anything
  --help, -h          Show this help message`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printUsage();
    return;
  }

  const loadedFrom = loadEnvironment(opts.envFile);
  if (loadedFrom) {
    console.log(`Loaded env from: ${path.basename(loadedFrom)}`);
  }

  // Import after dotenv loads so process.env is populated first.
  const { getDb } = await import("../src/lib/db");
  const { hashPassword } = await import("../src/lib/password");

  const db = await getDb();

  if (opts.list) {
    const res = await db.execute(
      `SELECT id, email, name, role, created_at FROM admin_users ORDER BY id ASC`
    );
    console.table(res.rows);
    return;
  }

  const email = (opts.email ?? process.env.ADMIN_EMAIL ?? "").trim().toLowerCase();
  const password = opts.password ?? process.env.ADMIN_PASSWORD ?? "";
  const name = (opts.name ?? process.env.ADMIN_NAME ?? "Code & Kala Admin").trim();
  const role = opts.role ?? "owner";

  if (!email || !email.includes("@")) {
    throw new Error("A valid email is required (--email or ADMIN_EMAIL).");
  }
  if (password.length < 6) {
    throw new Error("Password must be at least 6 characters (--password or ADMIN_PASSWORD).");
  }

  const passwordHash = hashPassword(password);
  const existing = await db.execute({
    sql: `SELECT id, email FROM admin_users WHERE lower(email) = lower(?)`,
    args: [email],
  });

  if (existing.rows.length > 0) {
    const existingId = Number(existing.rows[0].id);
    await db.execute({
      sql: `UPDATE admin_users SET email = ?, name = ?, role = ?, password_hash = ? WHERE id = ?`,
      args: [email, name, role, passwordHash, existingId],
    });
    console.log(`Updated admin user #${existingId}: ${email} (${role})`);
  } else {
    const inserted = await db.execute({
      sql: `INSERT INTO admin_users (email, name, role, password_hash) VALUES (?, ?, ?, ?)`,
      args: [email, name, role, passwordHash],
    });
    console.log(
      `Created admin user #${Number(inserted.lastInsertRowid ?? 0)}: ${email} (${role})`
    );
  }
}

main().catch((err) => {
  console.error("Failed to upsert admin user:", err instanceof Error ? err.message : err);
  process.exit(1);
});
