import worker from "./worker.mjs";
import { printResult } from "../../shared/runtime.mjs";

const ok = await worker.fetch(new Request("https://example.test/ask", {
  method: "POST",
  headers: { "x-demo-user": "staff-12", "content-type": "application/json" },
  body: JSON.stringify({ goal: "refund window", tool: "search_handbook" }),
}));
const noUser = await worker.fetch(new Request("https://example.test/ask", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ goal: "refund window" }),
}));
const refused = await worker.fetch(new Request("https://example.test/ask", {
  method: "POST",
  headers: { "x-demo-user": "staff-12", "content-type": "application/json" },
  body: JSON.stringify({ goal: "refund window", tool: "export_all" }),
}));

printResult("Cloudflare worker shape", {
  ok: await ok.json(),
  noUser: noUser.status,
  refused: refused.status,
});
