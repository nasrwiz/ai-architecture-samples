import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { assertAllowList, createTrail, loadConfig, printResult } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const trail = createTrail(config.job);

function lookupFreeSlot() {
  return { slot: "Tuesday 10:00", with: "Amina" };
}

const tools = { lookup_free_slot: lookupFreeSlot };
const script = [
  { type: "tool", name: "lookup_free_slot" },
  { type: "answer", text: "I can propose Tuesday 10:00 with Amina. I have not sent the invite." },
];

let answer = "";
for (let turn = 0; turn < config.maxTurns; turn += 1) {
  const step = script[turn];
  trail.add("model", step);
  if (step.type === "tool") {
    assertAllowList(step.name, config.allowList);
    const result = tools[step.name]();
    trail.add("tool", { name: step.name, result });
    continue;
  }
  answer = step.text;
  break;
}

if (!answer) throw new Error("The loop ended without an answer");
printResult(config.job, { answer, owner: config.owner, trail: trail.list() });
