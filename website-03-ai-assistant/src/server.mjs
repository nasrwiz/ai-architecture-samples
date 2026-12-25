import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { answerQuestion, rateLimit } from "./assistant.mjs";

const root = fileURLToPath(new URL("../public", import.meta.url));
const port = Number(process.env.PORT || 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

function send(response, status, body, type = "application/json; charset=utf-8") {
  response.writeHead(status, { "Content-Type": type });
  if (Buffer.isBuffer(body)) {
    response.end(body);
    return;
  }
  response.end(typeof body === "string" ? body : JSON.stringify(body));
}

async function readJson(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url || "/", `http://127.0.0.1:${port}`);
  try {
    if (request.method === "POST" && url.pathname === "/api/assistant") {
      const ip = request.socket.remoteAddress || "local";
      if (!rateLimit(ip)) {
        return send(response, 429, { answer: "Please wait a minute before asking another question.", href: "/contact.html" });
      }
      const body = await readJson(request);
      const result = answerQuestion(body.question);
      return send(response, result.status, result);
    }

    const relative = url.pathname === "/" ? "/index.html" : url.pathname;
    const file = normalize(join(root, relative));
    if (!file.startsWith(root)) return send(response, 403, "Forbidden", "text/plain; charset=utf-8");
    const body = await readFile(file);
    return send(response, 200, body, types[extname(file)] || "application/octet-stream");
  } catch (error) {
    if (error && error.code === "ENOENT") return send(response, 404, "Not found", "text/plain; charset=utf-8");
    return send(response, 400, { error: "The request could not be read." });
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Website assistant sample: http://127.0.0.1:${port}`);
});
