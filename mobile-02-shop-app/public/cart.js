const KEY = "north-window-mobile-cart";

export function readCart() {
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function writeCart(cart) {
  localStorage.setItem(KEY, JSON.stringify(cart));
}

export function addItem(id, quantity = 1) {
  const cart = readCart();
  const existing = cart.find((item) => item.id === id);
  if (existing) existing.quantity += quantity;
  else cart.push({ id, quantity });
  writeCart(cart);
}
