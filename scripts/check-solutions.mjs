// Confirms the reference solutions pass every test and type-check cleanly.
// Useful if you suspect a test is broken. Not part of your normal workflow.
import { readdirSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const bin = (name) => path.join(root, "node_modules", ".bin", name);
let failed = false;

console.log("── Tests against solutions ──");
const tests = spawnSync(bin("vitest"), ["run"], { cwd: root, stdio: "inherit", env: { ...process.env, SOLUTIONS: "1" } });
if (tests.status !== 0) failed = true;

for (const week of readdirSync(root).filter((d) => d.startsWith("week-")).sort()) {
  const config = path.join(week, "solutions", "tsconfig.json");
  if (!existsSync(path.join(root, config))) continue;
  console.log(`\n── Type-checking ${week}/solutions ──`);
  const res = spawnSync(bin("tsc"), ["-p", config, "--pretty"], { cwd: root, stdio: "inherit" });
  if (res.status !== 0) failed = true;
  else console.log("✅ No type errors.");
}
process.exit(failed ? 1 : 0);
