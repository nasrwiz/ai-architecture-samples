import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, loadHandbook, printResult, searchPages } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const handbook = loadHandbook();

function singleAgent(request) {
  const page = searchPages(handbook.pages, request)[0];
  return { owner: "single-agent", answer: page?.text ?? "I could not confirm this." };
}

function team(request) {
  const facts = searchPages(handbook.pages, request).map((page) => page.text);
  const draft = `Desk note: ${facts.join(" ")}`;
  return { owner: "lead", researcher: facts, writer: draft, answer: draft };
}

printResult("Single vs team", {
  config,
  simple: singleAgent("opening hours"),
  mixed: team("delayed orders refund"),
});
