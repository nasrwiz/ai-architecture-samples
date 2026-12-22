import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { assertAllowList, createTrail, loadConfig, loadHandbook, printResult, searchPages } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const handbook = loadHandbook();
const trail = createTrail("enterprise-reference");

function handle({ userId, request }) {
  if (config.requireIdentity && !userId) throw new Error("Identity required");
  trail.add("identity", userId);
  assertAllowList("search_handbook", config.allowList);
  const pages = searchPages(handbook.pages, request);
  trail.add("tool", { name: "search_handbook", hits: pages.map((page) => page.id) });
  trail.add("owner", config.owner);
  return {
    userId,
    answer: pages[0]?.text ?? "I could not confirm this.",
    source: pages[0]?.title ?? null,
    owner: config.owner,
  };
}

const ok = handle({ userId: "staff-12", request: "refund window" });
let denied = "";
try {
  handle({ userId: "", request: "refund window" });
} catch (error) {
  denied = error.message;
}
printResult("Enterprise path", { ok, denied, trail: trail.list() });
