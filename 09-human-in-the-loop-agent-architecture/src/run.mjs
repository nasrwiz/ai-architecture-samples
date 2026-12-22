import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, printResult } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const queue = [];

function propose(action, draft) {
  if (config.gatedActions.includes(action)) {
    const item = { action, draft, status: "waiting", approver: config.approver };
    queue.push(item);
    return item;
  }
  return { action, draft, status: "done" };
}

function approve(index, person) {
  const item = queue[index];
  if (person !== item.approver) throw new Error("Only the named owner may approve");
  item.status = "approved";
  return item;
}

const waiting = propose("send_reply", "Your order is delayed. We are checking the carrier.");
let refused = "";
try {
  approve(0, "someone-else");
} catch (error) {
  refused = error.message;
}
const approved = approve(0, config.approver);
printResult("Human gate", { waitingStatusBefore: "waiting", refused, approved });
