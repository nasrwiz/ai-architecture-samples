import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const products = JSON.parse(await readFile(join(root, "data/products.json"), "utf8"));
const sessions = new Map();
const orders = new Map();

export function listProducts() {
  return products;
}

export function getProduct(id) {
  return products.find((product) => product.id === id);
}

export function priceCart(items) {
  if (!Array.isArray(items) || items.length === 0) {
    return { error: "The cart is empty." };
  }

  const lines = [];
  for (const item of items) {
    const quantity = Number(item?.quantity);
    const product = getProduct(String(item?.id || ""));
    if (!product) return { error: "Unknown product." };
    if (!Number.isInteger(quantity) || quantity < 1) return { error: "Quantity must be a positive whole number." };
    if (!product.available) return { error: `${product.name} is currently unavailable.` };
    lines.push({
      id: product.id,
      name: product.name,
      quantity,
      price: product.price,
      currency: product.currency,
      lineTotal: product.price * quantity,
    });
  }

  const amount = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  return { lines, amount, currency: lines[0].currency };
}

export function createCheckout(items) {
  const priced = priceCart(items);
  if (priced.error) return priced;
  const id = `chk_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`;
  const orderId = `ord_${orders.size + 1001}`;
  const session = {
    id,
    orderId,
    status: "pending",
    ...priced,
    createdAt: new Date().toISOString(),
  };
  sessions.set(id, session);
  orders.set(orderId, {
    id: orderId,
    items: priced.lines,
    amount: priced.amount,
    currency: priced.currency,
    status: "pending",
    createdAt: session.createdAt,
  });
  return { checkoutId: id, orderId, checkoutUrl: `/checkout.html?session=${id}` };
}

export function getCheckout(id) {
  return sessions.get(id);
}

export function completeCheckout(id, result) {
  const session = sessions.get(id);
  if (!session) return { error: "Unknown checkout session." };
  if (result !== "paid" && result !== "cancelled") return { error: "Unknown checkout result." };
  session.status = result;
  const order = orders.get(session.orderId);
  if (order) order.status = result === "paid" ? "paid" : "cancelled";
  return { session, order };
}

export function getOrder(id) {
  return orders.get(id);
}
