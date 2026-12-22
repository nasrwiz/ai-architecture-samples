import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, loadHandbook, printResult, searchPages } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const handbook = loadHandbook();
const sessions = {
  "15550001": { customerId: "cust-amina", consent: true, optedOut: false },
  "15550002": { customerId: "cust-other", consent: true, optedOut: false },
};

function reply(from, text) {
  const session = sessions[from];
  if (!session?.consent) return { status: "blocked", text: "No consent on this number." };
  if (session.optedOut || /^stop$/i.test(text)) {
    session.optedOut = true;
    return { status: "opted-out", text: "Messages stopped." };
  }
  if (/complaint|refund/i.test(text)) return { status: "handoff", text: "A person will join this chat." };
  if (/hours/i.test(text)) return { status: "answered", text: searchPages(handbook.pages, "hours")[0].text };
  if (/order/i.test(text)) {
    const order = handbook.orders.find((item) => item.customerId === session.customerId);
    return { status: "answered", text: `Your order ${order.id} is ${order.status}.` };
  }
  return { status: "handoff", text: "A person will join this chat." };
}

printResult("WhatsApp sample", {
  channel: config.channel,
  hours: reply("15550001", "What are your hours?"),
  ownOrder: reply("15550001", "Where is my order?"),
  otherNumber: reply("15550002", "Where is my order?"),
  complaint: reply("15550001", "I want to complain about a refund"),
  stop: reply("15550001", "STOP"),
});
