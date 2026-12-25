import { completeCheckout, createCheckout, getOrder, priceCart } from "./shop.mjs";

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

console.log("E-commerce sample checks passed.");
