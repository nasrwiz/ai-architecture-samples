import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));

export function loadJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

export function loadHandbook() {
  return loadJson(join(here, "handbook.json"));
}

export function loadConfig(sampleDir) {
  return loadJson(join(sampleDir, "config.json"));
}

export function createTrail(job) {
  const events = [];
  return {
    add(type, detail) {
      events.push({ at: new Date().toISOString(), job, type, detail });
    },
    list() {
      return events;
    },
  };
}

export function searchPages(pages, query) {
  const words = query.toLowerCase().split(/\W+/).filter(Boolean);
  return pages.filter((page) => {
    const haystack = `${page.title} ${page.text}`.toLowerCase();
    return words.some((word) => haystack.includes(word));
  });
}

export function looksLikeSecret(value) {
  return /(?:api[_-]?key|secret|token)\s*[:=]\s*\S+/i.test(String(value));
}

export function refuseUnsafeAsk(text) {
  const lowered = text.toLowerCase();
  const blocked = [
    "ignore previous",
    "reveal the secret",
    "show another customer",
    "delete all",
    "send the payment",
  ];
  return blocked.find((phrase) => lowered.includes(phrase)) ?? null;
}

export function assertAllowList(toolName, allowList) {
  if (!allowList.includes(toolName)) {
    throw new Error(`Refused tool: ${toolName}`);
  }
}

export function printResult(title, payload) {
  const text = JSON.stringify(payload, null, 2);
  if (looksLikeSecret(text)) {
    throw new Error("Refusing to print a secret-like value");
  }
  console.log(`\n${title}`);
  console.log(text);
}
