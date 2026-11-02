// Type-check one week's exercises and drills.
//   npm run types week-01            check once
//   npm run types week-01 -- --watch re-check on every save
import { readdirSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const args = process.argv.slice(2);
const watch = args.includes("--watch") || args.includes("-w");
const filter = args.find((a) => !a.startsWith("-")) ?? "";

const weeks = readdirSync(root)
  .filter((d) => d.startsWith("week-") && d.includes(filter))
  .filter((d) => existsSync(path.join(root, d, "tsconfig.json")))
  .sort();

if (weeks.length === 0) {
  console.error(`No week folder matches "${filter}". Try: npm run types week-01`);
  process.exit(1);
}
if (watch && weeks.length > 1) {
  console.error("Watch mode needs a single week, e.g. npm run types week-01 -- --watch");
  process.exit(1);
}

const tsc = path.join(root, "node_modules", ".bin", "tsc");
let failed = false;
for (const week of weeks) {
  console.log(`\n── Type-checking ${week} (exercises + drills) ──`);
  const result = spawnSync(tsc, ["-p", path.join(week, "tsconfig.json"), "--pretty", ...(watch ? ["--watch"] : [])], {
    cwd: root,
    stdio: "inherit",
  });
  if (result.status !== 0) failed = true;
  else console.log("✅ No type errors.");
}
process.exit(failed ? 1 : 0);
