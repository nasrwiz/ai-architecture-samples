import { loadHandbook, searchPages } from "../../shared/runtime.mjs";

const handbook = loadHandbook();
const queue = [];

export async function main(event) {
  if (!event.userId) return { statusCode: 401, body: { error: "Identity required" } };
  if (event.action === "send_reply") {
    queue.push({ userId: event.userId, draft: event.draft, status: "waiting" });
    return { statusCode: 202, body: { status: "waiting-for-review" } };
  }
  const page = searchPages(handbook.pages, event.goal ?? "")[0];
  return { statusCode: 200, body: { answer: page?.text ?? "I could not confirm this.", queueLength: queue.length } };
}
