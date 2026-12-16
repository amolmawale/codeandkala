import { execSync } from "node:child_process";

function resolveBranch() {
  // GitHub Actions sets this even on detached checkouts.
  const githubRef = process.env.GITHUB_REF?.trim();
  if (githubRef === "refs/heads/production") return "production";

  try {
    return execSync("git branch --show-current", { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

const branch = resolveBranch();

if (branch !== "production") {
  console.error(
    `Deploy blocked. You are on "${branch || "(detached)"}".`
  );
  console.error("Only the production branch may be deployed.");
  console.error(
    "Develop on main, merge into production, then run npm run cf:deploy."
  );
  process.exit(1);
}

console.log("Deploying production branch.");
