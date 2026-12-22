import { spawnSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const folders = readdirSync(root)
  .filter((name) => /^\d{2}-/.test(name))
  .sort();

if (folders.length !== 20) {
  console.error(`Expected 20 sample folders, found ${folders.length}`);
  process.exit(1);
}

let failed = 0;
for (const folder of folders) {
  const result = spawnSync(process.execPath, [join(root, folder, "src", "run.mjs")], {
    cwd: root,
    encoding: "utf8",
  });
  if (result.status === 0) {
    console.log(`ok  ${folder}`);
  } else {
    failed += 1;
    console.error(`fail ${folder}`);
    console.error(result.stdout);
    console.error(result.stderr);
  }
}

if (failed) {
  process.exit(1);
}

console.log(`\nAll ${folders.length} samples ran.`);
