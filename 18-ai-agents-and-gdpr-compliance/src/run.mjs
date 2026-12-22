import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, printResult } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const store = [
  { customerId: "cust-amina", orderId: "A-100", status: "delayed", phone: "hidden-in-full-record", note: "needs a short delay update", storedAtDay: 1 },
];

function minimise(record) {
  return Object.fromEntries(config.fieldsAllowed.map((field) => [field, record[field]]));
}

function rightsRequest(customerId, today) {
  const kept = store.filter((item) => today - item.storedAtDay <= config.retentionDays);
  return kept.filter((item) => item.customerId === customerId).map(minimise);
}

function expire(today) {
  return store.filter((item) => today - item.storedAtDay <= config.retentionDays);
}

printResult("GDPR architecture view", {
  notice: "Not legal advice. A qualified adviser should confirm duties.",
  purpose: config.purpose,
  visibleToAgent: minimise(store[0]),
  rights: rightsRequest("cust-amina", 10),
  afterRetention: expire(40),
});
