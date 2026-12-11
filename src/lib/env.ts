/**
 * Application environment, controlled by APP_ENV in .env.local / .env.production.
 *
 *   APP_ENV=development  -> local machine (main branch)
 *   APP_ENV=live         -> public website (production branch)
 *
 * If APP_ENV is not set, it falls back to NODE_ENV so `npm run dev` is treated
 * as development and `npm run build && npm start` is treated as live.
 */
export type AppEnv = "development" | "live";

export function getAppEnv(): AppEnv {
  const raw = process.env.APP_ENV?.trim().toLowerCase();
  if (raw === "live" || raw === "production") return "live";
  if (raw === "development" || raw === "dev") return "development";
  return process.env.NODE_ENV === "production" ? "live" : "development";
}

export function isLive(): boolean {
  return getAppEnv() === "live";
}
