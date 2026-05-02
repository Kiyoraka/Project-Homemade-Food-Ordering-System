# Homemade Food Ordering System

A vanilla HTML/CSS/JS storefront for a single home cook ("Mama Aminah's
Kitchen"). No frameworks. No build step. No backend. Just markup,
styles, and hardcoded mock data ready to view in any browser.

**Tagline**: *Made with love, delivered warm.*

---

## What's inside

This repository contains **three independent page sets** that share a
single design system but ship as separate deliverables:

| Set | Folder | Open this file | Purpose |
|---|---|---|---|
| Desktop public site | `desktop/` | `desktop/index.html` | Wide-canvas customer-facing site |
| Mobile-app mockup | `mobile-app/` | `mobile-app/index.html` | Phone-frame native-app aesthetic |
| Admin dashboard | `admin/` | `admin/dashboard.html` | Operations tool for the cook/owner |

Each set has its own `css/`, `js/`, and HTML pages. They're independent
on purpose -- this is a design + structure deliverable, not a single
production app.

---

## How to view

No dev server required. Double-click any of the entry-point files
above, or open them in your browser via `File > Open`. Everything works
straight off the filesystem (`file://`).

If your browser blocks local font/image loading on `file://`, run a
quick static server from this folder instead:

```bash
# Python 3 (built-in, recommended)
python -m http.server 8000

# Node (if installed)
npx serve .
```

Then visit:

- Desktop: <http://localhost:8000/desktop/>
- Mobile app: <http://localhost:8000/mobile-app/>
- Admin: <http://localhost:8000/admin/dashboard.html>

---

## Folder structure

```
.
├── shared/
│   └── theme-tokens.css       single source of truth for palette,
│                              fonts, spacing, shadows
├── desktop/
│   ├── index.html             landing
│   ├── about.html             cook's story
│   ├── menu.html              menu + cart drawer
│   ├── track.html             order tracking
│   ├── css/                   base / layout / components / pages
│   ├── js/                    data / cart / menu-render / track
│   └── img/                   placeholders + dish photos
├── mobile-app/
│   ├── index.html             splash + onboarding
│   ├── home.html              home tab
│   ├── menu.html              menu tab
│   ├── cart.html              cart tab
│   ├── track.html             track tab
│   ├── profile.html           profile tab
│   ├── css/                   base / phone-frame / components / pages
│   └── js/                    data / tab-nav / cart
└── admin/
    ├── dashboard.html         main stats
    ├── orders.html            order management
    ├── menu.html              menu CRUD
    ├── settings-admin.html    account + staff
    ├── settings-site.html     branding + hours + zones
    ├── _includes/             shared sidebar + topbar partials
    ├── css/                   base / layout / components / pages
    └── js/                    data / orders-table / menu-crud /
                               notifications / settings
```

---

## Theme

A warm orange palette tuned for **homemade-cozy**, not
marketplace-bright. Key tokens (from `shared/theme-tokens.css`):

| Token | Hex | Role |
|---|---|---|
| `--clr-primary` | `#D9602B` | Soft terracotta -- CTAs, brand |
| `--clr-primary-deep` | `#A8421A` | Burnt sienna -- hover, active |
| `--clr-accent-amber` | `#E89B2C` | Amber/mustard -- accents |
| `--clr-cream` | `#FBF4E8` | Page background |
| `--clr-card` | `#FFFCF7` | Card surfaces (off-cream, NOT pure white) |
| `--clr-ink` | `#3A1F0F` | Walnut ink -- body text |
| `--clr-soft-brown` | `#8B5E3C` | Borders, dividers |
| `--clr-copper` | `#B87333` | Decorative strokes, icons |

Typography stack:

- **Display**: Fraunces (warm serif -- "homemade cookbook" feel)
- **Body**: Inter
- **Accent**: Caveat (handwritten -- for taglines + section hellos)

---

## Hardcoded data

All content lives in three `data.js` files -- one per set. Customer
profile, menu items, orders, settings, and notifications are plain
JavaScript constants. To change the menu or seed orders, edit the
relevant `js/data.js`.

---

## Out of scope

- Real backend / API / database (everything is hardcoded)
- Authentication beyond a mock admin login screen
- Real payment integration (cash-on-delivery only; "paid" is a flag)
- Build tooling (no npm, no bundler, no preprocessor)
- Multi-vendor / marketplace features (single home cook only)

---

## Project context

Client: TNEX Malaysia Sdn Bhd
Type: Vanilla web design + structure deliverable
Stack: HTML5 + CSS3 + JavaScript (ES2020+, no transpilation)
