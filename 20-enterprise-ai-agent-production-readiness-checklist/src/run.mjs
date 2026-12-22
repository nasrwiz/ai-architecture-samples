import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, loadJson, printResult } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const checklist = loadJson(join(sampleDir, "checklist.json"));

function score(answers) {
  const failed = checklist.checks
    .map((text, index) => ({ number: index + 1, text, yes: Boolean(answers[index]) }))
    .filter((item) => !item.yes);
  const blocking = failed.filter((item) => config.blocking.includes(item.number));
  return {
    readyForDailyUse: blocking.length === 0 && failed.length === 0,
    failed,
    blocking,
  };
}

const almost = Array.from({ length: 20 }, () => true);
almost[3] = false;
printResult("Readiness", {
  complete: score(Array.from({ length: 20 }, () => true)),
  missingIdentity: score(almost),
});
