import { getDb } from "../src/lib/db";

async function main() {
  const db = await getDb();
  const [admins, services, categories, portfolio, settings] = await Promise.all([
    db.execute("SELECT COUNT(*) as c FROM admin_users"),
    db.execute("SELECT COUNT(*) as c FROM services"),
    db.execute("SELECT COUNT(*) as c FROM invitation_categories"),
    db.execute("SELECT COUNT(*) as c FROM portfolio_items"),
    db.execute("SELECT COUNT(*) as c FROM site_settings"),
  ]);

  const counts = {
    admins: Number(admins.rows[0]?.c ?? 0),
    services: Number(services.rows[0]?.c ?? 0),
    categories: Number(categories.rows[0]?.c ?? 0),
    portfolio: Number(portfolio.rows[0]?.c ?? 0),
    settings: Number(settings.rows[0]?.c ?? 0),
  };

  console.log("CODE & KALA database ready:", counts);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
