import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import {
  completeCheckout,
  createCheckout,
  getCheckout,
  getOrder,
  getProduct,
  listProducts,
} from "./shop.mjs";

const root = fileURLToPath(new URL("../public", import.meta.url));
const port = Number(process.env.PORT || 4182);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".json": "application/json; charset=utf-8",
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
    if (request.method === "GET" && url.pathname === "/api/products") {
      return send(response, 200, listProducts());
    }
    if (request.method === "GET" && url.pathname.startsWith("/api/products/")) {
      const product = getProduct(decodeURIComponent(url.pathname.slice("/api/products/".length)));
      return product ? send(response, 200, product) : send(response, 404, { error: "Unknown product." });
    }
    if (request.method === "POST" && url.pathname === "/api/checkout") {
      const body = await readJson(request);
      const created = createCheckout(body.items);
      return created.error ? send(response, 400, created) : send(response, 200, created);
    }
    if (request.method === "GET" && url.pathname.startsWith("/api/checkout/")) {
      const session = getCheckout(decodeURIComponent(url.pathname.slice("/api/checkout/".length)));
      return session ? send(response, 200, session) : send(response, 404, { error: "Unknown checkout session." });
    }
    if (request.method === "POST" && url.pathname === "/api/checkout/complete") {
      const body = await readJson(request);
      const completed = completeCheckout(body.checkoutId, body.result);
      return completed.error ? send(response, 400, completed) : send(response, 200, completed);
    }
    if (request.method === "GET" && url.pathname.startsWith("/api/orders/")) {
      const order = getOrder(decodeURIComponent(url.pathname.slice("/api/orders/".length)));
      return order ? send(response, 200, order) : send(response, 404, { error: "Unknown order." });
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
  console.log(`Mobile shop sample: http://127.0.0.1:${port}`);
});
