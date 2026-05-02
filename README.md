# Mama Aminah's Kitchen — Homemade Food Ordering System

A vanilla HTML/CSS/JS storefront for a single home cook. No frameworks.
No build step. No backend. Just markup, styles, and hardcoded mock
data ready to view in any browser.

**Tagline**: *Made with love, delivered warm.*

---

## Quick start

Opening the project folder in a browser auto-routes by viewport width
(threshold `768px`):

- Wide screens land on the **desktop** site (`desktop/index.html`)
- Narrow screens land on the **mobile-app** mockup (`mobile-app/home.html`)
- Resizing across the threshold triggers a redirect to the matching set

To jump directly:

| Set | Folder | Open this file | Purpose |
|---|---|---|---|
| Desktop public site | `desktop/` | `desktop/index.html` | Wide-canvas customer-facing site (default for >=768px) |
| Mobile-app mockup | `mobile-app/` | `mobile-app/index.html` | Phone-frame native-app aesthetic (default for <768px) |
| Admin dashboard | `admin/` | `admin/dashboard.html` | Operations tool for the cook/owner (no auto-route) |

**Disable auto-route**: append `?preview=1` to any URL to lock the
current view for the rest of the browser session — useful for
reviewing the mobile-app mockup on a desktop browser without being
redirected away. E.g. `mobile-app/home.html?preview=1`.

Double-click any of the above. If your browser blocks local font or
image loads on `file://`, run a quick static server from this folder:

```bash
# Python 3 (built-in, recommended)
python -m http.server 8000

# Node (if installed)
npx serve .
```

Then visit:

- Root (auto-redirects to desktop): <http://localhost:8000/>
- Desktop: <http://localhost:8000/desktop/>
- Mobile app: <http://localhost:8000/mobile-app/>
- Admin: <http://localhost:8000/admin/dashboard.html>

---

## What's inside

Three independent page sets, each with its own `css/`, `js/`, and HTML
pages. They share a single design system via `shared/theme-tokens.css`
but otherwise stand alone — by design.

### Desktop (`desktop/`)

| Page | What it shows |
|---|---|
| `index.html` | Hero, today's specials, about teaser, testimonials |
| `about.html` | Cook's story, kitchen gallery, recipe lineage, hygiene cert |
| `menu.html` | Category sidebar, filter chips, full menu, cart drawer |
| `track.html` | Order ID input, status timeline, order summary |

Try the demo: open `track.html`, enter ID **1042**.

### Mobile-app (`mobile-app/`)

| Page | What it shows |
|---|---|
| `index.html` | Splash + 3-slide onboarding |
| `home.html` | Greeting, search, today's picks, reorder favourites |
| `menu.html` | Filter chips, vertical menu list |
| `cart.html` | Line items, stepper, checkout sheet |
| `track.html` | Active order timeline, ETA, past orders |
| `profile.html` | Avatar, account, addresses, sign out |

Each page is wrapped in a 375x812 phone-frame so the mobile-native
aesthetic shows even when viewed on a desktop browser.

### Admin (`admin/`)

| Page | What it shows |
|---|---|
| `dashboard.html` | Stat cards, recent orders, alerts |
| `orders.html` | Filterable table, detail drawer, status update |
| `menu.html` | Menu CRUD with toggle + modal form |
| `settings-admin.html` | Account, password, staff users |
| `settings-site.html` | Bio, hours, delivery zones, branding, prefs |

The notification bell (top-right) shows mock notifications from
`admin/js/data.js` and supports mark-as-read.

---

## Folder structure

```
.
├── index.html                  meta-refresh redirect to desktop/
├── README.md
├── .gitignore
├── shared/
│   └── theme-tokens.css        single source of truth
│                               (palette, fonts, spacing, shadows)
├── desktop/
│   ├── index.html, about.html, menu.html, track.html
│   ├── css/      base / layout / components / pages
│   ├── js/       data / cart / menu-render / track
│   └── img/      placeholders + dish photos
├── mobile-app/
│   ├── index.html, home.html, menu.html, cart.html,
│   │   track.html, profile.html
│   ├── css/      base / phone-frame / components / pages
│   └── js/       data / tab-nav / cart
└── admin/
    ├── dashboard.html, orders.html, menu.html,
    │   settings-admin.html, settings-site.html
    ├── _includes/    sidebar + topbar reference partials
    ├── css/          base / layout / components / pages
    └── js/           data / notifications / orders-table
                      / menu-crud / settings
```

---

## Theme reference

Orange-terracotta palette tuned for **homemade-cozy**, not
marketplace-bright. Inspired by burnt orange + sienna + amber +
terracotta over cream — the calmer, earthier direction (Bellano,
Shutterstock, Lushome) rather than Swiggy's saturated commercial
orange.

### Color tokens

