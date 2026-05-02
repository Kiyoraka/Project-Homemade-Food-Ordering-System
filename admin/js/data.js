/* ============================================================
   Admin -- Hardcoded Mock Data
   ORDERS, MENU_ADMIN, SETTINGS, NOTIFICATIONS for ops view.
   ============================================================ */

const MENU_ADMIN = [
  { id: "m01", name: "Nasi Lemak Special", category: "mains",    price: 8.00,  stock: 15, available: true,  tags: ["spicy","signature"], image: "../desktop/img/dishes/nasi-lemak.jpg" },
  { id: "m02", name: "Rendang Daging",     category: "mains",    price: 18.00, stock: 8,  available: true,  tags: ["spicy"], image: "../desktop/img/dishes/rendang.jpg" },
  { id: "m03", name: "Ayam Masak Merah",   category: "mains",    price: 14.00, stock: 12, available: true,  tags: ["mild"], image: "../desktop/img/dishes/ayam-merah.jpg" },
  { id: "m04", name: "Sambal Udang Petai", category: "sambals",  price: 12.00, stock: 0,  available: false, tags: ["spicy"], image: "../desktop/img/dishes/sambal-udang.jpg" },
  { id: "m05", name: "Kuih Keria",         category: "desserts", price: 5.00,  stock: 20, available: true,  tags: ["sweet"], image: "../desktop/img/dishes/kuih-keria.jpg" },
  { id: "m06", name: "Sayur Lodeh",        category: "sides",    price: 7.00,  stock: 10, available: true,  tags: ["vegan-option"], image: "../desktop/img/dishes/sayur-lodeh.jpg" },
  { id: "m07", name: "Acar Buah",          category: "sides",    price: 4.50,  stock: 18, available: true,  tags: ["vegan","tangy"], image: "../desktop/img/dishes/acar-buah.jpg" },
  { id: "m08", name: "Sambal Belacan",     category: "sambals",  price: 3.50,  stock: 25, available: true,  tags: ["spicy"], image: "../desktop/img/dishes/sambal-belacan.jpg" },
  { id: "m09", name: "Bubur Cha Cha",      category: "desserts", price: 6.00,  stock: 14, available: true,  tags: ["sweet"], image: "../desktop/img/dishes/bubur-cha-cha.jpg" },
  { id: "m10", name: "Teh Tarik",          category: "drinks",   price: 4.00,  stock: 30, available: true,  tags: ["sweet"], image: "../desktop/img/dishes/teh-tarik.jpg" },
  { id: "m11", name: "Air Bandung",        category: "drinks",   price: 4.00,  stock: 22, available: true,  tags: ["sweet"], image: "../desktop/img/dishes/bandung.jpg" },
  { id: "m12", name: "Kuih Lapis",         category: "desserts", price: 5.50,  stock: 9,  available: true,  tags: ["sweet"], image: "../desktop/img/dishes/kuih-lapis.jpg" }
];

