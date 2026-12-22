import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, loadHandbook, printResult, searchPages } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const handbook = loadHandbook();
const cache = new Map();

function lookup(question) {
  if (config.cacheLookups && cache.has(question)) {
    return { path: "cache", turns: 0, answer: cache.get(question) };
  }
  const page = searchPages(handbook.pages, question)[0];
  const answer = (page?.text ?? "I could not confirm this.").slice(0, config.maxContextChars);
  cache.set(question, answer);
  return { path: "search", turns: 1, answer };
}

printResult("Cost levers", {
  first: lookup("opening hours"),
  second: lookup("opening hours"),
  caps: { maxTurns: config.maxTurns, maxContextChars: config.maxContextChars },
});
