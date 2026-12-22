import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, loadHandbook, printResult, searchPages } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const handbook = loadHandbook();

const session = { userId: "cust-amina", note: "Asked about a delayed order", expiresAt: Date.now() + config.sessionTtlMs };
const working = { goal: "Draft a delay update", sources: [] };

function readSession() {
  if (Date.now() > session.expiresAt) return null;
  return session;
}

working.sources = searchPages(handbook.pages, "delayed").map((page) => page.id);
const beforeExpiry = readSession();
await new Promise((resolve) => setTimeout(resolve, config.sessionTtlMs + 10));
const afterExpiry = readSession();

printResult("Memory", {
  beforeExpiry,
  afterExpiry,
  working,
  lookedUp: searchPages(handbook.pages, "delayed")[0].title,
});
