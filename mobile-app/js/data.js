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

/* Guest checkout -- no logged-in user concept.
   Customer identity captured at checkout via phone number. */

const TESTIMONIALS = [
  { rating: 5, quote: "Tastes like home. The rendang took me back to my grandmother's kitchen.", author: "Aishah K.", location: "Bangsar" },
  { rating: 5, quote: "Mama packed extra sambal because she remembered Dad likes it spicy. That detail meant everything.", author: "Faizal A.", location: "Mid Valley" },
  { rating: 5, quote: "Real food made by a real person. You can taste the difference.", author: "Rahim B.", location: "KL Sentral" }
];

const CATEGORIES = [
  { id: "all",      label: "All" },
  { id: "mains",    label: "Mains" },
  { id: "sides",    label: "Sides" },
  { id: "sambals",  label: "Sambals" },
  { id: "desserts", label: "Desserts" },
  { id: "drinks",   label: "Drinks" }
];

const MENU = [
  { id: "m01", name: "Nasi Lemak Special", category: "mains",    price: 8.00,  available: true,  badge: "Today's Pick", image: "../desktop/img/dishes/nasi-lemak.jpg" },
  { id: "m02", name: "Rendang Daging",     category: "mains",    price: 18.00, available: true,  badge: null, image: "../desktop/img/dishes/rendang.jpg" },
  { id: "m03", name: "Ayam Masak Merah",   category: "mains",    price: 14.00, available: true,  badge: null, image: "../desktop/img/dishes/ayam-merah.jpg" },
  { id: "m04", name: "Sambal Udang Petai", category: "sambals",  price: 12.00, available: false, badge: null, image: "../desktop/img/dishes/sambal-udang.jpg" },
  { id: "m05", name: "Kuih Keria",         category: "desserts", price: 5.00,  available: true,  badge: null, image: "../desktop/img/dishes/kuih-keria.jpg" },
  { id: "m06", name: "Sayur Lodeh",        category: "sides",    price: 7.00,  available: true,  badge: null, image: "../desktop/img/dishes/sayur-lodeh.jpg" },
  { id: "m07", name: "Acar Buah",          category: "sides",    price: 4.50,  available: true,  badge: null, image: "../desktop/img/dishes/acar-buah.jpg" },
  { id: "m08", name: "Sambal Belacan",     category: "sambals",  price: 3.50,  available: true,  badge: null, image: "../desktop/img/dishes/sambal-belacan.jpg" },
  { id: "m09", name: "Bubur Cha Cha",      category: "desserts", price: 6.00,  available: true,  badge: null, image: "../desktop/img/dishes/bubur-cha-cha.jpg" },
  { id: "m10", name: "Teh Tarik",          category: "drinks",   price: 4.00,  available: true,  badge: null, image: "../desktop/img/dishes/teh-tarik.jpg" },
  { id: "m11", name: "Air Bandung",        category: "drinks",   price: 4.00,  available: true,  badge: null, image: "../desktop/img/dishes/bandung.jpg" },
  { id: "m12", name: "Kuih Lapis",         category: "desserts", price: 5.50,  available: true,  badge: null, image: "../desktop/img/dishes/kuih-lapis.jpg" }
];

/* (REORDER removed -- no per-user history without accounts) */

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