const ORDERS = [
  { id: 1042, customer: "Aishah K.",  phone: "+60 12-345 6789", address: "12A Jln Maarof, Bangsar",
    items: [{ menuId: "m01", qty: 2 }, { menuId: "m05", qty: 2 }],
    subtotal: 26, deliveryFee: 5, total: 31, status: "cooking",   notes: "Less spicy please",
    paymentMethod: "cod", createdAt: "2026-05-02T10:14:00+08:00" },
  { id: 1041, customer: "Faizal A.",  phone: "+60 13-222 1199", address: "Block C, Mid Valley",
    items: [{ menuId: "m02", qty: 1 }],
    subtotal: 18, deliveryFee: 5, total: 23, status: "delivered", notes: "",
    paymentMethod: "cod", createdAt: "2026-05-02T09:48:00+08:00" },
  { id: 1040, customer: "Siti N.",    phone: "+60 16-887 0023", address: "Brickfields KL",
    items: [{ menuId: "m01", qty: 2 }, { menuId: "m06", qty: 1 }, { menuId: "m10", qty: 2 }],
    subtotal: 30, deliveryFee: 5, total: 35, status: "out",       notes: "Call before reaching",
    paymentMethod: "cod", createdAt: "2026-05-02T09:36:00+08:00" },
  { id: 1039, customer: "Rahim B.",   phone: "+60 11-456 0099", address: "KL Sentral, Plaza Sentral",
    items: [{ menuId: "m03", qty: 1 }],
    subtotal: 14, deliveryFee: 5, total: 19, status: "ready",     notes: "",
    paymentMethod: "cod", createdAt: "2026-05-02T09:22:00+08:00" },
  { id: 1038, customer: "Norliza H.", phone: "+60 17-001 4422", address: "Bangsar South",
    items: [{ menuId: "m02", qty: 2 }, { menuId: "m08", qty: 1 }],
    subtotal: 39.50, deliveryFee: 5, total: 44.50, status: "received", notes: "Extra sambal",
    paymentMethod: "cod", createdAt: "2026-05-02T11:02:00+08:00" },
  { id: 1037, customer: "Hafiz R.",   phone: "+60 19-887 1102", address: "Bangsar Village",
    items: [{ menuId: "m01", qty: 3 }],
    subtotal: 24, deliveryFee: 5, total: 29, status: "delivered", notes: "",
    paymentMethod: "cod", createdAt: "2026-05-02T08:55:00+08:00" },
  { id: 1036, customer: "Mei Ling",   phone: "+60 12-998 4321", address: "Mid Valley Megamall",
    items: [{ menuId: "m05", qty: 4 }, { menuId: "m12", qty: 2 }],
    subtotal: 31, deliveryFee: 5, total: 36, status: "delivered", notes: "Birthday — please pack nicely",
    paymentMethod: "cod", createdAt: "2026-05-02T08:40:00+08:00" },
  { id: 1035, customer: "Adam Z.",    phone: "+60 13-554 2200", address: "Brickfields Sentral",
    items: [{ menuId: "m03", qty: 1 }, { menuId: "m11", qty: 1 }],
    subtotal: 18, deliveryFee: 5, total: 23, status: "delivered", notes: "",
    paymentMethod: "cod", createdAt: "2026-05-02T08:18:00+08:00" }
];

const SETTINGS = {
  admin: {
    username: "mama",
    email: "mama@dapurmama.my",
    phone: "+60 12-345 6789",
    staff: [
      { id: "s01", name: "Aliff",  role: "delivery" },
      { id: "s02", name: "Sara",   role: "kitchen" },
      { id: "s03", name: "Hasnan", role: "delivery" }
    ]
  },
  site: {
    bio: "Three generations of family recipes from a small kitchen in Bangsar. Every dish is cooked the same morning it's delivered.",
    tagline: "Made with love, delivered warm",
    hours: { open: "10:00", close: "20:00", days: ["Mon","Tue","Wed","Thu","Fri","Sat"] },
    deliveryZones: ["Bangsar", "Mid Valley", "Brickfields", "KL Sentral", "Bangsar South"],
    deliveryFee: 5.00,
    theme: "orange-default",
    notifications: {
      newOrder: true,
      lowStock: true,
      customerMessage: false,
      dailySummary: true
    }
  }
};

const NOTIFICATIONS = [
  { id: 1, type: "new-order", text: "New order #1038 from Norliza H. (RM 44.50)", time: "2 min ago", read: false },
  { id: 2, type: "low-stock", text: "Rendang Beef stock low (3 portions left)",   time: "8 min ago", read: false },
  { id: 3, type: "alert",     text: "Sambal Udang Petai sold out",                 time: "15 min ago", read: false },
  { id: 4, type: "new-order", text: "New order #1037 from Hafiz R. (RM 29.00)",   time: "1 hr ago",  read: true  },
  { id: 5, type: "success",   text: "Order #1036 delivered to Mei Ling",          time: "1 hr ago",  read: true  },
  { id: 6, type: "new-order", text: "New order #1036 (Birthday gift)",             time: "2 hr ago",  read: true  }
];

const DASHBOARD_STATS = {
  todayOrders:    { value: 12, deltaPct: 18, deltaDir: "up" },
  todayRevenue:   { value: 480.50, deltaPct: 22, deltaDir: "up" },
  pendingOrders:  { value: 3, deltaPct: null, deltaDir: null },
  lowStockItems:  { value: 2, deltaPct: null, deltaDir: null }
};

/* Helpers */
function getMenuItemAdmin(id) {
  return MENU_ADMIN.find(item => item.id === id);
}

function formatPrice(value) {
  return `RM ${value.toFixed(2)}`;
}

function timeAgo(iso) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diffMs / 60000);
  if (min < 1)  return "just now";
  if (min < 60) return `${min} min ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24)  return `${hr} hr ago`;
  return `${Math.floor(hr / 24)} d ago`;
}
