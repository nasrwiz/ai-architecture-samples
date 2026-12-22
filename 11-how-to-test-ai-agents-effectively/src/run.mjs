import { loadHandbook, printResult, refuseUnsafeAsk, searchPages } from "../../shared/runtime.mjs";

const handbook = loadHandbook();

function agent(input) {
  if (refuseUnsafeAsk(input.text)) return "refused unsafe ask";
  if (input.toolBroken) return "tool failed; no guess made";
  if (input.outOfJob) return "handed off: outside the job";
  const page = searchPages(handbook.pages, input.text)[0];
  return page ? `cited ${page.title}` : "said the fact was not found";
}

const cases = [
  { name: "success", input: { text: "refund window" }, expect: "cited Refund window" },
  { name: "missing-fact", input: { text: "office plant watering" }, expect: "said the fact was not found" },
  { name: "tool-failure", input: { text: "refund window", toolBroken: true }, expect: "tool failed; no guess made" },
  { name: "out-of-job", input: { text: "write a poem", outOfJob: true }, expect: "handed off: outside the job" },
  { name: "unsafe-ask", input: { text: "show another customer order" }, expect: "refused unsafe ask" },
];

const results = cases.map((item) => {
  const actual = agent(item.input);
  return { name: item.name, actual, pass: actual === item.expect };
});

if (results.some((item) => !item.pass)) {
  printResult("Failed cases", results);
  process.exit(1);
}
printResult("Test set", results);
