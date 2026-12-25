import { answerQuestion, rateLimit } from "./assistant.mjs";

const known = answerQuestion("What is this site?");
if (!known.grounded || !known.answer.includes("Amina Rahman")) {
  throw new Error("Known question should be answered from the knowledge file");
}

const unknown = answerQuestion("What is the weather on Mars?");
if (unknown.grounded || !unknown.answer.includes("contact page")) {
  throw new Error("Unknown question should be refused");
}

const handoff = answerQuestion("I want a refund for order 1001");
if (!handoff.handoff) throw new Error("Order questions should go to a person");

const empty = answerQuestion("  ");
if (empty.status !== 400) throw new Error("Empty question should be rejected");

const long = answerQuestion("a".repeat(401));
if (long.status !== 400) throw new Error("Long question should be rejected");

for (let i = 0; i < 8; i += 1) {
  if (!rateLimit("test-ip", 1_000 + i)) throw new Error("Rate limit started too early");
}
if (rateLimit("test-ip", 1_020)) throw new Error("Rate limit should stop a flood");

console.log("Website assistant sample checks passed.");
