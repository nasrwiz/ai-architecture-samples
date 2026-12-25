import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const knowledge = JSON.parse(await readFile(join(root, "data/knowledge.json"), "utf8"));
const hits = new Map();

const handoffPattern = /\b(refund|complaint|password|card number|order \d+|invoice)\b/i;

const stopWords = new Set(["the", "and", "for", "this", "that", "with", "from", "what", "does", "how", "can", "you", "are", "was", "has", "have"]);

function words(text) {
  return text.toLowerCase().split(/\W+/).filter((word) => word.length > 2 && !stopWords.has(word));
}

function score(question, entry) {
  const asked = new Set(words(question));
  return words(`${entry.question} ${entry.answer}`).filter((word) => asked.has(word)).length;
}

export function rateLimit(ip, now = Date.now()) {
  const windowMs = 60_000;
  const recent = (hits.get(ip) || []).filter((time) => now - time < windowMs);
  if (recent.length >= 8) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

export function answerQuestion(question) {
  const text = String(question || "").trim();
  if (!text) return { status: 400, answer: "Please ask a question.", href: "/contact.html" };
  if (text.length > 400) return { status: 400, answer: "Please ask a shorter question.", href: "/contact.html" };
  if (handoffPattern.test(text)) {
    return {
      status: 200,
      answer: "A person should take this question. Please use the contact screen.",
      href: "/contact.html",
      title: "Contact",
      handoff: true,
    };
  }

  const ranked = knowledge
    .map((entry) => ({ entry, score: score(text, entry) }))
    .sort((a, b) => b.score - a.score);
  const best = ranked[0];
  if (!best || best.score < 2) {
    return {
      status: 200,
      answer: "I do not have that in this app. Please use the contact screen.",
      href: "/contact.html",
      title: "Contact",
      grounded: false,
    };
  }

  return {
    status: 200,
    answer: best.entry.answer,
    href: best.entry.href,
    title: best.entry.title,
    grounded: true,
  };
}
