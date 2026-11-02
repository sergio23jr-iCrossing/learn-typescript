// Run a Predict snippet: first the type checker, then the code itself.
//   npm run predict predicts/1.1.ts     (from inside a week folder)
//   npm run predict week-01-basics/predicts/1.1.ts   (from the repo root)
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const input = process.argv[2];
if (!input) {
  console.error("Usage: npm run predict <path-to-predict-file>");
  process.exit(1);
}
const file = path.resolve(process.env.INIT_CWD ?? process.cwd(), input);
if (!existsSync(file)) {
  console.error(`Can't find ${file}\nTip: from the repo root, include the week folder, e.g. week-01-basics/predicts/1.1.ts`);
  process.exit(1);
}

console.log("── 1. Type check (tsc) ──────────────────────────");
const tsc = spawnSync(
  path.join(root, "node_modules", ".bin", "tsc"),
  ["--noEmit", "--ignoreConfig", "--pretty", "--strict", "--target", "ES2022", "--lib", "ES2022",
   "--module", "ESNext", "--moduleResolution", "Bundler", "--skipLibCheck", "--types", "node", file],
  { cwd: root, encoding: "utf8" },
);
const tscOut = (tsc.stdout + tsc.stderr).trim();
console.log(tsc.status === 0 ? "✅ No type errors." : tscOut);

console.log("\n── 2. Run (node) ────────────────────────────────");
const run = spawnSync(process.execPath, ["--no-warnings", file], { encoding: "utf8" });
const runOut = (run.stdout + run.stderr).trim();
console.log(runOut || "(no output)");
