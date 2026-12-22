import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createTrail, loadConfig, loadHandbook, printResult, searchPages } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const handbook = loadHandbook();
const trail = createTrail("pattern-router");

function route(request) {
  if (/refund/i.test(request) && /approve|issue/i.test(request)) return "human-in-the-loop";
  return "rag";
}

function handle(request) {
  const pattern = route(request);
  trail.add("route", { request, pattern });
  if (pattern === "rag") {
    const pages = searchPages(handbook.pages, request);
    trail.add("rag", pages.map((page) => page.id));
    return { pattern, answer: pages[0]?.text ?? "I could not confirm this.", source: pages[0]?.title ?? null };
  }
  trail.add("gate", "waiting-for-person");
  return { pattern, answer: "A refund needs a person. The draft is waiting.", source: null };
}

printResult("Pattern samples", {
  patternsShown: config.patterns,
  lookup: handle("What is the refund window?"),
  refund: handle("Please approve and issue a refund"),
  trail: trail.list(),
});