| Token | Hex | Role |
|---|---|---|
| `--clr-primary` | `#D9602B` | Soft terracotta — CTAs, brand |
| `--clr-primary-deep` | `#A8421A` | Burnt sienna — hover, active |
| `--clr-primary-soft` | `#FAD9C0` | Peach milk — tinted bg |
| `--clr-accent-amber` | `#E89B2C` | Amber/mustard — accents |
| `--clr-cream` | `#FBF4E8` | Cream — page background |
| `--clr-card` | `#FFFCF7` | Off-cream card surfaces |
| `--clr-ink` | `#3A1F0F` | Walnut ink — body text |
| `--clr-soft-brown` | `#8B5E3C` | Borders, dividers |
| `--clr-copper` | `#B87333` | Decorative strokes, icons |
| `--clr-success` | `#5A7C3E` | Sage green — confirmed |
| `--clr-alert` | `#C03A2B` | Tomato red — sold-out, errors |

### Typography

- **Display**: Fraunces (warm serif — homemade cookbook feel)
- **Body**: Inter
- **Accent**: Caveat (handwritten — for taglines + section hellos)
- All loaded via Google Fonts in `theme-tokens.css`

---

## Hardcoded data

All content lives in three `data.js` files — one per set:

- `desktop/js/data.js` — `COOK`, `MENU` (12 items), `TESTIMONIALS`, `CATEGORIES`
- `mobile-app/js/data.js` — same shape, plus `USER`, `REORDER`, `ACTIVE_ORDER`, `ORDER_HISTORY`
- `admin/js/data.js` — `ORDERS` (8 mock orders across all statuses), `MENU_ADMIN`, `SETTINGS`, `NOTIFICATIONS`, `DASHBOARD_STATS`

To change the menu, edit dish names, or add a new mock order — open
the relevant `data.js` and edit the constants. Changes show up on
reload.

---

## Demo flows

**Desktop customer flow**:
1. Open `desktop/index.html`
2. Click "Order today's menu" → menu page opens
3. Click "+ Add" on Nasi Lemak → cart drawer slides in with the item
4. Click "Checkout" → mock order created, redirected to `track.html`
5. Status timeline shows the new order

**Desktop track demo**:
- Open `desktop/track.html?id=1042` directly to see a pre-cooked demo

**Mobile flow**:
1. Open `mobile-app/index.html`
2. Tap through 3 onboarding slides → home tab
3. Add an item from "Today's picks" or via Menu tab
4. Open Cart tab → tap Checkout → redirected to Track tab

**Admin ops flow**:
1. Open `admin/dashboard.html` → see today's stats + recent orders
2. Click any order row → orders page opens with that order in focus
3. Click status step (Cooking / Ready / Out / Delivered) → status updates
4. Open Menu page → toggle availability or edit a dish via the modal
5. Open Settings → Site → toggle a notification preference (persists)

---

## Out of scope

- Real backend / API / database (everything is hardcoded)
- Authentication beyond a mock admin login
- Real payment integration (cash-on-delivery only; "paid" is a flag)
- Build tooling (no npm, no bundler, no preprocessor)
- Multi-vendor / marketplace features (single home cook only)
- Real photographs (CSS gradient placeholders + SVG fallback in
  `desktop/img/placeholder.svg`)

---

## Verification checklist

Run these manually after editing CSS/JS to confirm nothing broke:

- [ ] Open all 3 entry points side by side — terracotta primary
      and cream background should look identical (tokens are wired)
- [ ] On `desktop/menu.html`, click each category in the sidebar —
      list filters; click a tag chip — list narrows further
- [ ] Add 3 items to cart, click Checkout, confirm track page
      shows new order with `RM ` prefixed totals
- [ ] On `mobile-app/menu.html`, scroll through filter chips
      horizontally — should not show scrollbar (hidden via CSS)
- [ ] On `admin/orders.html`, click a row — drawer slides in;
      click a status button — pill in main table updates
- [ ] On `admin/menu.html`, click + Add Item — modal opens with
      empty form; submit → new row appears at bottom
- [ ] Resize window down to 900px — admin sidebar collapses to
      icon-only mode; desktop site stays readable

---

## Project context

**Client**: TNEX Malaysia Sdn Bhd
**Type**: Vanilla web design + structure deliverable
**Stack**: HTML5 + CSS3 + JavaScript (ES2020+, no transpilation)
**Theme inspiration**: orange-homemade-cozy synthesized from Bellano
food palettes, Shutterstock seasonal produce, Awwwards orange
catalog, Figma terracotta guide, and 2025 kitchen-design trend
research

Built end-to-end with Alice (`alice-enchantments` plugin) using the
Work / Seal / Mirror enchantments — single calendar day across 51
plan tasks, sealed in v3.2 commit format.
