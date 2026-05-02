/* ============================================================
   Desktop -- Hardcoded Mock Data
   Single source for all customer-facing content. No backend.
   Edit values here to change menu, cook profile, testimonials.
   ============================================================ */

const COOK = {
  name: "Mama Aminah's Kitchen",
  tagline: "Made with love, delivered warm",
  bio: "Three generations of family recipes from a small kitchen in Bangsar. Every dish is cooked the same morning it's delivered, with ingredients sourced from Pasar Bangsar before sunrise. No shortcuts, no frozen meals, no compromises. Just food the way Mama's mother and grandmother made it.",
  shortBio: "Authentic homemade meals from Mama's kitchen. Fresh daily, prepared with care.",
  photo: "img/cook.jpg",
  hours: {
    open: "10:00",
    close: "20:00",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    closedDays: ["Sun"]
  },
  deliveryZones: ["Bangsar", "Mid Valley", "Brickfields", "KL Sentral", "Bangsar South"],
  deliveryFee: 5.00,
  contact: {
    phone: "+60 12-345 6789",
    whatsapp: "https://wa.me/60123456789",
    email: "hello@dapurmama.my",
    address: "12A Lorong Maarof, Bangsar, 59000 Kuala Lumpur"
  },
  hygieneCert: {
    label: "MOH Halal Certified",
    issuedBy: "Jabatan Kemajuan Islam Malaysia (JAKIM)",
    refNumber: "JAKIM/HC/2025/00482"
  },
  social: {
    instagram: "https://instagram.com/dapurmama",
    facebook: "https://facebook.com/dapurmama",
    tiktok: "https://tiktok.com/@dapurmama"
  }
};

const CATEGORIES = [
  { id: "all",      label: "All",      order: 0 },
  { id: "mains",    label: "Mains",    order: 1 },
  { id: "sides",    label: "Sides",    order: 2 },
  { id: "sambals",  label: "Sambals",  order: 3 },
  { id: "desserts", label: "Desserts", order: 4 },
  { id: "drinks",   label: "Drinks",   order: 5 }
];

const MENU = [
  {
    id: "m01",
    name: "Nasi Lemak Special",
    category: "mains",
    price: 8.00,
    image: "img/dishes/nasi-lemak.jpg",
    description: "Coconut rice with sambal ikan bilis, anchovies, peanuts, boiled egg, and cucumber slices.",
    available: true,
    tags: ["halal", "spicy", "signature"],
    stock: 15,
    badge: "Today's Pick"
  },
  {
    id: "m02",
    name: "Rendang Daging",
    category: "mains",
    price: 18.00,
    image: "img/dishes/rendang.jpg",
    description: "Slow-cooked beef in spiced coconut gravy. Six hours over low heat.",
    available: true,
    tags: ["halal", "spicy"],
    stock: 8,
    badge: null
  },
  {
    id: "m03",
    name: "Ayam Masak Merah",
    category: "mains",
    price: 14.00,
    image: "img/dishes/ayam-merah.jpg",
    description: "Chicken simmered in tomato-chilli paste with lemongrass and ginger.",
    available: true,
    tags: ["halal", "mild"],
    stock: 12,
    badge: null
  },
  {
    id: "m04",
    name: "Sambal Udang Petai",
    category: "sambals",
    price: 12.00,
    image: "img/dishes/sambal-udang.jpg",
    description: "Prawns and stinky beans in fiery sambal. Best with steamed rice.",
    available: false,
    tags: ["halal", "spicy"],
    stock: 0,
    badge: null
  },
  {
    id: "m05",
    name: "Kuih Keria",
    category: "desserts",
    price: 5.00,
    image: "img/dishes/kuih-keria.jpg",
    description: "Sweet potato doughnuts coated in caramelised sugar. Six pieces.",
    available: true,
    tags: ["halal", "sweet"],
    stock: 20,
    badge: null
  },
  {
    id: "m06",
    name: "Sayur Lodeh",
    category: "sides",
    price: 7.00,
    image: "img/dishes/sayur-lodeh.jpg",
    description: "Mixed vegetables (cabbage, carrot, long beans) in coconut curry broth.",
    available: true,
    tags: ["halal", "vegan-option"],
    stock: 10,
    badge: null
  },
  {
    id: "m07",
    name: "Acar Buah",
    category: "sides",
    price: 4.50,
    image: "img/dishes/acar-buah.jpg",
    description: "Tangy pickled fruits and vegetables with peanuts and sesame.",
    available: true,
    tags: ["halal", "vegan", "tangy"],
    stock: 18,
    badge: null
  },
  {
    id: "m08",
    name: "Sambal Belacan",
    category: "sambals",
    price: 3.50,
    image: "img/dishes/sambal-belacan.jpg",
    description: "Pounded chilli with shrimp paste and lime. Jar of 100g.",
    available: true,
    tags: ["halal", "spicy"],
    stock: 25,
    badge: null
  },
  {
    id: "m09",
    name: "Bubur Cha Cha",
    category: "desserts",
    price: 6.00,
    image: "img/dishes/bubur-cha-cha.jpg",
    description: "Coconut milk dessert with sweet potato, yam, and tapioca pearls. Served warm.",
    available: true,
    tags: ["halal", "sweet"],
    stock: 14,
    badge: null
  },
  {
    id: "m10",
    name: "Teh Tarik",
    category: "drinks",
    price: 4.00,
    image: "img/dishes/teh-tarik.jpg",
    description: "Pulled tea with condensed milk. Ordered hot or iced.",
    available: true,
    tags: ["halal", "sweet"],
    stock: 30,
    badge: null
  },
  {
    id: "m11",
    name: "Air Bandung",
    category: "drinks",
    price: 4.00,
    image: "img/dishes/bandung.jpg",
    description: "Rose syrup with evaporated milk over ice. Mama's grandmother's recipe.",
    available: true,
    tags: ["halal", "sweet"],
    stock: 22,
    badge: null
  },
  {
    id: "m12",
    name: "Kuih Lapis",
    category: "desserts",
    price: 5.50,
    image: "img/dishes/kuih-lapis.jpg",
    description: "Nine-layer steamed cake in pandan and rose. Eight slices.",
    available: true,
    tags: ["halal", "sweet"],
    stock: 9,
    badge: null
  }
];

const TESTIMONIALS = [
  {
    id: "t01",
    rating: 5,
    quote: "Tastes like home. The rendang took me back to my grandmother's kitchen.",
    author: "Aishah K.",
    location: "Bangsar"
  },
  {
    id: "t02",
    rating: 5,
    quote: "Ordered for my parents' anniversary. Mama packed extra sambal because she remembered Dad likes it spicy. That detail meant everything.",
    author: "Faizal A.",
    location: "Mid Valley"
  },
  {
    id: "t03",
    rating: 5,
    quote: "The sambal udang petai is dangerous. I cannot stop ordering it. Send help.",
    author: "Siti N.",
    location: "Brickfields"
  },
  {
    id: "t04",
    rating: 5,
    quote: "Real food made by a real person. You can taste the difference. RM 8 nasi lemak that beats every RM 25 hotel buffet.",
    author: "Rahim B.",
    location: "KL Sentral"
  }
];

/* Helper: get menu item by id */
function getMenuItem(id) {
  return MENU.find(item => item.id === id);
}

/* Helper: filter menu by category */
function getMenuByCategory(categoryId) {
  if (categoryId === "all") return MENU;
  return MENU.filter(item => item.category === categoryId);
}

/* Helper: format MYR price */
function formatPrice(value) {
  return `RM ${value.toFixed(2)}`;
}
