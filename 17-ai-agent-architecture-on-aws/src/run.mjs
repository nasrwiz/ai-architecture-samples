import { main } from "./handler.mjs";
import { printResult } from "../../shared/runtime.mjs";

const lookup = await main({ userId: "staff-12", goal: "opening hours" });
const gated = await main({ userId: "staff-12", action: "send_reply", draft: "Your order is delayed." });
const noUser = await main({ goal: "opening hours" });
printResult("AWS handler shape", { lookup, gated, noUser });
