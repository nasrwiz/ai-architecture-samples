import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const checks = [
  "mobile-01-personal-app/src/check.mjs",
  "mobile-02-shop-app/src/check.mjs",
  "mobile-03-ai-assistant/src/check.mjs",
];

let failed = 0;
for (const check of checks) {
  const result = spawnSync(process.execPath, [join(root, check)], {
    cwd: root,
    encoding: "utf8",
  });
  if (result.status === 0) {
    process.stdout.write(result.stdout);
  } else {
    failed += 1;
    console.error(`fail ${check}`);
    console.error(result.stdout);
    console.error(result.stderr);
  }
}

if (failed) process.exit(1);
console.log("All mobile samples passed.");
