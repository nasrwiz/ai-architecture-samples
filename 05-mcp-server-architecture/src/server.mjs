import { createInterface } from "node:readline";
import { loadHandbook, searchPages } from "../../shared/runtime.mjs";

const handbook = loadHandbook();
const tools = [{ name: "search_handbook", description: "Search approved handbook pages" }];
const resources = handbook.pages.map((page) => ({ uri: `handbook://${page.id}`, name: page.title }));

function reply(id, result) {
  process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", id, result })}\n`);
}

function fail(id, message) {
  process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", id, error: { code: -32000, message } })}\n`);
}

const lines = createInterface({ input: process.stdin });
for await (const line of lines) {
  if (!line.trim()) continue;
  const message = JSON.parse(line);
  if (message.method === "initialize") {
    reply(message.id, { serverInfo: { name: "handbook-server" }, capabilities: { tools: {}, resources: {} } });
  } else if (message.method === "tools/list") {
    reply(message.id, { tools });
  } else if (message.method === "resources/list") {
    reply(message.id, { resources });
  } else if (message.method === "resources/read") {
    const page = handbook.pages.find((item) => `handbook://${item.id}` === message.params.uri);
    if (!page) fail(message.id, "Unknown resource");
    else reply(message.id, { contents: [{ text: page.text }] });
  } else if (message.method === "tools/call") {
    if (message.params.name !== "search_handbook") {
      fail(message.id, "Refused tool");
    } else {
      const hits = searchPages(handbook.pages, message.params.arguments.query);
      reply(message.id, { content: hits });
    }
  } else {
    fail(message.id, "Unknown method");
  }
}
