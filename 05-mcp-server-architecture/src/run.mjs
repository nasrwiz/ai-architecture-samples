import { spawn } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, printResult } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const server = spawn(process.execPath, [join(sampleDir, "src", "server.mjs")], { stdio: ["pipe", "pipe", "inherit"] });

let nextId = 1;
const pending = new Map();
let buffer = "";
server.stdout.on("data", (chunk) => {
  buffer += chunk.toString();
  const lines = buffer.split("\n");
  buffer = lines.pop() ?? "";
  for (const line of lines) {
    if (!line.trim()) continue;
    const message = JSON.parse(line);
    pending.get(message.id)?.(message);
    pending.delete(message.id);
  }
});

function call(method, params = {}) {
  const id = nextId;
  nextId += 1;
  server.stdin.write(`${JSON.stringify({ jsonrpc: "2.0", id, method, params })}\n`);
  return new Promise((resolve) => pending.set(id, resolve));
}

const init = await call("initialize");
const tools = await call("tools/list");
const search = await call("tools/call", { name: "search_handbook", arguments: { query: "refund window" } });
const refused = await call("tools/call", { name: "delete_order", arguments: {} });
server.kill();

printResult(config.serverName, { init: init.result, tools: tools.result, search: search.result, refused: refused.error });
