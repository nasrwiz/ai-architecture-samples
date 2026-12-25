import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { completeCheckout, createCheckout, getOrder, priceCart } from "./shop.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pages = ["index.html", "catalog.html", "product.html", "cart.html", "checkout.html", "thanks.html", "help.html"];

for (const page of pages) {
  const html = await readFile(join(root, "public", page), "utf8");
  if (!html.includes('name="viewport"')) throw new Error(`${page} is missing a viewport tag`);
  if (!html.includes('class="tabbar"')) throw new Error(`${page} is missing the bottom tab bar`);
}

const empty = priceCart([]);
if (!empty.error) throw new Error("Empty cart should be rejected");

const unknown = priceCart([{ id: "missing", quantity: 1 }]);
if (!unknown.error) throw new Error("Unknown product should be rejected");

const zero = priceCart([{ id: "small-pouring-bowl", quantity: 0 }]);
if (!zero.error) throw new Error("Zero quantity should be rejected");

const unavailable = priceCart([{ id: "wide-serving-plate", quantity: 1 }]);
if (!unavailable.error) throw new Error("Unavailable product should be rejected");

const priced = priceCart([{ id: "small-pouring-bowl", quantity: 2 }]);
if (priced.amount !== 56) throw new Error("Server price lookup failed");

const checkout = createCheckout([{ id: "small-pouring-bowl", quantity: 1 }]);
const cancelled = completeCheckout(checkout.checkoutId, "cancelled");
if (getOrder(cancelled.order.id).status !== "cancelled") {
  throw new Error("Cancelled payment should not create a paid order");
}

const paidCheckout = createCheckout([{ id: "narrow-bud-vase", quantity: 1 }]);
const paid = completeCheckout(paidCheckout.checkoutId, "paid");
if (getOrder(paid.order.id).status !== "paid") throw new Error("Paid sample checkout failed");

console.log("Mobile shop sample checks passed.");
