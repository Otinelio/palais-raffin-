const KEY = "palais_orders";
function loadOrders() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function saveOrders(orders) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(orders));
  window.dispatchEvent(new StorageEvent("storage", { key: KEY }));
}
function addOrder(o) {
  const order = {
    ...o,
    id: crypto.randomUUID(),
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    status: "En attente"
  };
  const list = loadOrders();
  list.unshift(order);
  saveOrders(list);
  return order;
}
function updateOrderStatus(id, status) {
  const list = loadOrders().map((o) => o.id === id ? { ...o, status } : o);
  saveOrders(list);
}
function cartToOrderItems(items) {
  return items.map((i) => ({ name: i.name, qty: i.qty, price: i.price }));
}
export {
  addOrder as a,
  cartToOrderItems as c,
  loadOrders as l,
  updateOrderStatus as u
};
