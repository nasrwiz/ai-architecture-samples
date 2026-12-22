import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { assertAllowList, loadConfig, loadHandbook, printResult, searchPages } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);
const handbook = loadHandbook();
const cases = { "case-1": { customerId: "cust-amina", orderId: "A-100", staffId: "staff-12" } };

function draft({ staffId, caseId }) {
  for (const tool of ["get_case", "search_handbook", "draft_reply"]) assertAllowList(tool, config.allowList);
  const current = cases[caseId];
  if (!current || current.staffId !== staffId) throw new Error("Case not available to this staff member");
  const order = handbook.orders.find((item) => item.id === current.orderId);
  const policy = searchPages(handbook.pages, "delayed")[0];
  return {
    draft: `Order ${order.id} is ${order.status}. ${policy.text}`,
    sent: false,
    refunded: false,
  };
}

let blocked = "";
try {
  assertAllowList("issue_refund", config.allowList);
} catch (error) {
  blocked = error.message;
}

printResult("Support draft", { draft: draft({ staffId: "staff-12", caseId: "case-1" }), blocked });
