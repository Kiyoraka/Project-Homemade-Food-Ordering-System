/* ============================================================
   Mobile-app -- Hardcoded Mock Data
   Independent of desktop's data.js per separate-page-set rule.
   Mirrors the same content for visual consistency.
   ============================================================ */

const COOK = {
  name: "Mama Aminah's Kitchen",
  tagline: "Made with love, delivered warm",
  bio: "Three generations of family recipes from a small kitchen in Bangsar.",
  photo: "img/cook.jpg",
  hours: { open: "10:00", close: "20:00" },
  deliveryFee: 5.00,
  contact: { phone: "+60 12-345 6789", whatsapp: "https://wa.me/60123456789" }
};

const USER = {
  name: "Aliff",
  fullName: "Aliff Kamaruddin",
  phone: "+60 12-987 6543",
  email: "aliff@example.my",
  addresses: [
    { id: "a01", label: "Home", line: "23B Jln Bangsar Utama, Bangsar" },
    { id: "a02", label: "Office", line: "Level 14, Menara KLCC, KL Sentral" }
  ],
  favourites: ["m01", "m05"]
};

const CATEGORIES = [
  { id: "all",      label: "All" },
  { id: "mains",    label: "Mains" },
  { id: "sides",    label: "Sides" },
  { id: "sambals",  label: "Sambals" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks",   label: "Drinks" }
];

const MENU = [
  { id: "m01", name: "Nasi Lemak Special", category: "mains",    price: 8.00,  available: true,  badge: "Today's Pick" },
  { id: "m02", name: "Rendang Daging",     category: "mains",    price: 18.00, available: true,  badge: null },
  { id: "m03", name: "Ayam Masak Merah",   category: "mains",    price: 14.00, available: true,  badge: null },
  { id: "m04", name: "Sambal Udang Petai", category: "sambals",  price: 12.00, available: false, badge: null },
  { id: "m05", name: "Kuih Keria",         category: "desserts", price: 5.00,  available: true,  badge: null },
  { id: "m06", name: "Sayur Lodeh",        category: "sides",    price: 7.00,  available: true,  badge: null },
  { id: "m07", name: "Acar Buah",          category: "sides",    price: 4.50,  available: true,  badge: null },
  { id: "m08", name: "Sambal Belacan",     category: "sambals",  price: 3.50,  available: true,  badge: null },
  { id: "m09", name: "Bubur Cha Cha",      category: "desserts", price: 6.00,  available: true,  badge: null },
  { id: "m10", name: "Teh Tarik",          category: "drinks",   price: 4.00,  available: true,  badge: null },
  { id: "m11", name: "Air Bandung",        category: "drinks",   price: 4.00,  available: true,  badge: null },
  { id: "m12", name: "Kuih Lapis",         category: "desserts", price: 5.50,  available: true,  badge: null }
];

const REORDER = ["m04", "m05", "m10"];  // last-week favourites

/* Active mock order shown in track tab.
   Customer phone enables guest-tracking-by-phone. */
const ACTIVE_ORDER = {
  id: 1042,
  status: "cooking",
  etaMinutes: 25,
  customer: { name: "Guest", phone: "+60 12-345 6789" },
  items: [
    { menuId: "m01", qty: 2 },
    { menuId: "m05", qty: 2 }
  ],
  subtotal: 26,
  deliveryFee: 5,
  total: 31
};

const ORDER_HISTORY = [
  { id: 1037, date: "2 days ago",  total: 24, items: 3, status: "delivered", phone: "+60 12-345 6789" },
  { id: 1024, date: "1 week ago",  total: 18, items: 1, status: "delivered", phone: "+60 12-345 6789" },
  { id: 1018, date: "2 weeks ago", total: 31, items: 4, status: "delivered", phone: "+60 12-345 6789" }
];

/* Normalize phone for matching: strip spaces, dashes, parens, leading + */
function normalizePhone(p) {
  return String(p || "").replace(/[\s\-()+]/g, "");
}

/* Helpers */
function getMenuItem(id) { return MENU.find(i => i.id === id); }
function formatPrice(value) { return `RM ${value.toFixed(2)}`; }
function getMenuByCategory(c) { return c === "all" ? MENU : MENU.filter(i => i.category === c); }
