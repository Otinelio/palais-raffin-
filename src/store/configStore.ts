const KEY = "palais_config";

type Config = { receptionPin: string; adminPin: string };
const DEFAULT: Config = { receptionPin: "1234", adminPin: "5678" };

export function loadConfig(): Config {
  if (typeof window === "undefined") return DEFAULT;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULT, ...JSON.parse(raw) } : DEFAULT;
  } catch {
    return DEFAULT;
  }
}
export function saveConfig(c: Config) {
  localStorage.setItem(KEY, JSON.stringify(c));
}

const MENU_KEY = "palais_menu";
import { DEFAULT_MENU, type MenuItem } from "@/lib/menu-data";

export function loadMenu(): MenuItem[] {
  if (typeof window === "undefined") return DEFAULT_MENU;
  try {
    const raw = localStorage.getItem(MENU_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_MENU;
  } catch {
    return DEFAULT_MENU;
  }
}
export function saveMenu(items: MenuItem[]) {
  localStorage.setItem(MENU_KEY, JSON.stringify(items));
  window.dispatchEvent(new StorageEvent("storage", { key: MENU_KEY }));
}

const REV_KEY = "palais_reviews";
export type Review = { id: string; name: string; rating: number; text: string; date: string };
const DEFAULT_REVIEWS: Review[] = [
  { id: "r1", name: "Aïcha M.", rating: 5, text: "Une expérience inoubliable. Service raffiné, plats magnifiques et terrasse féerique le soir.", date: "2025-03-12" },
  { id: "r2", name: "Jean-Paul K.", rating: 5, text: "Le meilleur rôti de bœuf que j'ai goûté à Lomé. Cadre intimiste, parfait pour un dîner d'affaires.", date: "2025-04-02" },
  { id: "r3", name: "Sophie D.", rating: 5, text: "Anniversaire célébré au Palais Raffiné — l'équipe a tout fait pour rendre la soirée magique.", date: "2025-04-21" },
  { id: "r4", name: "Komi A.", rating: 4, text: "Cocktails créatifs, ambiance feutrée. Je recommande la terrasse au coucher du soleil.", date: "2025-05-08" },
];
export function loadReviews(): Review[] {
  if (typeof window === "undefined") return DEFAULT_REVIEWS;
  try {
    const raw = localStorage.getItem(REV_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_REVIEWS;
  } catch {
    return DEFAULT_REVIEWS;
  }
}
export function saveReviews(r: Review[]) {
  localStorage.setItem(REV_KEY, JSON.stringify(r));
}
