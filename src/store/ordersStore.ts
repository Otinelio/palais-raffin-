import type { CartItem } from "./cartStore";

export type OrderStatus = "En attente" | "Confirmée" | "En préparation" | "Servie";

export type Order = {
  id: string;
  tableNumber: string;
  guestName?: string;
  items: { name: string; qty: number; price: number }[];
  total: number;
  status: OrderStatus;
  createdAt: string;
};

const KEY = "palais_orders";

export function loadOrders(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveOrders(orders: Order[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(orders));
  window.dispatchEvent(new StorageEvent("storage", { key: KEY }));
}

export function addOrder(o: Omit<Order, "id" | "createdAt" | "status">): Order {
  const order: Order = {
    ...o,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "En attente",
  };
  const list = loadOrders();
  list.unshift(order);
  saveOrders(list);
  return order;
}

export function updateOrderStatus(id: string, status: OrderStatus) {
  const list = loadOrders().map((o) => (o.id === id ? { ...o, status } : o));
  saveOrders(list);
}

export function cartToOrderItems(items: CartItem[]) {
  return items.map((i) => ({ name: i.name, qty: i.qty, price: i.price }));
}
