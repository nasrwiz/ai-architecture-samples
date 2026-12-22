import { randomUUID } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, printResult } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const requestId = randomUUID();
const events = [];
let turns = 0;

function log(type, detail) {
  events.push({ requestId, type, detail });
}

turns += 1;
log("model", { proposal: "search_handbook" });
log("tool", { name: "search_handbook", ok: true });
turns += 1;
log("refuse", { reason: "send waits for a person" });

printResult("Trail", {
  requestId,
  events,
  cost: Number((turns * config.costPerTurn).toFixed(3)),
  secretsLogged: config.logSecrets,
});
