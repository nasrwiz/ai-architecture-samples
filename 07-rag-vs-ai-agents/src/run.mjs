import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, loadHandbook, printResult, searchPages } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const handbook = loadHandbook();

function rag(question) {
  const page = searchPages(handbook.pages, question)[0];
  return { path: "rag", answer: page?.text ?? "I could not confirm this.", source: page?.title ?? null };
}

function agentDraft(orderId, customerId) {
  const order = handbook.orders.find((item) => item.id === orderId && item.customerId === customerId);
  if (!order) return { path: "agent", answer: "I could not find that order.", sent: false };
  const policy = searchPages(handbook.pages, "delayed")[0];
  return {
    path: "agent",
    answer: `Draft: order ${order.id} is ${order.status}. ${policy.text} This draft has not been sent.`,
    sent: false,
  };
}

printResult("RAG vs agent", {
  config,
  lookup: rag("refund window"),
  draft: agentDraft("A-100", "cust-amina"),
});
