const CATEGORIES = [
  "Entrées",
  "Plats de Résistance",
  "Grillades",
  "Pizzas",
  "Burgers",
  "Desserts",
  "Boissons",
  "Cocktails & Bar"
];
const DEFAULT_MENU = [
  // Entrées
  { id: "e1", name: "Salade César au Poulet Grillé", description: "Cœur de romaine, poulet grillé, parmesan, croûtons maison.", price: 3500, category: "Entrées", image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&q=80", available: true, badge: "Populaire" },
  { id: "e2", name: "Soupe à l'Oignon Gratinée", description: "Bouillon brun, oignons confits, gratin de comté.", price: 2800, category: "Entrées", image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=80", available: true },
  { id: "e3", name: "Plateau de Charcuteries & Fromages", description: "Sélection du jour, confitures maison, pain artisanal.", price: 5500, category: "Entrées", image: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=800&q=80", available: true, badge: "Chef's Choice" },
  { id: "e4", name: "Bruschetta Tomates & Basilic", description: "Pain grillé, tomates fraîches, huile d'olive, basilic.", price: 2500, category: "Entrées", image: "https://images.unsplash.com/photo-1572441713132-c542fc4fe282?w=800&q=80", available: true, badge: "Végétarien" },
  // Plats
  { id: "p1", name: "Poulet Rôti aux Herbes de Provence", description: "Poulet fermier rôti lentement, jus corsé, légumes de saison.", price: 6500, category: "Plats de Résistance", image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&q=80", available: true },
  { id: "p2", name: "Filet de Capitaine Sauce Citronnelle", description: "Poisson local, sauce citronnelle, riz parfumé.", price: 7500, category: "Plats de Résistance", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80", available: true, badge: "Chef's Choice" },
  { id: "p3", name: "Pasta Carbonara Maison", description: "Pâtes fraîches, guanciale, jaune d'œuf, pecorino.", price: 5500, category: "Plats de Résistance", image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&q=80", available: true },
  { id: "p4", name: "Rôti de Bœuf Sauce au Poivre", description: "Bœuf maturé, sauce poivre vert, gratin dauphinois.", price: 9e3, category: "Plats de Résistance", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80", available: true },
  { id: "p5", name: "Côtelettes d'Agneau Grillées", description: "Côtelettes marinées, ratatouille, jus à la menthe.", price: 10500, category: "Plats de Résistance", image: "https://images.unsplash.com/photo-1514516816566-de580c621376?w=800&q=80", available: true },
  // Grillades
  { id: "g1", name: "Brochettes de Bœuf Marinées (6 pcs)", description: "Marinade maison, légumes grillés, sauce piquante.", price: 7e3, category: "Grillades", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80", available: true, badge: "Populaire" },
  { id: "g2", name: "Côtes de Porc BBQ", description: "Côtes laquées sauce BBQ maison, frites artisanales.", price: 8500, category: "Grillades", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80", available: true },
  { id: "g3", name: "Ailerons de Poulet au Four", description: "Marinade épices douces, sauce relevée.", price: 6e3, category: "Grillades", image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800&q=80", available: true },
  { id: "g4", name: "Plateau Grillade Mix", description: "Bœuf, poulet, porc, accompagnements & sauces.", price: 14e3, category: "Grillades", image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&q=80", available: true, badge: "Chef's Choice" },
  // Pizzas
  { id: "z1", name: "Margherita", description: "Sauce tomate, mozzarella fior di latte, basilic frais.", price: 5e3, category: "Pizzas", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80", available: true, badge: "Végétarien" },
  { id: "z2", name: "Quatre Fromages", description: "Mozzarella, gorgonzola, chèvre, parmesan.", price: 6500, category: "Pizzas", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80", available: true },
  { id: "z3", name: "Poulet Pesto", description: "Pesto maison, poulet grillé, mozzarella, roquette.", price: 7e3, category: "Pizzas", image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800&q=80", available: true },
  { id: "z4", name: "Royale", description: "Jambon, champignons, œuf, mozzarella.", price: 7500, category: "Pizzas", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80", available: true },
  { id: "z5", name: "Calzone Bœuf & Légumes", description: "Pizza fermée garnie de bœuf et légumes du marché.", price: 7500, category: "Pizzas", image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=800&q=80", available: true },
  // Burgers
  { id: "b1", name: "Classic Burger Bœuf", description: "Steak haché, cheddar, salade, oignon caramélisé, frites.", price: 5500, category: "Burgers", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80", available: true },
  { id: "b2", name: "Chicken Crispy Burger", description: "Poulet pané croustillant, sauce maison, frites.", price: 5e3, category: "Burgers", image: "https://images.unsplash.com/photo-1606131731446-5568d87113aa?w=800&q=80", available: true },
  { id: "b3", name: "Double Smash Burger", description: "Double steak smashé, double cheddar, sauce signature.", price: 7500, category: "Burgers", image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&q=80", available: true, badge: "Populaire" },
  { id: "b4", name: "Burger Végétarien", description: "Steak de légumes, cheddar, salade, frites maison.", price: 4500, category: "Burgers", image: "https://images.unsplash.com/photo-1525059696034-4967a729002e?w=800&q=80", available: true, badge: "Végétarien" },
  // Desserts
  { id: "d1", name: "Fondant au Chocolat & Glace Vanille", description: "Cœur coulant chocolat noir, glace vanille bourbon.", price: 3e3, category: "Desserts", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80", available: true, badge: "Chef's Choice" },
  { id: "d2", name: "Crème Brûlée", description: "Vanille de Madagascar, croûte caramélisée minute.", price: 2800, category: "Desserts", image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=800&q=80", available: true },
  { id: "d3", name: "Tarte Tatin aux Pommes", description: "Pommes caramélisées, pâte feuilletée, crème fraîche.", price: 3200, category: "Desserts", image: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?w=800&q=80", available: true },
  { id: "d4", name: "Coupe de Glaces (3 boules)", description: "Sélection de parfums, chantilly maison.", price: 2e3, category: "Desserts", image: "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=800&q=80", available: true },
  // Boissons
  { id: "j1", name: "Jus de Fruits Frais", description: "Bissap, gingembre ou ananas — pressés minute.", price: 1500, category: "Boissons", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=800&q=80", available: true },
  { id: "j2", name: "Eau Minérale", description: "Plate ou pétillante, 75cl.", price: 500, category: "Boissons", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&q=80", available: true },
  { id: "j3", name: "Sodas", description: "Coca, Sprite, Fanta — bouteille verre.", price: 800, category: "Boissons", image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=800&q=80", available: true },
  { id: "j4", name: "Café / Thé", description: "Espresso, allongé, sélection de thés.", price: 1e3, category: "Boissons", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80", available: true },
  // Cocktails
  { id: "c1", name: "Mojito Classic", description: "Rhum blanc, menthe fraîche, citron vert, sucre de canne.", price: 4500, category: "Cocktails & Bar", image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&q=80", available: true, badge: "Populaire" },
  { id: "c2", name: "Margarita", description: "Tequila, triple sec, jus de citron vert, sel.", price: 4500, category: "Cocktails & Bar", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80", available: true },
  { id: "c3", name: "Whisky Sour", description: "Bourbon, citron, sirop de sucre, blanc d'œuf.", price: 5e3, category: "Cocktails & Bar", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80", available: true },
  { id: "c4", name: "Gin Tonic", description: "Gin premium, tonic, agrumes & baies.", price: 4e3, category: "Cocktails & Bar", image: "https://images.unsplash.com/photo-1514218953589-2d7d37efd2dc?w=800&q=80", available: true },
  { id: "c5", name: "Vin Rouge / Blanc (verre)", description: "Sélection sommelier — 15cl.", price: 3500, category: "Cocktails & Bar", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80", available: true },
  { id: "c6", name: "Bière Pression", description: "Verre 33cl, fraîche tirée du fût.", price: 2500, category: "Cocktails & Bar", image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800&q=80", available: true }
];
function formatFCFA(n) {
  return n.toLocaleString("fr-FR").replace(/,/g, " ") + " FCFA";
}
const KEY = "palais_config";
const DEFAULT = { receptionPin: "1234", adminPin: "5678" };
function loadConfig() {
  if (typeof window === "undefined") return DEFAULT;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULT, ...JSON.parse(raw) } : DEFAULT;
  } catch {
    return DEFAULT;
  }
}
function saveConfig(c) {
  localStorage.setItem(KEY, JSON.stringify(c));
}
const MENU_KEY = "palais_menu";
function loadMenu() {
  if (typeof window === "undefined") return DEFAULT_MENU;
  try {
    const raw = localStorage.getItem(MENU_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_MENU;
  } catch {
    return DEFAULT_MENU;
  }
}
function saveMenu(items) {
  localStorage.setItem(MENU_KEY, JSON.stringify(items));
  window.dispatchEvent(new StorageEvent("storage", { key: MENU_KEY }));
}
const REV_KEY = "palais_reviews";
const DEFAULT_REVIEWS = [
  { id: "r1", name: "Aïcha M.", rating: 5, text: "Une expérience inoubliable. Service raffiné, plats magnifiques et terrasse féerique le soir.", date: "2025-03-12" },
  { id: "r2", name: "Jean-Paul K.", rating: 5, text: "Le meilleur rôti de bœuf que j'ai goûté à Lomé. Cadre intimiste, parfait pour un dîner d'affaires.", date: "2025-04-02" },
  { id: "r3", name: "Sophie D.", rating: 5, text: "Anniversaire célébré au Palais Raffiné — l'équipe a tout fait pour rendre la soirée magique.", date: "2025-04-21" },
  { id: "r4", name: "Komi A.", rating: 4, text: "Cocktails créatifs, ambiance feutrée. Je recommande la terrasse au coucher du soleil.", date: "2025-05-08" }
];
function loadReviews() {
  if (typeof window === "undefined") return DEFAULT_REVIEWS;
  try {
    const raw = localStorage.getItem(REV_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_REVIEWS;
  } catch {
    return DEFAULT_REVIEWS;
  }
}
function saveReviews(r) {
  localStorage.setItem(REV_KEY, JSON.stringify(r));
}
export {
  CATEGORIES as C,
  loadMenu as a,
  loadReviews as b,
  saveReviews as c,
  saveConfig as d,
  formatFCFA as f,
  loadConfig as l,
  saveMenu as s
};
