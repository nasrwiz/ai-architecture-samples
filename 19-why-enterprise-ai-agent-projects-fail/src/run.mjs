import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { loadConfig, printResult } from "../../shared/runtime.mjs";

const sampleDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const config = loadConfig(sampleDir);

function review(project) {
  return config.required.filter((field) => {
    const value = project[field];
    return value == null || value === "" || (Array.isArray(value) && value.length === 0) || value === false;
  });
}

const demo = { job: "Help with support", owner: "", allowList: ["everything"], tests: [], stopSwitch: false };
const healthier = {
  job: "Draft a delayed-order reply and do not send.",
  owner: "desk-owner",
  allowList: ["get_case", "search_handbook"],
  tests: ["success", "missing-order", "unsafe-ask"],
  stopSwitch: true,
};

printResult("Failure review", {
  demoMissing: review(demo),
  healthierMissing: review(healthier),
});
