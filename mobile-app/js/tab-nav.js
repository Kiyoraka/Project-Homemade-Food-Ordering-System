/* ============================================================
   Mobile-app -- Bottom Tab Nav
   Hydrates the bottom-tab is-active state based on current page.
   Each tab anchor navigates to its page (no SPA -- vanilla).
   ============================================================ */

const TABS = [
  { id: "home",    href: "home.html",    icon: "&#9750;", label: "Home"   },
  { id: "menu",    href: "menu.html",    icon: "&#9743;", label: "Menu"   },
  { id: "cart",    href: "cart.html",    icon: "&#9913;", label: "Cart"   },
  { id: "track",   href: "track.html",   icon: "&#9783;", label: "Track"  },
  { id: "profile", href: "profile.html", icon: "&#9794;", label: "Me"     }
];

function renderBottomTab(targetSelector, activeId) {
  const target = document.querySelector(targetSelector);
  if (!target) return;
  target.innerHTML = TABS.map(t => `
    <a class="bottom-tab__item ${t.id === activeId ? "is-active" : ""}"
       href="${t.href}"
       data-tab="${t.id}">
      <span class="bottom-tab__icon">${t.icon}</span>
      <span class="bottom-tab__label">${t.label}</span>
    </a>
  `).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  // Determine current page from filename
  const path = window.location.pathname.split("/").pop().replace(".html", "");
  let activeId = "home";
  const match = TABS.find(t => t.href.startsWith(path));
  if (match) activeId = match.id;
  if (path === "" || path === "index") activeId = ""; // splash has no active tab

  renderBottomTab("[data-bottom-tab]", activeId);
});
