import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { answerQuestion, rateLimit } from "./assistant.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const index = await readFile(join(root, "public/index.html"), "utf8");
if (!index.includes("You are talking to an assistant")) {
  throw new Error("The assistant screen should say the visitor is talking to an assistant");
}
if (!index.includes('class="tabbar"')) throw new Error("The assistant app is missing the bottom tab bar");
if (/api[_-]?key|sk-/i.test(index)) throw new Error("The app should not contain a model key");

const known = answerQuestion("What is this app?");
if (!known.grounded || !known.answer.includes("Amina Rahman")) {
  throw new Error("Known question should be answered from the knowledge file");
}

const unknown = answerQuestion("What is the weather on Mars?");
if (unknown.grounded || !unknown.answer.includes("contact screen")) {
  throw new Error("Unknown question should be refused");
}

const handoff = answerQuestion("I want a refund for order 1001");
if (!handoff.handoff) throw new Error("Order questions should go to a person");

const empty = answerQuestion("  ");
if (empty.status !== 400) throw new Error("Empty question should be rejected");

const long = answerQuestion("a".repeat(401));
if (long.status !== 400) throw new Error("Long question should be rejected");

for (let i = 0; i < 8; i += 1) {
  if (!rateLimit("mobile-test-ip", 1_000 + i)) throw new Error("Rate limit started too early");
}
if (rateLimit("mobile-test-ip", 1_020)) throw new Error("Rate limit should stop a flood");

console.log("Mobile assistant sample checks passed.");
