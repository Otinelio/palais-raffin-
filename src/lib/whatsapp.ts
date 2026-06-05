export const WHATSAPP_NUMBER = "22896181717";

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function isOpenNow(d = new Date()): boolean {
  const day = d.getDay(); // 0 Sun .. 1 Mon
  if (day === 1) return false; // Closed Monday
  const h = d.getHours();
  // 09:00 - 23:59 (until 00:00)
  return h >= 9 && h < 24;
}
