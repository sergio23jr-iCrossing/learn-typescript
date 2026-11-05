// Check ONE exercise or drill: its tests (if it has any) and its type errors.
//   npm run check 01-player        an exercise: tests + types
//   npm run check d03              a drill: types only
//   npm run check 01-player -- --watch   re-run the tests on save (types: run again)
import { readdirSync, existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const bin = (name) => path.join(root, "node_modules", ".bin", name);
const args = process.argv.slice(2);
const watch = args.includes("--watch") || args.includes("-w");
const query = args.find((a) => !a.startsWith("-"));

if (!query) {
  console.error("Usage: npm run check <exercise or drill>, e.g. npm run check 01-player or npm run check d03");
  process.exit(1);
}

// Find matching source files in every week's exercises/, drills/ and homework/ folders.
const matches = [];
for (const week of readdirSync(root).filter((d) => d.startsWith("week-")).sort()) {
  for (const folder of ["exercises", "drills", "homework"]) {
    const dir = path.join(root, week, folder);
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir)) {
      if (file.endsWith(".ts") && !file.endsWith(".test.ts") && file.includes(query)) {
        matches.push({ week, rel: path.join(week, folder, file) });
      }
    }
  }
}

if (matches.length === 0) {
  console.error(`Nothing matches "${query}". Try a file name like 01-player or d03.`);
  process.exit(1);
}
if (matches.length > 1) {
  console.error(`"${query}" matches more than one file. Be more specific:\n` + matches.map((m) => "  " + m.rel).join("\n"));
  process.exit(1);
}

const { week, rel } = matches[0];
const testFile = rel.replace(/\.ts$/, ".test.ts");
const hasTests = existsSync(path.join(root, testFile));
let failed = false;

// 1. Types: check the week's project, then keep only errors in this file and its test file.
console.log(`\n── Types: ${rel} ──`);
const tsc = spawnSync(bin("tsc"), ["-p", path.join(week, "tsconfig.json"), "--pretty", "false"], { cwd: root, encoding: "utf8" });
const lines = (tsc.stdout + tsc.stderr).split("\n");
const mine = [];
let keep = false;
for (const line of lines) {
  if (/^\S.*\(\d+,\d+\): error TS/.test(line)) keep = line.startsWith(rel) || line.startsWith(testFile);
  else if (!line.startsWith(" ")) keep = false; // continuation lines of an error are indented
  if (keep && line.trim()) mine.push(line);
}
if (mine.length === 0) console.log("✅ No type errors.");
else {
  failed = true;
  console.log(mine.join("\n"));
  const count = mine.filter((l) => / error TS/.test(l)).length;
  console.log(`\n❌ ${count} type error${count === 1 ? "" : "s"}.`);
}

// 2. Tests, if this is an exercise.
if (hasTests) {
  console.log(`\n── Tests: ${testFile} ──`);
  const vitest = spawnSync(bin("vitest"), [watch ? "watch" : "run", testFile], { cwd: root, stdio: "inherit" });
  if (vitest.status !== 0) failed = true;
} else {
  console.log("\n(No tests for this file: it's done when it has no type errors.)");
}

process.exit(failed ? 1 : 0);
