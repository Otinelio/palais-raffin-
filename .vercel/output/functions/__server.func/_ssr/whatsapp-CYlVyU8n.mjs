const WHATSAPP_NUMBER = "22896181717";
function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
function isOpenNow(d = /* @__PURE__ */ new Date()) {
  const day = d.getDay();
  if (day === 1) return false;
  const h = d.getHours();
  return h >= 9 && h < 24;
}
export {
  isOpenNow as i,
  waLink as w
};
