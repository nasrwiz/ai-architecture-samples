import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { assertAllowList, createTrail, loadConfig, loadHandbook, printResult, searchPages } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const handbook = loadHandbook();
const trail = createTrail("production-loop");

function run(request, options = config) {
  if (options.killSwitch) throw new Error("Stop switch is on");
  const started = Date.now();
  for (let turn = 1; turn <= options.maxTurns; turn += 1) {
    if (Date.now() - started > options.timeoutMs) throw new Error("Time budget reached");
    trail.add("turn", turn);
    assertAllowList("search_handbook", options.allowList);
    const page = searchPages(handbook.pages, request)[0];
    trail.add("tool", { name: "search_handbook", source: page?.id ?? null });
    return { answer: page?.text ?? "I could not confirm this.", owner: options.owner, turns: turn };
  }
  throw new Error("Turn budget reached");
}

const ok = run("opening hours");
let stopped = "";
try {
  run("opening hours", { ...config, killSwitch: true });
} catch (error) {
  stopped = error.message;
}
printResult("Production limits", { ok, stopped, trail: trail.list() });
