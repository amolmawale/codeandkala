import { execSync } from "node:child_process";

const branch = execSync("git branch --show-current", {
  encoding: "utf8",
}).trim();

if (branch !== "production") {
  console.error(
    `Deploy blocked. You are on "${branch || "(detached)"}".`
  );
  console.error("Only the production branch may be deployed.");
  console.error("Develop on main, merge into production, then run npm run cf:deploy.");
  process.exit(1);
}

console.log("Deploying production branch.");
